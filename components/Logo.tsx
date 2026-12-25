// Logo Purpose ID: rettangolo con due caselle, PURPOSE e ID, bordo sottile come il tratto del font.
export function Logo({ label = "Purpose ID" }: { label?: string }) {
  return (
    <svg className="mark" viewBox="0 0 140 40" role="img" aria-label={label}>
      <rect x="0.55" y="0.55" width="138.9" height="38.9" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M104 0.55V39.45" stroke="currentColor" strokeWidth="1.1" />
      <text x="52.5" y="26.5" textAnchor="middle" fontWeight="400" fontSize="18" fill="currentColor">PURPOSE</text>
      <text x="122" y="26.5" textAnchor="middle" fontWeight="400" fontSize="18" fill="currentColor">ID</text>
    </svg>
  );
}
