# Run before committing stylesheet changes: powershell -File tools/update-stylesheet.ps1
$ErrorActionPreference = 'Stop'
$siteRoot = Split-Path $PSScriptRoot -Parent
$version = (Get-FileHash -LiteralPath (Join-Path $siteRoot 'css/design.css') -Algorithm SHA256).Hash.Substring(0,12).ToLowerInvariant()
foreach ($file in @('index.htm','research.htm','teaching.htm','news.htm')) {
    $path = Join-Path $siteRoot $file
    $text = [IO.File]::ReadAllText($path)
    $updated = [regex]::Replace($text, 'css/design\.css(?:\?v=[a-zA-Z0-9-]+)?', "css/design.css?v=$version")
    if ($updated -ne $text) { [IO.File]::WriteAllText($path, $updated, [Text.UTF8Encoding]::new($false)) }
}
Write-Output "Stylesheet version: $version"
