// Static line icons on a 32 × 32 grid, drawn in currentColor.
// Used for product groups, industries, capabilities and packaging formats.

const c = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

const paths = {
  // Product groups
  drop: ['M16 3.5C11 10.5 7.5 15 7.5 19.5a8.5 8.5 0 0 0 17 0C24.5 15 21 10.5 16 3.5Z', 'M11.5 20.5a4.5 4.5 0 0 0 4.5 4.5'],
  flask: ['M12.5 4h7', 'M14 4v8.5L6.8 25.2A2 2 0 0 0 8.5 28h15a2 2 0 0 0 1.7-2.8L18 12.5V4', 'M10.2 19.5h11.6', c(15, 23.5, 1), c(19, 22.5, 0.7)],
  pellets: [c(10, 11, 3.5), c(20.5, 9, 3), c(15.5, 18, 3.5), c(9, 24, 3), c(22.5, 22, 3.5)],
  molecule: [c(8, 22, 3.5), c(24, 22, 3.5), c(16, 8, 3.5), 'M10 19l4.2-7.6', 'M22 19l-4.2-7.6', 'M11.5 22h9'],
  slab: ['M4.5 12L16 6.5l11.5 5.5L16 17.5Z', 'M4.5 12v8.5L16 26l11.5-5.5V12', 'M16 17.5V26', 'M9 18.4l3 1.4'],
  ring: ['M16 3.5l10.8 6.25v12.5L16 28.5 5.2 22.25V9.75Z', c(16, 16, 5.5)],
  // Industries
  gear: [
    c(16, 16, 4),
    'M16 4.5v3M16 24.5v3M4.5 16h3M24.5 16h3M7.9 7.9l2.1 2.1M22 22l2.1 2.1M7.9 24.1l2.1-2.1M22 10l2.1-2.1',
    c(16, 16, 8.5),
  ],
  roller: ['M5.5 5h17v6.5h-17Z', 'M22.5 8.25h3.5v7H16v4', 'M14 19.25h4V28h-4Z'],
  bottle: ['M13 3.5h6v4l3.5 4.5v14a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V12l3.5-4.5Z', 'M9.5 15.5h13', 'M9.5 22h13'],
  bubbles: [c(11, 20, 6.5), c(22.5, 11, 4.5), c(23, 23.5, 2.5), c(12, 7, 2), 'M8 17.5a3.5 3.5 0 0 1 3-1.5'],
  road: ['M12 3.5L5 28.5', 'M20 3.5l7 25', 'M16 5v4', 'M16 13v4.5', 'M16 22v5.5'],
  spool: ['M8.5 4.5h15', 'M8.5 27.5h15', 'M11 4.5v23', 'M21 4.5v23', 'M11 10l10 3M11 15l10 3M11 20l10 3'],
  // Capabilities
  clipboard: ['M8 6h16v22H8Z', 'M12.5 3.5h7v5h-7Z', 'M11.5 14l1.8 1.8 3.2-3.3', 'M18.5 14.5h2.5', 'M11.5 20h9.5', 'M11.5 24h6'],
  document: ['M8 3.5h10.5l5.5 5.5v19.5H8Z', 'M18.5 3.5V9H24', 'M11.5 15h9', 'M11.5 19h9', 'M11.5 23h5.5'],
  route: [c(7, 25, 2.5), 'M24 18.5c-3.5-4.3-5.5-7.1-5.5-9.5a5.5 5.5 0 0 1 11 0c0 2.4-2 5.2-5.5 9.5Z', c(24, 9, 1.8), 'M9.5 25h6a4 4 0 0 0 0-8h-1a3.5 3.5 0 0 1 0-7h2'],
  // Packaging
  drum: ['M7.5 7a8.5 3 0 0 0 17 0a8.5 3 0 0 0-17 0', 'M7.5 7v18a8.5 3 0 0 0 17 0V7', 'M7.5 13.5a8.5 3 0 0 0 17 0', 'M7.5 19.5a8.5 3 0 0 0 17 0'],
  ibc: ['M5 8.5h22v17H5Z', 'M5 14.25h22M5 19.75h22M10.5 8.5v17M16 8.5v17M21.5 8.5v17', 'M13.5 5h5v3.5h-5Z', 'M4 27.5h24'],
  bag: ['M9 5h14l-1.5 4L24 27H8l2.5-18Z', 'M10.5 9h11', 'M12.5 16.5h7', 'M12.5 20.5h7'],
  jumbo: ['M6.5 11h19v16h-19Z', 'M9 11c0-5 5-5 5 0', 'M18 11c0-5 5-5 5 0', 'M6.5 17h19'],
  flexitank: ['M2.5 9h27v15h-27Z', 'M6 13.5c4-2.5 16-2.5 20 0v6c-4 2.5-16 2.5-20 0Z', 'M2.5 27h27'],
  iso: ['M2.5 8h27v16h-27Z', 'M2.5 8l4 4M29.5 8l-4 4M2.5 24l4-4M29.5 24l-4-4', 'M10 11h12a4.5 5 0 0 1 0 10H10a4.5 5 0 0 1 0-10Z'],
  vessel: ['M3 19.5h26l-3.5 7h-19Z', 'M7.5 19.5V13h9v6.5', 'M16.5 15h6v4.5', 'M10 13V9.5h4V13', 'M3 29.5c2.5 0 2.5-1 5-1s2.5 1 5 1 2.5-1 5-1 2.5 1 5 1 2.5-1 5-1'],
};

export default function Icon({ name, size = 32, className = 'icon' }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {d.map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  );
}
