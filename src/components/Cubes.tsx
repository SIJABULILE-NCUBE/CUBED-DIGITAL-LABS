// The cube theme. Cube is the small logo mark, CubeCluster is the larger glass arrangement.

export function Cube({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor">
      <path d="M12 1.5 21.5 7 12 12.5 2.5 7Z" opacity="1" />
      <path d="M2 8.2 11.4 13.600V23L2 17.500Z" opacity="0.72" />
      <path d="M22 8.2 12.6 13.600V23L22 17.500Z" opacity="0.46" />
    </svg>
  )
}

// Where each cube sits. Drawn back to front, so nearer cubes overlap the ones behind.
const layouts = {
  3: [
    { x: 160, y: 78, solid: true },
    { x: 108, y: 168, solid: false },
    { x: 212, y: 168, solid: false },
  ],
  5: [
    { x: 160, y: 58, solid: false },
    { x: 108, y: 148, solid: true },
    { x: 212, y: 148, solid: false },
    { x: 56, y: 238, solid: false },
    { x: 160, y: 238, solid: false },
  ],
}

export function CubeCluster({ count, onTeal = false, className = '' }: { count: 3 | 5; onTeal?: boolean; className?: string }) {
  const line = onTeal ? '#ffffff' : 'var(--link)'
  return (
    <svg aria-hidden="true" viewBox={`0 0 320 ${count === 3 ? 260 : 330}`} className={className}>
      {layouts[count].map(({ x, y, solid }) => {
        const color = solid && !onTeal ? 'var(--color-copper)' : line
        return (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke={color} strokeWidth="1.5" strokeLinejoin="round">
            <path d="M0-56 48-28 0 0-48-28Z" fill={color} fillOpacity={solid ? 0.9 : 0.2} />
            <path d="M-48-28 0 0V56L-48 28Z" fill={color} fillOpacity={solid ? 0.62 : 0.1} />
            <path d="M48-28 0 0V56L48 28Z" fill={color} fillOpacity={solid ? 0.4 : 0.05} />
          </g>
        )
      })}
    </svg>
  )
}
