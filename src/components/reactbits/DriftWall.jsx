/**
 * React Bits-style DriftWall:
 * Infinite drifting multi-row photo wall covering the full hero viewport.
 */
export default function DriftWall({ images = [], opacity = 0.5 }) {
  if (!images.length) return null;

  const rows = [
    [...images, ...images],
    [...images.slice().reverse(), ...images.slice().reverse()],
    [...images.slice(2), ...images.slice(0, 2), ...images.slice(2), ...images.slice(0, 2)],
    [...images.slice(4).reverse(), ...images.slice(0, 4).reverse(), ...images.slice(4).reverse(), ...images.slice(0, 4).reverse()],
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: '-15%',
        overflow: 'hidden',
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '1rem',
        transform: 'rotate(-6deg) scale(1.15)',
      }}
    >
      {rows.map((row, rIdx) => (
        <div
          key={rIdx}
          className={`drift-track ${rIdx % 2 === 0 ? 'drift-left' : 'drift-right'}`}
        >
          {row.map((src, i) => (
            <img
              key={`r${rIdx}-${i}`}
              src={src}
              alt=""
              loading="lazy"
              style={{
                width: '320px',
                height: '210px',
                objectFit: 'cover',
                borderRadius: '12px',
                flexShrink: 0,
                filter: 'grayscale(20%) contrast(1.08)',
              }}
            />
          ))}
        </div>
      ))}

      <style>{`
        .drift-track {
          display: flex;
          gap: 1rem;
          width: max-content;
        }
        .drift-left {
          animation: driftLeft 55s linear infinite;
        }
        .drift-right {
          animation: driftRight 60s linear infinite;
        }
        @keyframes driftLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes driftRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
