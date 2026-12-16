import { AnimatePresence, motion } from 'framer-motion'
import JSZip from 'jszip'
import { Check, Download, KeyRound, Mail, X } from 'lucide-react'
import type { FormEvent } from 'react'
import { useCallback, useEffect, useState } from 'react'
import {
  BETA_ACCESS_NOTICE,
  IS_RELEASE_LIVE,
  LICENSE_KEY_STORAGE_KEY,
  MACOS_DOWNLOAD_URL,
  SUPPORT_EMAIL,
  UNLOCK_STORAGE_KEY,
  type VerifiedLicenseInfo,
  WINDOWS_DOWNLOAD_URL,
  formatLicenseInput,
  verifyLicenseForDownload,
} from '../config/editzz'
import type { DesktopOS } from '../pages/HomePage'
import { MagneticButton } from './MagneticButton'

interface DownloadShortcutModalProps {
  isOpen: boolean
  selectedOS: DesktopOS
  onSelectOS: (os: DesktopOS) => void
  onClose: () => void
  verifiedLicense: VerifiedLicenseInfo | null
  onVerifiedLicenseChange: (verified: VerifiedLicenseInfo | null) => void
}

const WINDOWS_INSTALLER_FILENAME = 'EDITZZ-Setup.exe'

const WINDOWS_QUICK_START_STEPS = [
  '1. Double-click EDITZZ-Setup.exe to install and launch EDITZZ Studio automatically.',
  '2. Activate once inside the app using your email and EDZ license key.',
  '3. Drop clips + a music track and export locally.',
]

const MACOS_QUICK_START_STEPS = [
  '1. Extract the downloaded ZIP package and double-click Install-EDITZZ.command.',
  '2. Activate once inside the app using your email and EDZ license key.',
  '3. Drop clips + a music track and export locally.',
]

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

function buildMacReadmeTxt(shortcut: boolean, startMenu: boolean): string {
  return `EDITZZ v2.0 — Autonomous AI Video Editing Studio
====================================================
Platform: macOS 13+ (Apple Silicon / Intel)
Desktop Shortcut: ${shortcut ? 'Enabled' : 'Disabled'}
Start Menu / Applications Pin: ${startMenu ? 'Enabled' : 'Disabled'}

QUICK-START GUIDE
-----------------
1. Extract this ZIP archive into a clean folder.
2. Double-click Install-EDITZZ.command (or run chmod +x Install-EDITZZ.command && ./Install-EDITZZ.command) to initialize your studio.
3. Open EDITZZ Settings once and paste your own Gemini API key (zero platform credit fees).
4. Drop your raw clips + music track, choose a Creator Mode, and render locally at full GPU speed.

Support: ${SUPPORT_EMAIL}
`
}

function readSavedLicenseKey(): string {
  try {
    return window.localStorage.getItem(LICENSE_KEY_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function DownloadShortcutModal({
  isOpen,
  selectedOS,
  onSelectOS,
  onClose,
  verifiedLicense,
  onVerifiedLicenseChange,
}: DownloadShortcutModalProps) {
  const [desktopShortcut, setDesktopShortcut] = useState(true)
  const [pinStartMenu, setPinStartMenu] = useState(true)
  const [isPackaging, setIsPackaging] = useState(false)
  const [downloadTriggered, setDownloadTriggered] = useState(false)

  const [licenseKey, setLicenseKey] = useState('')
  const [licenseError, setLicenseError] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [checkedSavedKey, setCheckedSavedKey] = useState<string | null>(null)
  const [isEditingKey, setIsEditingKey] = useState(false)

  const savedKey = isOpen && !verifiedLicense ? readSavedLicenseKey() : ''
  const isAutoChecking = Boolean(savedKey && checkedSavedKey !== savedKey)

  const handleClose = useCallback(() => {
    setDownloadTriggered(false)
    setIsPackaging(false)
    setIsEditingKey(false)
    setCheckedSavedKey(null)
    setLicenseError('')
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

  useEffect(() => {
    if (!savedKey || checkedSavedKey === savedKey) return

    let cancelled = false
    void verifyLicenseForDownload(savedKey).then((result) => {
      if (cancelled) return
      setCheckedSavedKey(savedKey)
      if (result.valid) {
        setLicenseError('')
        onVerifiedLicenseChange({
          licenseKey: result.licenseKey,
          plan: result.plan,
          emailMasked: result.emailMasked,
        })
        return
      }

      try {
        window.localStorage.removeItem(UNLOCK_STORAGE_KEY)
        window.localStorage.removeItem(LICENSE_KEY_STORAGE_KEY)
      } catch {
        // Ignore storage errors
      }
      onVerifiedLicenseChange(null)
      setLicenseError(result.error)
    })

    return () => {
      cancelled = true
    }
  }, [savedKey, checkedSavedKey, onVerifiedLicenseChange])

  const handleVerifySubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (isVerifying) return

    setLicenseError('')
    setIsVerifying(true)
    try {
      const result = await verifyLicenseForDownload(licenseKey)
      if (!result.valid) {
        setLicenseError(result.error)
        return
      }

      try {
        window.localStorage.setItem(LICENSE_KEY_STORAGE_KEY, result.licenseKey)
        window.localStorage.setItem(UNLOCK_STORAGE_KEY, 'true')
      } catch {
        // Ignore storage quota errors
      }

      onVerifiedLicenseChange({
        licenseKey: result.licenseKey,
        plan: result.plan,
        emailMasked: result.emailMasked,
      })
      setIsEditingKey(false)
      setLicenseKey('')
    } finally {
      setIsVerifying(false)
    }
  }

  const downloadFilename =
    selectedOS === 'macos' ? 'EDITZZ-Setup-macOS.zip' : WINDOWS_INSTALLER_FILENAME
  const quickStartSteps =
    selectedOS === 'macos' ? MACOS_QUICK_START_STEPS : WINDOWS_QUICK_START_STEPS

  const handleDownload = async () => {
    if (!verifiedLicense) return

    if (selectedOS === 'windows') {
      const link = document.createElement('a')
      link.href = WINDOWS_DOWNLOAD_URL
      link.download = WINDOWS_INSTALLER_FILENAME
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      setDownloadTriggered(true)
      return
    }

    if (IS_RELEASE_LIVE) {
      setDownloadTriggered(true)
      window.location.assign(MACOS_DOWNLOAD_URL)
      return
    }

    setIsPackaging(true)
    try {
      const zip = new JSZip()

      zip.file(
        'Install-EDITZZ.command',
        buildMacCommandLauncher(MACOS_DOWNLOAD_URL, desktopShortcut, pinStartMenu),
        { unixPermissions: '755' },
      )

      zip.file('README.txt', buildMacReadmeTxt(desktopShortcut, pinStartMenu))

      const blob = await zip.generateAsync({ type: 'blob' })
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = downloadFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500)
      setDownloadTriggered(true)
    } finally {
      setIsPackaging(false)
    }
  }

  const showLicenseGate = !verifiedLicense || isEditingKey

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
              <p className="text-lg font-medium text-[#06B6D4] mb-1">
                {verifiedLicense && !isEditingKey
                  ? `License Verified • ${verifiedLicense.plan.toUpperCase()}${
                      verifiedLicense.emailMasked ? ` (${verifiedLicense.emailMasked})` : ''
                    }`
                  : 'Server-Verified License Required'}
              </p>
              <h2 id="download-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
                Download EDITZZ Studio
              </h2>
            </div>

            {isAutoChecking ? (
              <div className="rounded-2xl bg-black/45 border border-white/[0.08] p-6 text-center">
                <p className="text-lg text-white/75">Verifying your saved license key...</p>
              </div>
            ) : showLicenseGate ? (
              <div className="space-y-5">
                <div className="rounded-2xl border border-cyan-400/40 bg-white/[0.04] px-5 py-4 space-y-2">
                  <p className="text-lg font-medium text-white">{BETA_ACCESS_NOTICE}</p>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=EDITZZ%20Beta%20Access%20%26%20License%20Key%20Request`}
                    className="inline-flex items-center gap-2 text-base font-medium text-[#67E8F9] hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{SUPPORT_EMAIL}</span>
                  </a>
                </div>

                <form onSubmit={handleVerifySubmit} className="space-y-4">
                  <div className="rounded-2xl bg-black/45 border border-white/[0.08] p-4 flex items-start gap-3">
                    <KeyRound className="h-5 w-5 text-[#06B6D4] shrink-0 mt-1" />
                    <p className="text-base text-white/70">
                      Enter your <span className="font-mono text-white">EDZ-XXXX-XXXX-XXXX</span>{' '}
                      license key to verify access and download the desktop installer.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="download-license-input"
                      className="block text-lg font-medium text-white/85 mb-2"
                    >
                      EDITZZ License Key
                    </label>
                    <input
                      id="download-license-input"
                      type="text"
                      maxLength={19}
                      value={licenseKey}
                      onChange={(e) => {
                        setLicenseKey(formatLicenseInput(e.target.value))
                        if (licenseError) setLicenseError('')
                      }}
                      placeholder="EDZ-XXXX-XXXX-XXXX"
                      className="w-full rounded-2xl bg-black/55 border border-white/15 px-5 py-4 text-lg font-mono tracking-widest uppercase text-white placeholder:text-white/30 focus:outline-none focus:border-[#06B6D4] transition-colors"
                    />
                  </div>

                  {licenseError && (
                    <p role="alert" className="text-lg text-rose-400">
                      {licenseError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <MagneticButton
                      type="submit"
                      disabled={isVerifying}
                      variant="primary"
                      className="w-full py-4 px-6 text-lg"
                    >
                      <span>{isVerifying ? 'Verifying Key...' : 'Verify & Unlock Download'}</span>
                    </MagneticButton>
                    {verifiedLicense && isEditingKey && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingKey(false)
                          setLicenseError('')
                        }}
                        className="rounded-full px-6 py-4 text-lg text-white/65 hover:text-white bg-white/[0.06] border border-white/10 transition-colors cursor-pointer shrink-0"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            ) : (
              <>
                {!IS_RELEASE_LIVE && selectedOS === 'macos' && (
                  <div className="mb-6 rounded-2xl border border-cyan-400/50 bg-white/[0.04] shadow-[0_0_30px_rgba(6,182,212,0.16)] px-5 py-4">
                    <p className="text-lg font-semibold text-white">
                      v2.0 Desktop Installer Ready for Release Linking
                    </p>
                    <p className="text-lg text-white/65 mt-1">
                      Your configured archive bundles the desktop launcher, shortcut setup, and
                      quick-start guide.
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

                {selectedOS === 'macos' && (
                  <div className="space-y-3 mb-7">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={desktopShortcut}
                      onClick={() => setDesktopShortcut((prev) => !prev)}
                      className="w-full rounded-2xl bg-black/45 border border-white/[0.08] hover:border-white/15 px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                    >
                      <span className="text-lg font-medium text-white">
                        Create a Desktop shortcut
                      </span>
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
                )}

                <MagneticButton
                  onClick={handleDownload}
                  disabled={isPackaging}
                  variant="primary"
                  className="w-full py-4 px-6 text-lg"
                >
                  <Download className="h-5 w-5" />
                  <span>
                    {isPackaging
                      ? `Preparing ${downloadFilename}...`
                      : downloadTriggered
                        ? `Downloaded ${downloadFilename}`
                        : `Download ${downloadFilename}`}
                  </span>
                </MagneticButton>

                <div className="mt-4 flex items-center justify-between gap-4 text-sm text-white/50">
                  <span>{BETA_ACCESS_NOTICE}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingKey(true)
                      setLicenseError('')
                    }}
                    className="text-[#67E8F9] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    Switch key
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-2.5">
                  <p className="text-lg font-semibold text-white mb-2">Quick Start</p>
                  {quickStartSteps.map((line) => (
                    <p key={line} className="text-lg text-white/65">
                      {line}
                    </p>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
