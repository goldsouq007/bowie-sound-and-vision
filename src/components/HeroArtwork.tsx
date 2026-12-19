export function HeroArtwork() {
  return (
    <svg
      viewBox="0 0 900 700"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id="sv-halo" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#e8b25a" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#c9772f" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0b0a08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sv-bolt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0c46a" />
          <stop offset="50%" stopColor="#e04a4a" />
          <stop offset="100%" stopColor="#8f2f3a" />
        </linearGradient>
        <linearGradient id="sv-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0e6d4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c9b89a" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Deep-space ground */}
      <rect width="900" height="700" fill="#0b0a08" />

      {/* Halo — the stardust circle of the Ziggy era */}
      <circle cx="450" cy="300" r="290" fill="url(#sv-halo)" />
      <circle cx="450" cy="300" r="196" fill="none" stroke="#e8b25a" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="450" cy="300" r="150" fill="none" stroke="#e8b25a" strokeOpacity="0.2" strokeWidth="1" />

      {/* Scattered stardust */}
      {[
        [120, 130, 2.4], [210, 80, 1.6], [330, 55, 2.0], [560, 70, 1.8], [690, 120, 2.6],
        [790, 210, 1.7], [110, 320, 1.9], [80, 470, 2.2], [180, 560, 1.5], [300, 620, 2.1],
        [620, 600, 1.8], [760, 520, 2.3], [830, 420, 1.6], [700, 300, 1.4], [250, 210, 1.5],
        [500, 160, 1.7], [640, 210, 1.3], [360, 660, 1.6], [520, 650, 1.9],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#f0dcc0" opacity={0.5 + (i % 4) * 0.12}>
          <animate
            attributeName="opacity"
            values={`${0.25 + (i % 3) * 0.1};0.85;${0.25 + (i % 3) * 0.1}`}
            dur={`${3 + (i % 5)}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}

      {/* Abstract face in profile — the silhouette of reinvention */}
      <g opacity="0.92">
        <path
          d="M450 130
             C 505 130, 545 168, 548 220
             C 550 252, 542 276, 552 296
             C 560 312, 558 322, 548 330
             L 540 336
             C 536 356, 530 368, 518 372
             C 512 396, 520 430, 508 452
             C 496 476, 470 486, 448 484
             C 430 500, 404 502, 390 490
             L 390 130 Z"
          fill="url(#sv-face)"
        />
        {/* The painted Ziggy circle across the forehead */}
        <ellipse cx="492" cy="196" rx="34" ry="9" fill="none" stroke="#b8892f" strokeWidth="4" opacity="0.85" transform="rotate(-12 492 196)" />
        {/* Closed eye — serene, otherworldly */}
        <path d="M470 246 Q 492 258 514 246" fill="none" stroke="#2a2015" strokeWidth="4" strokeLinecap="round" />
        {/* Lip line */}
        <path d="M498 330 Q 512 336 524 330" fill="none" stroke="#5a3a3a" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* The Aladdin Sane lightning bolt across the composition */}
      <path
        d="M430 320 L 505 250 L 470 335 L 560 300 L 460 470 L 492 358 L 415 390 Z"
        fill="url(#sv-bolt)"
        opacity="0.92"
      />
      <path
        d="M430 320 L 505 250 L 470 335 L 560 300 L 460 470 L 492 358 L 415 390 Z"
        fill="none"
        stroke="#1a0f0f"
        strokeWidth="3"
        opacity="0.4"
      />

      {/* Berlin-era horizon bars, bottom right — the Wall and the grey city */}
      <g opacity="0.5">
        <rect x="640" y="560" width="260" height="10" fill="#9fb3a8" opacity="0.4" />
        <rect x="680" y="586" width="220" height="8" fill="#9fb3a8" opacity="0.3" />
        <rect x="620" y="610" width="280" height="6" fill="#9fb3a8" opacity="0.22" />
        <rect x="700" y="630" width="200" height="5" fill="#9fb3a8" opacity="0.16" />
      </g>

      {/* Blackstar — the five-pointed star, upper left */}
      <g transform="translate(130 480)" opacity="0.8">
        <path
          d="M0 -46 L 13.4 -14.2 L 43.7 -14.2 L 15.2 5.4 L 26.3 37.2 L 0 17.6 L -26.3 37.2 L -15.2 5.4 L -43.7 -14.2 L -13.4 -14.2 Z"
          fill="none"
          stroke="#d4af6a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="0" r="4.5" fill="none" stroke="#d4af6a" strokeWidth="1.5" />
      </g>

      {/* Lets Dance neon arc, lower left */}
      <path
        d="M60 640 Q 200 560 340 620"
        fill="none"
        stroke="#4fbf9f"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M90 660 Q 210 596 320 644"
        fill="none"
        stroke="#4fbf9f"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Vignette to seat the artwork in the page */}
      <rect width="900" height="700" fill="url(#sv-vignette)" />
      <defs>
        <radialGradient id="sv-vignette" cx="50%" cy="50%" r="75%">
          <stop offset="55%" stopColor="#0b0a08" stopOpacity="0" />
          <stop offset="100%" stopColor="#0b0a08" stopOpacity="0.75" />
        </radialGradient>
      </defs>
    </svg>
  );
}
