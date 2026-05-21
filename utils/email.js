import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail(to, name, resetUrl) {
  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to,
    subject: 'Reset your password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px;">
        <h1 style="color: #4caf50;">Hi ${name},</h1>
        <p style="font-size: 16px; line-height: 1.6;">
          You asked to reset your password. Click the button below within 15 minutes.
        </p>
        <a href="${resetUrl}"
           style="display: inline-block; background: #4caf50; color: white; padding: 14px 28px;
                  border-radius: 8px; text-decoration: none; font-weight: 600; margin: 24px 0;">
          Reset password
        </a>
        <p style="font-size: 14px; color: #666;">
          If you did not request this, ignore this email.
        </p>
      </div>
    `,
  });
}