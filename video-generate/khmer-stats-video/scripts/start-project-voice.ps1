$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$profilePath = Join-Path $projectRoot 'private/voice/profile.json'
$voiceProfile = Get-Content -LiteralPath $profilePath -Raw | ConvertFrom-Json
$runtimePath = Join-Path $projectRoot $voiceProfile.runtime
$basePath = Join-Path $projectRoot $voiceProfile.models.baseLM
$acousticPath = Join-Path $projectRoot $voiceProfile.models.acoustic
foreach ($assetPath in @($runtimePath, $basePath, $acousticPath)) {
    if (-not (Test-Path -LiteralPath $assetPath)) { throw "Missing local voice asset: $assetPath" }
}
# Foreground local process; stop with Ctrl+C after generation to free RAM.
& $runtimePath --voxcpm2-base-lm $basePath --voxcpm2-acoustic $acousticPath --voxcpm2-n-gpu-layers 0 --host 127.0.0.1 --port 8766 --threads 4 --threads-http 2
exit $LASTEXITCODE
