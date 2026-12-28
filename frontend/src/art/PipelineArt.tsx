/** How a PDF becomes three risk groups, drawn left to right with direct labels. */
export function PipelineArt() {
  const label = { fontFamily: 'Figtree, system-ui, sans-serif', fontSize: 19, fontWeight: 600, fill: '#18191c' }
  const sub = { fontFamily: 'Figtree, system-ui, sans-serif', fontSize: 15, fill: '#55585e' }
  return (
    <svg className="pipeline-art" viewBox="0 0 1200 400" role="img" aria-labelledby="pipeline-art-title">
      <title id="pipeline-art-title">
        A PDF is split into passages, each passage is classified by the model, and the clauses are sorted
        into high, medium and low risk.
      </title>
      <defs>
        <filter id="pa-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id="pa-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#ebebe6" />
        </linearGradient>
        <linearGradient id="pa-model" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34363b" />
          <stop offset="1" stopColor="#111214" />
        </linearGradient>
        <marker id="pa-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#9fa1a6" />
        </marker>
      </defs>

      {/* 1. The PDF */}
      <g transform="translate(40 60)">
        <rect x="10" y="14" width="150" height="196" rx="8" fill="#18191c" opacity="0.14" filter="url(#pa-blur)" />
        <path d="M0 0 H112 L150 38 V200 H0 Z" fill="url(#pa-paper)" stroke="#c9c9c3" strokeWidth="1.5" />
        <path d="M112 0 V30 a8 8 0 0 0 8 8 H150 Z" fill="#dcdcd6" stroke="#c9c9c3" strokeWidth="1.5" />
        <g stroke="#dedfda" strokeWidth="7" strokeLinecap="round">
          <line x1="20" y1="54" x2="128" y2="54" />
          <line x1="20" y1="74" x2="110" y2="74" />
          <line x1="20" y1="102" x2="126" y2="102" />
          <line x1="20" y1="122" x2="96" y2="122" />
          <line x1="20" y1="150" x2="122" y2="150" />
          <line x1="20" y1="170" x2="104" y2="170" />
        </g>
        <rect x="-10" y="164" width="52" height="26" rx="5" fill="#b3261e" />
        <text x="16" y="182" textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontSize="13" fontWeight="750" fill="#fff">PDF</text>
      </g>
      <text x="115" y="310" textAnchor="middle" style={label}>Your contract</text>
      <text x="115" y="334" textAnchor="middle" style={sub}>Text pulled page by page</text>

      <line x1="222" y1="160" x2="282" y2="160" stroke="#9fa1a6" strokeWidth="3" markerEnd="url(#pa-arrow)" />

      {/* 2. Passages */}
      <g transform="translate(300 70)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i % 2 ? 14 : 0} ${i * 36})`}>
            <rect x="4" y="5" width="150" height="26" rx="6" fill="#18191c" opacity="0.1" />
            <rect width="150" height="26" rx="6" fill="#fff" stroke="#c9c9c3" strokeWidth="1.5" />
            <line x1="14" y1="13" x2={100 + (i % 3) * 14} y2="13" stroke="#dedfda" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <text x="382" y="310" textAnchor="middle" style={label}>Split into passages</text>
      <text x="382" y="334" textAnchor="middle" style={sub}>At paragraphs and sentence ends</text>

      <line x1="484" y1="160" x2="544" y2="160" stroke="#9fa1a6" strokeWidth="3" markerEnd="url(#pa-arrow)" />

      {/* 3. The model */}
      <g transform="translate(562 66)">
        <rect x="8" y="12" width="196" height="196" rx="28" fill="#18191c" opacity="0.18" filter="url(#pa-blur)" />
        <rect width="196" height="196" rx="28" fill="url(#pa-model)" />
        <rect x="1.5" y="1.5" width="193" height="96" rx="27" fill="#fff" opacity="0.05" />
        {[
          [44, 52], [44, 98], [44, 144],
          [98, 40], [98, 82], [98, 124], [98, 160],
          [152, 70], [152, 126],
        ].map(([x, y], i, all) => (
          <g key={i}>
            {x < 152 &&
              all
                .filter(([nx]) => nx === x + 54)
                .map(([nx, ny], j) => (
                  <line key={j} x1={x} y1={y} x2={nx} y2={ny} stroke="#6b6e74" strokeWidth="1.5" />
                ))}
          </g>
        ))}
        {[
          [44, 52], [44, 98], [44, 144],
          [98, 40], [98, 82], [98, 124], [98, 160],
          [152, 70], [152, 126],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" fill={i === 7 ? '#f3aea6' : i === 8 ? '#9fd6ad' : '#e9e9e4'} />
        ))}
      </g>
      <text x="660" y="310" textAnchor="middle" style={label}>Classified</text>
      <text x="660" y="334" textAnchor="middle" style={sub}>One of 41 clause types</text>

      <line x1="776" y1="160" x2="836" y2="160" stroke="#9fa1a6" strokeWidth="3" markerEnd="url(#pa-arrow)" />

      {/* 4. Sorted by risk */}
      <g transform="translate(856 58)">
        {[
          { y: 0, fill: '#f8d0cb', edge: '#b3261e', text: 'High', n: 3 },
          { y: 74, fill: '#f6e39a', edge: '#6e5000', text: 'Medium', n: 2 },
          { y: 148, fill: '#cbe9d3', edge: '#1f7038', text: 'Low', n: 4 },
        ].map((row) => (
          <g key={row.text} transform={`translate(0 ${row.y})`}>
            <rect x="5" y="7" width="290" height="60" rx="10" fill="#18191c" opacity="0.08" />
            <rect width="290" height="60" rx="10" fill={row.fill} />
            <rect width="8" height="60" rx="4" fill={row.edge} />
            <text x="26" y="37" fontFamily="Figtree, system-ui, sans-serif" fontSize="18" fontWeight="650" fill={row.edge}>
              {row.text}
            </text>
            {Array.from({ length: row.n }).map((_, i) => (
              <rect key={i} x={124 + i * 40} y="20" width="30" height="20" rx="5" fill="#fff" opacity="0.85" />
            ))}
          </g>
        ))}
      </g>
      <text x="1001" y="310" textAnchor="middle" style={label}>Sorted by risk</text>
      <text x="1001" y="334" textAnchor="middle" style={sub}>With confidence and page</text>
    </svg>
  )
}
