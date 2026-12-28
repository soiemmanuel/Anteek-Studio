import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy, type ProjectCategory } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface WorkSectionProps {
  onSelectProject: (project: CaseStudy) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'web', label: 'Web Platforms' },
  { id: 'website', label: 'Websites' },
];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="py-20 md:py-28 border-t border-[#E4E4DE]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="text-[13px] font-medium text-[#6E6E67] mb-3">
              Selected Work · 2025–2026
            </p>
            <h2 className="font-display font-semibold text-[#121210] tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.75rem)] max-w-[18ch]">
              Recent launches and measured outcomes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE4] rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#121210] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#575751] hover:text-[#121210]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {filteredProjects.map((project, index) => {
            const isFeatured = activeFilter === 'all' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-10 items-stretch' : ''
                } border border-[#E4E4DE] bg-white rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#C7C7BE]`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View case study: ${project.title}`}
                  className={`block text-left overflow-hidden bg-[#ECECE7] cursor-pointer ${
                    isFeatured ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div
                  className={`p-6 md:p-8 flex flex-col justify-between flex-1 ${
                    isFeatured ? 'lg:col-span-5 lg:py-10 lg:pr-10 lg:pl-0' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#6E6E67] tabular-nums">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3
                      className={`mt-3 font-display font-semibold text-[#121210] tracking-[-0.02em] leading-[1.2] ${
                        isFeatured ? 'text-2xl md:text-[28px]' : 'text-xl md:text-[22px]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-[#1D4ED8] transition-colors duration-150 cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#575751]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E4E4DE] flex items-center justify-between gap-4">
                    <span className="font-mono text-[13px] font-medium text-[#121210] tabular-nums">
                      {project.headlineMetric}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
