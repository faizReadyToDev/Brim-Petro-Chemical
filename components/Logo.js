// Brim mark: a droplet filled to the brim of a vessel line.
export default function Logo({ light = false }) {
  const ink = light ? '#ffffff' : 'currentColor';
  return (
    <span className="logo">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <path d="M17 3 C11 11 7 16 7 21 a10 10 0 0 0 20 0 C27 16 23 11 17 3Z" fill="#e0482b" />
        <path d="M5 21 H29" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M10.5 25 a7 7 0 0 0 13 0" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        <span className="logo-name">Brim</span>
        <span className="logo-sub">Petro Chemical</span>
      </span>
    </span>
  );
}
