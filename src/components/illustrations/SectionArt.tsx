/** Poster-style drawings for the practice tiles. They bleed off the tile's bottom edge. */
const FONT = { fontFamily: "var(--font-latin-serif), serif" };

const ART = {
  vocabulary: (
    <>
      <g transform="rotate(-12 60 100)">
        <rect x="24" y="38" width="92" height="124" rx="10" fill="#0b1533" opacity=".18" />
        <rect x="18" y="32" width="92" height="124" rx="10" fill="#fff" />
        <path d="M64 68c-8-7-27-3-27 17 0 19 14 32 27 27 13 5 27-8 27-27 0-20-19-24-27-17z" fill="#d21e30" />
        <path d="M77 65c10 2 14 9 14 20 0 19-14 32-27 27 14-6 21-27 13-47z" fill="#a01424" />
        <path d="M64 68c0-10 3-15 8-19" stroke="#0b1533" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <g transform="rotate(8 142 100)">
        <rect x="100" y="34" width="92" height="124" rx="10" fill="#0b1533" opacity=".18" />
        <rect x="94" y="28" width="92" height="124" rx="10" fill="#0b2265" />
        <text x="140" y="94" textAnchor="middle" direction="ltr" fill="#fff" fontSize="25" fontWeight="700" style={FONT}>
          pomme
        </text>
      </g>
    </>
  ),
  speech: (
    <>
      <path d="M30 32h148q16 0 16 16v64q0 16-16 16H98l-34 30v-30H30q-16 0-16-16V48q0-16 16-16z" fill="#0b1533" opacity=".18" />
      <path d="M24 26h148q16 0 16 16v64q0 16-16 16H92l-34 30v-30H24q-16 0-16-16V42q0-16 16-16z" fill="#fff" />
      <path
        d="M34 66v16M54 54v40M74 62v24M94 44v60M114 58v32M134 50v48M154 66v16"
        stroke="#d21e30"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </>
  ),
  listening: (
    <>
      <path d="M40 120V96a60 60 0 0 1 120 0v24" fill="none" stroke="#0b1533" strokeWidth="16" />
      <path d="M41 90a60 60 0 0 1 50-53" fill="none" stroke="#5a6aa0" strokeWidth="5" strokeLinecap="round" />
      <rect x="16" y="94" width="42" height="68" rx="18" fill="#d21e30" />
      <rect x="46" y="90" width="20" height="76" rx="9" fill="#0b1533" />
      <rect x="142" y="94" width="42" height="68" rx="18" fill="#a01424" />
      <rect x="134" y="90" width="20" height="76" rx="9" fill="#0b1533" />
    </>
  ),
  exam: (
    <g transform="rotate(-6 100 100)">
      <rect x="42" y="22" width="126" height="160" rx="6" fill="#0b1533" opacity=".18" />
      <rect x="36" y="16" width="126" height="160" rx="6" fill="#fff" />
      <text x="51" y="50" direction="ltr" fill="#0b2265" fontSize="26" fontWeight="700" style={FONT}>
        DELF
      </text>
      <path d="M53 70h92M53 86h92M53 102h40" stroke="#b9c4da" strokeWidth="6" strokeLinecap="round" />
      <circle cx="128" cy="118" r="24" fill="#fff" stroke="#d21e30" strokeWidth="5" />
      <path d="M117 118l8 9 15-17" fill="none" stroke="#d21e30" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  reading: (
    <>
      <path d="M106 50c26-16 56-18 84-8v106c-28-8-58-6-84 10-26-16-56-18-84-10V42c28-10 58-8 84 8z" fill="#0b1533" opacity=".18" />
      <path d="M100 44c-26-16-56-18-84-8v106c28-8 58-6 84 10z" fill="#fff" />
      <path d="M100 44c26-16 56-18 84-8v106c-28-8-58-6-84 10z" fill="#dfe6ee" />
      <path d="M32 60c18-4 36-2 52 6M32 80c18-4 36-2 52 6M32 100c18-4 36-2 52 6" fill="none" stroke="#b9c4da" strokeWidth="6" strokeLinecap="round" />
      <path d="M116 66c16-8 34-10 52-6M116 86c16-8 34-10 52-6" fill="none" stroke="#9aa8c6" strokeWidth="6" strokeLinecap="round" />
      <path d="M142 30v52l11-9 11 9V31z" fill="#d21e30" />
    </>
  ),
  writing: (
    <>
      <rect x="28" y="36" width="126" height="140" rx="6" fill="#0b1533" opacity=".18" />
      <rect x="22" y="30" width="126" height="140" rx="6" fill="#fff" />
      <path d="M38 62h92M38 84h92" stroke="#b9c4da" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 112c10-16 16-14 14 0 10-16 18-14 16 0 8-10 14-10 20-2" fill="none" stroke="#0b2265" strokeWidth="6" strokeLinecap="round" />
      <g transform="rotate(38 96 112)">
        <path d="M86 96h20l-10 24z" fill="#dfe6ee" />
        <path d="M92.500 111h7L96 120z" fill="#0b1533" />
        <rect x="86" y="14" width="20" height="82" fill="#d21e30" />
        <rect x="98" y="14" width="8" height="82" fill="#a01424" />
        <rect x="86" y="4" width="20" height="12" rx="3" fill="#0b1533" />
      </g>
    </>
  ),
} as const;

export type ArtKey = keyof typeof ART;

export function SectionArt({ name, className }: { name: ArtKey; className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}
