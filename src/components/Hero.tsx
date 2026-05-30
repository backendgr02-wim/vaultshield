import { useState } from 'react'
import { Menu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import MobileMenu from './MobileMenu'

const navLinks = ['Vault', 'Plans', 'Install', 'News', 'Help']

const VaultLogo = ({ size = 32 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" overflow="visible" viewBox="0 0 256 256">
    <path d="M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z" fill="#192837"/>
  </svg>
)

const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex align-middle" style={{ position: 'relative', top: -2 }}>
    {children}
  </span>
)

const ease = [0.22, 1, 0.36, 1] as const

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease },
  }),
}

export default function Hero() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="relative w-full min-h-screen overflow-hidden" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23F2F2EE' width='100' height='100'/%3E%3C/svg%3E"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_003132_8b7edcb6-c64d-4a52-a9ca-879942e122ad.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#F2F2EE]/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-dvh">
        {/* Navbar */}
        <nav className="w-full z-10 px-5 sm:px-8 py-4 sm:py-5">
          <div className="mx-auto flex items-center justify-between" style={{ maxWidth: '1280px' }}>
            {/* Logo */}
            <a href="#" className="flex items-center no-underline">
              <VaultLogo size={32} />
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm font-medium no-underline transition-opacity duration-200 hover:opacity-60"
                  style={{ color: '#192837' }}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#"
                className="inline-flex items-center rounded-full text-white font-semibold no-underline text-sm transition-all duration-200 hover:brightness-110"
                style={{ background: '#7342E2', padding: '11px 20px' }}
              >
                Start For Free
              </a>
              <a
                href="#"
                className="inline-flex items-center rounded-full font-semibold no-underline text-sm"
                style={{ background: '#F2F2EE', color: '#192837', padding: '11px 20px' }}
              >
                Sign In
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-1 cursor-pointer"
              onClick={() => setMobileOpen(true)}
              style={{ color: '#192837' }}
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>

        {/* Hero content */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="w-full mx-auto px-5 sm:px-8" style={{ maxWidth: '1280px', paddingTop: 'clamp(40px, 8vw, 72px)' }}>
            <div className="max-w-[560px]">
              {/* Heading */}
              <motion.h1
                custom={0}
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                className="font-heading"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.65rem, 5vw, 3rem)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.01em',
                  color: '#192837',
                  marginBottom: '24px',
                }}
              >
                <IconWrapper>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#192837" stroke="#192837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </IconWrapper>
                {' '}Lock Down Your Passwords{' '}
                <IconWrapper>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#192837" stroke="#192837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>
                </IconWrapper>
                {' '}with Ironclad Security{' '}
                <IconWrapper>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#192837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 10a6 6 0 0 0-6 6v3h12v-3a6 6 0 0 0-6-6z"/><path d="M12 10V2"/><path d="M8 2h8"/><path d="M17 16h4"/><path d="M3 16h4"/></svg>
                </IconWrapper>
              </motion.h1>

              {/* Subtext */}
              <motion.p
                custom={1}
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                className="max-w-[560px]"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                  lineHeight: 1.65,
                  opacity: 0.8,
                  color: '#192837',
                }}
              >
                Zero stress, total control. VaultShield keeps you covered with unbreakable storage, one-tap access, and pro-grade tools for your non-stop world.
              </motion.p>

              {/* CTA */}
              <motion.div
                custom={2}
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                className="mt-8"
              >
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.04, filter: 'brightness(1.1)' }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center justify-between rounded-full text-white font-semibold no-underline"
                  style={{
                    background: '#7342E2',
                    padding: '17px 24px',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                    boxShadow: '0 4px 24px rgba(115,66,226,0.28)',
                    minWidth: '210px',
                    gap: '32px',
                  }}
                >
                  Get It Free
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 16 4-4-4-4"/><path d="M8 12h8"/></svg>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}
