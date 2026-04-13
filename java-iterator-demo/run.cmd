@echo off
REM ASCII-only: safe when CMD uses GBK (code page 936). Edit JDK if your install path differs.
set "JDK=D:\java\jdk22"

chcp 65001 >nul
cd /d "%~dp0"

if not exist "%JDK%\bin\java.exe" (
    echo JDK not found. Edit JDK= in run.cmd ^(e.g. D:\java\jdk22^)
    pause
    exit /b 1
)

if not exist out mkdir out
"%JDK%\bin\javac.exe" -encoding UTF-8 -d out src\main\java\demo\IteratorExamples.java
if errorlevel 1 (
    echo Compile failed.
    pause
    exit /b 1
)

"%JDK%\bin\java.exe" -cp out demo.IteratorExamples
echo.
pause
