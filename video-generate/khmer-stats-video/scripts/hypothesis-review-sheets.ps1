$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot = Split-Path -Parent $PSScriptRoot
$outputFolder = Join-Path $projectRoot 'out/hypothesis-testing-p-values'
$narration = Get-Content -LiteralPath (Join-Path $projectRoot 'src/videos/hypothesis-testing-p-values/narration.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$selectedFrames = @()
foreach ($segment in $narration.segments) {
    $longestIndex = 0
    for ($cueIndex = 1; $cueIndex -lt $segment.cues.Count; $cueIndex++) {
        if ($segment.cues[$cueIndex].text.Length -gt $segment.cues[$longestIndex].text.Length) { $longestIndex = $cueIndex }
    }
    $selectedFrames += Join-Path $outputFolder ("stills/{0}-{1:00}.png" -f $segment.id,($longestIndex+1))
}
for ($sheetIndex = 0; $sheetIndex -lt ([math]::Ceiling($selectedFrames.Count / 8)); $sheetIndex++) {
    $bitmap = New-Object System.Drawing.Bitmap 1440,1280
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    try {
        for ($tileIndex = 0; $tileIndex -lt 8; $tileIndex++) {
            if (($sheetIndex * 8 + $tileIndex) -ge $selectedFrames.Count) { break }
            $source = [System.Drawing.Image]::FromFile($selectedFrames[$sheetIndex * 8 + $tileIndex])
            try { $graphics.DrawImage($source, [int](($tileIndex % 4) * 360), [int]([math]::Floor($tileIndex / 4) * 640), 360,640) }
            finally { $source.Dispose() }
        }
        $target = Join-Path $outputFolder "contact-sheet-$($sheetIndex + 1).jpg"
        $bitmap.Save($target, [System.Drawing.Imaging.ImageFormat]::Jpeg)
        Write-Output $target
    } finally { $graphics.Dispose(); $bitmap.Dispose() }
}
