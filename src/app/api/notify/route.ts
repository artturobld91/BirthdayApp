import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

interface NotifyPayload {
  restaurantName: string;
  restaurantNeighborhood?: string;
  restaurantCuisine?: string;
  isCustomRestaurant?: boolean;
  giftTitle: string;
  giftSubtitle?: string;
  afternoonActivity: string;
  afternoonTime?: string;
  personalNote?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<NotifyPayload>;

    const restaurantName = body.restaurantName?.trim() || "";
    const restaurantNeighborhood = body.restaurantNeighborhood?.trim() || "Mexico City";
    const restaurantCuisine = body.restaurantCuisine?.trim() || "";
    const giftTitle = body.giftTitle?.trim() || "";
    const giftSubtitle = body.giftSubtitle?.trim() || "";
    const afternoonActivity = body.afternoonActivity?.trim() || "";
    const afternoonTime = body.afternoonTime?.trim() || "Flexible";
    const personalNote = body.personalNote?.trim() || "";

    if (!restaurantName || !giftTitle || !afternoonActivity) {
      return NextResponse.json(
        {
          error:
            "Please select a Mexico City restaurant, a birthday gift, and an afternoon activity before sending.",
        },
        { status: 400 }
      );
    }

    const recipientEmail = process.env.NOTIFICATION_EMAIL?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT || "587");
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpFrom =
      process.env.SMTP_FROM?.trim() ||
      (smtpUser ? `Birthday Concierge <${smtpUser}>` : "Birthday Concierge <no-reply@birthday.local>");

    const subject = `🎂 ${BIRTHDAY_CONFIG.personName}'s Birthday Selections Are In!`;

    const plainText = [
      `Happy Birthday Plan for ${BIRTHDAY_CONFIG.fullName}`,
      `==========================================`,
      ``,
      `1. Place to Eat in Mexico City:`,
      `   ${restaurantName} (${restaurantNeighborhood})${restaurantCuisine ? ` — ${restaurantCuisine}` : ""}`,
      ``,
      `2. Birthday Gift Choice:`,
      `   ${giftTitle}${giftSubtitle ? ` — ${giftSubtitle}` : ""}`,
      ``,
      `3. Afternoon Activity:`,
      `   ${afternoonActivity}`,
      `   Preferred Time: ${afternoonTime}`,
      ...(personalNote ? [``, `4. Extra Note:`, `   ${personalNote}`] : []),
      ``,
      `Sent from the Birthday App.`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #FAF6F0; padding: 32px 24px; color: #1F1A17;">
        <div style="background-color: #FFFDF9; border: 1px solid #E8DED2; border-radius: 20px; padding: 32px;">
          <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #C85A32; font-weight: 700;">
            Birthday Itinerary Confirmed
          </p>
          <h1 style="margin: 0 0 12px; font-family: Georgia, serif; font-size: 30px; color: #1F1A17;">
            ${escapeHtml(BIRTHDAY_CONFIG.personName)}'s Birthday Choices
          </h1>
          <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.6; color: #6C5E54;">
            Here is everything ${escapeHtml(BIRTHDAY_CONFIG.personName)} picked for their special day in Mexico City:
          </p>

          <div style="border-top: 1px solid #E8DED2; padding: 18px 0;">
            <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #C85A32; font-weight: 700;">
              Dining in Mexico City
            </p>
            <p style="margin: 0; font-size: 18px; font-weight: 600; color: #1F1A17;">
              ${escapeHtml(restaurantName)}
            </p>
            <p style="margin: 4px 0 0; font-size: 14px; color: #6C5E54;">
              ${escapeHtml(restaurantNeighborhood)}${restaurantCuisine ? ` · ${escapeHtml(restaurantCuisine)}` : ""}
            </p>
          </div>

          <div style="border-top: 1px solid #E8DED2; padding: 18px 0;">
            <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #D99B26; font-weight: 700;">
              Selected Birthday Gift
            </p>
            <p style="margin: 0; font-size: 18px; font-weight: 600; color: #1F1A17;">
              ${escapeHtml(giftTitle)}
            </p>
            ${
              giftSubtitle
                ? `<p style="margin: 4px 0 0; font-size: 14px; color: #6C5E54;">${escapeHtml(giftSubtitle)}</p>`
                : ""
            }
          </div>

          <div style="border-top: 1px solid #E8DED2; padding: 18px 0;">
            <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #4A6B5D; font-weight: 700;">
              Afternoon Activity
            </p>
            <p style="margin: 0; font-size: 16px; line-height: 1.5; color: #1F1A17;">
              ${escapeHtml(afternoonActivity)}
            </p>
            <p style="margin: 6px 0 0; font-size: 13px; color: #6C5E54;">
              Preferred time: <strong>${escapeHtml(afternoonTime)}</strong>
            </p>
          </div>

          ${
            personalNote
              ? `
          <div style="border-top: 1px solid #E8DED2; padding: 18px 0 0;">
            <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #6C5E54; font-weight: 700;">
              Personal Note
            </p>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #1F1A17; font-style: italic;">
              "${escapeHtml(personalNote)}"
            </p>
          </div>`
              : ""
          }
        </div>
      </div>
    `;

    // If SMTP is not configured yet, return a helpful preview response so the app can still be tested end-to-end
    if (!recipientEmail || !smtpHost || !smtpUser || !smtpPass) {
      console.info("[BirthdayApp] Email preview (SMTP env vars not configured yet):\n" + plainText);
      return NextResponse.json({
        success: true,
        demoMode: true,
        recipient: recipientEmail || "Not configured yet (set NOTIFICATION_EMAIL in .env.local)",
        subject,
        previewText: plainText,
        message:
          "Selections saved in preview mode! Configure NOTIFICATION_EMAIL and SMTP_* variables in .env.local to send real emails.",
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: recipientEmail,
      subject,
      text: plainText,
      html: htmlBody,
    });

    return NextResponse.json({
      success: true,
      demoMode: false,
      recipient: recipientEmail,
      subject,
      message: "Your birthday selections have been sent! Get ready to celebrate.",
    });
  } catch (error) {
    console.error("[BirthdayApp] Failed to send notification email:", error);
    return NextResponse.json(
      {
        error:
          "We couldn't send the notification email right now. Please check your SMTP settings in .env.local and try again.",
      },
      { status: 500 }
    );
  }
}
