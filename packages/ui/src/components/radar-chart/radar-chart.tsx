"use client";

import { useState } from "react";
import { cn } from "../../lib/utils";

interface RadarChartAxis {
  label: string;
  /** 0 to `max`: how far along its axis the point sits. */
  value: number;
  /** The level as words, shown under the label, e.g. "Masters". Default: the number. */
  display?: string;
  /** What the level means, shown when the point or its label is hovered or focused. */
  description?: string;
}

interface RadarChartProps {
  /** Three or more axes, drawn clockwise from the top. */
  axes: RadarChartAxis[];
  /** The value of the outer ring; there is one ring per whole step. */
  max?: number;
  /** Accessible name. The values are read after it. */
  label: string;
  className?: string;
}

// The drawing space. Labels sit outside the rings, so the plot leaves room for them.
const WIDTH = 480;
const HEIGHT = 350;
const CENTER_X = WIDTH / 2;
const CENTER_Y = HEIGHT / 2 + 6;
const RADIUS = 112;
const LABEL_RADIUS = RADIUS + 18;

const round = (value: number) => Math.round(value * 100) / 100;

const pointAt = (index: number, count: number, distance: number) => {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return { x: round(CENTER_X + Math.cos(angle) * distance), y: round(CENTER_Y + Math.sin(angle) * distance) };
};

const polygon = (points: Array<{ x: number; y: number }>) => points.map((point) => `${point.x},${point.y}`).join(" ");

// The hover card, in drawing units: wide enough for two short lines of text.
const TIP_WIDTH = 210;
const TIP_HEIGHT = 140;
const TIP_GAP = 14;

const tipPosition = (point: { x: number; y: number }) => {
  const x = Math.min(WIDTH - TIP_WIDTH, Math.max(0, point.x - TIP_WIDTH / 2));
  // Points in the top half open the card downwards, so it stays inside the chart.
  const below = point.y < CENTER_Y;
  return { x, y: below ? point.y + TIP_GAP : point.y - TIP_GAP - TIP_HEIGHT, below };
};

const anchorFor = (x: number) => {
  if (Math.abs(x - CENTER_X) < 1) return "middle";
  return x > CENTER_X ? "start" : "end";
};

/**
 * One profile across several axes (a radar chart): hairline rings, one accent shape, and each axis
 * labelled with its name and level (the type is sized for a chart about 400px wide). An axis with a
 * `description` is a tab stop: hovering or focusing its point or label shows what the level means.
 * The SVG is a labelled group; each axis is an image whose name holds its value and description.
 */
const RadarChart: React.FC<RadarChartProps> = ({ axes, max = 5, label, className }) => {
  const [active, setActive] = useState<number | null>(null);
  const count = axes.length;
  const rings = Array.from({ length: max }, (_, index) => index + 1);
  const shape = axes.map((axis, index) =>
    pointAt(index, count, (Math.min(max, Math.max(0, axis.value)) / max) * RADIUS)
  );
  const axisName = (axis: RadarChartAxis) =>
    `${axis.label} ${axis.display ?? axis.value} (${axis.value} of ${max})${axis.description ? `: ${axis.description}` : ""}`;
  const activeAxis = active === null ? undefined : axes[active];
  const tip = active === null ? undefined : tipPosition(shape[active]!);

  return (
    <svg
      role="group"
      aria-label={label}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn("w-full h-auto overflow-visible", className)}
    >
      <g aria-hidden="true">
        {rings.map((ring) => (
          <polygon
            key={ring}
            points={polygon(axes.map((_, index) => pointAt(index, count, (ring / max) * RADIUS)))}
            className="fill-none stroke-muted/40"
          />
        ))}
        {axes.map((axis, index) => {
          const end = pointAt(index, count, RADIUS);
          return <line key={axis.label} x1={CENTER_X} y1={CENTER_Y} x2={end.x} y2={end.y} className="stroke-muted/40" />;
        })}
        <polygon points={polygon(shape)} strokeWidth={2} strokeLinejoin="round" className="fill-brand-primary/15 stroke-brand-primary" />
      </g>
      {axes.map((axis, index) => {
        const point = shape[index]!;
        const at = pointAt(index, count, LABEL_RADIUS);
        // Labels above the centre grow upwards, so their two lines clear the top vertex.
        const y = at.y < CENTER_Y ? at.y - 16 : at.y + 6;
        const interactive = Boolean(axis.description);
        const show = () => setActive(index);
        const hide = () => setActive((current) => (current === index ? null : current));
        return (
          <g
            key={axis.label}
            role="img"
            aria-label={axisName(axis)}
            tabIndex={interactive ? 0 : undefined}
            onPointerEnter={interactive ? show : undefined}
            onPointerLeave={interactive ? hide : undefined}
            onFocus={interactive ? show : undefined}
            onBlur={interactive ? hide : undefined}
            className={cn("group", !interactive && "pointer-events-none")}
          >
            {/* A larger, invisible target around the point. */}
            <circle cx={point.x} cy={point.y} r={18} className="fill-transparent" />
            <circle
              cx={point.x}
              cy={point.y}
              r={active === index ? 6 : 4}
              strokeWidth={2}
              className="fill-brand-primary stroke-background transition-all"
            />
            <text x={at.x} y={y} textAnchor={anchorFor(at.x)}>
              <tspan x={at.x} className="fill-foreground text-base transition-colors group-hover:fill-brand-primary group-focus:fill-brand-primary">
                {axis.label}
              </tspan>
              <tspan x={at.x} dy={17} className="fill-muted text-xs uppercase">
                {axis.display ?? axis.value}
              </tspan>
            </text>
          </g>
        );
      })}
      {activeAxis?.description && tip && (
        <foreignObject x={tip.x} y={tip.y} width={TIP_WIDTH} height={TIP_HEIGHT} aria-hidden="true" className="pointer-events-none">
          <div className={cn("flex h-full flex-col", tip.below ? "justify-start" : "justify-end")}>
            <div className="flex flex-col gap-2xs rounded-sm border border-hairline bg-surface-raised px-sm py-xs shadow-overlay">
              <span className="text-xs uppercase tracking-label text-brand-primary">
                {activeAxis.label} · {activeAxis.display ?? activeAxis.value}
              </span>
              <span className="text-sm text-foreground-light">{activeAxis.description}</span>
            </div>
          </div>
        </foreignObject>
      )}
    </svg>
  );
};

export { RadarChart };
export type { RadarChartProps, RadarChartAxis };
