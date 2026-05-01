type Accent = 'purple' | 'green'

interface Props {
  type?: 'text' | 'email' | 'password'
  placeholder?: string
  value: string
  onChange: (value: string) => void
  prefix?: string
  accent?: Accent
  autoFocus?: boolean
  maxLength?: number
}

const focusBorderMap: Record<Accent, string> = {
  purple: 'focus:border-purple',
  green: 'focus:border-green',
}

export function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  prefix,
  accent = 'purple',
  autoFocus,
  maxLength,
}: Props) {
  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm select-none">
          {prefix}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus={autoFocus}
        maxLength={maxLength}
        className={[
          'w-full bg-surface border border-border rounded-lg py-2.5 text-sm text-white',
          'placeholder:text-muted outline-none transition-colors',
          focusBorderMap[accent],
          prefix ? 'pl-7 pr-3' : 'px-3',
        ].join(' ')}
      />
    </div>
  )
}
