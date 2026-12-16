'use client';

import { ArrowRight } from 'lucide-react';
import { SERVICES, type MissionType } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

interface ServicesSectionProps {
  onSelectMission: (mission: MissionType) => void;
}

export default function ServicesSection({ onSelectMission }: ServicesSectionProps) {
  const handleChooseService = (mission: MissionType) => {
    onSelectMission(mission);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 border-b border-light-outline-variant"
    >
      <div className="grid grid-cols-12 gap-4 md:gap-8 items-start">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3 md:gap-4">
          <h2 className="font-headline font-bold text-light-on-surface text-[28px] leading-[34px] tracking-[-0.4px] md:text-[36px] md:leading-[42px] md:tracking-[-0.6px] text-balance">
            <span className="hidden md:inline">Formats de collaboration</span>
            <span className="md:hidden">Offre freelance</span>
          </h2>
          <p className="hidden md:block font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
            Des interventions cadrées avec livrables clairs, code testé et documentation technique
            à chaque jalon.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={cn(
                'flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 p-5 md:p-6 rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-outline transition-colors duration-120 ease-out',
                !service.showOnMobileCompact && 'hidden md:flex'
              )}
            >
              <div className="flex flex-col gap-1.5 md:gap-1 max-w-lg">
                <div className="flex items-center justify-between md:justify-start gap-2">
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                    <span className="hidden md:inline">{service.title}</span>
                    <span className="md:hidden">{service.mobileTitle}</span>
                  </h3>
                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-secondary tabular-nums shrink-0">
                    <span className="hidden md:inline">{service.duration}</span>
                    <span className="md:hidden">{service.mobileDuration}</span>
                  </span>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                  <span className="hidden md:inline">{service.description}</span>
                  <span className="md:hidden">{service.mobileDescription}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleChooseService(service.missionType)}
                className="hidden md:inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-primary hover:text-light-primary-container transition-colors shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
