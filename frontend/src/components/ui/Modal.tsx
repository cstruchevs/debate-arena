import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  onClose?: () => void
  children: ReactNode
  maxWidth?: 'sm' | 'md' | 'lg'
}

const widthMap = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg' }

export function Modal({ onClose, children, maxWidth = 'sm' }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.22, type: 'spring', stiffness: 320, damping: 28 }}
        className={`relative w-full ${widthMap[maxWidth]} bg-dark border border-border rounded-2xl p-6 shadow-2xl`}
      >
        {children}
      </motion.div>
    </div>
  )
}

interface HeaderProps {
  title: string
  subtitle?: string
  onClose?: () => void
}

export function ModalHeader({ title, subtitle, onClose }: HeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-lg font-semibold text-white tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-gray mt-0.5">{subtitle}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  )
}
