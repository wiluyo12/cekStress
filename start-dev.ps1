# Menjalankan Backend FastAPI (port 8000) dan Frontend Vite (port 5173) secara bersamaan
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Menyalakan Backend FastAPI di http://127.0.0.1:8000 ..." -ForegroundColor Cyan
$backendProc = Start-Process -FilePath "$root\backend\.venv\Scripts\python.exe" `
  -ArgumentList "-m", "uvicorn", "app.main:app", "--reload", "--port", "8000" `
  -WorkingDirectory "$root\backend" `
  -PassThru

Write-Host "Menyalakan Frontend Vite di http://localhost:5173 ..." -ForegroundColor Green
try {
  Push-Location "$root\frontend"
  npm run dev
} finally {
  Pop-Location
  if ($backendProc -and !$backendProc.HasExited) {
    Write-Host "Menghentikan Backend FastAPI..." -ForegroundColor Yellow
    Stop-Process -Id $backendProc.Id -Force
  }
}
