import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

const BASE = import.meta.env.BASE_URL;

export const asset = (path: string) => `${BASE}assets/${path}`;

type Variant = 'product' | 'banner' | 'drink';

const WIDTHS: Record<Variant, number[]> = {
  product: [480, 960],
  banner: [800, 1600],
  drink: [],
};

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /** Caminho sem extensão, relativo a public/assets (ex.: "products/esfihas-doces") */
  name: string;
  variant?: Variant;
  sizes?: string;
  priority?: boolean;
  wrapperClassName?: string;
}

/** Imagem WebP responsiva com carregamento preguiçoso e skeleton até carregar. */
export function Img({ name, variant = 'product', sizes, priority, className = '', wrapperClassName = '', alt = '', ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Imagens em cache podem terminar de carregar antes do React registrar o onLoad
  useEffect(() => {
    const el = ref.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, [name]);
  const widths = WIDTHS[variant];
  const src = widths.length ? asset(`${name}-${widths[0]}.webp`) : asset(`${name}.webp`);
  const srcSet = widths.length ? widths.map((w) => `${asset(`${name}-${w}.webp`)} ${w}w`).join(', ') : undefined;

  return (
    <div className={`relative overflow-hidden ${loaded ? '' : 'skeleton'} ${wrapperClassName}`}>
      {!failed && (
        <img
          ref={ref}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(true);
          }}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)] ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          {...rest}
        />
      )}
      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-sand text-xs font-semibold text-muted" role="img" aria-label={alt}>
          Fiorella
        </div>
      )}
    </div>
  );
}
