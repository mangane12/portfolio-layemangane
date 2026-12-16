import type { Metadata } from 'next';
import { Bricolage_Grotesque, Work_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-work-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Abdoulaye Mangane — Développeur Full-Stack Freelance',
  description:
    "Portfolio d'Abdoulaye Mangane, développeur Full-Stack spécialisé en Spring Boot, Next.js et Angular à Dakar. De la maquette Figma à la mise en production Docker.",
  openGraph: {
    title: 'Abdoulaye Mangane — Développeur Full-Stack Freelance',
    description:
      "Portfolio d'Abdoulaye Mangane, développeur Full-Stack spécialisé en Spring Boot, Next.js et Angular à Dakar.",
    type: 'website',
    locale: 'fr_SN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdoulaye Mangane — Développeur Full-Stack Freelance',
    description:
      "Développeur Full-Stack Spring Boot, Next.js et Angular. De la maquette Figma à la mise en production Docker.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${workSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-surface-variant selection:text-light-primary">
        {children}
      </body>
    </html>
  );
}
