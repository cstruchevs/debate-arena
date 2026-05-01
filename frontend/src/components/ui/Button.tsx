import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Variant = 'primary-purple' | 'primary-green' | 'ghost' | 'tab'
type Size = 'sm' | 'md' | 'lg'

interface Props {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  disabled?: boolean
  loading?: boolean
  active?: boolean
  className?: string
  style?: React.CSSProperties
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-8 py-3 text-sm',
}

const variantStyles: Record<Variant, { className: string; style?: React.CSSProperties }> = {
  'primary-purple': {
    className: 'font-semibold text-white rounded-lg',
    style: {
      background: 'linear-gradient(135deg, #7c3aed, #9d5cf6)',
      boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
    },
  },
  'primary-green': {
    className: 'font-semibold rounded-lg',
    style: {
      background: 'linear-gradient(135deg, #16a34a, #22c55e)',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(34, 197, 94, 0.25)',
    },
  },
  ghost: {
    className: 'font-medium text-gray border border-border rounded-lg hover:border-muted hover:text-white transition-colors',
  },
  tab: {
    className: 'font-medium rounded-md transition-all capitalize',
  },
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary-purple',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  active,
  className = '',
  style: styleProp,
}: Props) {
  const { className: variantClass, style: variantStyle } = variantStyles[variant]

  const tabStyle: React.CSSProperties | undefined =
    variant === 'tab'
      ? { backgroundColor: active ? '#7c3aed' : 'transparent', color: active ? '#fff' : '#888888' }
      : undefined

  const resolvedStyle = { ...(tabStyle ?? variantStyle), ...styleProp }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={disabled || loading ? undefined : { scale: 1.02 }}
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      className={[
        sizeClasses[size],
        variantClass,
        fullWidth ? 'w-full' : '',
        disabled || loading ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={resolvedStyle}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <motion.span
            className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
          />
          {children}
        </span>
      ) : (
        children
      )}
    </motion.button>
  )
}
