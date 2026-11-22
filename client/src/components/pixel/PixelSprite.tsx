import { useMemo } from "react";
import {
  HAIR_PALETTE,
  SPRITE_HEIGHT,
  SPRITE_PALETTE,
  SPRITE_WIDTH,
  SPRITES,
  type SpriteStyle,
} from "@/data/sprites";
import { cn } from "@/lib/utils";

interface PixelSpriteProps {
  style: SpriteStyle;
  label: string;
  blink?: boolean;
  className?: string;
}

interface Run {
  x: number;
  y: number;
  w: number;
  fill: string;
}

/** Merge horizontal runs of the same colour so the SVG stays light. */
function buildRuns(rows: string[], palette: Record<string, string>): Run[] {
  const runs: Run[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === "." || !palette[ch]) {
        x += 1;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w += 1;
      runs.push({ x, y, w, fill: palette[ch] });
      x += w;
    }
  });
  return runs;
}

export function PixelSprite({ style, label, blink = true, className }: PixelSpriteProps) {
  const runs = useMemo(() => {
    const palette = style === "hair" ? { ...SPRITE_PALETTE, ...HAIR_PALETTE } : SPRITE_PALETTE;
    return buildRuns(SPRITES[style], palette);
  }, [style]);

  return (
    <svg
      viewBox={`0 0 ${SPRITE_WIDTH} ${SPRITE_HEIGHT}`}
      className={cn("sprite", className)}
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      {runs.map(run => (
        <rect key={`${run.y}-${run.x}`} x={run.x} y={run.y} width={run.w} height={1} fill={run.fill} />
      ))}
      {blink ? (
        <g className="sprite-blink">
          <rect x={13} y={14} width={3} height={3} fill="#F5C9A6" />
          <rect x={13} y={15} width={3} height={1} fill="#241C33" />
          <rect x={24} y={14} width={3} height={3} fill="#F5C9A6" />
          <rect x={24} y={15} width={3} height={1} fill="#241C33" />
        </g>
      ) : null}
    </svg>
  );
}
