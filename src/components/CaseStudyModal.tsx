import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CaseStudy } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onInquireSimilar: (project: CaseStudy) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onInquireSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#121210]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F6F6F3] border border-[#E4E4DE] rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#E4E4DE]">
          <div className="flex items-center gap-2 text-[13px] text-[#575751] truncate">
            <span className="font-medium text-[#121210]">{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#121210] hover:bg-[#E4E4DE] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <div>
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl md:text-3xl font-semibold text-[#121210] tracking-[-0.025em] leading-[1.15]"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-[#575751] max-w-[65ch]">
              {project.summary}
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E4E4DE] bg-[#ECECE7] aspect-[16/9]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-t border-b border-[#E4E4DE]">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl md:text-3xl font-semibold text-[#1D4ED8] tabular-nums leading-none">
                  {metric.value}
                </p>
                <p className="mt-2 text-[13px] leading-[1.45] text-[#575751]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-base font-semibold text-[#121210] mb-2">
                The Challenge
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#575751]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#121210] mb-2">
                Our Approach
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#575751]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E4E4DE]">
            <div>
              <h3 className="text-[13px] font-medium text-[#6E6E67] mb-3">
                Deliverables
              </h3>
              <ul className="space-y-2 text-[14px] text-[#121210]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[#1D4ED8]" aria-hidden="true">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-[#6E6E67] mb-3">
                Technology &amp; Timeline
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#121210]">
                {project.stack.join(' · ')}
              </p>
              <p className="mt-3 text-[13px] text-[#575751] tabular-nums">
                Delivery duration: {project.duration} · Sector: {project.sector}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E4E4DE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[14px] text-[#575751]">
              Planning a similar {project.categoryLabel.toLowerCase()}?
            </p>
            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss a Similar Build</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
