/**
 * A métro platform: vaulted white tiles, the station plate, two posters,
 * seats, a suitcase and a pigeon. Light comes from the lamp above.
 * Drawn in navy and white; the seats are the only red.
 */
export function StationScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="tiles" width="64" height="48" patternUnits="userSpaceOnUse">
          <rect width="64" height="48" fill="#cfd9e6" />
          {[
            [1, 1],
            [-31, 25],
            [33, 25],
          ].map(([x, y]) => (
            <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
              <rect width="62" height="22" fill="#f4f8fb" />
              <path d="M0 0h62l-5 4H5z" fill="#fff" />
              <path d="M0 22h62l-5-4H5z" fill="#d9e3ed" />
              <path d="M62 0v22l-5-4V4z" fill="#e6edf4" />
            </g>
          ))}
        </pattern>
        <linearGradient id="vault" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1c5c" stopOpacity=".88" />
          <stop offset=".2" stopColor="#1c3a86" stopOpacity=".38" />
          <stop offset=".42" stopColor="#1c3a86" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f86b8" />
          <stop offset="1" stopColor="#dbe4f2" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d6a86" />
          <stop offset="1" stopColor="#3d4865" />
        </linearGradient>
        <clipPath id="posterA">
          <rect x="112" y="432" width="236" height="250" />
        </clipPath>
        <clipPath id="posterB">
          <rect x="452" y="432" width="236" height="250" />
        </clipPath>
      </defs>

      {/* wall and vault */}
      <rect width="800" height="770" fill="url(#tiles)" />
      <rect width="800" height="770" fill="url(#vault)" />

      {/* lamp */}
      <path d="M150 116h500l70 130H80z" fill="#fff" opacity=".16" />
      <rect x="140" y="92" width="520" height="26" rx="6" fill="#ffffff" />
      <rect x="140" y="84" width="520" height="10" rx="4" fill="#0b1f63" />

      {/* station plate */}
      <rect x="86" y="236" width="644" height="150" fill="#0b1f63" opacity=".22" />
      <rect x="78" y="226" width="644" height="150" rx="4" fill="#fff" />
      <rect x="86" y="234" width="628" height="134" rx="2" fill="#0b2265" />
      <path d="M86 234h628v30L86 300z" fill="#fff" opacity=".07" />
      <text
        x="400"
        y="337"
        textAnchor="middle"
        direction="ltr"
        fill="#fff"
        fontSize="100"
        fontWeight="700"
        style={{ fontFamily: "var(--font-sans), sans-serif", letterSpacing: "4px" }}
      >
        BONJOUR
      </text>

      {/* poster frames */}
      {[100, 440].map((x) => (
        <g key={x}>
          <rect x={x + 8} y="428" width="260" height="274" fill="#0b1f63" opacity=".2" />
          <rect x={x} y="420" width="260" height="274" fill="#16295c" />
          <path d={`M${x} 420h260l-12 12H${x + 12}v250l-12 12z`} fill="#33487f" />
        </g>
      ))}

      {/* poster: Eiffel Tower at dusk */}
      <g clipPath="url(#posterA)">
        <rect x="112" y="432" width="236" height="250" fill="url(#dusk)" />
        <circle cx="292" cy="520" r="32" fill="#ffffff" />
        <path d="M112 640c40-26 70-14 104-22s80-24 132-6v70H112z" fill="#4a639c" />
        <path
          d="M228 444h4l4 62c4 52 20 108 50 156h-32c-4-22-12-34-24-34s-20 12-24 34h-32c30-48 46-104 50-156z"
          fill="#0b2265"
        />
        <path d="M232 444l4 62c4 52 20 108 50 156h-14c-24-46-37-104-40-156z" fill="#2b4585" />
        <path d="M210 548h40v8h-40zM194 602h72v10h-72z" fill="#0b2265" />
        <path d="M112 658c60-12 160-12 236 0v24H112z" fill="#081638" />
      </g>

      {/* poster: a coffee */}
      <g clipPath="url(#posterB)">
        <rect x="452" y="432" width="236" height="250" fill="#c3cee4" />
        <ellipse cx="572" cy="646" rx="106" ry="20" fill="#9fb0d0" />
        <ellipse cx="562" cy="636" rx="100" ry="19" fill="#fff" />
        <ellipse cx="562" cy="631" rx="60" ry="10" fill="#dfe6ee" />
        <path d="M620 550c46-8 50 44-6 50" fill="none" stroke="#fff" strokeWidth="13" />
        <path d="M498 532h128c0 58-20 96-64 96s-64-38-64-96z" fill="#fff" />
        <path d="M596 532h30c0 58-20 96-64 96 26-14 34-54 34-96z" fill="#dfe6ee" />
        <ellipse cx="562" cy="532" rx="64" ry="14" fill="#f3f6fa" />
        <ellipse cx="562" cy="534" rx="54" ry="10" fill="#0b2265" />
        <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round">
          <path d="M542 504c-14-18 12-26 0-44" />
          <path d="M580 504c-14-18 12-26 0-44" />
        </g>
      </g>

      {/* platform */}
      <rect y="756" width="800" height="18" fill="#0b1f63" />
      <rect y="770" width="800" height="130" fill="url(#floor)" />
      <rect y="862" width="800" height="18" fill="#c3cee4" />
      <rect y="880" width="800" height="20" fill="#1d2542" />

      {/* seats */}
      <rect x="296" y="752" width="232" height="9" fill="#1d2542" />
      {[304, 380, 456].map((x) => (
        <g key={x}>
          <path d={`M${x + 27} 754h10v46h-10z`} fill="#1d2542" />
          <path d={`M${x} 712q0-16 16-16h32q16 0 16 16v24q0 22-22 22h-20q-22 0-22-22z`} fill="#d21e30" />
          <path d={`M${x + 46} 696h2q16 0 16 16v24q0 22-22 22h-8q16-6 16-28z`} fill="#a01424" />
        </g>
      ))}

      {/* suitcase */}
      <ellipse cx="636" cy="840" rx="66" ry="8" fill="#1d2542" opacity=".5" />
      <path d="M612 728v-28h40v28" fill="none" stroke="#1d2542" strokeWidth="8" />
      <rect x="582" y="724" width="100" height="110" rx="12" fill="#2b4585" />
      <path d="M656 724h14q12 0 12 12v86q0 12-12 12h-14z" fill="#1a2f68" />
      <path d="M602 724v110M642 724v110" stroke="#1a2f68" strokeWidth="5" />
      <circle cx="622" cy="774" r="14" fill="#c3cee4" />
      <path d="M592 832h14v8h-14zM658 832h14v8h-14z" fill="#1d2542" />

      {/* pigeon */}
      <ellipse cx="200" cy="843" rx="44" ry="6" fill="#1d2542" opacity=".5" />
      <path d="M192 818v24M206 818v24" stroke="#4a5f8f" strokeWidth="4" />
      <path
        d="M136 816l38-30c12-12 34-14 46-4 6-20 12-32 26-32 12 0 18 8 18 18-2 34-22 58-56 58-22 0-46-2-72-10z"
        fill="#8c9bb8"
      />
      <path d="M136 816l38-30c18-2 38 6 42 20-16 14-44 16-80 10z" fill="#647394" />
      <path d="M222 776c10 6 28 8 40 2-3 12-9 21-17 28-11-6-20-16-23-30z" fill="#4a5f8f" />
      <circle cx="250" cy="763" r="3.500" fill="#1d2542" />
      <path d="M263 763l14 5-14 5z" fill="#c3cee4" />
    </svg>
  );
}
