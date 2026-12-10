import { useEffect, useRef, useState } from 'react';

/**
 * React Bits-inspired BlurText component:
 * Animates words into view with a smooth blur-to-sharp & upward reveal.
 */
export default function BlurText({
  text,
  className = '',
  delay = 45,
  as: Tag = 'span',
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} style={{ display: 'inline-block' }}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            marginRight: '0.28em',
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(10px)',
            transform: visible ? 'translateY(0)' : 'translateY(14px)',
            transition: `opacity 0.6s ease ${idx * delay}ms, filter 0.6s ease ${idx * delay}ms, transform 0.6s ease ${idx * delay}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
