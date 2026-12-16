'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_ASSETS,
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/lib/portfolio-data';
import PortfolioImage from '@/components/PortfolioImage';
import { cn } from '@/lib/utils';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  const visibleProjects = PROJECTS.filter(
    (project) => activeFilter === 'all' || project.categories.includes(activeFilter)
  );

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProject]);

  return (
    <section
      id="projets"
      className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:flex-wrap md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline font-bold text-light-on-surface text-[28px] leading-[34px] tracking-[-0.4px] md:text-[36px] md:leading-[42px] md:tracking-[-0.6px]">
            Réalisations choisies
          </h2>
          <p className="hidden md:block font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
            Projets livrés en environnement industriel et laboratoire d&apos;innovation. Ouvrez les
            détails techniques pour consulter l&apos;architecture.
          </p>
        </div>

        {/* Filtres interactifs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filtrer les projets"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  'inline-flex items-center px-3 md:px-3.5 py-1 md:py-1.5 rounded-full font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
                  filter.mobileHidden && 'hidden md:inline-flex',
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary'
                )}
              >
                <span>
                  {filter.value === 'api' ? (
                    <>
                      <span className="hidden md:inline">{filter.label}</span>
                      <span className="md:hidden">API</span>
                    </>
                  ) : (
                    filter.label
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-4 md:gap-6 items-stretch">
        {visibleProjects.map((project, index) => {
          const isFeatured = Boolean(project.featured);
          const isExpanded = Boolean(expandedIds[project.id]);

          // Keep Bento 8/4 + 6/6 layout when "all" is active, and balanced grid when filtered
          const colSpanClass = isFeatured
            ? activeFilter === 'all'
              ? 'col-span-12 lg:col-span-8 lg:order-1'
              : 'col-span-12 lg:order-1'
            : index === 1
              ? 'col-span-12 md:col-span-6 lg:order-3'
              : 'col-span-12 md:col-span-6 lg:order-4';

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: index * 0.03 }}
              className={cn(
                colSpanClass,
                'flex flex-col justify-between gap-4 md:gap-6 p-5 md:p-6 rounded bg-light-surface-container-lowest border border-light-outline-variant'
              )}
            >
              {isFeatured && project.imageUrl ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
                  {/* Mobile image first (matching mobile HTML order) */}
                  <div className="md:hidden">
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Agrandir l'aperçu de ${project.title}`}
                      className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                    >
                      <PortfolioImage
                        src={project.imageUrl}
                        alt={project.imageAlt ?? project.title}
                        fallbackTitle={project.title}
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="w-full h-40"
                        priority
                      />
                    </button>
                  </div>

                  <div className="md:col-span-7 flex flex-col gap-3 md:gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-secondary tabular-nums">
                        {project.kicker}
                      </span>
                      {project.period && (
                        <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant tabular-nums">
                          {project.period}
                        </span>
                      )}
                    </div>

                    <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.25px] font-semibold text-light-on-surface text-balance">
                      <span className="hidden md:inline">{project.title}</span>
                      <span className="md:hidden">{project.mobileTitle ?? project.title}</span>
                    </h3>

                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                      <span className="hidden md:inline">{project.summary}</span>
                      <span className="md:hidden">{project.mobileSummary ?? project.summary}</span>
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            'px-2 md:px-2.5 py-0.5 md:py-1 rounded bg-light-surface-container font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface',
                            project.mobileStack &&
                              !project.mobileStack.includes(tech) &&
                              'hidden md:inline-flex'
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden md:block md:col-span-5">
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Agrandir l'aperçu de ${project.title}`}
                      className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                    >
                      <PortfolioImage
                        src={project.imageUrl}
                        alt={project.imageAlt ?? project.title}
                        fallbackTitle={project.title}
                        sizes="(max-width: 1024px) 45vw, 320px"
                        className="w-full h-48"
                        imageClassName="transition-transform duration-200 group-hover:scale-[1.02]"
                        priority
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-light-surface/90 px-2 py-1 font-mono text-[11px] font-medium text-light-on-surface border border-light-outline-variant opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Aperçu
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3 md:gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-secondary tabular-nums">
                      {project.kicker}
                    </span>
                    {project.period && (
                      <span className="hidden md:inline font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant tabular-nums">
                        {project.period}
                      </span>
                    )}
                  </div>

                  <h3 className="font-headline text-[24px] leading-[30px] tracking-[-0.25px] font-semibold text-light-on-surface">
                    <span className="hidden md:inline">{project.title}</span>
                    <span className="md:hidden">{project.mobileTitle ?? project.title}</span>
                  </h3>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                    <span className="hidden md:inline">{project.summary}</span>
                    <span className="md:hidden">{project.mobileSummary ?? project.summary}</span>
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          'px-2 md:px-2.5 py-0.5 md:py-1 rounded bg-light-surface-container font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface',
                          project.mobileStack &&
                            !project.mobileStack.includes(tech) &&
                            'hidden md:inline-flex'
                        )}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Architecture Expandable Details */}
              <div
                className={cn(
                  'border-t border-light-outline-variant pt-3 md:pt-4',
                  !isFeatured && 'hidden md:block'
                )}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleDetails(project.id)}
                  className="w-full flex items-center justify-between gap-3 text-left font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-primary hover:text-light-primary-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
                >
                  <span>
                    <span className="hidden md:inline">Détails techniques &amp; architecture</span>
                    <span className="md:hidden">Détails techniques</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 transition-transform duration-150',
                      isExpanded && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                        <span className="hidden md:inline">{project.architectureSummary}</span>
                        <span className="md:hidden">
                          {project.mobileArchitectureSummary ?? project.architectureSummary}
                        </span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}

        {/* Bento Portrait / Profil Rapide (Desktop 4 cols, placed right after KOORI when visible) */}
        {activeFilter === 'all' && (
          <aside className="hidden lg:flex lg:col-span-4 lg:order-2 flex-col justify-between gap-4 p-6 rounded bg-light-surface-container-low border border-light-outline-variant">
            <PortfolioImage
              src={PORTFOLIO_ASSETS.developerPortrait}
              alt="Portrait d'Abdoulaye Mangane, développeur Full-Stack à Dakar"
              fallbackTitle="Abdoulaye Mangane"
              fallbackVariant="portrait"
              sizes="360px"
              className="w-full h-56"
              priority
            />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Un interlocuteur unique
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                Du prototypage Figma à l&apos;architecture microservices, vous travaillez directement
                avec la personne qui conçoit et déploie votre produit.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant">
                FR · EN · WO
              </span>
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-secondary">
                Dakar / Remote
              </span>
            </div>
          </aside>
        )}
      </div>

      {/* Ensure KOORI stays first and Sonatel/Ridwan stay below in order on lg when aside has lg:order-2 */}
      {/* Lightbox Modal for Project Preview */}
      <AnimatePresence>
        {lightboxProject && lightboxProject.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setLightboxProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 md:p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-secondary">
                    {lightboxProject.kicker}
                  </span>
                  <h3 className="font-headline text-[20px] md:text-[24px] leading-[28px] font-semibold text-light-on-surface">
                    {lightboxProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  aria-label="Fermer l'aperçu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <PortfolioImage
                src={lightboxProject.imageUrl}
                alt={lightboxProject.imageAlt ?? lightboxProject.title}
                fallbackTitle={lightboxProject.title}
                sizes="(max-width: 768px) 95vw, 768px"
                className="w-full aspect-video"
              />

              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                {lightboxProject.architectureSummary}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
