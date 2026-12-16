import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { DesktopGate } from './components/DesktopGate'
import { DownloadShortcutModal } from './components/DownloadShortcutModal'
import { FooterAndTerms } from './components/FooterAndTerms'
import { Navbar } from './components/Navbar'
import { ParticleField } from './components/ParticleField'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { UpiCheckoutModal } from './components/UpiCheckoutModal'
import {
  LICENSE_KEY_STORAGE_KEY,
  UNLOCK_STORAGE_KEY,
  type VerifiedLicenseInfo,
} from './config/editzz'
import { type DesktopOS, HomePage } from './pages/HomePage'
import { PricingPage } from './pages/PricingPage'
import { StudioPage } from './pages/StudioPage'
import { WorkflowPage } from './pages/WorkflowPage'

const MOBILE_OR_TABLET_UA_REGEX = /Android|iPhone|iPad|Mobile|Tablet/i

function detectDesktopOS(): DesktopOS {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = navigator.userAgent || ''
  const platform = navigator.platform || ''
  if (/Mac/i.test(platform) && !/iPhone|iPad/i.test(ua)) {
    return 'macos'
  }
  return 'windows'
}

function isMobileOrTabletDevice(): boolean {
  if (typeof window === 'undefined') return false
  const narrowViewport = window.innerWidth < 1024
  const mobileUA = MOBILE_OR_TABLET_UA_REGEX.test(navigator.userAgent || '')
  return narrowViewport || mobileUA
}

function readUnlockedState(): boolean {
  try {
    return (
      window.localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true' &&
      Boolean(window.localStorage.getItem(LICENSE_KEY_STORAGE_KEY))
    )
  } catch {
    return false
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return null
}

export function App() {
  const [selectedOS, setSelectedOS] = useState<DesktopOS>(detectDesktopOS)
  const [isRestrictedDevice, setIsRestrictedDevice] = useState<boolean>(isMobileOrTabletDevice)
  const [gateBypassed, setGateBypassed] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState<boolean>(readUnlockedState)
  const [verifiedLicense, setVerifiedLicense] = useState<VerifiedLicenseInfo | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsRestrictedDevice(isMobileOrTabletDevice())
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handlePrimaryAction = () => {
    if (isUnlocked) {
      setDownloadModalOpen(true)
    } else {
      setCheckoutOpen(true)
    }
  }

  const handleUnlockSuccess = (verified: VerifiedLicenseInfo) => {
    try {
      window.localStorage.setItem(UNLOCK_STORAGE_KEY, 'true')
      window.localStorage.setItem(LICENSE_KEY_STORAGE_KEY, verified.licenseKey)
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
    setVerifiedLicense(verified)
    setIsUnlocked(true)
    setCheckoutOpen(false)
    setDownloadModalOpen(true)
  }

  const handleVerifiedLicenseChange = (verified: VerifiedLicenseInfo | null) => {
    setVerifiedLicense(verified)
    setIsUnlocked(Boolean(verified))
  }

  if (isRestrictedDevice && !gateBypassed) {
    return (
      <MotionConfig reducedMotion="user">
        <DesktopGate onBypass={() => setGateBypassed(true)} />
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen bg-[#050508] text-white overflow-x-clip flex flex-col">
          <ScrollProgressBar />
          <ParticleField />

          <Navbar isUnlocked={isUnlocked} onActionClick={handlePrimaryAction} />

          <main className="relative z-10 flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    selectedOS={selectedOS}
                    onToggleOS={setSelectedOS}
                    onDownloadClick={handlePrimaryAction}
                    isUnlocked={isUnlocked}
                  />
                }
              />
              <Route path="/workflow" element={<WorkflowPage />} />
              <Route path="/studio" element={<StudioPage />} />
              <Route
                path="/pricing"
                element={
                  <PricingPage
                    isUnlocked={isUnlocked}
                    onBuyOrDownload={handlePrimaryAction}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <FooterAndTerms />

          <UpiCheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            onUnlockSuccess={handleUnlockSuccess}
          />

          <DownloadShortcutModal
            isOpen={downloadModalOpen}
            selectedOS={selectedOS}
            onSelectOS={setSelectedOS}
            onClose={() => setDownloadModalOpen(false)}
            verifiedLicense={verifiedLicense}
            onVerifiedLicenseChange={handleVerifiedLicenseChange}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
