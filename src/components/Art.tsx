import type { ArtKey } from "@/lib/catalog";

/**
 * Original, lightweight vector product illustrations (a few KB each).
 * They are the default product visuals until real photos are uploaded
 * from the control centre.
 */

type Props = { kind: ArtKey; title?: string; className?: string };

const Defs = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#E9EEF6" />
      <stop offset=".5" stopColor="#B9C3D3" />
      <stop offset="1" stopColor="#8794A8" />
    </linearGradient>
    <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#243A73" />
      <stop offset="1" stopColor="#111A2E" />
    </linearGradient>
    <linearGradient id={`${id}-aqua`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#2ED3F0" />
      <stop offset="1" stopColor="#0796B8" />
    </linearGradient>
    <linearGradient id={`${id}-yellow`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#FFD75E" />
      <stop offset="1" stopColor="#E0A91F" />
    </linearGradient>
    <linearGradient id={`${id}-pcb`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#1B3A2E" />
      <stop offset="1" stopColor="#0E241C" />
    </linearGradient>
    <radialGradient id={`${id}-glow`} cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#4D84FF" stopOpacity=".45" />
      <stop offset="1" stopColor="#4D84FF" stopOpacity="0" />
    </radialGradient>
    <filter id={`${id}-sh`} x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity=".45" />
    </filter>
  </defs>
);

const Chip = ({ x, y, s = 22 }: { x: number; y: number; s?: number }) => (
  <g>
    <rect x={x} y={y} width={s} height={s} rx={s * 0.14} fill="#36E08F" />
    <rect x={x + s * 0.29} y={y + s * 0.29} width={s * 0.42} height={s * 0.42} rx={s * 0.06} fill="#0B1530" />
  </g>
);

function U2({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <g transform="translate(70 40) skewY(-6)">
        <rect width="250" height="170" rx="12" fill={`url(#${id}-metal)`} />
        <rect x="14" y="14" width="222" height="142" rx="8" fill="none" stroke="#fff" strokeOpacity=".5" />
        <rect x="34" y="34" width="150" height="96" rx="6" fill={`url(#${id}-dark)`} />
        <Chip x={48} y={48} s={26} />
        <rect x="84" y="50" width="84" height="8" rx="4" fill="#4D84FF" />
        <rect x="84" y="66" width="62" height="6" rx="3" fill="#A7B2C2" />
        <rect x="48" y="92" width="120" height="5" rx="2.5" fill="#5F6B7D" />
        <rect x="48" y="104" width="96" height="5" rx="2.5" fill="#5F6B7D" />
        <text x="200" y="120" fontFamily="ui-monospace,monospace" fontSize="13" fontWeight="700" fill="#243A73">NVMe</text>
        <rect x="236" y="40" width="14" height="90" rx="3" fill="#5F6B7D" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x="240" y={46 + i * 8} width="8" height="4" rx="1" fill="#E0A91F" />
        ))}
      </g>
    </g>
  );
}

function Edsff({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <g transform="translate(40 78) rotate(-8 160 45)">
        <rect width="300" height="74" rx="10" fill={`url(#${id}-metal)`} />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={70 + i * 14} y="12" width="6" height="50" rx="3" fill="#8794A8" opacity=".7" />
        ))}
        <rect x="0" y="0" width="56" height="74" rx="10" fill={`url(#${id}-dark)`} />
        <Chip x={17} y={25} s={22} />
        <circle cx="46" cy="14" r="3" fill="#36E08F" />
        <rect x="292" y="14" width="16" height="46" rx="3" fill="#5F6B7D" />
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x="298" y={19 + i * 8} width="8" height="4" rx="1" fill="#E0A91F" />
        ))}
      </g>
    </g>
  );
}

function Sata({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <g transform="translate(80 44) skewY(5)">
        <rect width="240" height="160" rx="10" fill={`url(#${id}-dark)`} stroke="#4D84FF" strokeOpacity=".35" />
        <rect x="18" y="18" width="160" height="100" rx="6" fill="#18295A" />
        <Chip x={32} y={32} s={28} />
        <rect x="72" y="36" width="90" height="8" rx="4" fill="#EEF2F8" />
        <rect x="72" y="52" width="60" height="6" rx="3" fill="#A7B2C2" />
        <text x="32" y="102" fontFamily="ui-monospace,monospace" fontSize="14" fontWeight="700" fill="#36E08F">SAS · SATA</text>
        <rect x="226" y="34" width="14" height="92" rx="3" fill="#5F6B7D" />
        <rect x="230" y="40" width="8" height="30" rx="1" fill="#E0A91F" />
        <rect x="230" y="78" width="8" height="42" rx="1" fill="#E0A91F" />
      </g>
    </g>
  );
}

function M2({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <g transform="translate(30 92) rotate(-10 170 35)">
        <rect width="330" height="66" rx="6" fill={`url(#${id}-pcb)`} />
        <circle cx="318" cy="33" r="8" fill="#0B1530" stroke="#E0A91F" strokeWidth="3" />
        <rect x="70" y="11" width="64" height="44" rx="4" fill="#111A2E" />
        <rect x="146" y="11" width="64" height="44" rx="4" fill="#111A2E" />
        <rect x="222" y="11" width="64" height="44" rx="4" fill="#111A2E" />
        <Chip x={82} y={22} s={22} />
        <rect x="158" y="28" width="40" height="5" rx="2" fill="#5F6B7D" />
        <rect x="234" y="28" width="40" height="5" rx="2" fill="#5F6B7D" />
        <rect x="0" y="0" width="34" height="66" rx="4" fill="#0E241C" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x="4" y={5 + i * 6.6} width="22" height="4" rx="1" fill="#E0A91F" />
        ))}
        <rect x="40" y="14" width="18" height="10" rx="2" fill="#36E08F" opacity=".8" />
        <rect x="40" y="42" width="18" height="10" rx="2" fill="#36E08F" opacity=".8" />
      </g>
    </g>
  );
}

const Mpo = ({ x, y, rot = 0, color }: { x: number; y: number; rot?: number; color: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-8" y="-15" width="26" height="30" rx="4" fill="#111A2E" />
    <rect x="18" y="-19" width="46" height="38" rx="6" fill={color} />
    <rect x="22" y="-14" width="10" height="28" rx="2" fill="#0B1530" opacity=".25" />
    <rect x="64" y="-12" width="16" height="24" rx="3" fill="#EEF2F8" />
    <rect x="80" y="-8" width="6" height="16" rx="1.5" fill="#A7B2C2" />
  </g>
);

const Lc = ({ x, y, rot = 0, color = "#2ED3F0" }: { x: number; y: number; rot?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-6" y="-7" width="22" height="14" rx="3" fill="#111A2E" />
    <rect x="16" y="-9" width="22" height="18" rx="3" fill={color} />
    <rect x="38" y="-4" width="12" height="8" rx="2" fill="#EEF2F8" />
    <path d="M22 -9 L30 -16 L34 -16 L28 -9 Z" fill={color} />
  </g>
);

function Trunk({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <path d="M70 70 C 160 70, 120 190, 210 190 S 300 90, 320 110" fill="none" stroke={`url(#${id}-aqua)`} strokeWidth="14" strokeLinecap="round" />
      <path d="M70 70 C 160 70, 120 190, 210 190 S 300 90, 320 110" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round" />
      <Mpo x={70} y={70} rot={180} color="#2ED3F0" />
      <Mpo x={320} y={110} rot={25} color="#2ED3F0" />
      <rect x="180" y="178" width="60" height="24" rx="6" fill="#0B1530" stroke="#36E08F" strokeOpacity=".6" />
      <text x="210" y="195" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="11" fontWeight="700" fill="#36E08F">MPO-12</text>
    </g>
  );
}

function Patch({ id }: { id: string }) {
  return (
    <g filter={`url(#${id}-sh)`}>
      <path d="M90 80 C 220 60, 160 200, 300 170" fill="none" stroke={`url(#${id}-yellow)`} strokeWidth="9" strokeLinecap="round" />
      <path d="M90 96 C 230 76, 170 216, 300 186" fill="none" stroke={`url(#${id}-yellow)`} strokeWidth="9" strokeLinecap="round" />
      <Lc x={90} y={80} rot={190} color="#36E08F" />
      <Lc x={90} y={96} rot={190} color="#36E08F" />
      <Lc x={300} y={170} rot={-10} color="#36E08F" />
      <Lc x={300} y={186} rot={-10} color="#36E08F" />
      <rect x="168" y="112" width="64" height="22" rx="6" fill="#0B1530" stroke="#FFD75E" strokeOpacity=".6" />
      <text x="200" y="127" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="11" fontWeight="700" fill="#FFD75E">OS2 LC</text>
    </g>
  );
}

function Breakout({ id }: { id: string }) {
  const ends = [60, 100, 140, 180];
  return (
    <g filter={`url(#${id}-sh)`}>
      <path d="M70 120 L 190 120" stroke={`url(#${id}-aqua)`} strokeWidth="14" strokeLinecap="round" />
      <rect x="186" y="106" width="34" height="28" rx="8" fill="#18295A" stroke="#4D84FF" strokeOpacity=".5" />
      {ends.map((y, i) => (
        <path key={i} d={`M220 120 C 260 120, 255 ${y}, 300 ${y}`} fill="none" stroke={`url(#${id}-aqua)`} strokeWidth="5" strokeLinecap="round" />
      ))}
      {ends.map((y, i) => (
        <Lc key={i} x={300} y={y} color="#2ED3F0" />
      ))}
      <Mpo x={70} y={120} rot={180} color="#2ED3F0" />
    </g>
  );
}

function Armored({ id }: { id: string }) {
  const ribs = Array.from({ length: 22 });
  return (
    <g filter={`url(#${id}-sh)`}>
      <g transform="rotate(-12 200 125)">
        <rect x="60" y="104" width="250" height="42" rx="21" fill="#18295A" />
        {ribs.map((_, i) => (
          <rect key={i} x={70 + i * 11} y="104" width="6" height="42" rx="3" fill="#5F6B7D" opacity=".85" />
        ))}
        <rect x="300" y="98" width="46" height="54" rx="10" fill={`url(#${id}-metal)`} />
        <circle cx="356" cy="125" r="13" fill="none" stroke="#A7B2C2" strokeWidth="6" />
        <rect x="36" y="110" width="30" height="30" rx="8" fill="#111A2E" />
        <path d="M40 125 C 10 125, 20 70, 0 60" stroke="#FFD75E" strokeWidth="4" fill="none" />
        <path d="M40 120 C 16 110, 34 186, 8 196" stroke="#2ED3F0" strokeWidth="4" fill="none" />
      </g>
    </g>
  );
}

const MAP: Record<ArtKey, (p: { id: string }) => React.JSX.Element> = {
  u2: U2, edsff: Edsff, sata: Sata, m2: M2, trunk: Trunk, patch: Patch, breakout: Breakout, armored: Armored,
};

export default function Art({ kind, title, className }: Props) {
  const id = `art-${kind}`;
  const Body = MAP[kind];
  return (
    <svg viewBox="0 0 400 250" className={className} role="img" aria-label={title || kind} xmlns="http://www.w3.org/2000/svg">
      <Defs id={id} />
      <circle cx="200" cy="125" r="150" fill={`url(#${id}-glow)`} />
      <Body id={id} />
    </svg>
  );
}

/** Decorative circuit-trace pattern used behind dark heroes. */
export function Circuit({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="#4D84FF" strokeOpacity=".35" strokeWidth="1.2">
        <path d="M0 120 H260 L300 160 H520 L560 120 H760" />
        <path d="M1200 90 H980 L940 130 H820" />
        <path d="M640 600 V470 L680 430 H900 L940 390 V300" />
        <path d="M1200 420 H1060 L1020 460 V600" />
        <path d="M0 470 H140 L180 430 H360" />
        <path d="M820 0 V60 L860 100 H1000" />
      </g>
      <g fill="#36E08F" fillOpacity=".7">
        <circle cx="760" cy="120" r="4" /><circle cx="820" cy="130" r="4" /><circle cx="940" cy="300" r="4" />
        <circle cx="360" cy="430" r="4" /><circle cx="1000" cy="100" r="4" /><circle cx="1020" cy="600" r="4" />
      </g>
    </svg>
  );
}

/** World routes illustration for the transit section. */
export function Routes({ className }: { className?: string }) {
  const india = { x: 610, y: 250 };
  const dests = [
    { x: 300, y: 150, l: "Europe" },
    { x: 160, y: 190, l: "N. America" },
    { x: 760, y: 270, l: "Singapore" },
    { x: 860, y: 175, l: "Japan" },
    { x: 880, y: 390, l: "Australia" },
    { x: 520, y: 225, l: "UAE" },
  ];
  return (
    <svg viewBox="0 0 1000 480" className={className} role="img" aria-label="Shipping routes from Chennai, India to Europe, North America, the Middle East, Asia and Australia" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#A7B2C2" fillOpacity=".35" />
        </pattern>
      </defs>
      {/* simplified continents as dotted blobs */}
      <g fill="url(#dots)">
        <path d="M70 120 C120 70 260 70 300 110 C 280 170 240 210 200 260 C 170 300 150 330 120 300 C 90 250 60 180 70 120 Z" />
        <path d="M200 300 C 240 300 270 340 260 400 C 250 450 220 470 210 430 C 200 390 180 340 200 300 Z" />
        <path d="M290 90 C 340 70 420 80 460 110 C 450 150 400 170 350 170 C 310 165 290 130 290 90 Z" />
        <path d="M380 190 C 440 180 490 210 500 260 C 500 330 460 390 430 380 C 400 360 380 300 370 250 C 365 220 370 200 380 190 Z" />
        <path d="M470 90 C 580 60 760 70 880 110 C 900 160 860 210 790 230 C 720 250 650 270 600 250 C 540 230 490 180 470 90 Z" />
        <path d="M820 350 C 870 330 940 350 950 390 C 950 430 900 440 860 430 C 830 420 810 380 820 350 Z" />
      </g>
      {dests.map((d, i) => {
        const mx = (india.x + d.x) / 2;
        const my = Math.min(india.y, d.y) - 70;
        return (
          <g key={i}>
            <path d={`M${india.x} ${india.y} Q ${mx} ${my} ${d.x} ${d.y}`} fill="none" stroke="#4D84FF" strokeWidth="2" strokeDasharray="5 6" />
            <circle cx={d.x} cy={d.y} r="6" fill="#4D84FF" />
            <text x={d.x} y={d.y - 14} textAnchor="middle" fontSize="15" fontWeight="600" fill="#3A4558" fontFamily="Inter, Arial, sans-serif">{d.l}</text>
          </g>
        );
      })}
      <circle cx={india.x} cy={india.y} r="18" fill="#36E08F" fillOpacity=".25" />
      <circle cx={india.x} cy={india.y} r="8" fill="#0EA868" />
      <text x={india.x + 12} y={india.y + 30} fontSize="15" fontWeight="700" fill="#111A2E" fontFamily="Inter, Arial, sans-serif">Chennai</text>
    </svg>
  );
}
