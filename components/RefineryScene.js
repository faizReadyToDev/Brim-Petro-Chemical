// Static illustration of a processing site at dusk: columns, spheres, tank farm,
// pipe rack, a flare stack and a distant plant on the horizon. No motion of any kind.

// Deterministic pseudo-random values so the server and client render the same stars.
function seeded(n, seed) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  });
}

export default function RefineryScene() {
  const ground = 380;
  const columns = [
    { x: 830, w: 34, h: 250 },
    { x: 880, w: 24, h: 200 },
    { x: 922, w: 40, h: 300 },
    { x: 978, w: 22, h: 170 },
  ];
  const spheres = [
    { cx: 560, r: 50 },
    { cx: 680, r: 42 },
  ];
  const tanks = [
    { x: 40, w: 120, h: 84 },
    { x: 180, w: 96, h: 66 },
    { x: 296, w: 130, h: 92 },
    { x: 1040, w: 110, h: 96 },
  ];
  // Distant plant silhouette on the horizon.
  const far = [
    { x: 70, w: 10, h: 60 },
    { x: 86, w: 6, h: 42 },
    { x: 214, w: 46, h: 22 },
    { x: 360, w: 8, h: 74 },
    { x: 376, w: 12, h: 52 },
    { x: 452, w: 58, h: 26 },
    { x: 610, w: 7, h: 56 },
    { x: 744, w: 40, h: 30 },
    { x: 790, w: 6, h: 68 },
    { x: 1104, w: 9, h: 58 },
  ];

  const r = seeded(150, 7);
  const stars = Array.from({ length: 50 }, (_, i) => ({
    x: 420 + r[i * 3] * 820,
    y: 10 + r[i * 3 + 1] * 190,
    s: 0.5 + r[i * 3 + 2] * 1.1,
  }));

  return (
    <svg
      className="scene"
      viewBox="0 0 1240 440"
      preserveAspectRatio="xMaxYMax slice"
      role="img"
      aria-label="Illustration of a petrochemical processing site at dusk with distillation columns, storage spheres, tanks and a flare stack"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0a0a" stopOpacity="0" />
          <stop offset=".55" stopColor="#151515" stopOpacity=".7" />
          <stop offset="1" stopColor="#2b2b2b" />
        </linearGradient>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9a75f" stopOpacity="0" />
          <stop offset=".75" stopColor="#e9a75f" stopOpacity=".2" />
          <stop offset="1" stopColor="#f2c27e" stopOpacity=".34" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e6eef2" />
          <stop offset=".35" stopColor="#b7c8d4" />
          <stop offset="1" stopColor="#5f788a" />
        </linearGradient>
        <linearGradient id="steelDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5d7d93" />
          <stop offset="1" stopColor="#2b4a60" />
        </linearGradient>
        <linearGradient id="warmEdge" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffb06a" stopOpacity=".38" />
          <stop offset=".5" stopColor="#ffb06a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sphere" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#cfdbe3" />
          <stop offset="1" stopColor="#6f8798" />
        </radialGradient>
        <radialGradient id="flame" cx=".5" cy=".8" r=".7">
          <stop offset="0" stopColor="#fff6d8" />
          <stop offset=".4" stopColor="#ffb347" />
          <stop offset="1" stopColor="#e80808" />
        </radialGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ff9a4a" stopOpacity=".5" />
          <stop offset=".45" stopColor="#ff9a4a" stopOpacity=".14" />
          <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd58a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffd58a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121212" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
        <linearGradient id="streak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb347" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1240" height="440" fill="url(#sky)" />
      <rect x="0" y="180" width="1240" height="150" fill="url(#dusk)" />

      {/* stars */}
      <g fill="#f4ecd8">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.s.toFixed(2)} opacity={(0.25 + (s.s - 0.5) * 0.5).toFixed(2)} />
        ))}
      </g>

      {/* flare glow sits behind everything else */}
      <circle cx="1190" cy="128" r="124" fill="url(#glow)" />

      {/* distant plant on the horizon */}
      <g fill="#1f1f1f">
        {far.map((f, i) => (
          <rect key={i} x={f.x} y={300 - f.h} width={f.w} height={f.h + 20} />
        ))}
      </g>
      <g fill="#ffd58a">
        {far
          .filter((f) => f.h > 50)
          .map((f, i) => (
            <circle key={i} cx={f.x + f.w / 2} cy={300 - f.h - 2} r="1.6" />
          ))}
      </g>

      {/* distant ridge */}
      <path d="M0 330 L120 300 L260 318 L420 288 L560 312 L720 286 L880 310 L1040 292 L1240 316 L1240 440 L0 440Z" fill="#1c1c1c" />

      {/* flare stack */}
      <rect x="1183" y="104" width="14" height={ground - 104} fill="url(#steelDark)" />
      <path d="M1176 112 L1204 112 M1178 150 L1202 150 M1176 220 L1204 220 M1174 290 L1206 290" stroke="#9fb4c3" strokeWidth="3" />
      <path d="M1170 380 L1183 300 M1210 380 L1197 300" stroke="#4f6f86" strokeWidth="2" />
      <path d="M1190 34 C1172 62 1172 84 1183 104 L1197 104 C1208 84 1206 62 1190 34Z" fill="url(#flame)" />
      <path d="M1190 62 C1184 76 1184 90 1187 104 L1193 104 C1196 90 1196 76 1190 62Z" fill="#fff6d8" opacity=".85" />

      {/* pipe rack */}
      <g stroke="#8ea6b6" strokeWidth="4">
        <line x1="0" y1="320" x2="1240" y2="320" />
        <line x1="0" y1="334" x2="1240" y2="334" />
      </g>
      <line x1="0" y1="327" x2="1240" y2="327" stroke="#b8893f" strokeWidth="2" opacity=".7" />
      <g fill="#4f6f86">
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={20 + i * 70} y="316" width="5" height={ground - 316} />
        ))}
      </g>

      {/* overhead lines from the columns to the spheres */}
      <g fill="none" stroke="#9fb4c3" strokeWidth="3" strokeLinejoin="round">
        <path d={`M847 ${ground - 150} H760 V${ground - 120} H${680 + 42}`} />
        <path d={`M942 ${ground - 110} H990`} />
        <path d={`M892 ${ground - 60} V320`} />
      </g>
      <g fill="#c7d5de">
        <rect x="755" y={ground - 154} width="10" height="8" />
        <rect x="755" y={ground - 124} width="10" height="8" />
      </g>

      {/* distillation columns */}
      {columns.map((c, i) => {
        const platforms = Math.floor(c.h / 46);
        return (
          <g key={i}>
            <rect x={c.x} y={ground - c.h} width={c.w} height={c.h} rx={c.w / 2} fill="url(#steel)" />
            <rect x={c.x} y={ground - c.h + c.w / 2} width={c.w} height={c.h - c.w / 2} fill="url(#warmEdge)" />
            <rect x={c.x + c.w * 0.62} y={ground - c.h + 8} width={c.w * 0.38} height={c.h - 8} fill="#000" opacity=".12" />
            {Array.from({ length: platforms }, (_, k) => {
              const y = ground - c.h + 30 + k * 46;
              return (
                <g key={k}>
                  <rect x={c.x - 6} y={y} width={c.w + 12} height="3" fill="#2b4a60" />
                  <path d={`M${c.x - 6} ${y} v-9 h${c.w + 12} v9`} fill="none" stroke="#4f6f86" strokeWidth="1" />
                  <circle cx={c.x - 2} cy={y - 4} r="5" fill="url(#lamp)" />
                  <circle cx={c.x - 2} cy={y - 4} r="1.4" fill="#ffe2a6" />
                </g>
              );
            })}
            <rect x={c.x + c.w / 2 - 1.5} y={ground - c.h - 18} width="3" height="18" fill="#9fb4c3" />
            <circle cx={c.x + c.w / 2} cy={ground - c.h - 20} r="7" fill="url(#lamp)" />
            <circle cx={c.x + c.w / 2} cy={ground - c.h - 20} r="2" fill="#e80808" />
          </g>
        );
      })}

      {/* ladder on the tallest column */}
      <g stroke="#2b4a60" strokeWidth="1.2">
        <line x1="967" y1={ground - 290} x2="967" y2={ground} />
        <line x1="973" y1={ground - 290} x2="973" y2={ground} />
        {Array.from({ length: 36 }, (_, k) => (
          <line key={k} x1="967" x2="973" y1={ground - 286 + k * 8} y2={ground - 286 + k * 8} />
        ))}
      </g>

      {/* storage spheres */}
      {spheres.map((s, i) => (
        <g key={i}>
          <g fill="#3e5f76">
            {[-0.7, -0.25, 0.25, 0.7].map((f, k) => (
              <rect key={k} x={s.cx + f * s.r - 2.5} y={ground - s.r - 8} width="5" height={s.r + 8} />
            ))}
          </g>
          <path
            d={`M${s.cx - s.r * 0.7} ${ground - 8} L${s.cx - s.r * 0.25} ${ground - s.r + 4} L${s.cx + s.r * 0.25} ${ground - 8} L${s.cx + s.r * 0.7} ${ground - s.r + 4}`}
            fill="none"
            stroke="#3e5f76"
            strokeWidth="1.5"
          />
          <circle cx={s.cx} cy={ground - s.r - 14} r={s.r} fill="url(#sphere)" />
          <circle cx={s.cx} cy={ground - s.r - 14} r={s.r} fill="url(#warmEdge)" />
          <ellipse cx={s.cx} cy={ground - 14} rx={s.r * 0.9} ry="5" fill="#0c0c0c" opacity=".35" />
          <path d={`M${s.cx - s.r} ${ground - s.r - 14} A ${s.r} ${s.r * 0.28} 0 0 0 ${s.cx + s.r} ${ground - s.r - 14}`} fill="none" stroke="#7d95a6" strokeWidth="2" />
          <path d={`M${s.cx} ${ground - 2 * s.r - 14} A ${s.r * 0.32} ${s.r} 0 0 0 ${s.cx} ${ground - 14}`} fill="none" stroke="#7d95a6" strokeWidth="1.2" opacity=".7" />
        </g>
      ))}

      {/* tank farm */}
      {tanks.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={ground - t.h} width={t.w} height={t.h} fill="url(#steel)" />
          <path d={`M${t.x} ${ground - t.h} Q ${t.x + t.w / 2} ${ground - t.h - 16} ${t.x + t.w} ${ground - t.h}Z`} fill="#e9f0f4" />
          {[0.33, 0.66].map((f, k) => (
            <line key={k} x1={t.x} x2={t.x + t.w} y1={ground - t.h * f} y2={ground - t.h * f} stroke="#7d95a6" strokeWidth="1.5" />
          ))}
          <path d={`M${t.x + t.w * 0.8} ${ground} L${t.x + t.w * 0.8} ${ground - t.h} `} stroke="#2b4a60" strokeWidth="2" />
          <path d={`M${t.x + t.w * 0.08} ${ground} L${t.x + t.w * 0.55} ${ground - t.h + 2}`} stroke="#2b4a60" strokeWidth="1.5" opacity=".55" />
          <rect x={t.x + 10} y={ground - t.h * 0.55} width={t.w * 0.34} height="10" fill="#e80808" />
          <circle cx={t.x + t.w * 0.55} cy={ground - t.h - 10} r="6" fill="url(#lamp)" />
          <circle cx={t.x + t.w * 0.55} cy={ground - t.h - 10} r="1.5" fill="#ffe2a6" />
        </g>
      ))}

      {/* ground and still water reflecting the plant */}
      <rect x="0" y={ground} width="1240" height={440 - ground} fill="url(#water)" />
      <g opacity=".16">
        {columns.map((c, i) => (
          <rect key={i} x={c.x} y={ground + 3} width={c.w} height={Math.min(c.h * 0.22, 57)} fill="#b7c8d4" />
        ))}
        {spheres.map((s, i) => (
          <ellipse key={i} cx={s.cx} cy={ground + 18} rx={s.r * 0.8} ry="14" fill="#b7c8d4" />
        ))}
        {tanks.map((t, i) => (
          <rect key={i} x={t.x} y={ground + 3} width={t.w} height="22" fill="#b7c8d4" />
        ))}
      </g>
      <rect x="1184" y={ground + 3} width="12" height="54" fill="url(#streak)" />
      <g stroke="#121212" strokeWidth="2">
        {[392, 402, 414, 428].map((y) => (
          <line key={y} x1="0" x2="1240" y1={y} y2={y} />
        ))}
      </g>
      <rect x="0" y={ground} width="1240" height="2" fill="#d9b56e" opacity=".45" />
    </svg>
  );
}
