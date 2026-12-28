import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_METRICS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookCall: () => void;
}

export function Hero({ onBookCall }: HeroProps) {
  return (
    <section id="top" className="pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start">
            <p className="text-[13px] font-medium text-[#575751] tracking-normal mb-5 flex items-center gap-2">
              <span>Product Engineering Studio</span>
              <span aria-hidden="true">·</span>
              <span>London &amp; Remote</span>
            </p>

            <h1 className="font-display font-semibold text-[#121210] tracking-[-0.03em] leading-[1.05] text-[clamp(2.35rem,4.3vw,3.75rem)] max-w-[14ch]">
              We build apps and websites designed to last.
            </h1>

            <p className="mt-6 text-[16px] md:text-[17px] leading-[1.6] text-[#575751] max-w-[44ch]">
              Anteek Studio partners with founders and product teams to design, engineer,
              and ship custom mobile apps, web platforms, and fast editorial
              websites—on schedule and without agency bloat.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 py-2 border-b border-[#121210]/30 hover:border-[#1D4ED8]"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-[#E4E4DE] bg-white aspect-[16/9]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Anteek Studio Digital Product Showcase"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-20 border-t border-b border-[#E4E4DE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4DE]">
          {STUDIO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-7 sm:px-6 lg:px-7 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between"
            >
              <div className="font-display text-[32px] md:text-[36px] font-semibold tracking-[-0.03em] text-[#121210] tabular-nums leading-none">
                {metric.value}
                <span className="text-[#1D4ED8]">{metric.suffix}</span>
              </div>
              <div className="mt-3">
                <p className="text-sm font-medium text-[#121210]">{metric.label}</p>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#6E6E67]">
                  {metric.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
