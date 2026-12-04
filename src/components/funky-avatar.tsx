/**
 * A black-and-white illustrated portrait for crew who have no photo yet.
 *
 * Drawn from the person's name, so each one keeps the same look on every visit
 * and no two people read as the same drawing. Black ink on the same pale studio
 * grey as the real portraits, so the grid still reads as one shoot. The sticker
 * in the corner turns signal red on hover, where a photo turns to colour.
 */

const INK = "#111";
const PAPER = "#f3f3f1";
const STUDIO = "#d7d7d4";
const TINT = "#bdbdb9";

/** Small seeded generator: same name in, same picks out. */
function picker(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = h >>> 0;
  return (n: number) => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) % n;
  };
}

const HAIRLINE = "M186 168 C 178 96, 322 96, 314 168 C 296 128, 204 128, 186 168 Z";

function Backdrop({ kind, id }: { kind: number; id: string }) {
  switch (kind) {
    case 0:
      return (
        <>
          <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="3.2" fill={TINT} />
          </pattern>
          <rect width="500" height="400" fill={`url(#${id})`} />
        </>
      );
    case 1:
      return (
        <>
          <pattern
            id={id}
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="7" height="18" fill={TINT} />
          </pattern>
          <rect width="500" height="400" fill={`url(#${id})`} />
        </>
      );
    case 2:
      return (
        <g fill="none" stroke={TINT} strokeWidth="11">
          {Array.from({ length: 13 }, (_, i) => (
            <circle key={i} cx="250" cy="170" r={70 + i * 30} />
          ))}
        </g>
      );
    default:
      return (
        <g fill={TINT}>
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const b = a + Math.PI / 14;
            const r = 600;
            return (
              <path
                key={i}
                d={`M250 170 L${250 + r * Math.cos(a)} ${170 + r * Math.sin(a)} L${250 + r * Math.cos(b)} ${170 + r * Math.sin(b)} Z`}
              />
            );
          })}
        </g>
      );
  }
}

/** Hair drawn behind the head. */
function HairBack({ kind }: { kind: number }) {
  switch (kind) {
    case 0: // afro
      return (
        <g fill={INK}>
          <circle cx="250" cy="140" r="96" />
          {Array.from({ length: 11 }, (_, i) => {
            const a = Math.PI * (0.95 + (i / 10) * 1.1);
            return <circle key={i} cx={250 + 98 * Math.cos(a)} cy={150 + 98 * Math.sin(a)} r="30" />;
          })}
        </g>
      );
    case 7: // long
      return <rect x="168" y="96" width="164" height="210" rx="70" fill={INK} />;
    default:
      return null;
  }
}

/** Hair or headwear drawn over the head. */
function HairFront({ kind }: { kind: number }) {
  switch (kind) {
    case 0:
    case 1:
      return <path d={HAIRLINE} fill={INK} />;
    case 2: // mohawk
      return (
        <g fill={INK}>
          <path d={HAIRLINE} fill="#5b5b58" />
          <path d="M222 120 L230 52 L244 108 L252 38 L262 108 L274 56 L280 120 Z" />
        </g>
      );
    case 3: // top bun
      return (
        <g fill={INK}>
          <circle cx="250" cy="86" r="30" />
          <path d={HAIRLINE} />
        </g>
      );
    case 4: // quiff
      return (
        <g fill={INK}>
          <path d={HAIRLINE} />
          <path d="M190 140 C 186 70, 300 50, 330 104 C 300 92, 262 100, 240 132 Z" />
        </g>
      );
    case 5: // beanie
      return (
        <g>
          <path d="M184 150 C 180 70, 320 70, 316 150 Z" fill={INK} />
          <rect x="178" y="134" width="144" height="30" rx="8" fill={INK} />
          {[196, 214, 232, 250, 268, 286, 304].map((x) => (
            <line key={x} x1={x} y1="140" x2={x} y2="158" stroke={PAPER} strokeWidth="4" />
          ))}
          <circle cx="250" cy="70" r="20" fill={PAPER} stroke={INK} strokeWidth="6" />
        </g>
      );
    case 6: // bucket hat
      return (
        <g fill={INK}>
          <ellipse cx="250" cy="136" rx="118" ry="24" />
          <path d="M194 136 C 196 76, 304 76, 306 136 Z" />
          <rect x="196" y="118" width="108" height="10" fill={PAPER} />
        </g>
      );
    default: // long, centre part
      return (
        <g fill={INK}>
          <path d="M186 172 C 176 96, 248 92, 250 120 C 230 128, 206 146, 186 172 Z" />
          <path d="M314 172 C 324 96, 252 92, 250 120 C 270 128, 294 146, 314 172 Z" />
        </g>
      );
  }
}

function Eyes({ kind }: { kind: number }) {
  switch (kind) {
    case 0:
      return (
        <g fill={INK}>
          <circle cx="226" cy="172" r="7" />
          <circle cx="274" cy="172" r="7" />
          <rect x="212" y="150" width="28" height="7" rx="3" />
          <rect x="260" y="146" width="28" height="7" rx="3" transform="rotate(-8 274 150)" />
        </g>
      );
    case 1: // shades
      return (
        <g>
          <rect x="198" y="158" width="46" height="28" rx="9" fill={INK} />
          <rect x="256" y="158" width="46" height="28" rx="9" fill={INK} />
          <line x1="244" y1="166" x2="256" y2="166" stroke={INK} strokeWidth="6" />
          <line x1="206" y1="176" x2="218" y2="164" stroke={PAPER} strokeWidth="4" strokeLinecap="round" />
          <line x1="264" y1="176" x2="276" y2="164" stroke={PAPER} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 2: // round specs
      return (
        <g>
          <circle cx="225" cy="172" r="19" fill="none" stroke={INK} strokeWidth="5" />
          <circle cx="275" cy="172" r="19" fill="none" stroke={INK} strokeWidth="5" />
          <line x1="244" y1="170" x2="256" y2="170" stroke={INK} strokeWidth="5" />
          <circle cx="228" cy="174" r="5" fill={INK} />
          <circle cx="278" cy="174" r="5" fill={INK} />
        </g>
      );
    default: // wink
      return (
        <g stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none">
          <circle cx="226" cy="172" r="7" fill={INK} stroke="none" />
          <path d="M262 174 Q274 164 286 174" />
          <path d="M212 152 L238 150" />
          <path d="M262 150 L288 154" />
        </g>
      );
  }
}

function Mouth({ kind }: { kind: number }) {
  switch (kind) {
    case 0:
      return <path d="M228 208 Q250 228 272 208" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />;
    case 1: // grin
      return (
        <g>
          <path d="M224 204 Q250 244 276 204 Z" fill={INK} />
          <path d="M230 208 L270 208" stroke={PAPER} strokeWidth="5" />
        </g>
      );
    case 2: // smirk
      return <path d="M232 214 Q256 220 272 204" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />;
    default: // whistle
      return <ellipse cx="252" cy="214" rx="8" ry="10" fill={INK} />;
  }
}

function Outfit({ kind }: { kind: number }) {
  const body = <path d="M84 400 C 96 300, 170 272, 250 270 C 330 272, 404 300, 416 400 Z" fill={INK} />;
  switch (kind) {
    case 0: // hoodie
      return (
        <g>
          {body}
          <path d="M190 284 C 200 320, 300 320, 310 284" fill="none" stroke={PAPER} strokeWidth="5" />
          <line x1="232" y1="300" x2="228" y2="352" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
          <line x1="268" y1="300" x2="272" y2="352" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 1: // open collar
      return (
        <g>
          {body}
          <path d="M218 272 L250 330 L282 272" fill={PAPER} stroke={INK} strokeWidth="6" />
          <path d="M206 276 L236 318 L222 268 Z M294 276 L264 318 L278 268 Z" fill={PAPER} />
        </g>
      );
    case 2: // striped tee
      return (
        <g>
          {body}
          {[312, 340, 368].map((y) => (
            <line key={y} x1="100" y1={y} x2="400" y2={y} stroke={PAPER} strokeWidth="8" />
          ))}
        </g>
      );
    default: // turtleneck
      return (
        <g>
          {body}
          <rect x="216" y="252" width="68" height="36" rx="12" fill={INK} />
          {[228, 240, 252, 264, 276].map((x) => (
            <line key={x} x1={x} y1="258" x2={x} y2="282" stroke={PAPER} strokeWidth="3" />
          ))}
        </g>
      );
  }
}

/** The one mark that picks up the brand red on hover. */
function Sticker({ kind }: { kind: number }) {
  const cls = "transition-colors duration-500 fill-[#111] group-hover:fill-signal";
  switch (kind) {
    case 0:
      return (
        <path
          className={cls}
          transform="translate(400 70) rotate(12)"
          d="M0 -34 L9 -10 L34 -10 L14 6 L22 32 L0 16 L-22 32 L-14 6 L-34 -10 L-9 -10 Z"
        />
      );
    case 1:
      return <path className={cls} transform="translate(392 52) rotate(-10)" d="M14 0 L-8 40 L8 40 L-6 80 L30 28 L12 28 L26 0 Z" />;
    case 2:
      return (
        <path
          className={cls}
          transform="translate(96 74) rotate(-14)"
          d="M0 12 C -12 -10, -40 0, -24 22 L0 46 L24 22 C 40 0, 12 -10, 0 12 Z"
        />
      );
    default:
      return (
        <g transform="translate(404 74) rotate(8)">
          <circle r="32" className={cls} />
          <text
            y="7"
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fill={PAPER}
            fontFamily="var(--font-display-family), sans-serif"
          >
            TND
          </text>
        </g>
      );
  }
}

/** Funky ear-level extras: headphones or a hoop. */
function Extra({ kind }: { kind: number }) {
  switch (kind) {
    case 0:
      return (
        <g>
          <path d="M178 180 C 170 60, 330 60, 322 180" fill="none" stroke={INK} strokeWidth="12" />
          <rect x="164" y="160" width="28" height="48" rx="12" fill={INK} />
          <rect x="308" y="160" width="28" height="48" rx="12" fill={INK} />
        </g>
      );
    case 1:
      return <circle cx="190" cy="206" r="10" fill="none" stroke={INK} strokeWidth="5" />;
    default:
      return null;
  }
}

export function FunkyAvatar({ seed, className }: { seed: string; className?: string }) {
  const pick = picker(seed);
  const backdrop = pick(4);
  const hair = pick(8);
  const eyes = pick(4);
  const mouth = pick(4);
  const outfit = pick(4);
  const sticker = pick(4);
  // Headphones would fight a hat or a bun for the same space.
  const extra = [3, 5, 6].includes(hair) ? 1 + pick(2) : pick(3);
  const patternId = `fa-${seed.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <svg
      viewBox="0 0 500 400"
      preserveAspectRatio="xMidYMin slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="500" height="400" fill={STUDIO} />
      <Backdrop kind={backdrop} id={patternId} />
      <Sticker kind={sticker} />
      <HairBack kind={hair} />
      <Outfit kind={outfit} />
      <rect x="224" y="222" width="52" height="58" fill={PAPER} stroke={INK} strokeWidth="6" />
      <ellipse cx="188" cy="180" rx="11" ry="17" fill={PAPER} stroke={INK} strokeWidth="6" />
      <ellipse cx="312" cy="180" rx="11" ry="17" fill={PAPER} stroke={INK} strokeWidth="6" />
      <ellipse cx="250" cy="172" rx="62" ry="72" fill={PAPER} stroke={INK} strokeWidth="6" />
      <HairFront kind={hair} />
      <Eyes kind={eyes} />
      <path d="M252 180 L244 198 L256 198" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <Mouth kind={mouth} />
      <Extra kind={extra} />
    </svg>
  );
}
