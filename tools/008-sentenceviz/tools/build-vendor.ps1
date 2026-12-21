# 重新构建小工具用的两个精简库（ECharts / Three.js）
# 用法：powershell.exe -NoProfile -ExecutionPolicy Bypass -File build-vendor.ps1 [-BuildDir <含 node_modules 的目录>]
# 依赖版本：echarts@5.6.0、three@0.170.0、esbuild@0.24.0（安装到 BuildDir，不进 zip）
param(
  [string]$BuildDir = 'D:\Data\TeleAgent的工作空间\.temp\build-008'
)

$ErrorActionPreference = 'Stop'
$tool = Split-Path -Parent $PSScriptRoot
$out = Join-Path $tool 'src\js\vendor'
$esbuild = Join-Path $BuildDir 'node_modules\.bin\esbuild.cmd'

if (-not (Test-Path $esbuild)) {
  New-Item -ItemType Directory -Force -Path $BuildDir | Out-Null
  Push-Location $BuildDir
  $env:npm_config_registry = 'https://registry.npmmirror.com'
  npm init -y | Out-Null
  npm install --no-audit --no-fund echarts@5.6.0 three@0.170.0 esbuild@0.24.0
  Pop-Location
}

if (-not (Test-Path $esbuild)) {
  throw "esbuild not found: $esbuild"
}

New-Item -ItemType Directory -Force -Path $out | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'echarts-entry.js') $BuildDir -Force
Copy-Item (Join-Path $PSScriptRoot 'three-entry.js') $BuildDir -Force

& $esbuild (Join-Path $BuildDir 'echarts-entry.js') --bundle --format=iife --target=chrome61 --minify --legal-comments=inline --outfile=(Join-Path $out 'echarts.bundle.js')
& $esbuild (Join-Path $BuildDir 'three-entry.js') --bundle --format=iife --target=chrome61 --minify --legal-comments=inline --outfile=(Join-Path $out 'three.bundle.js')

Get-ChildItem $out | Select-Object Name, Length
