param(
  [Parameter(Mandatory=$true)][string]$Src,
  [Parameter(Mandatory=$true)][string]$Out,
  [int]$X = 0, [int]$Y = 0, [int]$W = 0, [int]$H = 0,
  [Parameter(Mandatory=$true)][string]$Title,
  [Parameter(Mandatory=$true)][string]$Sub,
  [Parameter(Mandatory=$true)][string]$Tag,
  [int]$OutW = 900, [int]$OutH = 1200
)
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($Src)
if ($W -le 0) { $W = $img.Width; $H = $img.Height }
$bmp = New-Object System.Drawing.Bitmap($OutW, $OutH)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = 'HighQualityBicubic'
$g.PixelOffsetMode = 'HighQuality'
$g.SmoothingMode = 'HighQuality'
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $OutW, $OutH)), (New-Object System.Drawing.Rectangle($X, $Y, $W, $H)), 'Pixel')

# 顶部渐变压暗（分层半透明矩形叠加），保证标题可读
for ($i = 0; $i -lt 28; $i++) {
  $a = [int](150 * (1 - $i / 28.0))
  $band = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($a, 8, 18, 32))
  $g.FillRectangle($band, 0, ($i * 15), $OutW, 15)
  $band.Dispose()
}

$fontBig = New-Object System.Drawing.Font('Microsoft YaHei', 62, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font('Microsoft YaHei', 34, [System.Drawing.FontStyle]::Bold)
$fontTag = New-Object System.Drawing.Font('Microsoft YaHei', 21, [System.Drawing.FontStyle]::Bold)
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$shadow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(200, 0, 0, 0))
$gold = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 255, 196, 92))
$dark = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 42, 28, 5))

$fmt = New-Object System.Drawing.StringFormat
$fmt.Alignment = 'Center'
$fmt.LineAlignment = 'Center'

function Draw-Centered($text, $font, $brush, $y, $shadowPass) {
  $r = [System.Drawing.RectangleF]::new([single]0, [single]$y, [single]$OutW, [single]110)
  if ($shadowPass) { $g.DrawString($text, $font, $shadow, [System.Drawing.RectangleF]::new([single]3, [single]($y + 4), [single]$OutW, [single]110), $fmt) }
  else { $g.DrawString($text, $font, $brush, $r, $fmt) }
}

Draw-Centered $Title $fontBig $white 50 $true
Draw-Centered $Title $fontBig $white 50 $false
Draw-Centered $Sub $fontSub $white 140 $true
Draw-Centered $Sub $fontSub $white 140 $false

# 标签胶囊
$tagSize = $g.MeasureString($Tag, $fontTag)
$tw = [int][Math]::Round($tagSize.Width) + 44
$th = 46
$tx = [int][Math]::Round(($OutW - $tw) / 2)
$ty = 262
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$rad = 23
$path.AddArc($tx, $ty, $rad * 2, $rad * 2, 180, 90)
$path.AddArc(($tx + $tw - $rad * 2), $ty, $rad * 2, $rad * 2, 270, 90)
$path.AddArc(($tx + $tw - $rad * 2), ($ty + $th - $rad * 2), $rad * 2, $rad * 2, 0, 90)
$path.AddArc($tx, ($ty + $th - $rad * 2), $rad * 2, $rad * 2, 90, 90)
$path.CloseFigure()
$g.FillPath($gold, $path)
$g.DrawString($Tag, $fontTag, $dark, [System.Drawing.RectangleF]::new([single]$tx, [single]($ty + 7), [single]$tw, [single]$th), $fmt)
$path.Dispose()

$g.Dispose()
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/png' }
$bmp.Save($Out, $codec, $null)
$bmp.Dispose()
$img.Dispose()
"saved $Out"
