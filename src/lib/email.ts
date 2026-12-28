import "server-only";
import { Resend } from "resend";

/**
 * Resend wrapper. The client is created lazily inside the send function so the
 * build succeeds without RESEND_API_KEY set. Missing env at runtime logs to the
 * server console and throws a generic error.
 */

const FROM_ADDRESS = "Peyi Solutions <bookings@peyiai.com>";

let cached: Resend | null = null;

function getResend(): Resend {
    if (cached) {
        return cached;
    }
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        console.error("[email] Missing RESEND_API_KEY environment variable.");
        throw new Error("Email service is not configured.");
    }
    cached = new Resend(apiKey);
    return cached;
}

export interface ConfirmationEmailArgs {
    to: string;
    name: string | null;
    confirmUrl: string;
}

/** Send the single-use confirmation email. */
export async function sendConfirmationEmail(args: ConfirmationEmailArgs): Promise<void> {
    const resend = getResend();
    const { error } = await resend.emails.send({
        from: FROM_ADDRESS,
        to: args.to,
        subject: "Confirm your AI audit request",
        html: confirmationEmailHtml(args),
    });
    if (error) {
        console.error("[email] Resend send error:", error);
        throw new Error("Failed to send confirmation email.");
    }
}

/**
 * Dark, simple, brand-styled confirmation email. Uses inline styles and a
 * system font stack (Space Grotesk / Inter fall back to system UI fonts, since
 * custom web fonts are unreliable across email clients).
 */
export function confirmationEmailHtml(args: ConfirmationEmailArgs): string {
    const greeting = args.name ? `Hi ${escapeHtml(args.name)},` : "Hi there,";
    const bg = "#FDF6ED";
    const card = "#FFFBF5";
    const border = "#E6D7BD";
    const text = "#06201C";
    const muted = "#6E685F";
    // Coral action gradient, matching the site. Email clients that drop
    // gradients fall back to the solid coral set alongside it.
    const gradient = "linear-gradient(135deg, #FF9D6C 0%, #F4774B 55%, #E8664B 100%)";
    const fontStack =
        "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Confirm your AI audit request</title>
</head>
<body style="margin:0;padding:0;background-color:${bg};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${bg};padding:32px 0;">
<tr>
<td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:${card};border:1px solid ${border};border-radius:16px;overflow:hidden;">
<tr>
<td style="height:4px;background-color:#F4774B;background-image:${gradient};line-height:4px;font-size:0;">&nbsp;</td>
</tr>
<tr>
<td style="padding:40px 40px 32px 40px;font-family:${fontStack};">
<h1 style="margin:0 0 8px 0;font-size:22px;font-weight:700;color:${text};">Confirm your AI audit request</h1>
<p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:${muted};">${greeting}</p>
<p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:${text};">
Thanks for requesting an AI audit with Peyi Solutions. Click the button below to verify your email and unlock your booking link. This link is single-use and expires in 24 hours.
</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 28px 0;">
<tr>
<td align="center" bgcolor="#F4774B" style="border-radius:10px;background-color:#F4774B;background-image:${gradient};">
<a href="${escapeHtml(args.confirmUrl)}" style="display:inline-block;padding:14px 32px;font-family:${fontStack};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;">Confirm &amp; book my audit</a>
</td>
</tr>
</table>
<p style="margin:0 0 8px 0;font-size:13px;line-height:1.6;color:${muted};">
If the button doesn't work, copy and paste this link into your browser:
</p>
<p style="margin:0 0 24px 0;font-size:13px;line-height:1.6;word-break:break-all;">
<a href="${escapeHtml(args.confirmUrl)}" style="color:#E8664B;text-decoration:underline;">${escapeHtml(args.confirmUrl)}</a>
</p>
<p style="margin:0;font-size:12px;line-height:1.6;color:${muted};">
If you didn't request this, you can safely ignore this email.
</p>
</td>
</tr>
<tr>
<td style="padding:20px 40px;border-top:1px solid ${border};font-family:${fontStack};">
<p style="margin:0;font-size:12px;color:${muted};">Peyi Solutions &middot; AI implementation for small businesses</p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export interface GrantsInquiryEmailArgs {
    to: string;
    intent: string;
    name: string;
    email: string;
    organization: string;
    orgType: string;
    location: string | null;
    track: string | null;
    deadline: string | null;
    message: string | null;
    readiness: string | null;
}

const INTENT_LABEL: Record<string, string> = {
    call: "Call request",
    intake: "Org Vault intake start",
    question: "Question"
};

/** Notify Peyi of a new Grants inquiry. Plain, readable, every value escaped. */
export async function sendGrantsInquiryNotification(args: GrantsInquiryEmailArgs): Promise<void> {
    const resend = getResend();
    const rows: [string, string | null][] = [
        ["Type", INTENT_LABEL[args.intent] ?? args.intent],
        ["Name", args.name],
        ["Email", args.email],
        ["Organization", args.organization],
        ["Organization type", args.orgType],
        ["Based in", args.location],
        ["Track", args.track],
        ["Deadline pressure", args.deadline],
        ["Readiness Check", args.readiness],
        ["Message", args.message]
    ];
    const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#06201C;font-size:15px;line-height:1.5">
<h2 style="margin:0 0 12px;font-size:18px">New Grants inquiry — ${escapeHtml(INTENT_LABEL[args.intent] ?? args.intent)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td style="color:#7A736A;vertical-align:top;white-space:nowrap">${k}</td><td>${escapeHtml(String(v)).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table></div>`;
    const { error } = await resend.emails.send({
        from: FROM_ADDRESS,
        to: args.to,
        replyTo: args.email,
        subject: `Grants inquiry: ${args.organization} (${INTENT_LABEL[args.intent] ?? args.intent})`,
        html
    });
    if (error) {
        console.error("[email] Resend send error:", error);
        throw new Error("Failed to send inquiry notification.");
    }
}

export interface BookingNotificationArgs {
    to: string;
    name: string;
    email: string;
    business: string | null;
    need: string;
}

/** Notify Peyi of a new one-session booking request. Reply-to is the requester. */
export async function sendBookingNotification(args: BookingNotificationArgs): Promise<void> {
    const resend = getResend();
    const rows: [string, string | null][] = [
        ["Name", args.name], ["Email", args.email],
        ["Business", args.business], ["Needs help with", args.need],
    ];
    const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#06201C;font-size:15px;line-height:1.5">
<h2 style="margin:0 0 12px;font-size:18px">New AI audit request (booking calendar unlocked in-session)</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="color:#7A736A;vertical-align:top;white-space:nowrap">${k}</td><td>${escapeHtml(String(v)).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table></div>`;
    const { error } = await resend.emails.send({
        from: FROM_ADDRESS, to: args.to, replyTo: args.email,
        subject: `AI audit request: ${args.business || args.name}`, html,
    });
    if (error) { console.error("[email] Resend send error:", error); throw new Error("Failed to send booking notification."); }
}

/** Confirmation copy to the requester. Informational only — never gates booking. */
export async function sendBookingReceivedCopy(args: { to: string; name: string | null }): Promise<void> {
    const resend = getResend();
    const greeting = args.name ? `Hi ${escapeHtml(args.name)},` : "Hi there,";
    const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#06201C;font-size:15px;line-height:1.6">
<p>${greeting}</p>
<p>Thanks for requesting an AI audit with Peyi Solutions. Your booking calendar was unlocked in the same session when you submitted the form — if you didn't finish picking a time, just submit the form again at peyiai.com/book and you'll get instant access.</p>
<p style="color:#6E685F;font-size:13px">If you didn't request this, you can safely ignore this email.</p></div>`;
    const { error } = await resend.emails.send({
        from: FROM_ADDRESS, to: args.to,
        subject: "We received your AI audit request", html,
    });
    if (error) { console.error("[email] Resend send error:", error); throw new Error("Failed to send booking copy."); }
}
