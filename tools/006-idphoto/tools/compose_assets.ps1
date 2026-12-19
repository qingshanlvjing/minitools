# 组装「证件照换底色」封面与笔记配图（1080×1440）
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$dir = 'D:\Data\TeleAgent的工作空间\.temp\idphoto-assets'
$out = 'D:\Data\TeleAgent的工作空间\xhs-minitool\tools\006-idphoto'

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

$dark = [System.Drawing.Color]::FromArgb(20, 21, 26)
$muted = [System.Drawing.Color]::FromArgb(154, 160, 170)
$accent = [System.Drawing.Color]::FromArgb(255, 36, 66)
$white = [System.Drawing.Color]::White
$frame = [System.Drawing.Color]::FromArgb(60, 66, 74)

$photos = @(
  @{ path = Join-Path $dir 'photo-white.jpg'; label = '白底' },
  @{ path = Join-Path $dir 'photo-blue.jpg'; label = '蓝底' },
  @{ path = Join-Path $dir 'photo-red.jpg'; label = '红底' }
)

# ---------- 封面 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush, 0, 0, 1080, 1440)
Draw-TextAt $g '证件照换底色' 540 150 'Microsoft YaHei UI' 104 $white $true
Draw-TextAt $g '一寸 · 二寸 · 签证 标准尺寸' 540 282 'Microsoft YaHei UI' 40 $muted $false
Draw-TextAt $g '白底 蓝底 红底 灰底 一键换' 540 344 'Microsoft YaHei UI' 40 $muted $false
$accentBrush = New-Object System.Drawing.SolidBrush($accent)
$g.FillRectangle($accentBrush, 460, 408, 160, 10)

$ph = 470
$pw = [int]([math]::Round($ph * 295 / 413))
$gap = 20
$totalW = $pw * 3 + $gap * 2
$sx = [int]((1080 - $totalW) / 2)
$sy = 490
for ($i = 0; $i -lt 3; $i++) {
  $x = $sx + $i * ($pw + $gap)
  Draw-FitImage $g $photos[$i].path $x $sy $pw $ph $frame
  Draw-TextAt $g $photos[$i].label ($x + [int]($pw / 2)) ($sy + $ph + 56) 'Microsoft YaHei UI' 40 $white $true
}
Draw-TextAt $g '照片只在本机处理 · 不上传' 540 1380 'Microsoft YaHei UI' 34 $muted $false
$coverPath = Join-Path $out 'store\cover.png'
$bmp.Save($coverPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush.Dispose(); $accentBrush.Dispose()
"cover -> $coverPath"

# ---------- 笔记配图2：三色底对比 ----------
$bmp, $g = New-Canvas 1080 1440
$bgBrush2 = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush2, 0, 0, 1080, 1440)
Draw-TextAt $g '同一张照片 · 三种底色' 540 130 'Microsoft YaHei UI' 66 $white $true
$pw2 = 330
$ph2 = [int]([math]::Round($pw2 * 413 / 295))
$gap2 = 22
$totalW2 = $pw2 * 3 + $gap2 * 2
$sx2 = [int]((1080 - $totalW2) / 2)
$sy2 = 300
for ($i = 0; $i -lt 3; $i++) {
  $x = $sx2 + $i * ($pw2 + $gap2)
  Draw-FitImage $g $photos[$i].path $x $sy2 $pw2 $ph2 $frame
  Draw-TextAt $g $photos[$i].label ($x + [int]($pw2 / 2)) ($sy2 + $ph2 + 70) 'Microsoft YaHei UI' 46 $white $true
}
Draw-TextAt $g '换底色时边缘自动羽化，头发丝也保留' 540 1180 'Microsoft YaHei UI' 38 $muted $false
Draw-TextAt $g '拖动对齐参考线，构图更快' 540 1260 'Microsoft YaHei UI' 38 $muted $false
Draw-TextAt $g '照片只在本机处理 · 不上传' 540 1380 'Microsoft YaHei UI' 34 $muted $false
$notePath = Join-Path $out 'note\note-02-colors.png'
$bmp.Save($notePath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush2.Dispose()
"note2 -> $notePath"

# ---------- 笔记配图3：界面实拍 ----------
$ui = Join-Path 'D:\Data\TeleAgent的工作空间' 'note-ui-blue.png'
$bmp, $g = New-Canvas 1080 1440
$bgBrush3 = New-Object System.Drawing.SolidBrush($dark)
$g.FillRectangle($bgBrush3, 0, 0, 1080, 1440)
Draw-TextAt $g '打开就能用 · 全程本机处理' 540 110 'Microsoft YaHei UI' 62 $white $true
$uiImg = [System.Drawing.Image]::FromFile($ui)
$uiW = 620
$uiH = [int]([math]::Round($uiW * $uiImg.Height / $uiImg.Width))
if ($uiH -gt 1000) { $uiH = 1000; $uiW = [int]([math]::Round($uiH * $uiImg.Width / $uiImg.Height)) }
Draw-FitImage $g $ui ([int]((1080 - $uiW) / 2)) 250 $uiW $uiH $frame
$uiImg.Dispose()
Draw-TextAt $g '标准尺寸 + 缩放对齐 + 修边笔刷' 540 1400 'Microsoft YaHei UI' 36 $muted $false
$note3Path = Join-Path $out 'note\note-03-ui.png'
$bmp.Save($note3Path, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose(); $g.Dispose(); $bgBrush3.Dispose()
"note3 -> $note3Path"
