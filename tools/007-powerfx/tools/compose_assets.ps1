# 组装「超能爆发特效」图标、封面与笔记配图
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$dir = 'D:\Data\TeleAgent的工作空间\.temp\007'
$out = 'D:\Data\TeleAgent的工作空间\xhs-minitool\tools\007-powerfx'
$iconSrc = 'D:\Data\TeleAgent的工作空间\image-20261220072138-01-7f43194f.png'

function New-Canvas([int]$w, [int]$h) {
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  return @($bmp, $g)
}

function Draw-TextAt($g, [string]$text, [int]$cx, [int]$cy, [string]$font, [int]$sizePx, [System.Drawing.Color]$color, [bool]$bold) {
  $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
  $f = New-Object System.Drawing.Font($font, $sizePx, $style, [System.Drawing.GraphicsUnit]::Pixel)
  $brush = New-Object System.Drawing.SolidBrush($color)
  $sz = $g.MeasureString($text, $f)
  $g.DrawString($text, $f, $brush, ($cx - $sz.Width / 2), ($cy - $sz.Height / 2))
  $f.Dispose(); $brush.Dispose()
}

function Draw-FitImage($g, [string]$path, [int]$x, [int]$y, [int]$w, [int]$h, [System.Drawing.Color]$border) {
  $img = [System.Drawing.Image]::FromFile($path)
  $g.DrawImage($img, $x, $y, $w, $h)
  if ($border.A -gt 0) {
    $pen = New-Object System.Drawing.Pen($border, 3)
    $g.DrawRectangle($pen, $x, $y, $w, $h)
    $pen.Dispose()
  }
  $img.Dispose()
}

$dark = [System.Drawing.Color]::FromArgb(10, 11, 15)
$muted = [System.Drawing.Color]::FromArgb(152, 160, 171)
$gold = [System.Drawing.Color]::FromArgb(240, 181, 74)
$white = [System.Drawing.Color]::White
$frame = [System.Drawing.Color]::FromArgb(60, 66, 74)

$shots = @(
  @{ path = Join-Path $dir 'asset-void.png'; label = '暗金虚空' },
  @{ path = Join-Path $dir 'asset-halo.png'; label = '星辉圣光' },
  @{ path = Join-Path $dir 'asset-nova.png'; label = '双星耀斑' }
)

# ---------- 图标 ----------
$bmp, $g = New-Canvas 1024 1024
$icon = [System.Drawing.Image]::FromFile($iconSrc)
$g.DrawImage($icon, 0, 0, 1024, 1024)
$icon.Dispose()
$iconPath = Join-Path $out 'store\icon.png'
$bmp.Save($iconPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose()
"icon -> $iconPath"

# ---------- 封面 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush, 0, 0, 1080, 1440)
Draw-TextAt $g '超能爆发特效' 540 150 'Microsoft YaHei UI' 104 $white $true
Draw-TextAt $g '三种能量形态 · 一键把照片变成大片' 540 282 'Microsoft YaHei UI' 40 $muted $false
Draw-TextAt $g '能量在身后迸发 · 人物清晰不被挡' 540 344 'Microsoft YaHei UI' 40 $muted $false
$goldBrush = New-Object System.Drawing.SolidBrush($gold)
$g.FillRectangle($goldBrush, 460, 408, 160, 10)

$pw = 330
$ph = 440
$gap = 20
$totalW = $pw * 3 + $gap * 2
$sx = [int]((1080 - $totalW) / 2)
$sy = 470
for ($i = 0; $i -lt 3; $i++) {
  $x = $sx + $i * ($pw + $gap)
  Draw-FitImage $g $shots[$i].path $x $sy $pw $ph $frame
  Draw-TextAt $g $shots[$i].label ($x + [int]($pw / 2)) ($sy + $ph + 56) 'Microsoft YaHei UI' 40 $white $true
}
Draw-TextAt $g '照片只在本机处理 · 不上传' 540 1380 'Microsoft YaHei UI' 34 $muted $false
$coverPath = Join-Path $out 'store\cover.png'
$bmp.Save($coverPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush.Dispose(); $goldBrush.Dispose()
"cover -> $coverPath"

# 笔记配图 1 与封面一致
Copy-Item -LiteralPath $coverPath -Destination (Join-Path $out 'note\note-01-cover.png') -Force

# ---------- 笔记配图 2：三种形态对比 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush2 = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush2, 0, 0, 1080, 1440)
Draw-TextAt $g '同一张照片 · 三种能量形态' 540 130 'Microsoft YaHei UI' 66 $white $true
$pw2 = 330
$ph2 = 440
$gap2 = 20
$totalW2 = $pw2 * 3 + $gap2 * 2
$sx2 = [int]((1080 - $totalW2) / 2)
$sy2 = 260
for ($i = 0; $i -lt 3; $i++) {
  $x = $sx2 + $i * ($pw2 + $gap2)
  Draw-FitImage $g $shots[$i].path $x $sy2 $pw2 $ph2 $frame
  Draw-TextAt $g $shots[$i].label ($x + [int]($pw2 / 2)) ($sy2 + $ph2 + 60) 'Microsoft YaHei UI' 44 $white $true
}
Draw-TextAt $g '纯色背景的照片会自动抠出人物' 540 960 'Microsoft YaHei UI' 40 $muted $false
Draw-TextAt $g '能量从身后迸发，脸和衣服都清晰' 540 1030 'Microsoft YaHei UI' 40 $muted $false
Draw-TextAt $g '强度、缩放、字幕都能调' 540 1100 'Microsoft YaHei UI' 40 $muted $false
Draw-TextAt $g '照片只在本机处理 · 不上传' 540 1380 'Microsoft YaHei UI' 34 $muted $false
$note2 = Join-Path $out 'note\note-02-modes.png'
$bmp.Save($note2, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush2.Dispose()
"note2 -> $note2"

# ---------- 笔记配图 3：界面实拍 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush3 = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush3, 0, 0, 1080, 1440)
Draw-TextAt $g '打开就能用 · 全程本机处理' 540 110 'Microsoft YaHei UI' 62 $white $true
$ui = Join-Path $dir 'asset-ui-nova.png'
$uiImg = [System.Drawing.Image]::FromFile($ui)
$uiW = 600
$uiH = [int]([math]::Round($uiW * $uiImg.Height / $uiImg.Width))
if ($uiH -gt 1000) { $uiH = 1000; $uiW = [int]([math]::Round($uiH * $uiImg.Width / $uiImg.Height)) }
Draw-FitImage $g $ui ([int]((1080 - $uiW) / 2)) 240 $uiW $uiH $frame
$uiImg.Dispose()
Draw-TextAt $g '选照片 · 选形态 · 调强度 · 存相册' 540 1400 'Microsoft YaHei UI' 36 $muted $false
$note3 = Join-Path $out 'note\note-03-ui.png'
$bmp.Save($note3, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush3.Dispose()
"note3 -> $note3"
