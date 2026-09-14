/**
 * BrandWatermark — the diamond logo mark rendered as a flat, single-tone
 * silhouette via CSS alpha-masking, so it reads as part of the surface
 * rather than a pasted image.
 *
 *   <BrandWatermark tone="light" className="right-[-6%] top-1/2 -translate-y-1/2 w-[540px] opacity-[0.07]" />
 *
 * tone="light" → for dark surfaces (white → frost sheen)
 * tone="dark"  → for light surfaces (ink → sapphire sheen)
 *
 * Size/position/opacity are controlled by the caller through className.
 * The parent section must be `relative overflow-hidden`.
 * Decorative only: hidden from assistive tech and never intercepts input.
 */
const FILLS = {
  light:
    'linear-gradient(215deg, rgba(255,255,255,1) 0%, rgba(159,182,230,0.85) 55%, rgba(255,255,255,0.7) 100%)',
  dark:
    'linear-gradient(215deg, rgba(15,23,42,1) 0%, rgba(37,99,235,0.9) 55%, rgba(30,58,138,0.8) 100%)',
};

export default function BrandWatermark({ tone = 'dark', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute aspect-square ${className}`}
      style={{
        background: FILLS[tone] || FILLS.dark,
        WebkitMaskImage: "url('/logo-mark.png')",
        maskImage: "url('/logo-mark.png')",
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
}

/**
 * BrandWatermarkScatter — three small marks sprinkled across a section
 * (left / centre / right) at staggered heights with gentle rotations,
 * so they read as a designed pattern rather than a straight row.
 * They hug the section's whitespace edges and never sit behind body copy.
 *
 *   <BrandWatermarkScatter variant="a" />   // parent must be relative overflow-hidden
 *
 * Variants a/b/c shuffle the arrangement so neighbouring sections
 * don't repeat the same rhythm.
 */
const SCATTERS = {
  a: [
    'w-[90px] lg:w-[150px] left-[2%] top-[8%] -rotate-12',
    'w-[70px] lg:w-[120px] left-[48%] bottom-[4%] rotate-6',
    'w-[100px] lg:w-[170px] right-[2%] top-[34%] rotate-[8deg]',
  ],
  b: [
    'w-[90px] lg:w-[150px] left-[2%] bottom-[10%] rotate-6',
    'w-[70px] lg:w-[120px] left-[45%] top-[3%] -rotate-6',
    'w-[100px] lg:w-[170px] right-[2%] bottom-[32%] -rotate-12',
  ],
  c: [
    'w-[90px] lg:w-[150px] left-[2%] top-[30%] rotate-[8deg]',
    'w-[70px] lg:w-[120px] left-[52%] top-[5%] -rotate-6',
    'w-[100px] lg:w-[170px] right-[2%] bottom-[8%] -rotate-12',
  ],
};

export function BrandWatermarkScatter({ tone = 'dark', variant = 'a', opacity = 'opacity-[0.06]' }) {
  const spots = SCATTERS[variant] || SCATTERS.a;
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
      {spots.map((pos, i) => (
        <BrandWatermark key={i} tone={tone} className={`${pos} ${opacity}`} />
      ))}
    </div>
  );
}
