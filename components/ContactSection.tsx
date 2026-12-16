'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, MISSION_TYPES, type MissionType } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

interface ContactSectionProps {
  selectedMission: MissionType;
  onSelectMission: (mission: MissionType) => void;
}

interface BriefingResponse {
  ok: boolean;
  reference: string;
  summary: {
    name: string;
    email: string;
    missionType: string;
  };
}

export default function ContactSection({
  selectedMission,
  onSelectMission,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BriefingResponse | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          missionType: selectedMission,
          details,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? 'Une erreur est survenue lors de l’envoi.');
        return;
      }

      setConfirmation(data as BriefingResponse);
      setName('');
      setEmail('');
      setDetails('');
    } catch {
      setErrorMessage('Connexion impossible. Vous pouvez écrire directement à abmangane12@gmail.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20">
      <div className="grid grid-cols-12 gap-4 md:gap-8 items-start">
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-3 md:gap-6">
          <h2 className="font-headline font-bold text-light-on-surface text-[28px] leading-[34px] tracking-[-0.4px] md:text-[36px] md:leading-[42px] md:tracking-[-0.6px] text-balance">
            <span className="hidden md:inline">Parlons de votre prochain produit</span>
            <span className="md:hidden">Démarrer un projet</span>
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
            <span className="hidden md:inline">
              Partagez votre contexte en deux minutes. Je vous réponds avec une première proposition
              d&apos;architecture et un créneau d&apos;échange.
            </span>
            <span className="md:hidden">Réponse garantie sous 48 h ouvrées.</span>
          </p>

          {/* Desktop Contact Card */}
          <div className="hidden md:flex flex-col gap-4 p-6 rounded bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-4 min-w-0">
                <Mail className="h-[18px] w-[18px] text-light-primary shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-mono text-[13px] leading-[20px] text-light-on-surface hover:text-light-primary transition-colors truncate"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copier l'adresse e-mail"
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-mono text-[11px] font-medium text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-light-secondary" aria-hidden="true" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="h-[18px] w-[18px] text-light-primary shrink-0" aria-hidden="true" />
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-mono text-[13px] leading-[20px] text-light-on-surface tabular-nums hover:text-light-primary transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="h-[18px] w-[18px] text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>
        </div>

        {/* Briefing Form */}
        <div className="col-span-12 lg:col-span-7 p-5 md:p-8 rounded bg-light-surface-container-lowest border border-light-outline-variant">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface">
                  Nom ou entreprise
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. : Studio Teranga"
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface">
                  <span className="hidden md:inline">Adresse e-mail</span>
                  <span className="md:hidden">E-mail professionnel</span>
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="h-[18px] w-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.com"
                    inputMode="email"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface">
                Type de mission
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Type de mission">
                {MISSION_TYPES.map((mission) => {
                  const isPressed = selectedMission === mission;
                  return (
                    <button
                      key={mission}
                      type="button"
                      aria-pressed={isPressed}
                      onClick={() => onSelectMission(mission)}
                      className={cn(
                        'px-3.5 py-1.5 rounded-full font-label text-[12px] leading-[16px] tracking-[0.4px] font-medium transition-colors duration-120 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
                        isPressed
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary'
                      )}
                    >
                      {mission}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-light-on-surface">
                <span className="hidden md:inline">Votre besoin en quelques lignes</span>
                <span className="md:hidden">Votre besoin</span>
              </span>
              <textarea
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Objectif du projet, délais souhaités ou stack existante..."
                className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="hidden md:inline font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Réponse sous 48 h ouvrées
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <span>Envoyer le briefing</span>
                )}
              </button>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="p-3 rounded bg-light-error-container text-light-on-error-container font-body text-[14px] leading-[20px]"
              >
                {errorMessage}
              </p>
            )}

            {confirmation && (
              <div
                role="status"
                className="p-4 rounded bg-light-secondary-container text-light-on-secondary-container font-body text-[15px] leading-[24px] flex flex-col gap-1"
              >
                <p className="font-semibold">
                  Merci {confirmation.summary.name} ! Votre briefing est enregistré — Abdoulaye vous
                  répondra sous 48 h ouvrées.
                </p>
                <p className="font-mono text-[12px] leading-[16px]">
                  Référence : {confirmation.reference} · {confirmation.summary.missionType}
                </p>
              </div>
            )}
          </form>
        </div>

        {/* Mobile Direct Contact Info below form */}
        <div className="col-span-12 flex md:hidden flex-col gap-2 pt-2">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="font-mono text-[13px] leading-[20px] text-light-on-surface hover:text-light-primary"
          >
            {CONTACT_INFO.email}
          </a>
          <a
            href={CONTACT_INFO.phoneHref}
            className="font-mono text-[13px] leading-[20px] text-light-on-surface-variant tabular-nums hover:text-light-primary"
          >
            {CONTACT_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
