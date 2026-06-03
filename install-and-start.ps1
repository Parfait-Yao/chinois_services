# TechShop CI — Script d'installation et demarrage avec pnpm
Set-Location $PSScriptRoot

Write-Host ""
Write-Host "  ============================================" -ForegroundColor Cyan
Write-Host "   TECHSHOP CI - Installation avec pnpm" -ForegroundColor Cyan
Write-Host "  ============================================" -ForegroundColor Cyan
Write-Host ""

# Verifier pnpm
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "pnpm non trouve. Installation en cours..." -ForegroundColor Yellow
    npm install -g pnpm
}

Write-Host "Installation des dependances..." -ForegroundColor Green
pnpm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR lors de l'installation." -ForegroundColor Red
    Read-Host "Appuyez sur Entree pour quitter"
    exit 1
}

Write-Host ""
Write-Host "  Installation terminee !" -ForegroundColor Green
Write-Host "  Lancement du serveur sur http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

pnpm dev
