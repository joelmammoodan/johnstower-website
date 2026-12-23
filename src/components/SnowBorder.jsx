import { useMemo } from 'react';

function buildSnowPath(seed, minHeight, maxHeight, viewHeight, segments = 14) {
  const width = 1200;
  const step = width / segments;

  const rand = (i) => {
    const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  const points = [];
  for (let i = 0; i <= segments; i++) {
    const r = rand(i);
    // ~30% chance of bare/no-pile spot (minHeight = 0)
    const h = r < 0.3 ? minHeight : minHeight + Math.pow((r - 0.3) / 0.7, 1.35) * (maxHeight - minHeight);
    points.push({ x: i * step, y: viewHeight - h });
  }

  let d = `M0,${viewHeight} L0,${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = ((curr.x + next.x) / 2).toFixed(1);
    d += ` C${midX},${curr.y.toFixed(1)} ${midX},${next.y.toFixed(1)} ${next.x.toFixed(1)},${next.y.toFixed(1)}`;
  }
  d += ` L${width},${viewHeight} Z`;
  return d;
}

export default function SnowBorder({ seed = 1, minHeight = 0, maxHeight = 22 }) {
  const viewHeight = 26;

  const { backPath, frontPath } = useMemo(
    () => ({
      backPath: buildSnowPath(seed + 10.5, minHeight, maxHeight, viewHeight, 12),
      frontPath: buildSnowPath(seed, minHeight, maxHeight * 0.9, viewHeight, 14),
    }),
    [seed, minHeight, maxHeight]
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: `${viewHeight}px`,
        marginTop: `-${viewHeight}px`,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      <svg
        viewBox={`0 0 1200 ${viewHeight}`}
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <path d={backPath} fill="rgba(220, 232, 245, 0.42)" />
        <path d={frontPath} fill="rgba(255, 255, 255, 0.94)" />
      </svg>
    </div>
  );
}
