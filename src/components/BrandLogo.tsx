import { useId } from 'react'

interface BrandLogoProps {
  size?: 'md' | 'lg' | 'nav'
  showWordmark?: boolean
  className?: string
}

const ICON_SIZES = {
  md: 32,
  nav: 38,
  lg: 44,
}

const WORDMARK_CLASSES = {
  md: 'text-lg font-extrabold',
  nav: 'text-xl font-extrabold',
  lg: 'text-2xl font-extrabold',
}

export function BrandLogo({
  size = 'nav',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  const gradId = useId()
  const iconPx = ICON_SIZES[size]

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="8"
            y1="40"
            x2="56"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        {/* Left hollowed triangle */}
        <path
          d="M13.4 6.6L35.9 19.5L29.5 24.5L21.4 20V30.5L13.4 36.5V6.6Z"
          fill={`url(#${gradId})`}
        />
        {/* Central diagonal notched ribbon */}
        <path
          d="M43.7 16.3L6 46.9L18.5 42.4L13.3 57.4L43.7 16.3Z"
          fill={`url(#${gradId})`}
        />
        {/* Right hollowed arrow tip */}
        <path
          d="M58 32L42.1 22.9L37.5 29.1L42.4 32L31.4 38.4L21.5 52.9L58 32Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      {showWordmark && (
        <span
          className={`editzz-wordmark text-white leading-none ${WORDMARK_CLASSES[size]}`}
        >
          EDITZZ
        </span>
      )}
    </span>
  )
}
