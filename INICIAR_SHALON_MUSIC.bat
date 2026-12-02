@echo off
title Shalon Music - Iniciando
cd /d "%~dp0"

echo.
echo ==========================================
echo        SHALON MUSIC - INICIANDO
echo ==========================================
echo.

where python >nul 2>nul
if errorlevel 1 (
    echo ERRO: Python nao foi encontrado no PATH.
    echo Instale o Python e marque "Add Python to PATH".
    pause
    exit /b 1
)

echo Verificando Flask...
python -c "import flask" >nul 2>nul
if errorlevel 1 (
    echo Flask nao encontrado. Instalando agora...
    python -m pip install Flask
    if errorlevel 1 (
        echo.
        echo ERRO: Nao foi possivel instalar o Flask.
        pause
        exit /b 1
    )
)

echo.
echo Iniciando o servidor...
echo.
echo Para testar no celular, deixe o celular na MESMA rede Wi-Fi.
echo Descubra o IP deste PC com: ipconfig
echo Depois abra no celular: http://IP_DO_PC:5000
echo Exemplo: http://192.168.0.15:5000
echo.

start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" http://127.0.0.1:5000""

python app.py

echo.
echo O programa foi encerrado.
pause
