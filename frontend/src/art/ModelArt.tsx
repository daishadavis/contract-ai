/** A stack of contract pages feeding a small network, for the dark data-and-model band. */
export function ModelArt({ className = '' }: { className?: string }) {
  const nodes = [
    [300, 70], [300, 150], [300, 230],
    [400, 50], [400, 120], [400, 190], [400, 260],
    [500, 110], [500, 200],
  ]
  return (
    <svg className={className} viewBox="0 0 560 320" aria-hidden="true" focusable="false">
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${40 + i * 18} ${40 + i * 14}) rotate(${-6 + i * 3})`}>
          <rect width="140" height="180" rx="8" fill={i === 0 ? '#f4f4f2' : i === 1 ? '#dcdcd7' : i === 2 ? '#bdbec0' : '#8e9096'} />
          {i === 0 && (
            <g stroke="#c9c9c3" strokeWidth="6" strokeLinecap="round">
              <line x1="18" y1="32" x2="110" y2="32" />
              <line x1="18" y1="52" x2="96" y2="52" />
              <line x1="18" y1="80" x2="116" y2="80" stroke="#f3aea6" />
              <line x1="18" y1="100" x2="88" y2="100" />
              <line x1="18" y1="128" x2="110" y2="128" stroke="#9fd6ad" />
              <line x1="18" y1="148" x2="80" y2="148" />
            </g>
          )}
        </g>
      ))}
      {nodes.map(([x, y], i) =>
        nodes
          .filter(([nx]) => nx === x + 100)
          .map(([nx, ny], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={nx} y2={ny} stroke="#4a4d53" strokeWidth="1.5" />),
      )}
      <path d="M232 150 C256 150 268 110 300 110" fill="none" stroke="#4a4d53" strokeWidth="1.5" />
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="11" fill={i === 7 ? '#f6e39a' : i === 8 ? '#cbe9d3' : '#f4f4f2'} />
      ))}
    </svg>
  )
}
