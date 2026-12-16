import { CONTACT_INFO } from '@/lib/portfolio-data';

export default function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-5 md:py-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface-variant">
          <span className="hidden md:inline">© 2026 Abdoulaye Mangane · Développeur Full-Stack</span>
          <span className="md:hidden">© 2026 Abdoulaye Mangane</span>
        </span>
        <div className="flex items-center gap-6">
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-primary md:text-light-on-surface hover:text-light-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="hidden md:inline font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium text-light-on-surface hover:text-light-primary transition-colors"
          >
            E-mail
          </a>
        </div>
      </div>
    </footer>
  );
}
