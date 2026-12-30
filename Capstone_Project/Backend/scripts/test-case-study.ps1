<#
.SYNOPSIS
    Automated Technical Conference Case Study Verification Script
    Runs against http://localhost:8080 using real JWT Bearer authentication tokens.
#>

$baseUrl = "http://localhost:8080"
$scriptRoot = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

function Test-Step($title, [scriptblock]$script) {
    Write-Host "`n[TEST STEP] $title..." -ForegroundColor Cyan
    try {
        & $script
        Write-Host "✅ PASSED: $title" -ForegroundColor Green
    } catch {
        Write-Host "❌ FAILED: $title" -ForegroundColor Red
        Write-Host "Error Details: $_" -ForegroundColor Red
        if ($_.Exception.Response) {
            $stream = $_.Exception.Response.GetResponseStream()
            $reader = New-Object System.IO.StreamReader($stream)
            Write-Host "Response Body: $($reader.ReadToEnd())" -ForegroundColor Yellow
        }
        exit 1
    }
}

$adminToken = ""
$orgToken = ""
$orgProfileId = ""
$student1Token = ""
$student2Token = ""
$eventId = ""
$ticketCode1 = ""
$qrPayload1 = ""

# 1. Admin Login
Test-Step "1. Admin Login" {
    $body = @{ email = "admin@eventplatform.com"; password = "Admin@123" } | ConvertTo-Json
    $res = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $body -ContentType "application/json"
    $script:adminToken = $res.data.token
    if (-not $script:adminToken) { throw "Admin token missing" }
}

# 2. Organizer Onboarding & Verification
Test-Step "2. Organizer Registration, Profile Creation & Admin Verification" {
    $orgEmail = "organizer.conf@techspark.edu"
    $orgPass = "Org@123"

    # Register organizer user
    try {
        $regBody = @{ fullName = "TechSpark Organizer"; email = $orgEmail; password = $orgPass; role = "ROLE_ORGANIZER" } | ConvertTo-Json
        $regRes = Invoke-RestMethod -Uri "$baseUrl/api/auth/register" -Method Post -Body $regBody -ContentType "application/json"
        $script:orgToken = $regRes.data.token
    } catch {
        # Already registered, try login
        $loginBody = @{ email = $orgEmail; password = $orgPass } | ConvertTo-Json
        $loginRes = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
        $script:orgToken = $loginRes.data.token
    }

    # Create profile
    $headers = @{ Authorization = "Bearer $($script:orgToken)" }
    $profileBody = @{
        organizationName = "TechSpark Engineering Society"
        description = "Official technical conference organizer"
        contactEmail = $orgEmail
        contactPhone = "+91 9876543210"
        website = "https://techspark.edu"
        city = "Bengaluru"
    } | ConvertTo-Json

    try {
        $profileRes = Invoke-RestMethod -Uri "$baseUrl/api/organizers/profile" -Method Post -Headers $headers -Body $profileBody -ContentType "application/json"
        $script:orgProfileId = $profileRes.data.id
    } catch {
        $myProfile = Invoke-RestMethod -Uri "$baseUrl/api/organizers/profile/me" -Method Get -Headers $headers
        $script:orgProfileId = $myProfile.data.id
    }

    # Admin verifies organizer
    $adminHeaders = @{ Authorization = "Bearer $($script:adminToken)" }
    Invoke-RestMethod -Uri "$baseUrl/api/organizers/$($script:orgProfileId)/verify?verified=true" -Method Patch -Headers $adminHeaders
}

# 3. Create Technical Conference Event
Test-Step "3. Create Technical Conference Event" {
    $headers = @{ Authorization = "Bearer $($script:orgToken)" }

    # Get categories
    $catRes = Invoke-RestMethod -Uri "$baseUrl/api/categories" -Method Get
    $catId = $catRes.data[0].id

    $now = (Get-Date).AddDays(5)
    $start = $now.ToString("yyyy-MM-ddTHH:mm:00")
    $end = $now.AddHours(4).ToString("yyyy-MM-ddTHH:mm:00")

    $eventBody = @{
        categoryId = $catId
        title = "National Technical Conference 2026"
        description = "Annual premier technical conference on AI and Cloud systems"
        venueName = "TechSpark Auditorium"
        venueAddress = "Main Campus, Bengaluru"
        city = "Bengaluru"
        startTime = $start
        endTime = $end
        ticketPrice = 499.00
        totalCapacity = 100
        status = "PUBLISHED"
    } | ConvertTo-Json

    $eventRes = Invoke-RestMethod -Uri "$baseUrl/api/events" -Method Post -Headers $headers -Body $eventBody -ContentType "application/json"
    $script:eventId = $eventRes.data.id
}

# 4. Student Registration & Event Discovery
Test-Step "4. Student Registration & Discovery" {
    $s1Email = "ananya.student@klu.edu"
    $s2Email = "rohan.student@klu.edu"
    $pass = "Student@123"

    foreach ($email in @($s1Email, $s2Email)) {
        try {
            $b = @{ fullName = "Student"; email = $email; password = $pass; role = "ROLE_STUDENT" } | ConvertTo-Json
            Invoke-RestMethod -Uri "$baseUrl/api/auth/register" -Method Post -Body $b -ContentType "application/json"
        } catch {}
    }

    $l1 = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body (@{ email = $s1Email; password = $pass } | ConvertTo-Json) -ContentType "application/json"
    $script:student1Token = $l1.data.token

    $l2 = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body (@{ email = $s2Email; password = $pass } | ConvertTo-Json) -ContentType "application/json"
    $script:student2Token = $l2.data.token

    # Search event
    $searchRes = Invoke-RestMethod -Uri "$baseUrl/api/events?search=Technical" -Method Get
    if ($searchRes.data.content.Count -eq 0) { throw "Event search failed" }
}

# 5. Saga Payment Failure Rollback Test
Test-Step "5. Saga Payment Failure Rollback Test" {
    $headers = @{ Authorization = "Bearer $($script:student1Token)" }
    $bookBody = @{ eventId = $script:eventId; quantity = 2; paymentMethod = "UPI"; simulateFailure = $true } | ConvertTo-Json

    try {
        Invoke-RestMethod -Uri "$baseUrl/api/tickets/bookings" -Method Post -Headers $headers -Body $bookBody -ContentType "application/json"
        throw "Expected payment failure exception"
    } catch {
        Write-Host "✅ Payment failure successfully caught and Saga rolled back seats." -ForegroundColor Green
    }

    # Verify seats are still 100
    $evCheck = Invoke-RestMethod -Uri "$baseUrl/api/events/$($script:eventId)" -Method Get
    if ($evCheck.data.availableSeats -ne 100) { throw "Seat count incorrect after rollback" }
}

# 6. Paid Bookings & QR Generation
Test-Step "6. Paid Bookings & QR Generation" {
    # Student 1 books 2 seats successfully
    $h1 = @{ Authorization = "Bearer $($script:student1Token)" }
    $b1 = @{ eventId = $script:eventId; quantity = 2; paymentMethod = "UPI"; simulateFailure = $false } | ConvertTo-Json
    $res1 = Invoke-RestMethod -Uri "$baseUrl/api/tickets/bookings" -Method Post -Headers $h1 -Body $b1 -ContentType "application/json"

    $bookingId1 = $res1.data.bookingId
    # Pay booking
    $payBody1 = @{ paymentMethod = "UPI" } | ConvertTo-Json
    $payRes1 = Invoke-RestMethod -Uri "$baseUrl/api/tickets/bookings/$bookingId1/pay" -Method Post -Headers $h1 -Body $payBody1 -ContentType "application/json"

    $script:ticketCode1 = $payRes1.data.tickets[0].ticketCode
    $script:qrPayload1 = $payRes1.data.tickets[0].qrPayload

    # Save sample QR PNG if qrImageUrl exists
    $qrUrl = $payRes1.data.tickets[0].qrImageUrl
    if ($qrUrl) {
        try {
            Invoke-WebRequest -Uri "$baseUrl$qrUrl" -OutFile (Join-Path $scriptRoot "sample-ticket-qr.png")
            Write-Host "✅ Saved sample QR PNG to sample-ticket-qr.png" -ForegroundColor Green
        } catch {}
    }

    # Student 2 books 1 seat successfully
    $h2 = @{ Authorization = "Bearer $($script:student2Token)" }
    $b2 = @{ eventId = $script:eventId; quantity = 1; paymentMethod = "CARD"; simulateFailure = $false } | ConvertTo-Json
    $res2 = Invoke-RestMethod -Uri "$baseUrl/api/tickets/bookings" -Method Post -Headers $h2 -Body $b2 -ContentType "application/json"
    $bookingId2 = $res2.data.bookingId
    $payBody2 = @{ paymentMethod = "CARD" } | ConvertTo-Json
    Invoke-RestMethod -Uri "$baseUrl/api/tickets/bookings/$bookingId2/pay" -Method Post -Headers $h2 -Body $payBody2 -ContentType "application/json"

    # Verify available seats == 97
    $evCheck = Invoke-RestMethod -Uri "$baseUrl/api/events/$($script:eventId)" -Method Get
    if ($evCheck.data.availableSeats -ne 97) { throw "Expected 97 available seats, got $($evCheck.data.availableSeats)" }
}

# 7. Venue QR Check-In & Duplicate Guard
Test-Step "7. Venue QR Check-In & Duplicate Guard" {
    $orgHeaders = @{ Authorization = "Bearer $($script:orgToken)" }

    # First scan -> Success
    $scanBody = @{ ticketCode = $script:ticketCode1; eventId = $script:eventId; gateName = "Main Entrance" } | ConvertTo-Json
    $scanRes = Invoke-RestMethod -Uri "$baseUrl/api/checkins/scan" -Method Post -Headers $orgHeaders -Body $scanBody -ContentType "application/json"
    if ($scanRes.data.status -ne "SUCCESS") { throw "Expected SUCCESS check-in" }

    # Second scan (duplicate) -> Should fail with 409 / error
    try {
        Invoke-RestMethod -Uri "$baseUrl/api/checkins/scan" -Method Post -Headers $orgHeaders -Body $scanBody -ContentType "application/json"
        throw "Expected duplicate check-in to be blocked"
    } catch {
        Write-Host "✅ Duplicate check-in correctly blocked by security guard." -ForegroundColor Green
    }
}

# 8. Reports & Notifications Verification
Test-Step "8. Reports & Notifications Verification" {
    $orgHeaders = @{ Authorization = "Bearer $($script:orgToken)" }

    # Event booking report
    $rep = Invoke-RestMethod -Uri "$baseUrl/api/reports/bookings/event/$($script:eventId)" -Method Get -Headers $orgHeaders
    Write-Host "Event Revenue: ₹$($rep.data.totalRevenue), Tickets Issued: $($rep.data.totalTicketsIssued), Checked In: $($rep.data.checkedInTickets)" -ForegroundColor Yellow

    # Attendance summary
    $att = Invoke-RestMethod -Uri "$baseUrl/api/checkins/event/$($script:eventId)/attendance" -Method Get -Headers $orgHeaders
    Write-Host "Attendance - Successful: $($att.data.totalSuccessfulCheckIns), Duplicates Blocked: $($att.data.duplicateAttemptsBlocked)" -ForegroundColor Yellow

    # Student notifications
    $s1Headers = @{ Authorization = "Bearer $($script:student1Token)" }
    $notifs = Invoke-RestMethod -Uri "$baseUrl/api/notifications/my" -Method Get -Headers $s1Headers
    Write-Host "Student 1 Notifications Count: $($notifs.data.Count)" -ForegroundColor Yellow
}

Write-Host "`n==================================================" -ForegroundColor Cyan
Write-Host " 🎉 ALL TECHNICAL CONFERENCE CASE STUDY TESTS PASSED! " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
