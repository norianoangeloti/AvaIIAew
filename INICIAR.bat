@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado. Abrindo a versao sem servidor.
  start "" "%~dp0index.html"
  exit /b
)
echo Abra http://127.0.0.1:4180 no navegador.
node server.cjs
pause
