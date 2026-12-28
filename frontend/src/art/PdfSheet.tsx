import { useId } from 'react'

/** A drawn PDF page: three paper tones lit from the top left, a folded corner and a contact shadow. */
export function PdfSheet({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`pdf-paper-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f6f6f3" />
          <stop offset="1" stopColor="#e7e7e2" />
        </linearGradient>
        <linearGradient id={`pdf-fold-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecece7" />
          <stop offset="1" stopColor="#d2d2cc" />
        </linearGradient>
        <filter id={`pdf-blur-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      {/* contact shadow, offset away from the light */}
      <path d="M28 40 H176 L222 86 V286 H28 Z" fill="#18191c" opacity="0.16" filter={`url(#pdf-blur-${id})`} transform="translate(8 8)" />
      <path d="M20 20 H170 L216 66 V280 H20 Z" fill={`url(#pdf-paper-${id})`} />
      <path d="M20 20 H170 L216 66 V280 H20 Z" fill="none" stroke="#c9c9c3" strokeWidth="1.5" />
      <path d="M170 20 V58 a8 8 0 0 0 8 8 H216 Z" fill={`url(#pdf-fold-${id})`} stroke="#c9c9c3" strokeWidth="1.5" strokeLinejoin="round" />
      {/* text lines, three of them marked in the risk colors */}
      <g strokeLinecap="round" strokeWidth="7">
        <line x1="44" y1="56" x2="132" y2="56" stroke="#18191c" strokeWidth="9" />
        <line x1="44" y1="92" x2="192" y2="92" stroke="#dedfda" />
        <line x1="44" y1="110" x2="176" y2="110" stroke="#f3aea6" strokeWidth="9" />
        <line x1="44" y1="128" x2="186" y2="128" stroke="#dedfda" />
        <line x1="44" y1="146" x2="160" y2="146" stroke="#dedfda" />
        <line x1="44" y1="172" x2="190" y2="172" stroke="#f0d36a" strokeWidth="9" />
        <line x1="44" y1="190" x2="150" y2="190" stroke="#dedfda" />
        <line x1="44" y1="216" x2="184" y2="216" stroke="#dedfda" />
        <line x1="44" y1="234" x2="170" y2="234" stroke="#9fd6ad" strokeWidth="9" />
      </g>
      {/* file type tab */}
      <rect x="8" y="238" width="62" height="30" rx="6" fill="#b3261e" />
      <rect x="8" y="238" width="62" height="12" rx="6" fill="#c8352c" />
      <text x="39" y="259" textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontSize="15" fontWeight="750" fill="#fff">PDF</text>
    </svg>
  )
}
