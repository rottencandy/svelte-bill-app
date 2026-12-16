@echo off
setlocal

set "SRC=%~dp0dist"
set "DEST=%~dp0..\nwjs"

if not exist "%SRC%\package.nw" (
    echo dist\package.nw not found. Run "npm run package" first.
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

echo Deployed to %DEST%
pause
