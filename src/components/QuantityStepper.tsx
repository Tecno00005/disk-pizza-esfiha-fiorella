import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label: string;
  canIncrement?: boolean;
  /** Alternativa robusta a onChange: recebe +1/-1 (permite atualização funcional no pai) */
  onStep?: (delta: 1 | -1) => void;
}

export function QuantityStepper({ value, onChange, onStep, min = 0, max = 99, size = 'md', label, canIncrement = true }: Props) {
  const btn = size === 'sm' ? 'size-9' : 'size-11';
  return (
    <div className="inline-flex items-center rounded-full bg-sand p-1" role="group" aria-label={label}>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full text-ink transition hover:bg-paper disabled:opacity-35`}
        onClick={() => (onStep ? onStep(-1) : onChange(Math.max(min, value - 1)))}
        disabled={value <= min}
        aria-label={`Diminuir ${label}`}
      >
        <Minus className="size-4" />
      </button>
      <span className={`tabular min-w-8 text-center font-bold ${size === 'sm' ? 'text-sm' : 'text-base'}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full bg-paper text-ink shadow-sm transition hover:bg-white disabled:opacity-35`}
        onClick={() => (onStep ? onStep(1) : onChange(Math.min(max, value + 1)))}
        disabled={value >= max || !canIncrement}
        aria-label={`Aumentar ${label}`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
