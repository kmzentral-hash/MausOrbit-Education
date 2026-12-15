@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "ERRORLEVEL="
if not "%~2"=="" goto usage_error
if /I "%~1"=="--help" goto usage
if not "%~1"=="" if /I not "%~1"=="--check-only" if /I not "%~1"=="--no-browser" goto usage_error
pushd "%~dp0" || exit /b 1
if "%~1"=="" if exist "dist\index.html" goto open_offline
where node.exe >nul 2>&1 || goto missing_node
node -e "process.exit(Number(process.versions.node.split('.')[0]) < 22 ? 1 : 0)" || goto missing_node
if not exist "node_modules\three\LICENSE" goto missing_dependencies
if not exist "node_modules\esbuild\package.json" goto missing_dependencies
if /I "%~1"=="--check-only" (
  node scripts\build.mjs --check
  goto done
)
node scripts\build.mjs || goto done
if /I "%~1"=="--no-browser" goto done
:open_offline
start "" "%~dp0dist\index.html" || goto done
popd
exit /b 0
:done
set "RESULT=%ERRORLEVEL%"
popd
exit /b %RESULT%
:missing_node
>&2 echo MausOrbit Education: Node.js 22 oder neuer ist zur Entwicklung erforderlich.
popd
exit /b 1
:missing_dependencies
>&2 echo MausOrbit Education: Projektabhaengigkeiten fehlen. Einmal npm ci ausfuehren.
popd
exit /b 1
:usage_error
call :usage
exit /b 2
:usage
echo start.bat  - Offline-Version im Standardbrowser starten.
echo start.bat [--check-only ^| --no-browser ^| --help]  - Entwicklungsoptionen.
exit /b 0
