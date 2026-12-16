import { NextRequest, NextResponse } from 'next/server';
import { CONTACT_INFO } from '@/lib/portfolio-data';

interface BriefingPayload {
  name?: unknown;
  email?: unknown;
  missionType?: unknown;
  details?: unknown;
}

const ALLOWED_MISSIONS = new Set([
  'Application Full-Stack',
  'API Spring Boot / Node',
  'Prototype Figma & UI',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_API_URL = 'https://api.resend.com/emails';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendBriefingEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  reference: string;
  receivedAt: string;
  name: string;
  email: string;
  missionType: string;
  details: string;
}): Promise<void> {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeMissionType = escapeHtml(params.missionType);
  const safeDetails = escapeHtml(params.details).replaceAll('\n', '<br />');
  const safeReference = escapeHtml(params.reference);

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Africa/Dakar',
  }).format(new Date(params.receivedAt));

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
      <h2 style="margin-bottom: 8px;">Nouveau message depuis votre portfolio</h2>
      <p style="color: #555; margin-top: 0;">Référence : <strong>${safeReference}</strong> · ${escapeHtml(formattedDate)}</p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5; background: #f8f8f8; font-weight: 600; width: 150px;">Nom / Entreprise</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5; background: #f8f8f8; font-weight: 600;">E-mail</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5;"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5; background: #f8f8f8; font-weight: 600;">Type de mission</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e5e5;">${safeMissionType}</td>
        </tr>
      </table>
      <div style="padding: 14px 16px; border: 1px solid #e5e5e5; background: #fafafa; border-radius: 6px;">
        <p style="margin: 0 0 8px 0; font-weight: 600;">Message / Besoin :</p>
        <p style="margin: 0; line-height: 1.5;">${safeDetails}</p>
      </div>
    </div>
  `;

  const text = [
    `Nouveau message depuis votre portfolio (${params.reference})`,
    `Date : ${formattedDate}`,
    `Nom / Entreprise : ${params.name}`,
    `E-mail : ${params.email}`,
    `Type de mission : ${params.missionType}`,
    '',
    'Message :',
    params.details,
  ].join('\n');

  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.email,
      subject: `[Portfolio] ${params.missionType} — ${params.name} (${params.reference})`,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errorBody}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BriefingPayload;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const missionType =
      typeof body.missionType === 'string' && ALLOWED_MISSIONS.has(body.missionType)
        ? body.missionType
        : 'Application Full-Stack';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: 'Veuillez renseigner votre nom ou entreprise (entre 2 et 120 caractères).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: 'Veuillez saisir une adresse e-mail valide.' },
        { status: 400 }
      );
    }

    if (details.length < 10 || details.length > 5000) {
      return NextResponse.json(
        { error: 'Merci de décrire votre besoin (entre 10 et 5000 caractères).' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey) {
      console.error('RESEND_API_KEY is missing in environment variables.');
      return NextResponse.json(
        {
          error: `Le service d'envoi d'e-mails n'est pas encore configuré. Vous pouvez écrire directement à ${CONTACT_INFO.email}.`,
        },
        { status: 500 }
      );
    }

    const now = new Date();
    const reference = `BRF-${now.getFullYear()}-${String(now.getTime()).slice(-5)}`;
    const receivedAt = now.toISOString();
    const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_INFO.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      'Portfolio Contact <onboarding@resend.dev>';

    try {
      await sendBriefingEmail({
        apiKey: resendApiKey,
        from: fromEmail,
        to: recipientEmail,
        reference,
        receivedAt,
        name,
        email,
        missionType,
        details,
      });
    } catch (emailError) {
      console.error('Failed to send briefing email:', emailError);
      return NextResponse.json(
        {
          error: `Impossible d'envoyer votre message pour le moment. Vous pouvez écrire directement à ${CONTACT_INFO.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      reference,
      receivedAt,
      summary: {
        name,
        email,
        missionType,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Impossible de traiter votre briefing pour le moment.' },
      { status: 400 }
    );
  }
}
