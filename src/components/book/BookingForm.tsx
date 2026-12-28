"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [business, setBusiness] = useState("");
    const [need, setNeed] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [unlockUrl, setUnlockUrl] = useState<string | null>(null);
    const [turnstileToken, setTurnstileToken] = useState<string | undefined>(undefined);
    const turnstileRef = useRef<HTMLDivElement>(null);

    // Cloudflare Turnstile (managed/invisible): only rendered when a site
    // key is configured, so local/dev works without keys and legitimate
    // agents never face a puzzle.
    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    useEffect(() => {
        if (!turnstileSiteKey || !turnstileRef.current) return;
        const render = () => {
            const w = window as unknown as { turnstile?: { render: (el: HTMLElement, opts: object) => void } };
            if (w.turnstile && turnstileRef.current) {
                w.turnstile.render(turnstileRef.current, {
                    sitekey: turnstileSiteKey,
                    callback: (token: string) => setTurnstileToken(token),
                });
            }
        };
        if ((window as unknown as { turnstile?: unknown }).turnstile) { render(); return; }
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.onload = render;
        document.head.appendChild(script);
    }, [turnstileSiteKey]);

    // Timestamp captured when the form first renders, used server-side to
    // reject submissions that arrive implausibly fast.
    const renderedAt = useRef<number>(0);
    useEffect(() => {
        renderedAt.current = Date.now();
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorMessage("");

        // Client-side required validation.
        if (!name.trim() || !email.trim() || !need.trim()) {
            setStatus("error");
            setErrorMessage("Please fill in your name, email, and what you need help with.");
            return;
        }

        setStatus("submitting");
        try {
            const res = await fetch("/api/book/request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    business: business.trim(),
                    need: need.trim(),
                    // No honeypot field: a hidden "Website" input traps
                    // legitimate AI agents filling the form for a person.
                    // Spam defense is server-side (rate limits, disposable
                    // email block, minimum fill time). Field kept empty for
                    // API compatibility.
                    website: "",
                    renderTimestamp: renderedAt.current,
                    turnstileToken,
                }),
            });

            const data = (await res.json().catch(() => null)) as
                | { message?: string; unlockUrl?: string }
                | null;
            if (!res.ok) {
                setStatus("error");
                setErrorMessage(data?.message || "Something went wrong. Please try again.");
                return;
            }

            setUnlockUrl(data?.unlockUrl ?? null);
            setStatus("success");
        } catch {
            setStatus("error");
            setErrorMessage("Network error. Please try again.");
        }
    }

    if (status === "success") {
        return (
            <div className="glass-card rounded-2xl p-8 text-center" role="status">
                <h2 className="text-2xl font-heading font-bold text-ink mb-3">You&apos;re in</h2>
                {unlockUrl ? (
                    <>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            Your booking calendar is unlocked right now — no confirmation email
                            needed. Pick a time that works for you. A copy of your request was
                            emailed to <span className="text-ink">{email.trim()}</span> for your
                            records.
                        </p>
                        <Button asChild variant="hero" size="lg" className="w-full sm:w-auto">
                            <a href={unlockUrl}>Open the booking calendar</a>
                        </Button>
                    </>
                ) : (
                    <p className="text-muted-foreground leading-relaxed">
                        Thanks — your request was received. We&apos;ll be in touch by email.
                    </p>
                )}
            </div>
        );
    }

    const inputClass = cn(
        "w-full rounded-md bg-sand/60 border border-gold-soft px-4 py-3 text-sm text-ink",
        "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-pink/50",
        "focus:border-transparent transition-colors"
    );

    return (
        <form
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            noValidate
            aria-describedby="book-form-steps"
        >
            <p id="book-form-steps" className="text-sm text-muted-foreground leading-relaxed">
                One step: tell us about your business below and submit — you&apos;ll get
                instant access to the booking calendar in this same session. No confirmation
                email to wait for.
            </p>
            <div className="space-y-2">
                <label htmlFor="book-name" className="block text-sm font-medium text-ink">
                    Name
                </label>
                <input
                    id="book-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                    placeholder="Jane Doe"
                    autoComplete="name"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="book-email" className="block text-sm font-medium text-ink">
                    Email
                </label>
                <input
                    id="book-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="jane@company.com"
                    autoComplete="email"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="book-business" className="block text-sm font-medium text-ink">
                    Business name{" "}
                    <span className="text-muted-foreground font-normal">(optional)</span>
                </label>
                <input
                    id="book-business"
                    name="business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    className={inputClass}
                    placeholder="Acme Co."
                    autoComplete="organization"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="book-need" className="block text-sm font-medium text-ink">
                    What do you want help with?
                </label>
                <textarea
                    id="book-need"
                    name="need"
                    required
                    rows={4}
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    className={cn(inputClass, "resize-y")}
                    placeholder="Tell us a bit about your business and what you're hoping AI can do for you."
                />
            </div>

            {status === "error" && errorMessage && (
                <p id="book-form-error" className="text-sm text-red-400" role="alert">
                    {errorMessage}
                </p>
            )}

            {turnstileSiteKey && <div ref={turnstileRef} aria-hidden="true" />}

            <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={status === "submitting"}
            >
                {status === "submitting" ? "Sending…" : "Submit and get instant access to the booking calendar"}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
                This form is how to reach us — no public email or phone. Submitting unlocks
                the booking calendar immediately. No spam.
            </p>
        </form>
    );
}
