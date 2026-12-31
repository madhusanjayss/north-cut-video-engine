param([string]$Blender="C:\Program Files\Blender Foundation\Blender 5.3\blender.exe")
$ErrorActionPreference="Stop"
Set-Location $PSScriptRoot
function Invoke-CheckedStep {
    param([string]$Program, [string[]]$Arguments)
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program failed with exit code $LASTEXITCODE" }
}
if (!(Test-Path -LiteralPath $Blender)) { throw "Supply -Blender with the full path to blender.exe" }
foreach ($tool in 'git','ffmpeg','ffprobe','py') { Get-Command $tool -ErrorAction Stop | Out-Null }
Invoke-CheckedStep git @('lfs','install','--local')
Invoke-CheckedStep git @('lfs','pull')
Invoke-CheckedStep py @('-3.12','verify_media.py')
Invoke-CheckedStep py @('-3.12','-m','venv','.venv')
$python=Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
Invoke-CheckedStep $python @('-m','pip','install','-r','north-cut/Engine8/requirements.txt')
Invoke-CheckedStep $python @('north-cut/Engine8/build.py','still','--quality','draft','--frame','28708','--blender',$Blender)
