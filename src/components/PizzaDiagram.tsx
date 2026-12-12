import { motion } from 'framer-motion';

interface Props {
  slots: number;
  filled: string[];
  size?: number;
}

const FILLS = ['#c8341f', '#e8b23a', '#2c6d3d'];

/** Ilustração da pizza dividida em partes, preenchida conforme os sabores escolhidos. */
export function PizzaDiagram({ slots, filled, size = 88 }: Props) {
  const r = 44;
  const c = 50;
  const paths = Array.from({ length: slots }, (_, i) => {
    const a0 = (i / slots) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / slots) * Math.PI * 2 - Math.PI / 2;
    const x0 = c + r * Math.cos(a0);
    const y0 = c + r * Math.sin(a0);
    const x1 = c + r * Math.cos(a1);
    const y1 = c + r * Math.sin(a1);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return `M${c},${c} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z`;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`Pizza com ${filled.length} de ${slots} sabores escolhidos`}>
      <circle cx="50" cy="50" r="49" fill="#d9a066" />
      <circle cx="50" cy="50" r="45" fill="#f4e2bf" />
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={false}
          animate={{ fill: filled[i] ? FILLS[i % FILLS.length] : '#f4e2bf', opacity: filled[i] ? 0.92 : 1 }}
          transition={{ duration: 0.35 }}
          stroke="#fffdf8"
          strokeWidth="1.6"
        />
      ))}
      {slots > 1 &&
        paths.map((_, i) => {
          const a = ((i + 0.5) / slots) * Math.PI * 2 - Math.PI / 2;
          return filled[i] ? (
            <motion.circle key={`d${i}`} initial={{ scale: 0 }} animate={{ scale: 1 }} cx={50 + 24 * Math.cos(a)} cy={50 + 24 * Math.sin(a)} r="5" fill="#fffdf8" opacity="0.85" />
          ) : null;
        })}
    </svg>
  );
}
