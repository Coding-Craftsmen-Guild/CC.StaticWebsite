import { cn } from "../../lib/utils";

interface RadarChartAxis {
  label: string;
  /** 0 to `max`: how far along its axis the point sits. */
  value: number;
  /** The level as words, shown under the label, e.g. "Masters". Default: the number. */
  display?: string;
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

const anchorFor = (x: number) => {
  if (Math.abs(x - CENTER_X) < 1) return "middle";
  return x > CENTER_X ? "start" : "end";
};

/**
 * One profile across several axes (a radar chart): hairline rings, one accent shape, and each axis
 * labelled with its name and level (the type is sized for a chart about 400px wide), so no legend or hover is needed. An SVG with `role="img"`;
 * the accessible name lists every value.
 */
const RadarChart: React.FC<RadarChartProps> = ({ axes, max = 5, label, className }) => {
  const count = axes.length;
  const rings = Array.from({ length: max }, (_, index) => index + 1);
  const shape = axes.map((axis, index) =>
    pointAt(index, count, (Math.min(max, Math.max(0, axis.value)) / max) * RADIUS)
  );
  const summary = axes.map((axis) => `${axis.label} ${axis.display ?? axis.value} (${axis.value} of ${max})`).join(", ");

  return (
    <svg
      role="img"
      aria-label={`${label}: ${summary}`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn("w-full h-auto", className)}
    >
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
      {shape.map((point, index) => (
        <circle key={axes[index]!.label} cx={point.x} cy={point.y} r={4} strokeWidth={2} className="fill-brand-primary stroke-background" />
      ))}
      {axes.map((axis, index) => {
        const at = pointAt(index, count, LABEL_RADIUS);
        // Labels above the centre grow upwards, so their two lines clear the top vertex.
        const y = at.y < CENTER_Y ? at.y - 16 : at.y + 6;
        return (
          <text key={axis.label} x={at.x} y={y} textAnchor={anchorFor(at.x)}>
            <tspan x={at.x} className="fill-foreground text-base">
              {axis.label}
            </tspan>
            <tspan x={at.x} dy={17} className="fill-muted text-xs uppercase">
              {axis.display ?? axis.value}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
};

export { RadarChart };
export type { RadarChartProps, RadarChartAxis };
