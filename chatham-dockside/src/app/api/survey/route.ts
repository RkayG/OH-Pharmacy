import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const TO_EMAIL = 'info@ohpharma.co.uk';

type SurveyPayload = {
  postcode?: string;
  transportMethod?: string;
  benefitLevel?: string;
  experience?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      //console.error('RESEND_API_KEY is not configured in the environment.');
      return NextResponse.json(
        { error: 'Unable to submit survey.' },
        { status: 500 },
      );
    }

    const payload = (await request.json()) as Partial<SurveyPayload>;

    const resend = new Resend(apiKey);
    const fromEmail = process.env.BOOKING_FROM_EMAIL || 'OH Pharmacy Survey <onboarding@resend.dev>';

    const safePayload = {
      postcode: payload.postcode ? String(payload.postcode) : 'Not provided',
      transportMethod: payload.transportMethod ? String(payload.transportMethod) : 'Not selected',
      benefitLevel: payload.benefitLevel ? String(payload.benefitLevel) : 'Not selected',
      experience: payload.experience ? String(payload.experience) : 'No comment provided',
    };

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [TO_EMAIL],
      subject: `New Survey Response: Chatham Dockside Appeal`,
      html: `
        <h2>New Survey Response for Chatham Dockside</h2>
        <hr />
        <p><strong>Postcode:</strong> ${escapeHtml(safePayload.postcode)}</p>
        <p><strong>Transport Method:</strong> ${escapeHtml(safePayload.transportMethod)}</p>
        <p><strong>Benefit Level:</strong> ${escapeHtml(safePayload.benefitLevel)}</p>
        <p><strong>Experience:</strong><br />${escapeHtml(safePayload.experience)}</p>
      `,
      text: `New Survey Response for Chatham Dockside\n\nPostcode: ${safePayload.postcode}\nTransport Method: ${safePayload.transportMethod}\nBenefit Level: ${safePayload.benefitLevel}\nExperience: ${safePayload.experience}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Survey API route error:', err);
    return NextResponse.json(
      { error: 'Unable to submit survey response.' },
      { status: 500 },
    );
  }
}
