import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
    hashIp,
    isDisposableEmail,
    looksLikeLinkSpam,
    verifyTurnstile,
    signTicket,
    countRecentByEmail,
    countRecentByIpHash,
    countRecentUnlocksByIpHash,
    createBookingRequest,
    MIN_FORM_FILL_MS,
    MAX_PER_EMAIL_24H,
    MAX_PER_IP_24H,
    MAX_UNLOCKS_PER_IP_24H,
} from "@/lib/booking";
import { sendBookingNotification, sendBookingReceivedCopy } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * One-session booking (AX): a valid submission returns the signed-ticket
 * unlock URL immediately — no emailed confirmation link gates completion,
 * so a customer's AI agent can finish booking in the session it started.
 *
 * The email gate is replaced by layered anti-spam, all server-side:
 * Turnstile (managed/invisible, env-gated), per-email + per-IP rate limits,
 * a lower cap on successful unlocks per IP, minimum fill time,
 * disposable-domain block, and link-spam content heuristics. Silent
 * rejections return a generic success WITHOUT an unlock URL so attackers
 * get no enumeration signal. Notification/copy emails are informational
 * only and never gate the unlock.
 *
 * Backward compatible: /api/book/confirm still redeems tokens from any
 * previously emailed single-use links.
 */
const GENERIC_SUCCESS = {
    ok: true,
    message: "Thanks — your request was received.",
};

const bodySchema = z.object({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().toLowerCase().email().max(200),
    business: z.string().trim().max(200).optional().default(""),
    need: z.string().trim().min(1).max(2000),
    // Legacy honeypot field, kept empty by the form for API compatibility.
    // No visible trap field is rendered (it flags legitimate agents).
    website: z.string().max(0).optional().default(""),
    // Millisecond epoch captured when the form rendered.
    renderTimestamp: z.number().int().nonnegative(),
    // Cloudflare Turnstile token; required only when keys are configured.
    turnstileToken: z.string().max(4096).optional(),
});

function getClientIp(req: NextRequest): string {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) {
        return forwarded.split(",")[0]!.trim();
    }
    return req.headers.get("x-real-ip")?.trim() || "0.0.0.0";
}

export async function POST(req: NextRequest) {
    let raw: unknown;
    try {
        raw = await req.json();
    } catch {
        return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
    }

    const parsed = bodySchema.safeParse(raw);
    if (!parsed.success) {
        return NextResponse.json(
            { ok: false, message: "Please check the form and try again." },
            { status: 400 }
        );
    }

    const { name, email, business, need, website, renderTimestamp, turnstileToken } = parsed.data;

    // Silent rejections: generic success, no unlock, no enumeration signal.
    if (website && website.length > 0) return NextResponse.json(GENERIC_SUCCESS);
    if (Date.now() - renderTimestamp < MIN_FORM_FILL_MS) return NextResponse.json(GENERIC_SUCCESS);
    if (isDisposableEmail(email)) return NextResponse.json(GENERIC_SUCCESS);

    // Link-spam heuristic: actionable rejection so a legit person can fix it.
    if (looksLikeLinkSpam(name, business, need)) {
        return NextResponse.json(
            { ok: false, message: "Please remove links from your message and try again." },
            { status: 422 }
        );
    }

    const secret = process.env.BOOKING_TOKEN_SECRET;
    const ipSalt = process.env.IP_HASH_SALT;
    if (!secret || !ipSalt) {
        console.error("[api/book/request] Missing BOOKING_TOKEN_SECRET / IP_HASH_SALT.");
        return NextResponse.json(
            { ok: false, message: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }

    const ip = getClientIp(req);
    const ipHash = hashIp(ip, ipSalt);

    // Turnstile: enforced when TURNSTILE_SECRET_KEY is set (production);
    // skipped with a server log when absent (local/dev).
    const turnstile = await verifyTurnstile(turnstileToken, ip);
    if (!turnstile.ok) {
        return NextResponse.json(
            { ok: false, message: "Verification failed. Please refresh the page and try again." },
            { status: 400 }
        );
    }

    try {
        const [emailCount, ipCount, unlockCount] = await Promise.all([
            countRecentByEmail(email),
            countRecentByIpHash(ipHash),
            countRecentUnlocksByIpHash(ipHash),
        ]);
        if (
            emailCount >= MAX_PER_EMAIL_24H ||
            ipCount >= MAX_PER_IP_24H ||
            unlockCount >= MAX_UNLOCKS_PER_IP_24H
        ) {
            return NextResponse.json(GENERIC_SUCCESS);
        }

        // Born confirmed: the unlock is issued in this same session.
        const requestId = await createBookingRequest({
            email,
            name,
            business: business || null,
            need,
            ipHash,
            tokenHash: null,
            tokenExpiresAt: null,
            confirmedAt: new Date(),
        });

        const ticket = signTicket(requestId, secret);
        const unlockUrl = `/book/confirmed?ticket=${encodeURIComponent(ticket)}`;

        // Informational emails; failures never block the unlock. Peyi is
        // notified once per email per day so repeat submissions can't flood
        // the inbox even inside the rate limits.
        const notifyTo = process.env.BOOKING_NOTIFY_EMAIL || process.env.GRANTS_NOTIFY_EMAIL;
        const sends: Promise<void>[] = [sendBookingReceivedCopy({ to: email, name })];
        if (notifyTo && emailCount === 0) {
            sends.push(
                sendBookingNotification({ to: notifyTo, name, email, business: business || null, need })
            );
        }
        const results = await Promise.allSettled(sends);
        for (const r of results) {
            if (r.status === "rejected") console.error("[api/book/request] Email failed:", r.reason);
        }

        return NextResponse.json({
            ok: true,
            message: "You're in — open the booking calendar to pick a time.",
            unlockUrl,
        });
    } catch (err) {
        console.error("[api/book/request] Unexpected error:", err);
        return NextResponse.json(
            { ok: false, message: "Something went wrong. Please try again later." },
            { status: 500 }
        );
    }
}
