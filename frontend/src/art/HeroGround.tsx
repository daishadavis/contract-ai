/** Flat cut shapes in the three risk tints, behind the hero's product window. */
export function HeroGround({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 640" preserveAspectRatio="xMidYMid meet" overflow="visible" aria-hidden="true" focusable="false">
      <path d="M118 140 C196 38 380 18 520 64 C664 112 758 222 742 352 C726 486 604 590 448 606 C290 622 136 560 82 438 C34 330 52 226 118 140 Z" fill="#cbe9d3" />
      <path d="M430 26 C540 2 668 44 726 132 C778 212 754 302 680 336 C604 370 520 324 452 262 C384 200 330 120 360 72 C374 50 398 34 430 26 Z" fill="#f6e39a" />
      <path d="M96 400 C132 324 244 302 330 342 C420 384 452 482 404 552 C358 620 246 636 166 600 C92 566 62 470 96 400 Z" fill="#f8d0cb" />
    </svg>
  )
}
