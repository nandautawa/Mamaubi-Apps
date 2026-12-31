export function TastingBoxArt() {
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-[#f3ece0] p-6"
      aria-label="Mamaubi Tasting Trio box illustration"
    >
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full max-w-[320px]"
        role="img"
        aria-label="Three colorful sweet potato halves inside a warm kraft tasting box"
      >
        <ellipse cx="180" cy="226" rx="128" ry="16" fill="#2B1822" fillOpacity="0.09" />
        {/* Box back */}
        <path
          d="M52 118 L180 78 L308 118 L308 206 L180 238 L52 206 Z"
          fill="#DFC6A2"
          stroke="#2B1822"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Golden Honey half */}
        <g transform="translate(88 92) rotate(-14)">
          <ellipse cx="38" cy="54" rx="34" ry="48" fill="#5D352B" stroke="#2B1822" strokeWidth="2.5" />
          <ellipse cx="38" cy="54" rx="26" ry="39" fill="#E89611" />
          <ellipse cx="35" cy="48" rx="14" ry="22" fill="#F6BA42" fillOpacity="0.7" />
          <rect x="29" y="45" width="16" height="12" rx="3" fill="#FFF7DC" stroke="#2B1822" strokeWidth="1.5" />
        </g>
        {/* Purple Ubi half */}
        <g transform="translate(142 74)">
          <ellipse cx="38" cy="54" rx="34" ry="50" fill="#46253A" stroke="#2B1822" strokeWidth="2.5" />
          <ellipse cx="38" cy="54" rx="26" ry="41" fill="#7D45A1" />
          <ellipse cx="35" cy="48" rx="14" ry="24" fill="#A16AC4" fillOpacity="0.55" />
          <circle cx="30" cy="42" r="2.2" fill="#2B1822" />
          <circle cx="44" cy="39" r="2.2" fill="#2B1822" />
          <circle cx="36" cy="58" r="2.2" fill="#FFF5E6" />
          <circle cx="48" cy="55" r="2.2" fill="#2B1822" />
          <circle cx="29" cy="67" r="2" fill="#FFF5E6" />
        </g>
        {/* Brulee half */}
        <g transform="translate(198 94) rotate(13)">
          <ellipse cx="38" cy="54" rx="34" ry="48" fill="#633322" stroke="#2B1822" strokeWidth="2.5" />
          <ellipse cx="38" cy="54" rx="26" ry="39" fill="#C9640E" />
          <path d="M22 40 L54 32 L50 68 L20 62 Z" fill="#F4B23E" fillOpacity="0.72" />
          <path d="M28 36 L44 70" stroke="#FFF6D6" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* Box front */}
        <path
          d="M52 146 L180 180 L308 146 L308 206 L180 238 L52 206 Z"
          fill="#EBD6B7"
          stroke="#2B1822"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M180 180 L180 238" stroke="#2B1822" strokeWidth="2.2" />
        {/* Twine bow */}
        <path d="M116 163 L116 221" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        <path d="M244 163 L244 221" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        <circle cx="180" cy="198" r="14" fill="#2B1822" />
        <path d="M174 196 L186 196 M174 202 L186 202" stroke="#E89611" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </div>
  )
}
