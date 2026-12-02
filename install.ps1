# ============================================================================
# Kanagawa Theme installer for Antigravity 2.x (Windows) - v2.5.0
# Bộ cài đặt Kanagawa Theme cho Antigravity 2.x (Windows) - v2.5.0
# ============================================================================
param(
    [switch]$KillRunning,
    [string]$Theme = "kanagawa"
)
$ErrorActionPreference = 'Stop'

$ThemeName = 'kanagawa-theme'
$AppDir    = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity'
$Resources = Join-Path $AppDir 'resources'
$Asar      = Join-Path $Resources 'app.asar'
$Backup    = Join-Path $Resources 'app.asar.pixel-backup'
$Injector  = Join-Path $PSScriptRoot 'patch\pixelTheme.js'
$ThemeSrc  = Join-Path $PSScriptRoot $ThemeName
$RunId     = [guid]::NewGuid().ToString('N').Substring(0, 8)
$Work      = Join-Path $env:TEMP ('kanagawa-theme-' + $RunId)
$NewAsar   = Join-Path $env:TEMP ('kanagawa-asar-new-' + $RunId + '.asar')

function Write-Step($msg) { Write-Host "[kanagawa] $msg" -ForegroundColor Cyan }
function Fail($msg) { Write-Host "[kanagawa] ERROR / LOI: $msg" -ForegroundColor Red; exit 1 }

if (-not (Test-Path $Asar))     { Fail "app.asar not found at $Asar / Khong tim thay app.asar." }
if (-not (Test-Path $Injector)) { Fail "patch\pixelTheme.js not found / Khong tim thay patch\pixelTheme.js." }
if (-not (Test-Path $ThemeSrc)) { Fail "$ThemeName folder not found / Khong tim thay thu muc $ThemeName." }

function Test-AsarHeaderValid($path, [bool]$RequireUnpacked = $false) {
    if (-not (Test-Path $path)) { return $false }
    try {
        $fs = [System.IO.File]::OpenRead($path)
        try {
            if ($fs.Length -lt 20) { return $false }
            $br = New-Object System.IO.BinaryReader($fs)
            $magic = $br.ReadUInt32()
            $hTot  = $br.ReadUInt32()
            $hPay  = $br.ReadUInt32()
            $jLen  = $br.ReadUInt32()
            if ($magic -ne 4 -or $jLen -eq 0 -or $jLen -gt 20971520) { return $false }
            $jb = $br.ReadBytes([int]$jLen)
            if ($jb.Length -ne [int]$jLen) { return $false }
            # Chromium Pickle string length must NOT include trailing null padding bytes
            if ($jb[$jb.Length - 1] -eq 0) { return $false }
            # Verify 4-byte aligned pickle sizes: hPay = padded(jLen) + 4, hTot = hPay + 4
            $pad = (4 - ($jLen % 4)) % 4
            if ($hPay -ne ($jLen + $pad + 4) -or $hTot -ne ($hPay + 4)) { return $false }
            $jsonStr = [System.Text.Encoding]::UTF8.GetString($jb)
            $unpackedDir = Join-Path (Split-Path $path -Parent) 'app.asar.unpacked'
            if (($RequireUnpacked -or (Test-Path $unpackedDir)) -and (-not $jsonStr.Contains('"unpacked":true'))) {
                return $false
            }
            return $true
        }
        finally {
            $fs.Close()
        }
    }
    catch {
        return $false
    }
}

# --- 1. Ensure Antigravity is closed before touching app.asar ---
$procs = @(Get-Process -Name 'Antigravity', 'language_server*' -ErrorAction SilentlyContinue)
if ($procs.Count -gt 0) {
    if ($KillRunning) {
        Write-Step "Stopping running Antigravity / Dang dong Antigravity..."
        $procs | Stop-Process -Force -Confirm:$false -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 2
    }
    else {
        Fail "Antigravity is running (check system tray). Close it or run: .\install.ps1 -KillRunning | Antigravity dang chay, hay dong han hoac chay: .\install.ps1 -KillRunning"
    }
}

# --- 1b. Self-heal app.asar from app.asar.pixel-backup if current app.asar header is invalid ---
if (-not (Test-AsarHeaderValid $Asar)) {
    if ((Test-Path $Backup) -and (Test-AsarHeaderValid $Backup)) {
        Write-Step "Restoring clean app.asar from app.asar.pixel-backup before patching / Dang phuc hoi app.asar goc tu backup..."
        Copy-Item $Backup $Asar -Force
    }
    else {
        Fail "Current app.asar header is corrupted and no valid backup exists. Please reinstall Antigravity."
    }
}

function Extract-AsarArchive($src, $dst) {
    $nodeAsar = Join-Path $PSScriptRoot 'scripts\asar.js'
    if ((Test-Path $nodeAsar) -and (Get-Command 'node' -ErrorAction SilentlyContinue)) {
        Write-Step "Extracting via Node.js asar helper..."
        node "$nodeAsar" extract "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $pyScript = Join-Path $PSScriptRoot 'scripts\asar.py'
    if ((Test-Path $pyScript) -and (Get-Command 'python' -ErrorAction SilentlyContinue)) {
        Write-Step "Extracting via Python asar tool..."
        python "$pyScript" extract "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $localAsar = Join-Path $PSScriptRoot 'node_modules\.bin\asar.cmd'
    if (Test-Path $localAsar) {
        Write-Step "Extracting via local @electron/asar..."
        & $localAsar extract "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    if (Get-Command 'npx' -ErrorAction SilentlyContinue) {
        Write-Step "Extracting via npx @electron/asar..."
        npx --yes @electron/asar extract "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $bunPath = Join-Path $env:USERPROFILE '.bun\bin\bun.exe'
    if (Test-Path $bunPath) {
        Write-Step "Extracting via Bun @electron/asar..."
        $env:BUN_TMPDIR = $env:TEMP
        & $bunPath x @electron/asar extract "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    Fail "Cannot extract asar (please ensure Node.js, Bun or Python is installed)."
}

function Pack-AsarArchive($src, $dst) {
    $nodeAsar = Join-Path $PSScriptRoot 'scripts\asar.js'
    if ((Test-Path $nodeAsar) -and (Get-Command 'node' -ErrorAction SilentlyContinue)) {
        Write-Step "Repacking via Node.js asar helper..."
        node "$nodeAsar" pack "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $pyScript = Join-Path $PSScriptRoot 'scripts\asar.py'
    if ((Test-Path $pyScript) -and (Get-Command 'python' -ErrorAction SilentlyContinue)) {
        Write-Step "Repacking via Python asar tool..."
        python "$pyScript" pack "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $localAsar = Join-Path $PSScriptRoot 'node_modules\.bin\asar.cmd'
    if (Test-Path $localAsar) {
        Write-Step "Repacking via local @electron/asar..."
        & $localAsar pack "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    if (Get-Command 'npx' -ErrorAction SilentlyContinue) {
        Write-Step "Repacking via npx @electron/asar..."
        npx --yes @electron/asar pack "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    $bunPath = Join-Path $env:USERPROFILE '.bun\bin\bun.exe'
    if (Test-Path $bunPath) {
        Write-Step "Repacking via Bun @electron/asar..."
        $env:BUN_TMPDIR = $env:TEMP
        & $bunPath x @electron/asar pack "$src" "$dst"
        if ($LASTEXITCODE -eq 0) { return }
    }
    Fail "Cannot pack asar (please ensure Node.js, Bun or Python is installed)."
}

try {
    # --- 2. Extract and patch app.asar if needed ---
    Write-Step "Extracting app.asar / Dang giai nen app.asar..."
    Extract-AsarArchive $Asar $Work

    $UtilsPath = Join-Path $Work 'dist\utils.js'
    if (-not (Test-Path $UtilsPath)) { Fail "dist/utils.js not found inside app.asar / Khong tim thay dist/utils.js." }
    $Utils = [System.IO.File]::ReadAllText($UtilsPath)

    $PackedInjector = Join-Path $Work 'dist\pixelTheme.js'
    $AlreadyPatched = $Utils.Contains('pixelTheme')
    $NeedsRepack = $false

    if ($AlreadyPatched) {
        $packedHash = if (Test-Path $PackedInjector) { (Get-FileHash $PackedInjector).Hash } else { '' }
        if ($packedHash -ne (Get-FileHash $Injector).Hash) {
            Write-Step "Updating injector inside app.asar / Dang cap nhat injector trong app.asar..."
            Copy-Item $Injector $PackedInjector -Force
            $NeedsRepack = $true
        }
        else {
            Write-Step "app.asar up to date - refreshing theme assets / app.asar da moi nhat, chi dong bo theme..."
        }
    }
    else {
        $A1 = 'const loadingOverlay_1 = require("./loadingOverlay");'
        $A2 = '(0, loadingOverlay_1.attachLoadingOverlay)('

        # Ho tro ca Antigravity v44.9.1+ (loadHubWindowUrl) va cac ban cu (win.loadURL)
        $A3_candidates = @(
            'void loadHubWindowUrl(win, url, { skipBootstrapMint });',
            'void loadHubWindowUrl(win, url',
            'void win.loadURL(url);'
        )
        $A3 = $null
        foreach ($cand in $A3_candidates) {
            if ($Utils.Contains($cand)) {
                $A3 = $cand
                break
            }
        }
        if (-not $A3) {
            Fail "Patch anchor not found in utils.js (loadURL / loadHubWindowUrl)."
        }

        $A4 = "const backgroundColor = isLight ? '#FAFAFA' : '#131313';"
        $A5 = "const foregroundColor = isLight ? '#383A42' : '#FAFAFA';"
        $A6 = 'titleBarOverlay: isMacOS()'

        foreach ($a in @($A1, $A2, $A4, $A5, $A6)) {
            if (-not $Utils.Contains($a)) {
                Fail "Patch anchor not found in utils.js ($a)."
            }
        }

        Write-Step "Patching dist/utils.js..."
        $Utils = $Utils.Replace($A1, $A1 + "`nconst pixelTheme_1 = require(`"./pixelTheme`");")
        $Utils = $Utils.Replace($A2, '(0, pixelTheme_1.attachPixelLoadingOverlay)(')
        $Utils = $Utils.Replace($A3, "(0, pixelTheme_1.attachPixelTheme)(win);`n    " + $A3)
        $Utils = $Utils.Replace($A4, "const pixelChrome_1 = (0, pixelTheme_1.chromeColors)(isLight);`n    const backgroundColor = pixelChrome_1.background;")
        $Utils = $Utils.Replace($A5, 'const foregroundColor = pixelChrome_1.foreground;')
        $Utils = $Utils.Replace($A6, 'titleBarOverlay: !(0, pixelTheme_1.wantsNativeCaption)() || isMacOS()')
        [System.IO.File]::WriteAllText($UtilsPath, $Utils, (New-Object System.Text.UTF8Encoding($false)))

        $HandlersPath = Join-Path $Work 'dist\ipcHandlers.js'
        if (Test-Path $HandlersPath) {
            $Handlers = [System.IO.File]::ReadAllText($HandlersPath)
            $H1_v237 = "if (win && !(0, utils_1.isMacOS)() && !(0, utils_1.hasCustomWindowControls)(win)) {"
            $H1_new = "if (win && !(0, utils_1.isMacOS)()) {"
            $H1_old = "if (win && process.platform === 'win32') {"
            if ($Handlers.Contains($H1_v237)) {
                $Handlers = $Handlers.Replace($H1_v237, "if (win && !(0, utils_1.isMacOS)() && !(0, utils_1.hasCustomWindowControls)(win) && !win.__pixelNoNativeCaption) {")
                [System.IO.File]::WriteAllText($HandlersPath, $Handlers, (New-Object System.Text.UTF8Encoding($false)))
            }
            elseif ($Handlers.Contains($H1_new)) {
                $Handlers = $Handlers.Replace($H1_new, "if (win && !(0, utils_1.isMacOS)() && !win.__pixelNoNativeCaption) {")
                [System.IO.File]::WriteAllText($HandlersPath, $Handlers, (New-Object System.Text.UTF8Encoding($false)))
            }
            elseif ($Handlers.Contains($H1_old)) {
                $Handlers = $Handlers.Replace($H1_old, "if (win && process.platform === 'win32' && !win.__pixelNoNativeCaption) {")
                [System.IO.File]::WriteAllText($HandlersPath, $Handlers, (New-Object System.Text.UTF8Encoding($false)))
            }
        }

        Copy-Item $Injector $PackedInjector -Force
        if (-not (Test-Path $Backup) -or (Test-AsarHeaderValid $Asar)) {
            Write-Step "Backing up app.asar -> app.asar.pixel-backup"
            Copy-Item $Asar $Backup -Force
        }
        $NeedsRepack = $true
    }

    if ($NeedsRepack) {
        Write-Step "Repacking app.asar / Dang dong goi lai app.asar..."
        Pack-AsarArchive $Work $NewAsar
        $HasUnpacked = Test-Path (Join-Path $Resources 'app.asar.unpacked')
        if (-not (Test-AsarHeaderValid $NewAsar $HasUnpacked)) {
            Fail "Repacked app.asar failed header validation! Aborting to protect Antigravity."
        }
        Move-Item $NewAsar $Asar -Force
    }

    # --- 3. Deploy kanagawa-theme assets ---
    $ThemeDst = Join-Path $Resources $ThemeName
    Write-Step "Deploying $ThemeName to $ThemeDst..."
    if (Test-Path $ThemeDst) { Remove-Item $ThemeDst -Recurse -Force -Confirm:$false }
    Copy-Item $ThemeSrc $ThemeDst -Recurse -Force

    $ActiveConfig = @{ theme = $ThemeName } | ConvertTo-Json
    $ActiveConfigPath = Join-Path $Resources 'active-theme.json'
    [System.IO.File]::WriteAllText($ActiveConfigPath, $ActiveConfig, (New-Object System.Text.UTF8Encoding($false)))
}
finally {
    if (Test-Path $Work) {
        Remove-Item $Work -Recurse -Force -Confirm:$false -ErrorAction SilentlyContinue
    }
    if (Test-Path $NewAsar) {
        Remove-Item $NewAsar -Force -Confirm:$false -ErrorAction SilentlyContinue
    }
}

Write-Host ""
Write-Host "  Kanagawa Theme v2.5.0 installed! / Da cai dat Kanagawa Theme v2.5.0 xong!" -ForegroundColor Green
Write-Host "  - Open Antigravity to enjoy the theme & loading screen. / Mo lai Antigravity de su dung." -ForegroundColor White
Write-Host "  - Customize wallpaper, colors & avatars / Tuy bien anh nen, mau, avatar: .\customize-kanagawa.ps1 -Menu" -ForegroundColor Cyan
Write-Host ""
