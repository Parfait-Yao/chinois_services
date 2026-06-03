@echo off
title TechShop CI — Installation pnpm & Demarrage
cd /d C:\Users\LENOVO\Desktop\chinois_service

echo.
echo  ============================================
echo   TECHSHOP CI - Installation avec pnpm
echo  ============================================
echo.

pnpm install

if %errorlevel% neq 0 (
  echo ERREUR lors de l'installation.
  pause
  exit /b 1
)

echo.
echo  Installation terminee avec succes !
echo.
echo  ============================================
echo   Lancement du serveur de developpement...
echo   Ouvrez : http://localhost:3000
echo  ============================================
echo.

pnpm dev
pause
