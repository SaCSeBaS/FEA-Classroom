# Renders the PWA icon set from the same mark as public/favicon.svg.
#
# Uses System.Drawing rather than an npm image dependency so the icons can be
# regenerated on any Windows box with no install step. Re-run after changing the
# mark:  powershell -ExecutionPolicy Bypass -File scripts/make-icons.ps1

Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot '..\public\icons'
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Force $outDir | Out-Null }

$bgColor     = [System.Drawing.ColorTranslator]::FromHtml('#0f172a')
$edgeColor   = [System.Drawing.ColorTranslator]::FromHtml('#22d3ee')
$nodeColor   = [System.Drawing.ColorTranslator]::FromHtml('#67e8f9')
$fillColor   = [System.Drawing.Color]::FromArgb(42, 34, 211, 238)

function New-Icon {
    param(
        [int]$Size,
        [string]$Path,
        # Maskable icons are full-bleed with the glyph inside the 80% safe zone.
        [bool]$Maskable = $false
    )

    $bmp = New-Object System.Drawing.Bitmap $Size, $Size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    $bgBrush = New-Object System.Drawing.SolidBrush $bgColor

    if ($Maskable) {
        $g.FillRectangle($bgBrush, 0, 0, $Size, $Size)
    } else {
        # Rounded square, radius 22% of the side.
        # NB: not named $path — PowerShell variables are case-insensitive and
        # that would clobber the $Path parameter.
        $r = [int]($Size * 0.22)
        $rounded = New-Object System.Drawing.Drawing2D.GraphicsPath
        $d = $r * 2
        $rounded.AddArc(0, 0, $d, $d, 180, 90)
        $rounded.AddArc($Size - $d, 0, $d, $d, 270, 90)
        $rounded.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
        $rounded.AddArc(0, $Size - $d, $d, $d, 90, 90)
        $rounded.CloseFigure()
        $g.FillPath($bgBrush, $rounded)
        $rounded.Dispose()
    }

    # Glyph geometry, in a unit box, then mapped into the icon.
    $glyph = if ($Maskable) { 0.52 } else { 0.66 }
    $span  = $Size * $glyph
    $ox    = ($Size - $span) / 2
    $oy    = ($Size - $span) / 2 + $Size * 0.015

    function P([double]$ux, [double]$uy) {
        New-Object System.Drawing.PointF(($ox + $ux * $span), ($oy + $uy * $span))
    }

    $A  = P 0.50 0.00   # apex
    $B  = P 0.00 0.94   # bottom-left
    $C  = P 1.00 0.94   # bottom-right
    $AB = P 0.25 0.47   # midpoints -> the four sub-elements
    $AC = P 0.75 0.47
    $BC = P 0.50 0.94

    $edgeW = [single]($Size * 0.036)
    $subW  = [single]($Size * 0.024)

    $edgePen = New-Object System.Drawing.Pen $edgeColor, $edgeW
    $edgePen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
    $edgePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $edgePen.EndCap   = [System.Drawing.Drawing2D.LineCap]::Round

    $subPen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(190, $edgeColor)), $subW
    $subPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $subPen.EndCap   = [System.Drawing.Drawing2D.LineCap]::Round

    # Shade the central element so the subdivision reads at small sizes.
    $fillBrush = New-Object System.Drawing.SolidBrush $fillColor
    $g.FillPolygon($fillBrush, @($AB, $AC, $BC))

    $g.DrawLine($subPen, $AB, $AC)
    $g.DrawLine($subPen, $AB, $BC)
    $g.DrawLine($subPen, $AC, $BC)
    $g.DrawPolygon($edgePen, @($A, $B, $C))

    $nodeBrush = New-Object System.Drawing.SolidBrush $nodeColor
    $rBig   = [single]($Size * 0.044)
    $rSmall = [single]($Size * 0.034)
    foreach ($pt in @(@($A, $rBig), @($B, $rBig), @($C, $rBig), @($AB, $rSmall), @($AC, $rSmall), @($BC, $rSmall))) {
        $p = $pt[0]; $rr = $pt[1]
        $g.FillEllipse($nodeBrush, ($p.X - $rr), ($p.Y - $rr), ($rr * 2), ($rr * 2))
    }

    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)

    $g.Dispose(); $bmp.Dispose()
    $bgBrush.Dispose(); $edgePen.Dispose(); $subPen.Dispose()
    $fillBrush.Dispose(); $nodeBrush.Dispose()
    Write-Output "wrote $Path"
}

New-Icon -Size 192 -Path (Join-Path $outDir 'icon-192.png')
New-Icon -Size 512 -Path (Join-Path $outDir 'icon-512.png')
New-Icon -Size 512 -Path (Join-Path $outDir 'icon-512-maskable.png') -Maskable $true
New-Icon -Size 180 -Path (Join-Path $outDir 'apple-touch-icon.png')
