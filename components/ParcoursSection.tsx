import { EXPERIENCES, FORMATIONS, PORTFOLIO_ASSETS } from '@/lib/portfolio-data';
import PortfolioImage from '@/components/PortfolioImage';

export default function ParcoursSection() {
  return (
    <section
      id="parcours"
      className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 border-b border-light-outline-variant"
    >
      {/* Mobile Compact Profile & Timeline (matches mobile Stitch layout) */}
      <div className="flex lg:hidden flex-col gap-4 mb-8">
        <div className="flex items-center gap-4 p-4 rounded bg-light-surface-container-low border border-light-outline-variant">
          <PortfolioImage
            src={PORTFOLIO_ASSETS.developerPortrait}
            alt="Portrait d'Abdoulaye Mangane"
            fallbackTitle="AM"
            fallbackVariant="portrait"
            sizes="64px"
            className="w-16 h-16 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
              Abdoulaye Mangane
            </span>
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant">
              Sonatel · UN-CHK · UCAD
            </span>
          </div>
        </div>
      </div>

      {/* Desktop & Mobile Experience / Education Grids */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 md:gap-6">
          <h2 className="hidden md:block font-headline font-bold text-light-on-surface text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] tracking-[-0.6px]">
            Expériences
          </h2>
          <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {EXPERIENCES.map((item) => (
              <div key={item.id} className="py-3 md:py-4 flex items-baseline md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="hidden md:inline font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                    {item.title}
                  </span>
                  <span className="md:hidden font-body text-[15px] leading-[24px] text-light-on-surface">
                    {item.mobileLabel}
                  </span>
                  <span className="hidden md:inline font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                    {item.subtitle}
                  </span>
                </div>
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant tabular-nums shrink-0">
                  <span className="hidden md:inline">{item.period}</span>
                  <span className="md:hidden">{item.mobilePeriod}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 md:gap-6">
          <h2 className="font-headline font-bold text-light-on-surface text-[24px] leading-[30px] md:text-[36px] md:leading-[42px] tracking-[-0.6px]">
            Formations
          </h2>
          <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {FORMATIONS.map((item) => (
              <div key={item.id} className="py-3 md:py-4 flex items-baseline md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="hidden md:inline font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                    {item.title}
                  </span>
                  <span className="md:hidden font-body text-[15px] leading-[24px] text-light-on-surface">
                    {item.mobileLabel}
                  </span>
                  <span className="hidden md:inline font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                    {item.subtitle}
                  </span>
                </div>
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant tabular-nums shrink-0">
                  <span className="hidden md:inline">{item.period}</span>
                  <span className="md:hidden">{item.mobilePeriod}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
