// Decorative imagery for the site: photo backdrops, the aperture graphic and film-strip dividers.

const BLADES = 7;
const OUTER = 90;
const INNER = 30;

function point(radius: number, index: number): { x: number; y: number } {
  const angle = (index / BLADES) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

// Each blade edge runs from one corner of the inner opening, past the next corner's line, out to the rim.
const BLADE_LINES = Array.from({ length: BLADES }, (_, i) => {
  const from = point(INNER, i);
  const next = point(INNER, i + 1);
  const dx = from.x - next.x;
  const dy = from.y - next.y;
  const a = dx * dx + dy * dy;
  const b = 2 * (from.x * dx + from.y * dy);
  const c = from.x * from.x + from.y * from.y - OUTER * OUTER;
  const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  return {
    x1: next.x.toFixed(2),
    y1: next.y.toFixed(2),
    x2: (from.x + dx * t).toFixed(2),
    y2: (from.y + dy * t).toFixed(2),
  };
});

const TICKS = Array.from({ length: 48 }, (_, i) => {
  const angle = (i / 48) * Math.PI * 2;
  const inner = i % 4 === 0 ? 101 : 104;
  return {
    x1: (Math.cos(angle) * inner).toFixed(2),
    y1: (Math.sin(angle) * inner).toFixed(2),
    x2: (Math.cos(angle) * 108).toFixed(2),
    y2: (Math.sin(angle) * 108).toFixed(2),
  };
});

export function ApertureGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-120 -120 240 240"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle r="116" strokeWidth="1" opacity="0.5" />
      <circle r="97" strokeWidth="2.5" />
      <circle r={OUTER} strokeWidth="1" />
      {TICKS.map((tick) => (
        <line key={`${tick.x1}-${tick.y1}`} {...tick} strokeWidth="1" opacity="0.7" />
      ))}
      {BLADE_LINES.map((line) => (
        <line key={`${line.x1}-${line.y1}`} {...line} strokeWidth="1.5" />
      ))}
      <circle r="12" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

export function FilmStripDivider() {
  return <div className="film-strip" aria-hidden="true" />;
}

// A low-opacity photo behind a section, under a dark gradient so text stays readable.
export function SectionBackdrop({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <img
        src={src}
        alt=""
        loading="lazy"
        width={width}
        height={height}
        className="size-full object-cover opacity-45"
      />
      <div className="backdrop-fade absolute inset-0" />
    </div>
  );
}
