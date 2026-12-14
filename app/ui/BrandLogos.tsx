// Custom brand marks where simple-icons' version isn't the one we want.

type Props = { x?: number; y?: number; size?: number };

// Multi-colour Google Ads mark (simple-icons only ships a single-colour version).
export function GoogleAdsLogo({ x, y, size = 24 }: Props) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <line x1="6" y1="18" x2="12" y2="6" stroke="#FBBC04" strokeWidth="6" strokeLinecap="round" />
      <line x1="12" y1="6" x2="18" y2="18" stroke="#4285F4" strokeWidth="6" strokeLinecap="round" />
      <circle cx="6" cy="18" r="3.4" fill="#34A853" />
    </svg>
  );
}

// Classic stacked-layers Redis mark.
export function RedisLogo({ x, y, size = 24 }: Props) {
  const layer = (cy: number, top: boolean) => (
    <g key={cy}>
      <path d={`M1.5 ${cy} L1.5 ${cy + 2.2} L12 ${cy + 6} L22.5 ${cy + 2.2} L22.5 ${cy} L12 ${cy + 3.8} Z`} fill="#A41E11" />
      <path d={`M12 ${cy - 3.8} L22.5 ${cy} L12 ${cy + 3.8} L1.5 ${cy} Z`} fill={top ? "#D82C20" : "#C6302B"} />
    </g>
  );
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {layer(15.6, false)}
      {layer(11.2, false)}
      {layer(6.8, true)}
      {/* star */}
      <path d="M8.6 4.6 l.7 1.3 1.5 .2 -1.1 1 .3 1.5 -1.4 -.7 -1.4 .7 .3 -1.5 -1.1 -1 1.5 -.2 z" fill="#ffffff" />
      {/* diamond */}
      <path d="M15.6 5.6 L18.4 6.8 L15.6 8 L12.8 6.8 Z" fill="#7A0C00" />
    </svg>
  );
}
