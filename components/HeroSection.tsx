"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20 border-b border-light-outline-variant">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
        className="max-w-3xl mx-auto flex flex-col items-center text-center gap-4 md:gap-6"
      >
        <span className="inline-flex items-center gap-2 px-3 md:px-3.5 py-1 md:py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium">
          <span
            className="w-2 h-2 rounded-full bg-light-secondary"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">
            Disponible pour missions freelance · Réponse sous 48 h
          </span>
          <span className="sm:hidden">Disponible freelance</span>
        </span>

        <h1 className="font-display font-bold text-light-on-surface text-balance text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px]">
          <span className="hidden md:inline">
            Des applications web fiables, de l&apos;API jusqu&apos;à
            l&apos;interface.
          </span>
          <span className="md:hidden">
            Des applications web fiables, de l&apos;API à l&apos;interface.
          </span>
        </h1>

        <p className="font-body text-[15px] leading-[24px] md:text-[18px] md:leading-[28px] font-normal text-light-on-surface-variant max-w-prose text-pretty">
          <span className="hidden md:inline">
            Je suis Abdoulaye Mangane, développeur Full-Stack spécialisé en
            Spring Boot, Next.js et Angular. Fort de deux ans d&apos;expérience
            produit au sein du Groupe Sonatel, j&apos;accompagne entreprises et
            fondateurs de la maquette Figma à la mise en production Docker.
          </span>
          <span className="md:hidden">
            Développeur Full-Stack Spring Boot, Next.js &amp; Angular. Deux ans
            d&apos;expérience produit au Groupe Sonatel, de la maquette Figma au
            déploiement Docker.
          </span>
        </p>

        <div className="w-full md:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-2 sm:gap-4 pt-2">
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 md:px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold hover:bg-light-primary-container transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Démarrer un projet</span>
          </a>

          <a
            href="#projets"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 md:px-6 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold hover:bg-light-surface-container-low transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <span>Explorer les projets</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
