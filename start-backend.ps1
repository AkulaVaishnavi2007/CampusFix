# Starts the CampusFix backend. Keep this window open while you use the app.
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-26'
$env:Path += ';C:\Tools\apache-maven-3.10.3\bin'
$env:DB_USER = 'root'
$env:DB_PORT = '3307'

if (-not (Test-NetConnection localhost -Port 3307 -InformationLevel Quiet -WarningAction SilentlyContinue)) {
    Write-Host 'MySQL is not answering on port 3307. Start the MySQL84 service (Windows Services) and run this again.' -ForegroundColor Red
    return
}
if (-not $env:DB_PASSWORD) {
    $secure = Read-Host 'Enter your MySQL root password' -AsSecureString
    $env:DB_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
}
Set-Location (Join-Path $PSScriptRoot 'backend')
mvn spring-boot:run
