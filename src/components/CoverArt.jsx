import React from 'react';

export function CoverArt({ coverId, alt = '', className = '' }) {
  const renderArtwork = () => {
    switch (coverId) {
      case 'dream-pop-ballad':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="dpb-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="55%" stopColor="#d1a3b2" />
                <stop offset="100%" stopColor="#4a1932" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#dpb-sky)" />
            <rect y="110" width="200" height="90" fill="#2c1623" />
            <path d="M0 116 Q70 105 140 115 T200 112 L200 140 L0 140 Z" fill="#63264a" opacity="0.7" />
            <rect x="26" y="132" width="148" height="44" rx="10" fill="#f3f4f6" />
            <rect x="34" y="140" width="132" height="14" rx="3" fill="#18181b" />
            <circle cx="52" cy="176" r="14" fill="#09090b" />
            <circle cx="148" cy="176" r="14" fill="#09090b" />
            <text x="100" y="34" textAnchor="middle" fill="#b91c52" fontSize="19" fontWeight="800" fontFamily="Georgia, serif" letterSpacing="1">HONEYMOON</text>
            <text x="100" y="50" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="600" letterSpacing="2">STARLINE TOURS</text>
          </svg>
        );
      case 'trap-rap':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <radialGradient id="tr-glow" cx="50%" cy="48%" r="60%">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="55%" stopColor="#9a3412" />
                <stop offset="100%" stopColor="#2a0a07" />
              </radialGradient>
            </defs>
            <rect width="200" height="200" fill="url(#tr-glow)" />
            <circle cx="100" cy="76" r="34" fill="#f97316" opacity="0.45" />
            <ellipse cx="100" cy="160" rx="74" ry="18" fill="#1c0805" />
            <path d="M90 145 C86 116 92 92 100 84 C108 92 114 116 110 145 Z" fill="#230b07" />
            <circle cx="100" cy="68" r="12" fill="#230b07" />
            <path d="M62 152 Q100 132 138 152" stroke="#fdba74" strokeWidth="2.5" fill="none" opacity="0.65" />
            <text x="20" y="32" fill="#fed7aa" fontSize="14" fontWeight="700" fontFamily="Georgia, serif" fontStyle="italic">Scarlet</text>
          </svg>
        );
      case 'dream-pop':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="dp-bw" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#52525b" />
                <stop offset="100%" stopColor="#09090b" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#dp-bw)" />
            <rect x="0" y="135" width="200" height="65" fill="#18181b" />
            <path d="M68 188 L76 108 Q100 94 124 108 L132 188 Z" fill="#e4e4e7" />
            <circle cx="100" cy="72" r="20" fill="#d4d4d8" />
            <path d="M78 72 Q82 46 100 46 Q118 46 122 76 L116 104 L84 104 Z" fill="#18181b" opacity="0.85" />
            <rect x="14" y="14" width="24" height="12" rx="2" fill="#09090b" />
            <text x="26" y="23" textAnchor="middle" fill="#e4e4e7" fontSize="6" fontWeight="700">EXPLICIT</text>
            <text x="100" y="176" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="800" letterSpacing="2">ULTRAVIOLENCE</text>
          </svg>
        );
      case 'pop-rap-ballad':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="prb-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="60%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#prb-sky)" />
            <polygon points="0,200 78,108 122,108 200,200" fill="#1e293b" />
            <line x1="100" y1="112" x2="100" y2="200" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="10 8" />
            <circle cx="62" cy="120" r="8" fill="#0f172a" />
            <rect x="55" y="128" width="14" height="28" rx="4" fill="#0f172a" />
            <text x="100" y="34" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800" letterSpacing="2.5">RECOVERY</text>
          </svg>
        );
      case 'alt-rock-ballads':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <rect width="200" height="200" fill="#f4f4f5" />
            <path d="M84 180 L90 120 L74 88 L88 46 L112 42 L126 78 L114 122 L120 180 Z" fill="#71717a" />
            <path d="M86 58 L112 52 L118 82 L94 94 Z" fill="#a1a1aa" />
            <path d="M74 88 L98 110 L114 122 L84 126 Z" fill="#52525b" opacity="0.65" />
          </svg>
        );
      case 'indie-pop':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="ip-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="55%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#ip-sky)" />
            <path d="M0 156 Q90 105 200 162 L200 200 L0 200 Z" fill="#271204" />
            <circle cx="88" cy="112" r="5" fill="#140802" />
            <rect x="85" y="117" width="6" height="22" fill="#140802" />
            <circle cx="114" cy="116" r="5" fill="#140802" />
            <rect x="111" y="121" width="6" height="22" fill="#140802" />
            <text x="16" y="28" fill="#1c0d04" fontSize="9" fontWeight="700" letterSpacing="1">HOT FUSS</text>
          </svg>
        );
      case 'electropop-ballad':
      case 'red-tv':
        return coverId === 'electropop-ballad' ? (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="epb-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#bfdbfe" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="#e5e7eb" />
            <rect x="16" y="14" width="168" height="148" fill="url(#epb-sky)" />
            <circle cx="102" cy="84" r="24" fill="#f3c6a5" />
            <path d="M74 88 Q76 52 104 52 Q132 52 130 92 Q120 78 102 78 Q84 78 74 88 Z" fill="#b47a44" />
            <path d="M62 162 Q100 120 142 162 Z" fill="#1e3a8a" opacity="0.7" />
            <text x="32" y="42" fill="#1e293b" fontSize="22" fontWeight="800" fontFamily="Georgia, serif">1989</text>
          </svg>
        ) : (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="red-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c2d12" />
                <stop offset="55%" stopColor="#451a03" />
                <stop offset="100%" stopColor="#18100c" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#red-bg)" />
            <path d="M36 200 L44 128 Q100 105 156 128 L164 200 Z" fill="#9a6b4c" />
            <ellipse cx="100" cy="62" rx="34" ry="14" fill="#9f1239" />
            <circle cx="100" cy="86" r="24" fill="#e8be9e" />
            <path d="M76 80 Q80 60 100 60 Q120 60 124 80" fill="#6b4423" />
            <path d="M92 98 Q100 104 108 98" stroke="#991b1b" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'sign-of-the-times':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="sot-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9f6b5a" />
                <stop offset="50%" stopColor="#523732" />
                <stop offset="100%" stopColor="#181214" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#sot-bg)" />
            <path d="M50 185 C42 125 65 82 108 74 C144 68 164 102 152 152 L144 195 Z" fill="#d6a58d" opacity="0.88" />
            <path d="M62 96 C48 64 78 30 112 42 C132 50 136 74 120 88 Z" fill="#181214" />
            <rect y="158" width="200" height="42" fill="#141013" opacity="0.55" />
          </svg>
        );
      case 'margaret':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <rect width="200" height="200" fill="#1e293b" />
            <rect x="8" y="8" width="184" height="184" fill="#334155" />
            <circle cx="104" cy="96" r="28" fill="#cbd5e1" />
            <path d="M66 192 Q104 134 142 192 Z" fill="#94a3b8" />
            <path d="M74 96 Q78 58 106 58 Q134 58 134 102 L124 128 L82 128 Z" fill="#0f172a" opacity="0.85" />
            <text x="16" y="28" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily="Georgia, serif">Did you know</text>
            <text x="16" y="42" fill="#fef08a" fontSize="10" fontWeight="600" fontFamily="Georgia, serif">Ocean Blvd</text>
          </svg>
        );
      case 'keane':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <rect width="200" height="200" fill="#fafaf9" />
            <circle cx="100" cy="100" r="56" fill="none" stroke="#4d7c0f" strokeWidth="6" strokeDasharray="8 6" opacity="0.7" />
            <circle cx="100" cy="100" r="46" fill="none" stroke="#65a30d" strokeWidth="3" strokeDasharray="4 6" opacity="0.55" />
            <text x="100" y="96" textAnchor="middle" fill="#1c1917" fontSize="22" fontWeight="800" fontFamily="Georgia, serif" letterSpacing="2">KEANE</text>
            <text x="100" y="114" textAnchor="middle" fill="#65a30d" fontSize="9" fontWeight="700" letterSpacing="1.5">HOPES AND FEARS</text>
          </svg>
        );
      case 'lord-huron':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="lh-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14532d" />
                <stop offset="60%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="url(#lh-bg)" />
            <polygon points="10,200 44,72 78,200" fill="#052e16" />
            <polygon points="124,200 158,64 192,200" fill="#052e16" />
            <circle cx="100" cy="126" r="14" fill="#fde047" opacity="0.25" />
            <circle cx="100" cy="126" r="5" fill="#fef08a" />
            <text x="100" y="34" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="800" letterSpacing="2">STRANGE TRAILS</text>
          </svg>
        );
      case 'synthwave-night':
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <linearGradient id="sw-sun" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff2e93" />
                <stop offset="100%" stopColor="#701a75" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" fill="#09030f" />
            <circle cx="100" cy="86" r="48" fill="url(#sw-sun)" />
            <rect y="94" width="200" height="6" fill="#09030f" />
            <rect y="106" width="200" height="6" fill="#09030f" />
            <rect y="118" width="200" height="82" fill="#0c0414" />
            <path d="M0 156 L200 156 M0 176 L200 176 M100 118 L20 200 M100 118 L180 200 M100 118 L100 200" stroke="#e11d74" strokeWidth="1.5" opacity="0.7" />
          </svg>
        );
      case 'dark-rnb':
      default:
        return (
          <svg viewBox="0 0 200 200" className="cover-svg" aria-hidden="true">
            <defs>
              <radialGradient id="drb-bg" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#db2777" />
                <stop offset="65%" stopColor="#4a044e" />
                <stop offset="100%" stopColor="#09050a" />
              </radialGradient>
            </defs>
            <rect width="200" height="200" fill="url(#drb-bg)" />
            <circle cx="100" cy="100" r="46" fill="none" stroke="#f9a8d4" strokeWidth="1.5" opacity="0.4" />
            <circle cx="100" cy="100" r="24" fill="#09050a" opacity="0.65" />
            <circle cx="100" cy="100" r="6" fill="#ff2e93" />
          </svg>
        );
    }
  };

  return (
    <div className={`cover-art-frame ${className}`} role="img" aria-label={alt}>
      {renderArtwork()}
    </div>
  );
}
