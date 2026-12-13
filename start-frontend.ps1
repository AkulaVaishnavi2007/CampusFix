# Starts the CampusFix website. Keep this window open while you use the app.
Set-Location (Join-Path $PSScriptRoot 'frontend')
if (-not (Test-Path 'node_modules')) { npm install }
npm run dev
