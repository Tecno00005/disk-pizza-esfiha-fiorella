import { asset } from './Img';

interface Props {
  size?: number;
  className?: string;
}

/** Logo oficial da Fiorella em "selo" arredondado (preserva a arte original). */
export function Logo({ size = 56, className = '' }: Props) {
  const src = size > 120 ? asset('logo/fiorella-logo-640.webp') : size > 64 ? asset('logo/fiorella-logo-320.webp') : asset('logo/fiorella-logo-160.webp');
  return (
    <img
      src={src}
      width={size}
      height={size}
      alt="Disk Pizza & Esfiha Fiorella"
      className={`shrink-0 rounded-[22%] bg-white object-cover shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_6px_18px_-8px_rgb(29_20_17/0.5)] ring-1 ring-black/5 ${className}`}
      style={{ width: size, height: size }}
      decoding="async"
    />
  );
}
