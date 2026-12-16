@echo off
setlocal

cd /d "%~dp0"

set "SRC=%~dp0dist"
set "DEST=%~dp0..\nwjs"

where npm >nul 2>&1 || (
    echo npm not found. Install Node.js and try again.
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install || (
    echo npm install failed
    pause
    exit /b 1
)

echo Building and packaging...
call npm run package || (
    echo Build failed
    pause
    exit /b 1
)

if not exist "%SRC%\package.nw" (
    echo dist\package.nw not found after packaging.
    pause
    exit /b 1
)

robocopy "%SRC%\package.nw" "%DEST%\package.nw" /MIR /NJH /NJS /NP
if errorlevel 8 (
    echo Failed to copy package.nw
    pause
    exit /b 1
)

copy /Y "%SRC%\print_bill.py" "%DEST%\print_bill.py" >nul || (
    echo Failed to copy print_bill.py
    pause
    exit /b 1
)

echo Installed to %DEST%
pause
