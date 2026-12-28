/** contract-ai mark: a scanner's corner brackets catching one clause, the longest line. */
export function LogoMark({ className = 'logo-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M2 2H10V5H5V10H2ZM30 2V10H27V5H22V2ZM2 30V22H5V27H10V30ZM30 30H22V27H27V22H30ZM8.5 9.5H18V12H8.5ZM7 14.5H25V18H7ZM8.5 20.5H15V23H8.5Z"
      />
    </svg>
  )
}

/** Horizontal lockup: mark plus the name as real text. */
export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-name">contract-ai</span>
    </span>
  )
}
