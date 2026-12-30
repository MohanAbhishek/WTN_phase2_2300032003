<#
.SYNOPSIS
    Gracefully stops all Event Platform microservices, gateway, frontend, and optionally Docker MySQL.
.PARAMETER StopDocker
    If specified, also stops MySQL containers via docker compose down.
#>
param (
    [switch]$StopDocker
)

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " Stopping Event Platform Services                 " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

$ports = @(8761, 8080, 8081, 8082, 8083, 8084, 8085, 8086, 8087, 5173)

foreach ($p in $ports) {
    $connections = Get-NetTcpConnection -LocalPort $p -ErrorAction SilentlyContinue
    foreach ($c in $connections) {
        $pid = $c.OwningProcess
        if ($pid -and $pid -gt 4) {
            Write-Host "Stopping process PID $pid on port $p..." -ForegroundColor Yellow
            Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
        }
    }
}

if ($StopDocker) {
    if (Get-Command docker -ErrorAction SilentlyContinue) {
        $root = $PSScriptRoot ? (Split-Path -Parent $PSScriptRoot) : (Get-Location).Path
        if (-not (Test-Path "$root/docker-compose.yml")) {
            $root = Get-Location
        }
        Write-Host "Stopping Docker containers..." -ForegroundColor Yellow
        docker compose -f (Join-Path $root "docker-compose.yml") down
    }
}

Write-Host "✅ All requested services stopped." -ForegroundColor Green
