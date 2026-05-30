import { motion } from 'framer-motion'
import { X } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const navLinks = ['Vault', 'Plans', 'Install', 'News', 'Help']

const VaultLogo = ({ size = 32 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" overflow="visible" viewBox="0 0 256 256">
    <path d="M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z" fill="#192837"/>
  </svg>
)

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40"
          style={{ background: 'rgba(25,40,55,0.35)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Sheet */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed right-0 top-0 z-50 h-dvh overflow-y-auto"
        style={{ width: 'min(88vw, 360px)', background: '#CFC8C5', boxShadow: '-12px 0 48px rgba(25,40,55,0.18)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5">
          <VaultLogo size={32} />
          <button onClick={onClose} className="p-1 cursor-pointer">
            <X size={24} color="#192837" />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-6" style={{ height: 1, background: 'rgba(25,40,55,0.12)' }} />

        {/* Nav links */}
        <div className="flex flex-col gap-4 px-6 pt-10 pb-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18 + i * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg font-medium no-underline"
              style={{ color: '#192837' }}
              onClick={onClose}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA buttons */}
        <div className="flex flex-col gap-3 px-6 pt-6">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center rounded-full text-white font-semibold no-underline text-sm py-3 px-6"
            style={{ background: '#7342E2' }}
          >
            Start For Free
          </motion.a>
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.57, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center rounded-full font-semibold no-underline text-sm py-3 px-6"
            style={{ background: '#F2F2EE', color: '#192837' }}
          >
            Sign In
          </motion.a>
        </div>
      </motion.div>
    </>
  )
}
