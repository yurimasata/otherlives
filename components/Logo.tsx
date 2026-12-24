// Logo Purposy: griglia quadrata, cella in alto a sinistra piena, nome nella cella in basso.
export function Logo({ label = "Purposy" }: { label?: string }) {
  return (
    <svg className="mark" viewBox="0 0 100 100" role="img" aria-label={label}>
      <rect x="2" y="2" width="48" height="48" fill="var(--mark-fill,#8e5670)" />
      <rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M2 50H98M50 2V50" stroke="currentColor" strokeWidth="3" />
      <text x="50" y="80.5" textAnchor="middle" fontFamily="'Roboto Mono',ui-monospace,Menlo,monospace" fontWeight="400" fontSize="18.5" textLength="78" lengthAdjust="spacingAndGlyphs" fill="currentColor">PURPOSY</text>
    </svg>
  );
}
