<#
  .\cv\build-cv.ps1          Biên dịch cv-vi.tex và cv-en.tex -> files\resume-vi.pdf, files\resume-en.pdf, files\resume.pdf
  .\cv\build-cv.ps1 -Clean   Xoá file tạm trong cv\build\
#>
param([switch]$Clean)
$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot

if (-not (Get-Command latexmk -ErrorAction SilentlyContinue)) {
  throw 'Không thấy latexmk. Cài MiKTeX và Strawberry Perl, rồi mở lại terminal.'
}

if ($Clean) {
  latexmk -C cv-vi.tex cv-en.tex
  exit $LASTEXITCODE
}

$filesDir = Resolve-Path (Join-Path $PSScriptRoot '..\files') -ErrorAction SilentlyContinue
if (-not $filesDir) {
  New-Item -ItemType Directory -Force -Path (Join-Path $PSScriptRoot '..\files') | Out-Null
  $filesDir = Resolve-Path (Join-Path $PSScriptRoot '..\files')
}

$targets = @(
  @{ Tex = 'cv-vi.tex'; Base = 'cv-vi'; Out = 'resume-vi.pdf' },
  @{ Tex = 'cv-en.tex'; Base = 'cv-en'; Out = 'resume-en.pdf' }
)

foreach ($t in $targets) {
  Write-Host "Đang biên dịch $($t.Tex)..." -ForegroundColor Cyan
  latexmk -xelatex -silent $t.Tex
  $code = $LASTEXITCODE
  $log = Join-Path $PSScriptRoot ("build\$($t.Base).log")
  if (Test-Path $log) {
    $issues = Select-String -Path $log -Pattern '^\S+\.tex:\d+:|^! |undefined|Missing character|There were|Overfull \\hbox|Underfull \\hbox|Overfull \\vbox' |
      Select-Object -First 30
    if ($issues) {
      Write-Host "Cảnh báo/Lỗi trong $($t.Base).log:" -ForegroundColor Yellow
      $issues | ForEach-Object { Write-Host "  $($_.Line)" -ForegroundColor Yellow }
    }
  }
  if ($code -ne 0) {
    Write-Host "Build lỗi cho $($t.Tex) (exit $code), xem cv\build\$($t.Base).log" -ForegroundColor Red
    exit $code
  }
  $builtPdf = Join-Path $PSScriptRoot ("build\$($t.Base).pdf")
  $destPdf = Join-Path $filesDir $t.Out
  Copy-Item -Force $builtPdf $destPdf
  Write-Host "OK: $destPdf" -ForegroundColor Green
}

$viPdf = Join-Path $filesDir 'resume-vi.pdf'
$defaultPdf = Join-Path $filesDir 'resume.pdf'
Copy-Item -Force $viPdf $defaultPdf
Write-Host "OK (đồng bộ bản mặc định): $defaultPdf" -ForegroundColor Green