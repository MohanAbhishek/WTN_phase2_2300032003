<#
.SYNOPSIS
    Starts all Event Platform microservices, Discovery Server, API Gateway, and Frontend.
#>

if ($PSScriptRoot) {
    $root = Split-Path -Parent $PSScriptRoot
} else {
    $root = (Get-Location).Path
}

if (-not (Test-Path "$root/docker-compose.yml")) {
    $root = Get-Location
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " Starting Event Platform Enterprise Architecture  " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

# 1. Check / Copy .env
$envFile = Join-Path $root ".env"
$envExample = Join-Path $root ".env.example"
if (-not (Test-Path $envFile)) {
    if (Test-Path $envExample) {
        Copy-Item $envExample $envFile
        Write-Host "✅ Copied .env.example to .env" -ForegroundColor Green
    } else {
        Write-Host "⚠️ .env file not found." -ForegroundColor Yellow
    }
}

# 2. Start Docker MySQL if docker available
if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host "`n[Docker] Checking MySQL container..." -ForegroundColor Yellow
    try {
        docker compose -f (Join-Path $root "docker-compose.yml") up -d mysql
        Write-Host "Waiting for MySQL on port 3306..." -ForegroundColor Yellow
        $timeout = 30
        $sw = [System.Diagnostics.Stopwatch]::StartNew()
        while ($sw.ElapsedSeconds -lt $timeout) {
            $tcp = Test-NetConnection -ComputerName localhost -Port 3306 -InformationLevel Quiet -WarningAction SilentlyContinue
            if ($tcp) {
                Write-Host "✅ MySQL is ready on port 3306" -ForegroundColor Green
                break
            }
            Start-Sleep -Seconds 2
        }
    } catch {
        Write-Host "⚠️ Docker compose skipped or failed: $_" -ForegroundColor Yellow
    }
}

# Helper to start service window
function Start-ServiceWindow($serviceName, $port, $dirName) {
    $svcPath = Join-Path $root $dirName
    if (-not (Test-Path $svcPath)) {
        Write-Host "❌ Directory $dirName not found" -ForegroundColor Red
        return
    }
    Write-Host "🚀 Starting $serviceName on port $port..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$svcPath'; mvn spring-boot:run" -WindowStyle Normal
    Start-Sleep -Seconds 2
}

# 3. Start Discovery Server (Eureka)
Start-ServiceWindow "Discovery Server" 8761 "discovery-server"
Write-Host "Waiting for Eureka Discovery Server on port 8761..." -ForegroundColor Yellow
$sw = [System.Diagnostics.Stopwatch]::StartNew()
while ($sw.ElapsedSeconds -lt 40) {
    try {
        $res = Invoke-WebRequest -Uri "http://localhost:8761/eureka/apps" -UseBasicParsing -ErrorAction SilentlyContinue
        if ($res.StatusCode -eq 200) {
            Write-Host "✅ Discovery Server (Eureka) is UP" -ForegroundColor Green
            break
        }
    } catch {}
    Start-Sleep -Seconds 2
}

# 4. Start API Gateway & Microservices
Start-ServiceWindow "API Gateway" 8080 "api-gateway"
Start-ServiceWindow "Auth Service" 8081 "auth-service"
Start-ServiceWindow "Organizer Service" 8082 "organizer-service"
Start-ServiceWindow "Event Service" 8083 "event-service"
Start-ServiceWindow "Ticket Service" 8084 "ticket-service"
Start-ServiceWindow "Payment Service" 8085 "payment-service"
Start-ServiceWindow "Check-In Service" 8086 "checkin-service"
Start-ServiceWindow "Notification Service" 8087 "notification-service"

# 5. Start Frontend Dev Server
$frontendPath = Join-Path $root "frontend"
if (Test-Path $frontendPath) {
    Write-Host "🚀 Starting React Frontend on port 5173..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm run dev" -WindowStyle Normal
}

Write-Host "`n==================================================" -ForegroundColor Cyan
Write-Host " Event Platform Running Successfully!             " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " - Frontend UI:          http://localhost:5173" -ForegroundColor Yellow
Write-Host " - API Gateway:          http://localhost:8080" -ForegroundColor Yellow
Write-Host " - Eureka Dashboard:     http://localhost:8761" -ForegroundColor Yellow
Write-Host "==================================================" -ForegroundColor Cyan
