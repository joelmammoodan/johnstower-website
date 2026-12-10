/**
 * React Bits-inspired ShinyText:
 * Renders metallic gold-shimmer text using CSS background-clip.
 */
export default function ShinyText({ text, className = '' }) {
  return <span className={`shiny-text ${className}`}>{text}</span>;
}
