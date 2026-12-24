// Original glossy, 3D-style drawings for the service cards. Colours come from --art-* in index.css.
import { ReactNode } from "react";

type BlockProps = { x: number; y: number; w: number; h: number; r: number; fill: string; side?: string; depth?: number };

// A rounded slab with thickness: darker copies stacked behind the glossy face.
function Block({ x, y, w, h, r, fill, side = "var(--art-deep)", depth = 14 }: BlockProps) {
  return (
    <>
      {Array.from({ length: depth }, (_, i) => depth - i).map((i) => (
        <rect key={i} x={x + i} y={y + i * 0.6} width={w} height={h} rx={r} style={{ fill: side }} />
      ))}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
      <rect x={x + 1.5} y={y + 1.5} width={w - 3} height={h - 3} rx={Math.max(r - 1.5, 0)} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
    </>
  );
}

// A small floating tile with a white mark on it.
function Chip({ x, y, turn, face, children }: { x: number; y: number; turn: number; face: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <g className="art-float">
        <Block x={-28} y={-28} w={56} h={56} r={18} fill={face} depth={8} />
        <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{children}</g>
      </g>
    </g>
  );
}

export default function ServiceArt({ kind }: { kind: string }) {
  const id = kind.replace(/\W+/g, "");
  const face = `url(#${id}-face)`;
  const glass = `url(#${id}-glass)`;

  const scenes: Record<string, ReactNode> = {
    "Web platforms": (
      <>
        <g transform="rotate(-7 220 150)">
          <Block x={108} y={68} w={220} h={158} r={24} fill={face} />
          <rect x={124} y={100} width={188} height={110} rx={14} fill="#f7f5ff" />
          <circle cx={130} cy={85} r={5} fill="#fff" /><circle cx={146} cy={85} r={5} fill="#fff" opacity=".7" /><circle cx={162} cy={85} r={5} fill="#fff" opacity=".45" />
          <rect x={138} y={116} width={90} height={12} rx={6} style={{ fill: "var(--art-main)" }} />
          <rect x={138} y={136} width={66} height={9} rx={4.5} fill="#cfcbe0" />
          <rect x={138} y={166} width={74} height={26} rx={13} style={{ fill: "var(--art-main)" }} />
          <rect x={240} y={116} width={58} height={76} rx={12} fill={glass} />
        </g>
        <Chip x={70} y={120} turn={-14} face={face}><path d="M-10 -8 L-18 0 L-10 8 M10 -8 L18 0 L10 8 M4 -12 L-4 12" /></Chip>
        <Chip x={342} y={62} turn={14} face={glass}><circle r="13" /><path d="M-13 0 H13 M0 -13 C8 -5 8 5 0 13 C-8 5 -8 -5 0 -13" /></Chip>
      </>
    ),
    "Mobile products": (
      <>
        <g transform="rotate(12 205 150)">
          <Block x={148} y={30} w={116} h={222} r={28} fill={face} depth={18} />
          <rect x={159} y={44} width={94} height={194} rx={19} fill="#f7f5ff" />
          <rect x={187} y={50} width={38} height={10} rx={5} fill="#16141f" />
          <rect x={171} y={76} width={70} height={52} rx={12} fill={face} />
          <rect x={171} y={140} width={32} height={32} rx={10} fill="#ddd9ee" /><rect x={209} y={140} width={32} height={32} rx={10} fill="#ddd9ee" />
          <rect x={171} y={196} width={70} height={24} rx={12} style={{ fill: "var(--art-main)" }} />
        </g>
        <Chip x={84} y={104} turn={-16} face={glass}><path d="M-10 8 C-4 2 -8 -14 0 -14 C8 -14 4 2 10 8 Z M-3 14 H3" /></Chip>
        <Chip x={326} y={178} turn={12} face={face}><path d="M-13 -9 H13 V7 H-2 L-10 14 V7 H-13 Z" /></Chip>
      </>
    ),
    "Brand & experience": (
      <>
        <g transform="rotate(-10 200 150)">
          <Block x={96} y={74} w={188} h={150} r={72} fill={face} depth={18} />
          <circle cx={146} cy={116} r={17} fill="#fff" /><circle cx={198} cy={104} r={17} fill="#ffd166" /><circle cx={244} cy={130} r={17} fill="#4ecdc4" /><circle cx={140} cy={170} r={17} fill="#ff8fab" />
          <ellipse cx={222} cy={186} rx={24} ry={18} style={{ fill: "var(--art-deep)" }} />
        </g>
        <g transform="rotate(38 300 140)"><Block x={286} y={44} w={26} h={150} r={13} fill={glass} depth={8} /><path d="M286 194 H312 L299 232 Z" style={{ fill: "var(--art-main)" }} /></g>
        <Chip x={64} y={76} turn={-12} face={face}><path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" /></Chip>
      </>
    ),
    "Growth systems": (
      <>
        <g transform="rotate(-5 210 170)">
          <Block x={96} y={170} w={52} h={70} r={16} fill={glass} />
          <Block x={174} y={128} w={52} h={112} r={16} fill={face} />
          <Block x={252} y={80} w={52} h={160} r={16} fill={face} />
        </g>
        <path d="M80 148 C140 142 190 110 300 42" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <path d="M272 36 L312 34 L298 72" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <Chip x={104} y={74} turn={-14} face={face}><circle cx="-3" cy="-3" r="10" /><path d="M5 5 L13 13" /></Chip>
        <Chip x={348} y={150} turn={14} face={glass}><path d="M-14 -4 V4 H-6 L10 13 V-13 L-6 -4 Z" /></Chip>
      </>
    ),
    "E-commerce": (
      <>
        <g transform="rotate(-8 200 160)">
          <path d="M160 104 C160 38 238 38 238 104" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="13" strokeLinecap="round" />
          <Block x={116} y={94} w={166} h={146} r={30} fill={face} depth={20} />
          <circle cx={160} cy={124} r={8} style={{ fill: "var(--art-deep)" }} /><circle cx={238} cy={124} r={8} style={{ fill: "var(--art-deep)" }} />
          <path d="M168 170 C176 196 222 196 230 170" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
        </g>
        <Chip x={74} y={150} turn={-14} face={glass}><path d="M-14 -10 H-9 L-4 6 H10 L14 -5 H-6" /><circle cx="-3" cy="13" r="1.5" /><circle cx="9" cy="13" r="1.5" /></Chip>
        <Chip x={334} y={84} turn={14} face={face}><path d="M-11 1 L-3 9 L12 -8" /></Chip>
      </>
    ),
    "Custom software": (
      <>
        <g transform="rotate(8 210 150)">
          <path d="M210 74 V46" stroke="#fff" strokeOpacity=".8" strokeWidth="8" strokeLinecap="round" /><circle cx={210} cy={40} r={13} fill={face} />
          <Block x={112} y={74} w={196} h={154} r={52} fill={face} depth={20} />
          <Block x={136} y={100} w={148} h={96} r={34} fill="#f7f5ff" side="#c9c3e6" depth={5} />
          <ellipse cx={180} cy={146} rx={14} ry={21} style={{ fill: "var(--art-main)" }} />
          <ellipse cx={240} cy={146} rx={14} ry={21} style={{ fill: "var(--art-main)" }} />
        </g>
        <Chip x={70} y={112} turn={-16} face={glass}><circle r="6" /><path d="M0 -15 V-10 M0 10 V15 M-15 0 H-10 M10 0 H15 M-11 -11 L-7 -7 M7 7 L11 11 M11 -11 L7 -7 M-7 7 L-11 11" /></Chip>
        <Chip x={346} y={196} turn={12} face={face}><path d="M2 -15 L-9 3 H1 L-2 15 L9 -3 H-1 Z" /></Chip>
      </>
    ),
  };

  return (
    <svg className="service-art" viewBox="0 0 400 270" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--art-light)" }} />
          <stop offset=".55" style={{ stopColor: "var(--art-main)" }} />
          <stop offset="1" style={{ stopColor: "var(--art-deep)" }} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" style={{ stopColor: "var(--art-main)" }} stopOpacity=".85" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="160" rx="230" ry="52" transform="rotate(-18 200 160)" fill="none" stroke={glass} strokeWidth="3" opacity=".55" />
      {scenes[kind]}
    </svg>
  );
}
