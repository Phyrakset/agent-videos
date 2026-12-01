param(
    [Parameter(Mandatory)][ValidatePattern('^lesson-[a-z0-9-]+$')][string]$Lesson,
    [Parameter(Mandatory)][ValidatePattern('^Lesson[A-Za-z0-9]+$')][string]$Composition,
    [switch]$VerifyExisting
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Join-Path $PSScriptRoot '../..')
$out = "out/$Lesson"
$timelineFile = "src/videos/$Lesson/timeline.json"
$timeline = Get-Content -LiteralPath $timelineFile -Raw -Encoding UTF8 | ConvertFrom-Json
if (-not ($timeline.items | Where-Object kind -eq 'say')) {
    throw 'Assemble and review the measured narration before exporting.'
}

$env:ENTRY = "src/index-$Lesson.ts"
$env:CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
$tempRoot = New-Item -ItemType Directory -Force 'build/lesson-render-temp'
$env:TEMP = $tempRoot.FullName
$env:TMP = $tempRoot.FullName
$ffmpegDir = (Resolve-Path 'node_modules/@remotion/compositor-win32-x64-msvc').Path
$env:PATH = "$ffmpegDir;$env:PATH"
$env:OPENBLAS_NUM_THREADS = '1'

function Invoke-Checked {
    param([string]$Program, [string[]]$Arguments)
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program exited with code $LASTEXITCODE" }
}

$final = "$out/$Lesson-final.mp4"
$preview = "$out/$Lesson-preview.mp4"
if (-not $VerifyExisting) {
    if ((Test-Path -LiteralPath $final) -or (Test-Path -LiteralPath $preview)) {
        throw 'An MP4 already exists for this lesson. Review or recover that export before rerendering.'
    }

    Invoke-Checked node @('scripts/video-method/render-lesson-segments.mjs', $Composition, $Lesson)
    Invoke-Checked ffmpeg @('-y', '-v', 'error', '-r', '30', '-i', "$out/video-only.mp4", '-i', "$out/mix.wav",
    '-map', '0:v', '-map', '1:a', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-r', '30', '-fps_mode', 'cfr', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-color_range', 'tv', '-colorspace', 'bt709',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-movflags', '+faststart', $final)
    Invoke-Checked ffmpeg @('-y', '-v', 'error', '-i', $final, '-vf', 'scale=540:960',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '24', '-color_range', 'tv', '-colorspace', 'bt709',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', '-movflags', '+faststart', $preview)
}

Copy-Item -LiteralPath "public/audio/$Lesson/narration.wav" -Destination "$out/narration.wav"
Copy-Item -LiteralPath $timelineFile -Destination "$out/$Lesson-timeline.json"
Invoke-Checked python @('-X', 'utf8', 'scripts/comparison-editions/sync_generic.py', $Lesson)
Invoke-Checked python @('-X', 'utf8', 'scripts/comparison-editions/effects_generic.py', $Lesson)

$exports = foreach ($file in @($final, $preview)) {
    $probe = Invoke-Checked ffprobe @('-v', 'error', '-count_frames', '-show_streams', '-of', 'json', $file)
    $streams = ($probe -join "`n" | ConvertFrom-Json).streams
    $video = $streams | Where-Object codec_type -eq 'video'
    $audio = $streams | Where-Object codec_type -eq 'audio'
    $width = if ($file -eq $final) { 1080 } else { 540 }
    if ($video.nb_read_frames -ne $timeline.durationInFrames -or $video.codec_name -ne 'h264' -or
        $video.width -ne $width -or $video.height -ne ($width * 16 / 9) -or $video.avg_frame_rate -ne '30/1' -or
        $video.pix_fmt -ne 'yuv420p' -or $video.color_range -ne 'tv' -or $video.color_space -ne 'bt709' -or
        $audio.codec_name -ne 'aac' -or $audio.sample_rate -ne '48000') {
        throw "Export format or decoded frame count mismatch for $file"
    }
    [ordered]@{ path = $file; frames = [int]$video.nb_read_frames; width = $video.width; height = $video.height
        durationSeconds = [double]$video.duration; sha256 = (Get-FileHash -LiteralPath $file).Hash.ToLowerInvariant() }
}
$sync = Get-Content -LiteralPath "$out/$Lesson-sync.json" -Raw | ConvertFrom-Json
$anchors = @($sync.PSObject.Properties | ForEach-Object { $_.Value.anchors })
if ($anchors.Count -ne 6 -or @($anchors | Where-Object { [math]::Abs($_.offsetMs) -gt (1000 / 30) -or $_.correlation -lt 0.9 }).Count) {
    throw 'Audio alignment exceeds one frame or a correlation anchor is unreliable.'
}
[ordered]@{
    exports = @($exports)
    video = 'H.264 yuv420p limited-range BT.709, 30 FPS'
    audio = 'AAC 48 kHz, encoded once from PCM'
    maxAbsoluteSyncMs = ($anchors | ForEach-Object { [math]::Abs($_.offsetMs) } | Measure-Object -Maximum).Maximum
    encodedEffectsSheet = "$Lesson-encoded-effects-review.jpg"
    notCompleted = @('Visual review of encoded effects sheet', 'Human Khmer pronunciation review', 'Physical phone playback test', 'Independent print PDF re-read')
} | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath "$out/$Lesson-validation.json" -Encoding utf8NoBOM
