/**
 * The hero illustration: two little friends on far-apart hills, connected by a
 * string of fairy lights with the oracle's crystal ball hanging in the middle.
 * Colors lean on CSS variables so the scene adapts to lamplight mode.
 */
export default function HeaderScene() {
  return (
    <svg
      className="header-scene"
      viewBox="0 0 360 130"
      role="img"
      aria-label="Two little friends far apart, connected by a string of fairy lights holding a crystal ball"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="ball-grad" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#dcbcf2" />
          <stop offset="55%" stopColor="#b388d9" />
          <stop offset="100%" stopColor="#8d5fb3" />
        </radialGradient>
      </defs>

      {/* sparkles */}
      {[
        { x: 32, y: 32, s: 0.9, c: 'var(--rose)', d: '0s' },
        { x: 96, y: 16, s: 0.7, c: '#f0c766', d: '0.6s' },
        { x: 180, y: 12, s: 1.05, c: 'var(--rose)', d: '1.2s' },
        { x: 265, y: 20, s: 0.7, c: '#f0c766', d: '0.3s' },
        { x: 330, y: 40, s: 0.9, c: 'var(--rose)', d: '0.9s' },
      ].map((sp, i) => (
        <path
          key={i}
          className="twinkle"
          style={{ animationDelay: sp.d }}
          transform={`translate(${sp.x} ${sp.y}) scale(${sp.s})`}
          d="M 0 -6 C 1.2 -1.2 1.2 -1.2 6 0 C 1.2 1.2 1.2 1.2 0 6 C -1.2 1.2 -1.2 1.2 -6 0 C -1.2 -1.2 -1.2 -1.2 0 -6 Z"
          fill={sp.c}
        />
      ))}

      {/* far-apart hills */}
      <ellipse cx="30" cy="142" rx="110" ry="50" fill="var(--hill1)" />
      <ellipse cx="330" cy="142" rx="110" ry="50" fill="var(--hill2)" />

      {/* string of fairy lights */}
      <path
        d="M 60 78 C 120 108, 240 108, 300 78"
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[
        { x: 91, y: 90, c: '#f0c766' },
        { x: 127, y: 97, c: 'var(--rose)' },
        { x: 233, y: 97, c: 'var(--rose)' },
        { x: 269, y: 90, c: '#f0c766' },
      ].map((b, i) => (
        <g key={i}>
          <circle className="bulb-glow" style={{ animationDelay: `${i * 0.7}s` }} cx={b.x} cy={b.y} r="6.5" fill={b.c} />
          <circle cx={b.x} cy={b.y} r="3" fill={b.c} />
        </g>
      ))}

      {/* crystal ball pendant at the center of the string */}
      <line x1="180" y1="100.5" x2="180" y2="106" stroke="var(--ink-soft)" strokeWidth="1.4" />
      <circle className="bulb-glow" cx="180" cy="115" r="12.5" fill="#b388d9" />
      <circle cx="180" cy="115" r="8.5" fill="url(#ball-grad)" />
      <circle cx="177" cy="111.5" r="2.2" fill="#fff" opacity="0.75" />

      {/* left friend: little bear */}
      <g>
        <circle cx="37" cy="67" r="6" fill="#c89f7d" />
        <circle cx="59" cy="67" r="6" fill="#c89f7d" />
        <circle cx="37" cy="67" r="3" fill="#e9b8ad" />
        <circle cx="59" cy="67" r="3" fill="#e9b8ad" />
        <circle cx="48" cy="82" r="16" fill="#c89f7d" />
        <circle cx="42.5" cy="79" r="1.7" fill="#3f3028" />
        <circle cx="53.5" cy="79" r="1.7" fill="#3f3028" />
        <path d="M 45.5 84 Q 48 86.5 50.5 84" fill="none" stroke="#3f3028" strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="39.5" cy="85" rx="2.6" ry="1.7" fill="#e88f9b" opacity="0.5" />
        <ellipse cx="56.5" cy="85" rx="2.6" ry="1.7" fill="#e88f9b" opacity="0.5" />
        <circle cx="60" cy="78" r="3.2" fill="#c89f7d" />
      </g>

      {/* right friend: little bunny */}
      <g>
        <ellipse cx="305" cy="60" rx="4.6" ry="12.5" fill="#f7f1e8" stroke="#ddc7bd" strokeWidth="1" transform="rotate(-8 305 60)" />
        <ellipse cx="319" cy="60" rx="4.6" ry="12.5" fill="#f7f1e8" stroke="#ddc7bd" strokeWidth="1" transform="rotate(8 319 60)" />
        <ellipse cx="305" cy="61" rx="2" ry="7.5" fill="#f0c4c9" transform="rotate(-8 305 61)" />
        <ellipse cx="319" cy="61" rx="2" ry="7.5" fill="#f0c4c9" transform="rotate(8 319 61)" />
        <circle cx="312" cy="82" r="15" fill="#f7f1e8" stroke="#ddc7bd" strokeWidth="1" />
        <circle cx="306.5" cy="79" r="1.7" fill="#3f3028" />
        <circle cx="317.5" cy="79" r="1.7" fill="#3f3028" />
        <path d="M 309.5 84 Q 312 86.5 314.5 84" fill="none" stroke="#3f3028" strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="303.5" cy="85" rx="2.6" ry="1.7" fill="#e88f9b" opacity="0.5" />
        <ellipse cx="320.5" cy="85" rx="2.6" ry="1.7" fill="#e88f9b" opacity="0.5" />
        <circle cx="300" cy="78" r="3.2" fill="#f7f1e8" stroke="#ddc7bd" strokeWidth="1" />
      </g>
    </svg>
  );
}
