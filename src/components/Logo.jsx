const Logo = ({ size = 40 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="liquid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Glass body - triangle */}
      <path d="M25 15 L75 15 L52 72 L48 72 Z" fill="url(#grad)" opacity="0.2" />
      <path d="M25 15 L75 15 L52 72 L48 72 Z" stroke="url(#grad)" strokeWidth="2.5" fill="none" />

      {/* Liquid fill */}
      <path d="M30 30 L70 30 L54 68 L46 68 Z" fill="url(#liquid)" opacity="0.35" />

      {/* Wave inside liquid */}
      <path
        d="M32 42 C38 38, 44 46, 50 42 C56 38, 62 46, 68 42"
        stroke="url(#liquid)"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M34 50 C40 46, 46 54, 50 50 C54 46, 60 54, 66 50"
        stroke="url(#liquid)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
      />

      {/* Glass rim */}
      <line x1="22" y1="15" x2="78" y2="15" stroke="url(#grad)" strokeWidth="3" strokeLinecap="round" />

      {/* Stem */}
      <line x1="50" y1="72" x2="50" y2="84" stroke="url(#grad)" strokeWidth="2.5" />

      {/* Base */}
      <path
        d="M38 84 C38 84, 50 88, 62 84"
        stroke="url(#grad)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Bubbles */}
      <circle cx="42" cy="38" r="2" fill="#c084fc" opacity="0.6" />
      <circle cx="55" cy="44" r="1.5" fill="#818cf8" opacity="0.5" />
      <circle cx="48" cy="52" r="2.5" fill="#38bdf8" opacity="0.4" />

      {/* Psychedelic swirl on glass */}
      <path
        d="M40 20 C42 24, 38 28, 42 32"
        stroke="#c084fc"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
    </svg>
  );
};

export default Logo;
