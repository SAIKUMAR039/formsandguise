import nodemailer from "nodemailer";
import type { Inquiry } from "../data-store";

let cachedTransporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      tls: {
        rejectUnauthorized: process.env.NODE_ENV === "production",
      },
    });
  }

  return cachedTransporter;
}

export async function sendInquiryNotification(inquiry: Inquiry): Promise<{ sent: boolean; message: string }> {
  const transporter = getTransporter();
  const notificationRecipient = process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER || "info@formsandguise.com";
  const fromAddress = process.env.SMTP_FROM || `"Forms & Guise Portal" <${process.env.SMTP_USER || "no-reply@formsandguise.com"}>`;

  if (!transporter) {
    console.log(
      `[Mailer] Inquiry recorded for ${inquiry.name} (${inquiry.email}). ` +
      `SMTP is not configured in .env. Configure SMTP_HOST, SMTP_USER, and SMTP_PASS to receive live emails.`
    );
    return {
      sent: false,
      message: "Inquiry saved to database. SMTP not configured in environment.",
    };
  }

  const subject = `[Forms & Guise] New Inquiry: ${inquiry.type.toUpperCase()} - ${inquiry.name}`;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #121214; color: #ECECEE; margin: 0; padding: 24px; }
        .card { max-width: 600px; margin: 0 auto; background: #1a1a1e; border: 1px solid #333338; border-radius: 16px; overflow: hidden; }
        .header { background: #0b0b0d; padding: 28px 32px; border-bottom: 1px solid #2a2a2f; }
        .brand { font-size: 22px; font-weight: 300; letter-spacing: 0.15em; color: #D4AF37; text-transform: uppercase; margin: 0; }
        .subhead { font-size: 13px; color: #8E8E93; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 6px; }
        .content { padding: 32px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #A1A1A6; margin-bottom: 4px; }
        .value { font-size: 15px; color: #FFFFFF; font-weight: 400; }
        .message-box { background: #121214; border: 1px solid #2a2a2f; border-radius: 10px; padding: 18px; margin-top: 10px; line-height: 1.6; color: #ECECEE; font-size: 14px; white-space: pre-wrap; }
        .footer { padding: 20px 32px; border-top: 1px solid #2a2a2f; font-size: 11px; color: #636366; text-align: center; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1 class="brand">Forms &amp; Guise</h1>
          <div class="subhead">Architectural Systems · Client Inquiry</div>
        </div>
        <div class="content">
          <div class="field">
            <div class="label">Typology / Inquiry Type</div>
            <div class="value" style="color: #D4AF37; font-weight: 600;">${inquiry.type.toUpperCase()}</div>
          </div>
          <div class="field">
            <div class="label">Client Name</div>
            <div class="value">${inquiry.name}</div>
          </div>
          <div class="field">
            <div class="label">Email Address</div>
            <div class="value"><a href="mailto:${inquiry.email}" style="color: #ECECEE; text-decoration: underline;">${inquiry.email}</a></div>
          </div>
          ${inquiry.phone ? `
          <div class="field">
            <div class="label">Telephone</div>
            <div class="value"><a href="tel:${inquiry.phone}" style="color: #ECECEE; text-decoration: none;">${inquiry.phone}</a></div>
          </div>` : ""}
          ${inquiry.company ? `
          <div class="field">
            <div class="label">Company / Architecture Studio</div>
            <div class="value">${inquiry.company}</div>
          </div>` : ""}
          <div class="field">
            <div class="label">Submission Date</div>
            <div class="value">${inquiry.date}</div>
          </div>
          ${inquiry.attachmentName ? `
          <div class="field">
            <div class="label">Attached File</div>
            <div class="value">${inquiry.attachmentName}</div>
          </div>` : ""}
          <div class="field" style="margin-top: 24px;">
            <div class="label">Project Brief / Client Message</div>
            <div class="message-box">${inquiry.message || "No additional text provided."}</div>
          </div>
        </div>
        <div class="footer">
          Forms &amp; Guise · Ibn Battuta Gate Offices, Dubai — Milano
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: notificationRecipient,
      replyTo: inquiry.email,
      subject,
      html: htmlContent,
    });

    // Optional confirmation email to client
    if (process.env.SEND_CLIENT_ACKNOWLEDGMENT === "true") {
      try {
        await transporter.sendMail({
          from: fromAddress,
          to: inquiry.email,
          subject: "Thank you for contacting Forms & Guise",
          html: `
            <div style="font-family: sans-serif; background: #121214; color: #ECECEE; padding: 32px; max-width: 550px; margin: 0 auto; border-radius: 12px; border: 1px solid #333;">
              <h2 style="color: #D4AF37; margin-top: 0;">Forms &amp; Guise</h2>
              <p>Dear ${inquiry.name},</p>
              <p>Thank you for reaching out regarding our architectural systems and luxury hardware collections.</p>
              <p>Our team in Dubai &amp; Milano has received your specification inquiry and will review your requirements promptly.</p>
              <br/>
              <p style="color: #8E8E93; font-size: 12px;">Forms &amp; Guise · Dubai — Milano</p>
            </div>
          `,
        });
      } catch (err) {
        console.warn("[Mailer] Client acknowledgment email skipped:", err);
      }
    }

    return { sent: true, message: "Notification sent successfully." };
  } catch (error) {
    console.error("[Mailer] Failed to send email via SMTP:", error);
    return {
      sent: false,
      message: `Failed to dispatch email: ${error instanceof Error ? error.message : "Unknown error"}`,
    };
  }
}
