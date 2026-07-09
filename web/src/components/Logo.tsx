/**
 * ProxyForm logo — pixel-dot speech bubble mark + wordmark.
 */

import logoMarkImg from "../assets/logo-mark.png";

// 8-wide pixel map for inline SVG diagrams (Hero connector tile).
const PIXELS = [
  ".######.",
  "#......#",
  "#.###R.#",
  "#......#",
  "#.##...#",
  "#......#",
  ".######.",
  "..##....",
  "..#.....",
];

const CELL = 11;
const SIZE = 9;

/** Raw pixel group for embedding the mark inside other SVGs. */
export function LogoPixels({ fill = "currentColor" }: { fill?: string }) {
  return (
    <g>
      {PIXELS.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x * CELL}
              y={y * CELL}
              width={SIZE}
              height={SIZE}
              rx={2.4}
              fill={c === "R" ? "var(--color-accent)" : fill}
            />
          ),
        ),
      )}
    </g>
  );
}

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <img
      src={logoMarkImg}
      width={size}
      height={size}
      alt=""
      aria-hidden
      className="shrink-0 object-contain"
      style={{ width: size, height: size }}
    />
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-ink">
      <LogoMark size={size} />
      <span
        className="font-display font-bold tracking-tight"
        style={{ fontSize: size * 0.72 }}
      >
        ProxyForm<span className="text-accent">.</span>
      </span>
    </span>
  );
}
