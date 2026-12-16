import { NextRequest, NextResponse } from 'next/server';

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

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Veuillez renseigner votre nom ou entreprise (2 caractères minimum).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Veuillez saisir une adresse e-mail valide.' },
        { status: 400 }
      );
    }

    if (details.length < 10) {
      return NextResponse.json(
        { error: 'Merci de décrire votre besoin en quelques mots (10 caractères minimum).' },
        { status: 400 }
      );
    }

    const now = new Date();
    const reference = `BRF-${now.getFullYear()}-${String(now.getTime()).slice(-5)}`;

    return NextResponse.json({
      ok: true,
      reference,
      receivedAt: now.toISOString(),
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
