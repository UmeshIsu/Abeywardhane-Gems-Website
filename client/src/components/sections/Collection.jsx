import { Link } from 'react-router-dom';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import BrandWatermark from '@/components/ui/BrandWatermark';
import { gems } from '@/data/gems';

/* Map collection cards to their dedicated gemstone money pages (where one exists). */
const gemPagePath = {
  'blue-sapphire': '/ceylon-blue-sapphire',
  'white-sapphire': '/white-sapphire',
  'yellow-sapphire': '/yellow-sapphire',
  'pink-sapphire': '/pink-sapphire',
  'ruby': '/ceylon-ruby',
  'padparadscha': '/padparadscha-sapphire',
};

export default function Collection() {
  return (
    <section id="collection" className="py-14 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      <BrandWatermark
        tone="dark"
        className="w-[360px] lg:w-[520px] left-[-9%] top-1/2 -translate-y-1/2 opacity-[0.05]"
      />
      <BrandWatermark
        tone="dark"
        className="w-[360px] lg:w-[520px] right-[-9%] top-[2%] opacity-[0.05]"
      />
      <div className="relative container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Reveal><span className="eyebrow">See Our Latest</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title mb-5">Gem <em>Collection</em></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted text-[0.92rem]">
              Hover over each piece to discover its story — every gem in our collection is handpicked, ethically sourced and gemologist certified.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gems.map((gem, i) => (
            <Reveal key={gem.id} delay={(i % 4) * 0.1}>
              <GemCard gem={gem} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="text-center mt-12">
            <Button to="/gallery" variant="primary">View Full Gallery</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GemCard({ gem }) {
  const to = gemPagePath[gem.id];
  const inner = (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${gem.image})` }}
      />

      {/* Idle name (subtle, visible by default) */}
      <div className="absolute bottom-0 inset-x-0 p-4 group-hover:opacity-0 transition-opacity duration-300">
        <div className="font-display text-base font-semibold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
          {gem.name}
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
        <div className="text-white translate-y-5 group-hover:translate-y-0 transition-transform duration-500">
          <span className="block text-[0.68rem] tracking-[0.25em] uppercase text-gold font-semibold mb-2">
            {gem.tag}
          </span>
          <h3 className="font-display text-xl font-semibold leading-tight mb-1.5">{gem.name}</h3>
          <p className="text-xs text-white/80 max-w-xs leading-snug">{gem.description}</p>
          {to && (
            <span className="inline-block mt-2 text-[0.7rem] font-semibold text-frost">Learn more →</span>
          )}
        </div>
      </div>
    </>
  );

  const cls = 'group relative block aspect-[4/4] rounded-2xl overflow-hidden shadow-soft hover:shadow-deep transition-all duration-500 hover:-translate-y-1.5';

  return to ? (
    <Link to={to} className={cls} aria-label={`${gem.name} — learn more`}>{inner}</Link>
  ) : (
    <div className={`${cls} cursor-pointer`}>{inner}</div>
  );
}
