<#
.SYNOPSIS
    Builds all 9 Spring Boot microservices in order using Apache Maven.
#>

$services = @(
    "discovery-server",
    "api-gateway",
    "auth-service",
    "organizer-service",
    "event-service",
    "ticket-service",
    "payment-service",
    "checkin-service",
    "notification-service"
)

$root = $PSScriptRoot ? (Split-Path -Parent $PSScriptRoot) : (Get-Location).Path
if (-not (Test-Path "$root/discovery-server")) {
    $root = Get-Location
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " Building Event Platform Microservices (9 Modules) " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

$results = @()

foreach ($svc in $services) {
    $svcPath = Join-Path $root $svc
    Write-Host "`n[Building] $svc at $svcPath..." -ForegroundColor Yellow

    if (-not (Test-Path $svcPath)) {
        Write-Host "❌ Directory not found: $svcPath" -ForegroundColor Red
        $results += [PSCustomObject]@{ Service = $svc; Status = "FAILED (Not Found)" }
        continue
    }

    Push-Location $svcPath
    try {
        if (Get-Command mvn -ErrorAction SilentlyContinue) {
            mvn clean package -DskipTests
            if ($?) {
                Write-Host "✅ Successfully built $svc" -ForegroundColor Green
                $results += [PSCustomObject]@{ Service = $svc; Status = "SUCCESS" }
            } else {
                Write-Host "❌ Build failed for $svc" -ForegroundColor Red
                $results += [PSCustomObject]@{ Service = $svc; Status = "FAILED" }
            }
        } else {
            Write-Host "⚠️ 'mvn' command not found on PATH. Skipping actual mvn execution." -ForegroundColor Yellow
            $results += [PSCustomObject]@{ Service = $svc; Status = "SKIPPED (Maven not on PATH)" }
        }
    } finally {
        Pop-Location
    }
}

Write-Host "`n==================================================" -ForegroundColor Cyan
Write-Host " Build Summary Table " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
$results | Format-Table -AutoSize
