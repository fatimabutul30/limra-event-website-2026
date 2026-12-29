import { ServiceMotif } from '../config/siteConfig';

interface ServiceVisualProps {
  motif: ServiceMotif;
  title: string;
}

const MOTIF_CONFIG: Record<
  ServiceMotif,
  { bg: string; glow: string; stroke: string; accent: string; caption: string }
> = {
  engagement: {
    bg: 'from-[#1f1a16] via-[#141315] to-[#0c0c0e]',
    glow: 'rgba(231, 201, 143, 0.22)',
    stroke: '#d4af6a',
    accent: '#f5e1b5',
    caption: 'Intimate Ring Ceremony Ambience',
  },
  birthday: {
    bg: 'from-[#221914] via-[#151315] to-[#0b0b0d]',
    glow: 'rgba(229, 175, 102, 0.24)',
    stroke: '#e0b86b',
    accent: '#f7e5be',
    caption: 'Milestone Lighting & Backdrop Design',
  },
  haldi: {
    bg: 'from-[#2a1f10] via-[#171310] to-[#0c0b0a]',
    glow: 'rgba(240, 190, 82, 0.28)',
    stroke: '#e5b857',
    accent: '#fae29c',
    caption: 'Warm Sunlit Golden Palette',
  },
  mehendi: {
    bg: 'from-[#13211a] via-[#111514] to-[#0a0c0b]',
    glow: 'rgba(136, 176, 134, 0.20)',
    stroke: '#c9a966',
    accent: '#a9c7a8',
    caption: 'Botanical Canopy & Lantern Glow',
  },
  corporate: {
    bg: 'from-[#191b20] via-[#121316] to-[#0a0a0c]',
    glow: 'rgba(206, 190, 152, 0.16)',
    stroke: '#c8b07b',
    accent: '#e8dfd0',
    caption: 'Architectural Warm-White Precision',
  },
  special: {
    bg: 'from-[#201b17] via-[#141315] to-[#0b0b0d]',
    glow: 'rgba(212, 175, 106, 0.22)',
    stroke: '#d4af6a',
    accent: '#eed59e',
    caption: 'Bespoke Occasion Illumination',
  },
};

export function ServiceVisual({ motif, title }: ServiceVisualProps) {
  const cfg = MOTIF_CONFIG[motif];

  return (
    <div
      role="img"
      aria-label={`${title} — ${cfg.caption}`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${cfg.bg}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 68% 60% at 50% 42%, ${cfg.glow}, transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 400 260"
        className="h-full w-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${motif}`} cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor={cfg.accent} stopOpacity="0.24" />
            <stop offset="100%" stopColor={cfg.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="260" fill={`url(#glow-${motif})`} />

        {/* Subtle arched architectural frame common across LIMRA visual language */}
        <path
          d="M 110 240 L 110 112 A 90 90 0 0 1 290 112 L 290 240"
          fill="none"
          stroke={cfg.stroke}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M 124 240 L 124 116 A 76 76 0 0 1 276 116 L 276 240"
          fill="none"
          stroke={cfg.stroke}
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />

        {motif === 'engagement' && (
          <g stroke={cfg.stroke} fill="none">
            <circle cx="186" cy="132" r="32" strokeWidth="1.2" strokeOpacity="0.85" />
            <circle cx="214" cy="132" r="32" strokeWidth="1.2" strokeOpacity="0.65" />
            <path d="M 200 22 L 200 72" strokeWidth="0.9" strokeOpacity="0.6" />
            <circle cx="200" cy="76" r="4" fill={cfg.accent} fillOpacity="0.8" />
            <circle cx="152" cy="78" r="1.5" fill={cfg.accent} fillOpacity="0.7" />
            <circle cx="248" cy="78" r="1.5" fill={cfg.accent} fillOpacity="0.7" />
          </g>
        )}

        {motif === 'birthday' && (
          <g fill={cfg.accent}>
            <path
              d="M 60 58 Q 200 108 340 58"
              fill="none"
              stroke={cfg.stroke}
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <circle cx="96" cy="70" r="3" opacity="0.8" />
            <circle cx="136" cy="80" r="2.5" opacity="0.7" />
            <circle cx="176" cy="85" r="3.5" opacity="0.9" />
            <circle cx="224" cy="85" r="3.5" opacity="0.9" />
            <circle cx="264" cy="80" r="2.5" opacity="0.7" />
            <circle cx="304" cy="70" r="3" opacity="0.8" />
            <path
              d="M 200 108 L 200 162 M 184 128 L 216 142 M 216 128 L 184 142"
              stroke={cfg.stroke}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <circle cx="200" cy="135" r="26" fill="none" stroke={cfg.stroke} strokeOpacity="0.35" />
          </g>
        )}

        {motif === 'haldi' && (
          <g>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x1 = 200 + Math.cos(rad) * 26;
              const y1 = 128 + Math.sin(rad) * 26;
              const x2 = 200 + Math.cos(rad) * 52;
              const y2 = 128 + Math.sin(rad) * 52;
              return (
                <line
                  key={angle}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={cfg.stroke}
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
              );
            })}
            <circle cx="200" cy="128" r="22" fill="none" stroke={cfg.accent} strokeWidth="1.2" strokeOpacity="0.85" />
            <circle cx="200" cy="128" r="8" fill={cfg.accent} fillOpacity="0.45" />
            <path d="M 140 24 Q 140 90 140 165" stroke={cfg.stroke} strokeOpacity="0.3" strokeDasharray="3 7" strokeWidth="2.5" />
            <path d="M 260 24 Q 260 90 260 165" stroke={cfg.stroke} strokeOpacity="0.3" strokeDasharray="3 7" strokeWidth="2.5" />
          </g>
        )}

        {motif === 'mehendi' && (
          <g fill="none" stroke={cfg.stroke}>
            <path d="M 200 72 C 232 96 232 146 200 176 C 168 146 168 96 200 72 Z" strokeOpacity="0.7" strokeWidth="1.1" />
            <path d="M 200 94 C 216 112 216 138 200 156 C 184 138 184 112 200 94 Z" stroke={cfg.accent} strokeOpacity="0.65" strokeWidth="0.9" />
            <line x1="200" y1="22" x2="200" y2="72" strokeOpacity="0.5" strokeWidth="0.8" />
            <path d="M 152 128 C 174 128 184 148 184 172" stroke={cfg.accent} strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M 248 128 C 226 128 216 148 216 172" stroke={cfg.accent} strokeOpacity="0.45" strokeWidth="0.9" />
            <circle cx="200" cy="126" r="4" fill={cfg.accent} fillOpacity="0.75" />
          </g>
        )}

        {motif === 'corporate' && (
          <g fill="none" stroke={cfg.stroke}>
            <line x1="90" y1="54" x2="310" y2="54" strokeOpacity="0.55" strokeWidth="1.1" />
            <line x1="145" y1="54" x2="105" y2="232" stroke={cfg.accent} strokeOpacity="0.22" strokeWidth="26" />
            <line x1="200" y1="54" x2="200" y2="232" stroke={cfg.accent} strokeOpacity="0.20" strokeWidth="26" />
            <line x1="255" y1="54" x2="295" y2="232" stroke={cfg.accent} strokeOpacity="0.22" strokeWidth="26" />
            <circle cx="145" cy="54" r="3.5" fill={cfg.accent} />
            <circle cx="200" cy="54" r="3.5" fill={cfg.accent} />
            <circle cx="255" cy="54" r="3.5" fill={cfg.accent} />
          </g>
        )}

        {motif === 'special' && (
          <g fill="none" stroke={cfg.stroke}>
            <path
              d="M 200 72 L 210 116 L 254 126 L 210 136 L 200 180 L 190 136 L 146 126 L 190 116 Z"
              strokeWidth="1.1"
              strokeOpacity="0.82"
              fill={cfg.accent}
              fillOpacity="0.14"
            />
            <circle cx="200" cy="126" r="44" strokeOpacity="0.32" strokeWidth="0.9" />
            <line x1="200" y1="22" x2="200" y2="72" strokeOpacity="0.45" strokeWidth="0.8" />
            <circle cx="152" cy="86" r="1.8" fill={cfg.accent} fillOpacity="0.7" />
            <circle cx="248" cy="86" r="1.8" fill={cfg.accent} fillOpacity="0.7" />
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#0a0a0b]/85 via-[#0a0a0b]/35 to-transparent px-4 pb-3 pt-8">
        <span className="text-[11px] tracking-[0.06em] text-[#e7c98f]/85">{cfg.caption}</span>
      </div>
    </div>
  );
}
