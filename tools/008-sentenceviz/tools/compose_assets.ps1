# 组装「一句话出图」图标、封面与笔记配图
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$dir = 'D:\Data\TeleAgent的工作空间\.temp\build-008'
$out = 'D:\Data\TeleAgent的工作空间\xhs-minitool\tools\008-sentenceviz'
$iconSrc = 'D:\Data\TeleAgent的工作空间\image-20261220163250-01-481038a8.png'
$font = 'Microsoft YaHei UI'

function New-Canvas([int]$w, [int]$h) {
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  return @($bmp, $g)
}

function Draw-TextAt($g, [string]$text, [int]$cx, [int]$cy, [string]$fontName, [int]$sizePx, [System.Drawing.Color]$color, [bool]$bold) {
  $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
  $f = New-Object System.Drawing.Font($fontName, $sizePx, $style, [System.Drawing.GraphicsUnit]::Pixel)
  $brush = New-Object System.Drawing.SolidBrush($color)
  $sz = $g.MeasureString($text, $f)
  $g.DrawString($text, $f, $brush, ($cx - $sz.Width / 2), ($cy - $sz.Height / 2))
  $f.Dispose(); $brush.Dispose()
}

# 按目标高度等比绘制图片，返回实际宽度
function Draw-ByHeight($g, [string]$path, [int]$cx, [int]$top, [int]$targetH, [System.Drawing.Color]$border) {
  $img = [System.Drawing.Image]::FromFile($path)
  $w = [int][math]::Round($targetH * $img.Width / $img.Height)
  $x = [int]($cx - $w / 2)
  $g.DrawImage($img, $x, $top, $w, $targetH)
  if ($border.A -gt 0) {
    $pen = New-Object System.Drawing.Pen($border, 3)
    $g.DrawRectangle($pen, $x, $top, $w, $targetH)
    $pen.Dispose()
  }
  $img.Dispose()
  return $w
}

# 按目标宽度等比绘制图片，返回实际高度
function Draw-ByWidth($g, [string]$path, [int]$cx, [int]$top, [int]$targetW, [System.Drawing.Color]$border) {
  $img = [System.Drawing.Image]::FromFile($path)
  $h = [int][math]::Round($targetW * $img.Height / $img.Width)
  $x = [int]($cx - $targetW / 2)
  $g.DrawImage($img, $x, $top, $targetW, $h)
  if ($border.A -gt 0) {
    $pen = New-Object System.Drawing.Pen($border, 3)
    $g.DrawRectangle($pen, $x, $top, $targetW, $h)
    $pen.Dispose()
  }
  $img.Dispose()
  return $h
}

$bg = [System.Drawing.Color]::FromArgb(15, 20, 34)
$muted = [System.Drawing.Color]::FromArgb(152, 160, 171)
$accent = [System.Drawing.Color]::FromArgb(255, 36, 66)
$white = [System.Drawing.Color]::White
$frame = [System.Drawing.Color]::FromArgb(60, 66, 74)

$uiChart = Join-Path $dir 'asset-ui-chart.png'
$uiScene = Join-Path $dir 'asset-ui-scene.png'
$expChart = Join-Path $dir 'asset-export-chart.png'
$expScene = Join-Path $dir 'asset-export-scene.png'

# ---------- 图标 ----------
New-Item -ItemType Directory -Force -Path (Join-Path $out 'store\source') | Out-Null
$bmp, $g = New-Canvas 1024 1024
$icon = [System.Drawing.Image]::FromFile($iconSrc)
$g.DrawImage($icon, 0, 0, 1024, 1024)
$icon.Dispose()
$iconPath = Join-Path $out 'store\icon.png'
$bmp.Save($iconPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose()
Copy-Item -LiteralPath $iconSrc -Destination (Join-Path $out 'store\source\icon-source.png') -Force
"icon -> $iconPath"

# ---------- 封面 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush = New-Object System.Drawing.SolidBrush($bg)
$g.FillRectangle($bgBrush, 0, 0, 1080, 1440)
Draw-TextAt $g '一句话出图' 540 130 $font 108 $white $true
Draw-TextAt $g '写一句话，生成图表或 3D 场景' 540 250 $font 42 $muted $false
$accentBrush = New-Object System.Drawing.SolidBrush($accent)
$g.FillRectangle($accentBrush, 460, 300, 160, 10)

$phoneH = 860
$phoneTop = 360
$leftCx = 340
$rightCx = 740
$null = Draw-ByHeight $g $uiChart $leftCx $phoneTop $phoneH $frame
$null = Draw-ByHeight $g $uiScene $rightCx $phoneTop $phoneH $frame
Draw-TextAt $g '图表' $leftCx 1268 $font 38 $white $true
Draw-TextAt $g '3D 场景' $rightCx 1268 $font 38 $white $true
Draw-TextAt $g '数据可改 · 存相册 · 发笔记' 540 1370 $font 34 $muted $false

$coverPath = Join-Path $out 'store\cover.png'
$bmp.Save($coverPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush.Dispose(); $accentBrush.Dispose()
"cover -> $coverPath"

Copy-Item -LiteralPath $coverPath -Destination (Join-Path $out 'note\note-01-cover.png') -Force

# ---------- 笔记配图 2：两种模式对比 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush2 = New-Object System.Drawing.SolidBrush($bg)
$g.FillRectangle($bgBrush2, 0, 0, 1080, 1440)
Draw-TextAt $g '同一句话 · 两种模式' 540 120 $font 64 $white $true
$null = Draw-ByWidth $g $expChart 540 180 740 $frame
$null = Draw-ByWidth $g $expScene 540 760 724 $frame
Draw-TextAt $g '柱状 / 折线 / 饼 / 雷达 / 散点 / 漏斗 / 仪表' 540 1340 $font 32 $muted $false
Draw-TextAt $g '3D 可拖动旋转 · 双指缩放' 540 1392 $font 32 $muted $false
$note2 = Join-Path $out 'note\note-02-modes.png'
$bmp.Save($note2, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush2.Dispose()
"note2 -> $note2"

# ---------- 笔记配图 3：界面实拍 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush3 = New-Object System.Drawing.SolidBrush($bg)
$g.FillRectangle($bgBrush3, 0, 0, 1080, 1440)
Draw-TextAt $g '打开就能用 · 三步出图' 540 120 $font 62 $white $true
$null = Draw-ByHeight $g $uiChart 540 200 1060 $frame
Draw-TextAt $g '写一句话 → 点生成 → 改数据 / 存图' 540 1340 $font 36 $muted $false
$note3 = Join-Path $out 'note\note-03-ui.png'
$bmp.Save($note3, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush3.Dispose()
"note3 -> $note3"
