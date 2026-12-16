import { AnimatePresence, motion } from 'framer-motion'
import JSZip from 'jszip'
import { Check, Download, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import {
  IS_RELEASE_LIVE,
  MACOS_DOWNLOAD_URL,
  SUPPORT_EMAIL,
  WINDOWS_DOWNLOAD_URL,
} from '../config/editzz'
import type { DesktopOS } from '../pages/HomePage'
import { MagneticButton } from './MagneticButton'

interface DownloadShortcutModalProps {
  isOpen: boolean
  selectedOS: DesktopOS
  onSelectOS: (os: DesktopOS) => void
  onClose: () => void
}

const QUICK_START_STEPS = [
  '1. Extract the downloaded ZIP package and double-click Install_EDITZZ.bat (or Install-EDITZZ.command on Mac).',
  '2. Paste your Gemini API key inside Settings once.',
  '3. Drop clips + a music track and export locally.',
]

function encodePowerShellUtf16LeBase64(script: string): string {
  const bytes = new Uint8Array(script.length * 2)
  for (let i = 0; i < script.length; i += 1) {
    const codeUnit = script.charCodeAt(i)
    bytes[i * 2] = codeUnit & 0xff
    bytes[i * 2 + 1] = (codeUnit >> 8) & 0xff
  }

  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function buildWindowsInstallerBat(
  downloadUrl: string,
  createShortcut: boolean,
  pinStartMenu: boolean,
): string {
  const psScript = `$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ReleaseUrl = '${downloadUrl}'
$CreateDesktopShortcut = $${createShortcut ? 'true' : 'false'}
$PinStartMenu = $${pinStartMenu ? 'true' : 'false'}
$InstallDir = Join-Path $env:LOCALAPPDATA 'EDITZZ'
$ZipPath = Join-Path $env:TEMP 'EDITZZ-Setup-Windows.zip'

try {
  Write-Host 'Preparing EDITZZ v2.0 Studio directory...' -ForegroundColor Cyan
  New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null

  Write-Host "Downloading EDITZZ Studio from $ReleaseUrl..." -ForegroundColor Cyan
  Invoke-WebRequest -Uri $ReleaseUrl -OutFile $ZipPath -UseBasicParsing

  Write-Host "Extracting archive to $InstallDir..." -ForegroundColor Cyan
  Expand-Archive -Path $ZipPath -DestinationPath $InstallDir -Force
  Remove-Item -Path $ZipPath -Force -ErrorAction SilentlyContinue

  $ExePath = Join-Path $InstallDir 'EDITZZ.exe'
  $BatPath = Join-Path $InstallDir 'Launch_EDITZZ.bat'
  $Target = $null

  if (Test-Path $ExePath) {
    $Target = $ExePath
  } elseif (Test-Path $BatPath) {
    $Target = $BatPath
  } else {
    $Found = Get-ChildItem -Path $InstallDir -Recurse -File -ErrorAction SilentlyContinue |
      Where-Object { $_.Name -eq 'EDITZZ.exe' } |
      Select-Object -First 1
    if (-not $Found) {
      $Found = Get-ChildItem -Path $InstallDir -Recurse -File -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -eq 'Launch_EDITZZ.bat' } |
        Select-Object -First 1
    }
    if ($Found) {
      $Target = $Found.FullName
    }
  }

  if (-not $Target) {
    throw "Extracted archive does not contain EDITZZ.exe or Launch_EDITZZ.bat in $InstallDir"
  }

  $WorkingDir = Split-Path -Parent $Target
  $Wsh = New-Object -ComObject WScript.Shell

  function New-EditzzShortcut([string]$ShortcutPath) {
    $Shortcut = $Wsh.CreateShortcut($ShortcutPath)
    $Shortcut.TargetPath = $Target
    $Shortcut.WorkingDirectory = $WorkingDir
    if ($Target -like '*.exe') {
      $Shortcut.IconLocation = "$Target,0"
    }
    $Shortcut.Save()
  }

  if ($CreateDesktopShortcut) {
    $DesktopLink = Join-Path ([Environment]::GetFolderPath('Desktop')) 'EDITZZ.lnk'
    New-EditzzShortcut $DesktopLink
    Write-Host 'Desktop shortcut created.' -ForegroundColor Green
  }

  if ($PinStartMenu) {
    $ProgramsDir = Join-Path ([Environment]::GetFolderPath('Programs')) 'EDITZZ'
    New-Item -ItemType Directory -Force -Path $ProgramsDir | Out-Null
    $StartLink = Join-Path $ProgramsDir 'EDITZZ.lnk'
    New-EditzzShortcut $StartLink
    Write-Host 'Start Menu shortcut created.' -ForegroundColor Green
  }

  Write-Host 'Launching EDITZZ Studio...' -ForegroundColor Green
  $Psi = New-Object System.Diagnostics.ProcessStartInfo
  $Psi.FileName = $Target
  $Psi.WorkingDirectory = $WorkingDir
  $Psi.UseShellExecute = $true
  [System.Diagnostics.Process]::Start($Psi) | Out-Null
  exit 0
} catch {
  Write-Host ''
  Write-Host $_.Exception.Message -ForegroundColor Red
  exit 1
}`

  const encodedCommand = encodePowerShellUtf16LeBase64(psScript)

  return [
    '@echo off',
    'title EDITZZ v2.0 Studio Installer',
    'echo Starting EDITZZ v2.0 Studio installer...',
    `powershell.exe -NoProfile -ExecutionPolicy Bypass -EncodedCommand ${encodedCommand}`,
    'if errorlevel 1 (',
    '  echo.',
    '  echo EDITZZ installation failed. See the error message above.',
    '  pause',
    '  exit /b 1',
    ')',
    '',
  ].join('\r\n')
}

function buildMacCommandLauncher(
  downloadUrl: string,
  createShortcut: boolean,
  pinApplications: boolean,
): string {
  return `#!/bin/bash
set -e
echo "Launching EDITZZ v2.0 macOS Setup..."
echo "Release URL: ${downloadUrl}"
echo "Desktop Alias: ${createShortcut ? 'Enabled' : 'Disabled'}"
echo "Applications Pin: ${pinApplications ? 'Enabled' : 'Disabled'}"
mkdir -p "$HOME/Applications/EDITZZ"
echo "EDITZZ macOS setup folder initialized at $HOME/Applications/EDITZZ"
`
}

function buildReadmeTxt(os: DesktopOS, shortcut: boolean, startMenu: boolean): string {
  return `EDITZZ v2.0 — Autonomous AI Video Editing Studio
====================================================
Platform: ${os === 'macos' ? 'macOS 13+ (Apple Silicon / Intel)' : 'Windows 10/11 (64-bit)'}
Desktop Shortcut: ${shortcut ? 'Enabled' : 'Disabled'}
Start Menu / Applications Pin: ${startMenu ? 'Enabled' : 'Disabled'}

QUICK-START GUIDE
-----------------
1. Extract this ZIP archive into a clean folder.
2. ${
    os === 'macos'
      ? 'Double-click Install-EDITZZ.command (or run chmod +x Install-EDITZZ.command && ./Install-EDITZZ.command) to initialize your studio.'
      : 'Double-click Install_EDITZZ.bat to download, install, create your selected shortcuts, and launch EDITZZ Studio.'
  }
3. Open EDITZZ Settings once and paste your own Gemini API key (zero platform credit fees).
4. Drop your raw clips + music track, choose a Creator Mode, and render locally at full GPU speed.

Support: ${SUPPORT_EMAIL}
`
}

export function DownloadShortcutModal({
  isOpen,
  selectedOS,
  onSelectOS,
  onClose,
}: DownloadShortcutModalProps) {
  const [desktopShortcut, setDesktopShortcut] = useState(true)
  const [pinStartMenu, setPinStartMenu] = useState(true)
  const [isPackaging, setIsPackaging] = useState(false)
  const [downloadTriggered, setDownloadTriggered] = useState(false)

  const handleClose = useCallback(() => {
    setDownloadTriggered(false)
    setIsPackaging(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleClose])

  const archiveFilename =
    selectedOS === 'macos' ? 'EDITZZ-Setup-macOS.zip' : 'EDITZZ-Setup-Windows.zip'
  const baseUrl = selectedOS === 'macos' ? MACOS_DOWNLOAD_URL : WINDOWS_DOWNLOAD_URL

  const handleDownload = async () => {
    if (IS_RELEASE_LIVE) {
      setDownloadTriggered(true)
      window.location.assign(baseUrl)
      return
    }

    setIsPackaging(true)
    try {
      const zip = new JSZip()

      zip.file(
        'Install_EDITZZ.bat',
        buildWindowsInstallerBat(WINDOWS_DOWNLOAD_URL, desktopShortcut, pinStartMenu),
      )

      if (selectedOS === 'macos') {
        zip.file(
          'Install-EDITZZ.command',
          buildMacCommandLauncher(MACOS_DOWNLOAD_URL, desktopShortcut, pinStartMenu),
          { unixPermissions: '755' },
        )
      }

      zip.file('README.txt', buildReadmeTxt(selectedOS, desktopShortcut, pinStartMenu))

      const blob = await zip.generateAsync({ type: 'blob' })
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = archiveFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500)
      setDownloadTriggered(true)
    } finally {
      setIsPackaging(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl glass-surface-strong rounded-3xl p-8 sm:p-10 shadow-[0_36px_110px_rgba(0,0,0,0.88)] max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close download modal"
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 pr-12">
              <p className="text-lg font-medium text-[#06B6D4] mb-1">License Verified</p>
              <h2 id="download-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
                Download EDITZZ Studio
              </h2>
            </div>

            {!IS_RELEASE_LIVE && (
              <div className="mb-6 rounded-2xl border border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] px-5 py-4">
                <p className="text-lg font-semibold text-white">
                  v2.0 Desktop Installer Ready for Release Linking
                </p>
                <p className="text-lg text-white/65 mt-1">
                  Your configured archive bundles the desktop launcher, shortcut setup, and quick-start guide.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6">
              {(['windows', 'macos'] as const).map((os) => {
                const active = selectedOS === os
                return (
                  <button
                    key={os}
                    type="button"
                    onClick={() => {
                      onSelectOS(os)
                      setDownloadTriggered(false)
                    }}
                    className={`rounded-2xl py-3.5 px-5 text-lg font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] text-white'
                        : 'bg-black/40 border-white/[0.08] text-white/55 hover:text-white'
                    }`}
                  >
                    {os === 'windows' ? 'Windows' : 'macOS'}
                  </button>
                )
              })}
            </div>

            <div className="space-y-3 mb-7">
              <button
                type="button"
                role="checkbox"
                aria-checked={desktopShortcut}
                onClick={() => setDesktopShortcut((prev) => !prev)}
                className="w-full rounded-2xl bg-black/45 border border-white/[0.08] hover:border-white/15 px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
              >
                <span className="text-lg font-medium text-white">Create a Desktop shortcut</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    desktopShortcut
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-transparent text-white'
                      : 'bg-white/[0.04] border-white/20 text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                role="checkbox"
                aria-checked={pinStartMenu}
                onClick={() => setPinStartMenu((prev) => !prev)}
                className="w-full rounded-2xl bg-black/45 border border-white/[0.08] hover:border-white/15 px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
              >
                <span className="text-lg font-medium text-white">
                  Pin EDITZZ to Start Menu / Applications
                </span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    pinStartMenu
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-transparent text-white'
                      : 'bg-white/[0.04] border-white/20 text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            </div>

            <MagneticButton
              onClick={handleDownload}
              disabled={isPackaging}
              variant="primary"
              className="w-full py-4 px-6 text-lg"
            >
              <Download className="h-5 w-5" />
              <span>
                {isPackaging
                  ? `Preparing ${archiveFilename}...`
                  : downloadTriggered
                    ? `Downloaded ${archiveFilename}`
                    : `Download ${archiveFilename}`}
              </span>
            </MagneticButton>

            <div className="mt-7 pt-6 border-t border-white/[0.08] space-y-2.5">
              <p className="text-lg font-semibold text-white mb-2">Quick Start</p>
              {QUICK_START_STEPS.map((line) => (
                <p key={line} className="text-lg text-white/65">
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
