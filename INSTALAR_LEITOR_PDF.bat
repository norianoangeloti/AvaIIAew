@echo off
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Instale Node.js 20 ou superior para habilitar a leitura de PDF.
  pause
  exit /b 1
)
echo Instalando PDF.js localmente. Esta etapa precisa de internet.
call npm run pdf:install
if errorlevel 1 echo Falha na instalacao. Voce ainda pode colar texto ou importar TXT.
pause
