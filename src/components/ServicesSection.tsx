import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceType: (type: 'website' | 'webapp' | 'mobile' | 'design') => void;
}

const ARCH_LAYERS = [
  {
    id: 'frontend',
    label: 'Interface Layer',
    stack: 'React 19 · TypeScript · Tailwind CSS',
    detail: 'Accessible, responsive interfaces built with strict component contracts and sub-second page transitions.',
  },
  {
    id: 'api',
    label: 'API & Data Layer',
    stack: 'Node.js · PostgreSQL · GraphQL / REST',
    detail: 'Typed schemas, role-based permissions, webhook pipelines, and cached queries engineered for peak load.',
  },
  {
    id: 'cloud',
    label: 'Infra & Delivery',
    stack: 'AWS / Vercel · CI/CD · Playwright QA',
    detail: 'Automated staging previews on every pull request, zero-downtime deploys, and clean error observability.',
  },
];

export function ServicesSection({ onSelectServiceType }: ServicesSectionProps) {
  const [activeLayer, setActiveLayer] = useState(ARCH_LAYERS[0].id);
  const currentLayer = ARCH_LAYERS.find((l) => l.id === activeLayer) || ARCH_LAYERS[0];

  return (
    <section id="services" className="py-20 md:py-28 border-t border-[#E4E4DE]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-[13px] font-medium text-[#6E6E67] mb-3">
            Capabilities
          </p>
          <h2 className="font-display font-semibold text-[#121210] tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.75rem)]">
            One senior team from first wireframe to production traffic.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 01: Featured col-span-2 */}
          <div className="lg:col-span-2 bg-white border border-[#E4E4DE] rounded-xl p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-[#121210] tracking-[-0.02em]">
                  01. Web Applications &amp; SaaS
                </h3>
                <span className="text-[13px] text-[#6E6E67] tabular-nums whitespace-nowrap shrink-0">
                  8–12 weeks
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#575751] max-w-[58ch]">
                Full-stack customer portals, internal operations consoles, and
                multi-tenant SaaS products engineered for speed, clear permissions,
                and long-term maintainability.
              </p>

              <div className="mt-7 pt-6 border-t border-[#E4E4DE]">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F2ED] rounded-lg w-fit">
                  {ARCH_LAYERS.map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeLayer === layer.id
                          ? 'bg-white text-[#121210] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#575751] hover:text-[#121210]'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[13px] text-[#1D4ED8] font-medium">
                    {currentLayer.stack}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#575751] max-w-[56ch]">
                    {currentLayer.detail}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4E4DE] flex items-center justify-between gap-4">
              <span className="text-[13px] text-[#6E6E67]">
                Client portals · Billing · Analytics · APIs
              </span>
              <button
                type="button"
                onClick={() => onSelectServiceType('webapp')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate a Web App</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card 02: Mobile */}
          <div className="bg-white border border-[#E4E4DE] rounded-xl p-7 md:p-9 flex flex-col justify-between">
            <div>
              <span className="text-[13px] text-[#6E6E67] tabular-nums block mb-2">
                9–14 weeks
              </span>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#121210] tracking-[-0.02em]">
                02. Mobile Apps
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#575751]">
                Native-feel iOS and Android apps built with React Native or
                Flutter—complete with offline caching, biometrics, push flows, and
                App Store launch handling.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14px] text-[#575751] border-t border-[#E4E4DE] pt-5">
                <li>Consumer &amp; fintech mobile apps</li>
                <li>Field-ops &amp; tablet check-in tools</li>
                <li>App Store &amp; Google Play deployment</li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4E4DE]">
              <button
                type="button"
                onClick={() => onSelectServiceType('mobile')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate a Mobile App</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card 03: Websites */}
          <div className="bg-white border border-[#E4E4DE] rounded-xl p-7 md:p-9 flex flex-col justify-between">
            <div>
              <span className="text-[13px] text-[#6E6E67] tabular-nums block mb-2">
                4–7 weeks
              </span>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#121210] tracking-[-0.02em]">
                03. Websites &amp; Stores
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#575751]">
                Editorial brand sites, product launch pages, and headless
                e-commerce storefronts tuned for Core Web Vitals, clean CMS
                editing, and measurable conversion lift.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14px] text-[#575751] border-t border-[#E4E4DE] pt-5">
                <li>Company &amp; marketing websites</li>
                <li>Headless Shopify storefronts</li>
                <li>Technical SEO &amp; CMS handoff</li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4E4DE]">
              <button
                type="button"
                onClick={() => onSelectServiceType('website')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate a Website</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card 04: Featured col-span-2 */}
          <div className="lg:col-span-2 bg-white border border-[#E4E4DE] rounded-xl p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-[#121210] tracking-[-0.02em]">
                  04. Product Design &amp; Design Systems
                </h3>
                <span className="text-[13px] text-[#6E6E67] tabular-nums whitespace-nowrap shrink-0">
                  4–6 weeks
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#575751] max-w-[58ch]">
                Shared visual language built in both Figma and production React
                components so your internal engineers can ship new features fast
                without breaking consistency.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E4E4DE]">
                <div>
                  <p className="text-sm font-medium text-[#121210]">Token Architecture</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6E6E67]">
                    Color contrast pairs, type scale, spacing grid, and elevation rules synced directly to CSS variables.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#121210]">Coded Components</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6E6E67]">
                    Accessible forms, tables, dialogs, and navigation patterns delivered in Storybook and TypeScript.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#121210]">Usability Testing</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6E6E67]">
                    Interactive prototypes validated with real customers before engineering sprints begin.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4E4DE] flex items-center justify-between gap-4">
              <span className="text-[13px] text-[#6E6E67]">
                Figma · Storybook · WCAG AA Audits · Handoff
              </span>
              <button
                type="button"
                onClick={() => onSelectServiceType('design')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121210] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Estimate a System</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
