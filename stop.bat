@echo off
setlocal

echo Stopping my-blog services...

for %%P in (3000 5173) do (
  for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":%%P" ^| findstr "LISTENING"') do (
    echo Stopping process on port %%P, PID %%A
    taskkill /PID %%A /F
  )
)

echo Done.
pause
