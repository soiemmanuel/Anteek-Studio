import { useState } from 'react';
import { PROCESS_STEPS } from '../data/agencyData';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section id="process" className="py-20 md:py-28 bg-[#0F0F0E] text-[#F6F6F3]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#A8A8A0] tracking-[0.01em] mb-3">
              How We Work
            </p>
            <h2 className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.1] text-[clamp(1.85rem,3vw,2.75rem)]">
              Predictable weekly shipping without black-box handoffs.
            </h2>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#A8A8A0] max-w-[36ch]">
            Every engagement runs in transparent weekly milestones with direct
            access to the designers and engineers building your product.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div
            role="tablist"
            aria-label="Project delivery phases"
            className="lg:col-span-5 divide-y divide-[#282825] border-t border-b border-[#282825]"
          >
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left py-5 px-2 flex items-baseline justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#9A9A91] hover:text-[#E6E6E0]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[13px] tabular-nums ${
                        isActive ? 'text-[#60A5FA]' : 'text-[#6F6F68]'
                      }`}
                    >
                      {step.number}.
                    </span>
                    <span className="font-display text-lg md:text-xl font-medium tracking-[0.005em]">
                      {step.title}
                    </span>
                  </span>
                  <span className="text-[13px] tabular-nums text-[#8F8F87] whitespace-nowrap shrink-0">
                    {step.duration}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#171715] border border-[#282825] rounded-xl p-7 md:p-10"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#A8A8A0] tabular-nums">
              <span className="font-mono text-[#60A5FA]">Phase {activeStep.number}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStep.duration}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl md:text-[30px] font-semibold text-white tracking-[-0.015em]">
              {activeStep.title}
            </h3>

            <p className="mt-4 text-[15px] md:text-[16px] leading-[1.65] text-[#D1D1C9] tracking-[0.005em] max-w-[58ch]">
              {activeStep.summary}
            </p>

            <div className="mt-8 pt-6 border-t border-[#282825]">
              <p className="text-[13px] font-medium text-[#A8A8A0] mb-4">
                Concrete deliverables
              </p>
              <ul className="space-y-3">
                {activeStep.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[15px] text-[#F1F1EC]"
                  >
                    <span className="font-mono text-[12px] text-[#8F8F87] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#282825]">
              <p className="text-[14px] leading-[1.55] text-[#A8A8A0]">
                <span className="text-white font-medium">Client checkpoint: </span>
                {activeStep.clientCheckpoint}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
