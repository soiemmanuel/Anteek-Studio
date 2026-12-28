import { STUDIO_IMAGE, TESTIMONIALS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-[#E4E4DE]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E4E4DE] bg-[#ECECE7] aspect-[4/3] lg:h-full">
              <ResilientImage
                src={STUDIO_IMAGE.src}
                alt={STUDIO_IMAGE.alt}
                fallbackTitle="Anteek Studio Workspace, Clerkenwell"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-[13px] font-medium text-[#6E6E67] mb-3">
                About the Studio
              </p>
              <h2 className="font-display font-semibold text-[#121210] tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.65rem)] max-w-[18ch]">
                Built deliberately small so senior craft stays on every commit.
              </h2>
              <p className="mt-5 text-[15px] md:text-[16px] leading-[1.65] text-[#575751] max-w-[54ch]">
                Founded in Clerkenwell, London in 2021, Anteek Studio is a twelve-person
                team of product designers, frontend specialists, mobile engineers,
                and backend architects. We take on at most four active builds per
                quarter so every client works directly with experienced makers.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E4E4DE] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl font-semibold text-[#121210] tabular-nums">
                  12
                </p>
                <p className="mt-1 text-[13px] text-[#6E6E67]">
                  Senior designers &amp; engineers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#121210] tabular-nums">
                  4 max
                </p>
                <p className="mt-1 text-[13px] text-[#6E6E67]">
                  Active client builds per quarter
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#121210] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-[13px] text-[#6E6E67]">
                  Code &amp; IP ownership transferred
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-20 pt-14 border-t border-[#E4E4DE] grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {TESTIMONIALS.map((item) => (
            <figure key={item.author} className="flex flex-col justify-between">
              <blockquote className="font-display text-[19px] md:text-[22px] font-medium leading-[1.45] tracking-[-0.01em] text-[#121210]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-[#E4E4DE] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <span className="text-sm font-semibold text-[#121210]">
                    {item.author}
                  </span>
                  <span className="text-[13px] text-[#6E6E67] ml-2">
                    {item.role}, {item.company}
                  </span>
                </div>
                <span className="text-[13px] text-[#6E6E67] tabular-nums">
                  {item.context}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
