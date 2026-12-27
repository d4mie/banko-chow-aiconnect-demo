import type { Product } from '../data/catalog.ts';

const CREAM = '#fff6ea';

export function ProductArt({ product }: { product: Product }) {
  return (
    <div className="product-art" style={{ background: product.accent }} aria-hidden="true">
      <svg viewBox="0 0 160 96" className="product-art-svg" focusable="false">
        <Art kind={product.art} accent={product.accent} />
      </svg>
      {product.badge ? <span className="product-badge">{product.badge}</span> : null}
    </div>
  );
}

function Art({ kind, accent }: { kind: Product['art']; accent: string }) {
  switch (kind) {
    case 'burger':
      return <Burger accent={accent} />;
    case 'combo':
      return (
        <>
          <g transform="translate(-22 4) scale(0.82)">
            <Burger accent={accent} />
          </g>
          <Fries x={104} />
          <circle cx="134" cy="40" r="7" fill={CREAM} />
          <path d="M128 46h12l-2 30h-8Z" fill={CREAM} />
        </>
      );
    case 'zobo':
      return (
        <>
          <path d="M58 20h44l-6 58H64L58 20Z" fill={CREAM} />
          <path d="M61 38h38l-3 36H64Z" fill={accent} opacity="0.55" />
          <circle cx="76" cy="52" r="4" fill={CREAM} />
          <circle cx="86" cy="62" r="3" fill={CREAM} />
          <path d="M92 14l-8 30" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'sausage':
      return (
        <>
          <rect x="40" y="38" width="80" height="22" rx="11" fill={CREAM} />
          <path d="M56 44v10M72 44v10M88 44v10M104 44v10" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'cheese':
      return (
        <>
          <path d="M42 62 118 34v28H42Z" fill={CREAM} />
          <circle cx="70" cy="56" r="3.5" fill={accent} />
          <circle cx="92" cy="52" r="3" fill={accent} />
        </>
      );
    case 'fries':
      return <Fries x={62} />;
    case 'wings':
      return (
        <>
          <path d="M44 60c0-18 12-30 28-30 6 0 10 4 10 9 0 4-2 6-5 8 9 2 15 8 15 15 0 6-6 10-16 10H56c-8 0-12-5-12-12Z" fill={CREAM} />
          <path d="M92 50c4-12 14-20 24-20 4 8 2 18-6 24 6 1 10 5 10 10 0 5-5 8-12 8H96" fill={CREAM} opacity="0.85" />
        </>
      );
    case 'sauce':
      return (
        <>
          <rect x="60" y="30" width="40" height="48" rx="8" fill={CREAM} />
          <rect x="66" y="20" width="28" height="12" rx="3" fill={CREAM} />
          <rect x="66" y="46" width="28" height="18" rx="3" fill={accent} opacity="0.6" />
        </>
      );
    case 'box':
      return (
        <>
          <path d="M44 44h72v34H44Z" fill={CREAM} />
          <path d="M38 32h84l-6 12H44Z" fill={CREAM} opacity="0.8" />
          <path d="M80 44v34" stroke={accent} strokeWidth="4" />
          <circle cx="80" cy="26" r="5" fill={accent} />
        </>
      );
  }
}

function Burger({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="80" cy="80" rx="40" ry="6" fill="rgba(255,246,234,0.22)" />
      <path d="M42 44c0-18 16-28 38-28s38 10 38 28Z" fill={CREAM} />
      <circle cx="66" cy="32" r="2.2" fill={accent} />
      <circle cx="80" cy="27" r="2.2" fill={accent} />
      <circle cx="94" cy="32" r="2.2" fill={accent} />
      <path d="M40 48c8 6 14-4 22 2s14-4 22 2 14-4 22 2 10-4 14-6v4H40Z" fill={CREAM} opacity="0.85" />
      <rect x="42" y="56" width="76" height="9" rx="4" fill={CREAM} opacity="0.75" />
      <path d="M42 68h76c0 8-6 12-14 12H56c-8 0-14-4-14-12Z" fill={CREAM} />
    </>
  );
}

function Fries({ x }: { x: number }) {
  return (
    <>
      <path d={`M${x + 2} 30v-12M${x + 10} 30V12M${x + 18} 30V16M${x + 26} 30V10M${x + 34} 30v-14`} stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x} 32h36l-4 46H${x + 4}Z`} fill={CREAM} />
    </>
  );
}
