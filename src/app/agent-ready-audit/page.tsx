import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/page-header";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FAQ } from "@/components/sections/FAQ";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    Accessibility,
    Bot,
    CalendarCheck,
    CheckCircle2,
    ClipboardCheck,
    Eye,
    FileText,
    ListChecks,
    Search,
    ShieldCheck,
    Sparkles,
    Video,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Agent-Ready Audit | Can an AI Assistant Find and Book Your Business? | Peyi Solutions",
    description:
        "Your next customer might ask an AI assistant to find and compare local businesses. The Agent-Ready Audit tests whether that assistant can find you, understand what you offer, and book you. Free for the first 10 businesses, then $297.",
    alternates: {
        canonical: "https://www.peyiai.com/agent-ready-audit",
    },
    openGraph: {
        title: "Agent-Ready Audit — Can an AI Assistant Find and Book Your Business?",
        description:
            "We test your business the way an AI assistant does and give you a plain-English report: what works, what is broken, and what to fix first. Free for the first 10 businesses, then $297.",
        type: "article",
        url: "https://www.peyiai.com/agent-ready-audit",
        authors: ["Peyi Solutions"],
    },
};

const agentReadyFaqs = [
    {
        question: "What is the Agent-Ready Audit?",
        answer:
            "A test of your business the way an AI assistant sees it. More people are asking assistants to find a local business and compare options before they ever visit a website. We check three things: Can the assistant find you? Can it tell what you offer, what it costs, and when you are open? And can it actually book or contact you? You get a simple report showing what works, what is broken, and what to fix first."
    },
    {
        question: "Why is it free for the first 10 businesses?",
        answer:
            "Because this is new, and we are building it with real businesses. The first 10 audits are free. In exchange, we ask for your honest feedback and permission to use what we learn — without your business name — to make the audit better. After the free spots, the audit costs $297."
    },
    {
        question: "Who qualifies for a free spot?",
        answer:
            "A real, operating business with a website or an online booking page. That is it. If that is you, book a call and tell us your website — we will confirm your free spot on the call."
    },
    {
        question: "What do I get?",
        answer:
            "A plain-English report: what an AI assistant can and cannot do with your business today, the fixes that matter most in order, and a walkthrough so you know what to do first. No jargon, and no sales pitch required to read it. The report is yours to keep, whether you fix things with us or on your own."
    },
    {
        question: "What happens after the audit if things are broken?",
        answer:
            "Most problems are fixable: unclear hours or prices, booking pages an assistant cannot finish, forms that treat automated requests like spam. If you want us to make the fixes for you, we can — that work is quoted on the call, based on what your audit actually finds. We do not publish prices for work we have not scoped yet."
    },
    {
        question: "How do I claim a free spot?",
        answer:
            "Book through the form on this site — it completes in one session, no confirmation-email step. Tell us your website and the task your customers most often try to complete (booking, quote, purchase), and we will take it from there. [→ Book a call](/book)"
    }
];

const categories = [
    {
        icon: Search,
        title: "1. Can it find you?",
        desc: "When someone asks an assistant for a business like yours, does yours come up at all — and can the assistant read your website when it gets there?",
    },
    {
        icon: Eye,
        title: "2. Can it understand you?",
        desc: "Can the assistant tell what you offer, where you work, and when you are open? If your hours, services, or area are unclear or inconsistent, it guesses — or skips you.",
    },
    {
        icon: CalendarCheck,
        title: "3. Can it book you?",
        desc: "Can the assistant finish the booking, quote request, or purchase in one go — or does it hit a wall your human visitors never see?",
    },
    {
        icon: Accessibility,
        title: "4. Can it use your pages?",
        desc: "Assistants navigate websites the same way screen readers do. Clear labels, real buttons, and readable pages decide whether an assistant can operate your site at all.",
    },
    {
        icon: ShieldCheck,
        title: "5. Can it trust you?",
        desc: "Would an assistant recommend you with confidence? Reviews, clear policies, and prices it can quote accurately — instead of guessing, or picking a competitor it can verify.",
    },
];

export default function AgentReadyAuditPage() {
    return (
        <main className="min-h-screen bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "name": "Agent-Ready Audit",
                        "serviceType": "AI assistant readiness audit for small businesses",
                        "url": "https://www.peyiai.com/agent-ready-audit",
                        "description":
                            "Audit of whether an AI assistant can find a business, understand what it offers, and complete a booking, quote, or purchase on its website. Plain-English report with the fixes that matter most, in order. Free for the first 10 businesses while the audit is being built with real businesses, then $297.",
                        "provider": {
                            "@type": "ProfessionalService",
                            "name": "Peyi Solutions",
                            "url": "https://www.peyiai.com"
                        },
                        "areaServed": { "@type": "Country", "name": "United States" },
                        "offers": [
                            {
                                "@type": "Offer",
                                "name": "Agent-Ready Audit — free launch spots",
                                "description": "Free for the first 10 businesses while the audit is being built with real businesses. In exchange: honest feedback and permission to use findings anonymized. Qualifies: a real, operating business with a website or online booking page.",
                                "price": "0",
                                "priceCurrency": "USD",
                                "availability": "https://schema.org/LimitedAvailability",
                                "url": "https://www.peyiai.com/agent-ready-audit"
                            },
                            {
                                "@type": "Offer",
                                "name": "Agent-Ready Audit",
                                "description": "Price after the free launch spots. Plain-English report, recorded assistant task test, and prioritized fix list.",
                                "price": "297",
                                "priceCurrency": "USD",
                                "url": "https://www.peyiai.com/agent-ready-audit"
                            }
                        ]
                    })
                }}
            />
            <Navbar />

            <PageHeader
                eyebrow="Agent-Ready Audit — free for the first 10 businesses"
                title="Can an AI Assistant Find and"
                gradientWord="Book Your Business?"
                description="Your next customer might never visit your website. More and more, people ask an AI assistant to find a business, compare options, and narrow it down. If that assistant cannot read your hours, your prices, or how to book you, it just picks someone else — and you never hear about it."
            />

            <div className="container mx-auto px-6 mb-24">
                <Breadcrumbs
                    items={[
                        { label: "Solutions", href: "/#solutions" },
                        { label: "Agent-Ready Audit", href: "/agent-ready-audit" }
                    ]}
                />

                {/* The problem, with proof */}
                <section aria-labelledby="the-problem" className="mb-24">
                    <h2 id="the-problem" className="font-heading text-3xl font-bold text-ink mb-6">
                        AI assistants are becoming the new customers
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary pl-6 mb-10 max-w-3xl">
                        Last year, only 6% of people asked an AI assistant to recommend a local business.
                        This year, it is 45%. They are asking the assistant to find a business, compare
                        options, and narrow it down — before they ever see your website.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <Search className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">Can it find you?</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                When someone asks for a business like yours, does yours come up — with the
                                right services, hours, and area?
                            </p>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <Sparkles className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">Can it understand you?</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Can it tell what you offer and what it costs? If your site hides that in
                                images, documents, or &quot;call for pricing,&quot; the assistant recommends
                                the competitor it can understand.
                            </p>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-sand/60">
                            <Bot className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">Can it book you?</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                When the assistant tries to act, can it finish the booking or quote request —
                                or does it hit a wall your human visitors never see?
                            </p>
                        </article>
                    </div>
                    <p className="text-sm text-muted-foreground mt-6 max-w-3xl">
                        Statistic: BrightLocal Local Consumer Review Survey 2026, 1,002 US adults — share
                        who used AI tools for local business recommendations in the past 12 months (45% in
                        2026, 6% in 2025).
                    </p>
                </section>

                {/* What the audit does */}
                <section aria-labelledby="what-we-check" className="mb-24">
                    <h2 id="what-we-check" className="font-heading text-3xl font-bold text-ink mb-6 text-center">
                        What the Agent-Ready Audit checks
                    </h2>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                        We test your business exactly the way those assistants do — five checks against
                        your live website, not a template.
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((cat) => (
                            <article key={cat.title} className="p-8 rounded-2xl border border-gold-soft bg-paper hover:bg-sand/70 transition-colors">
                                <cat.icon className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                                <h3 className="font-heading text-xl font-bold text-ink mb-3">{cat.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{cat.desc}</p>
                            </article>
                        ))}
                        <article className="p-8 rounded-2xl border border-gold-soft bg-sand/60">
                            <Video className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">We watch it try</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                We send an AI assistant to your site to attempt a real booking or quote request
                                and record it. Where it succeeds, where it stalls, and where it gives up — so
                                you see exactly what your customers&apos; assistants experience.
                            </p>
                        </article>
                    </div>
                    <ul className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <li className="flex items-start gap-3">
                            <ClipboardCheck className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>A plain-English report</strong> — what an AI assistant can and cannot do with your business today.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ListChecks className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>The fixes that matter most</strong>, in order — what to fix first, and what can wait.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <FileText className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>No jargon</strong>, no sales pitch required to read it — and the report is yours to keep.</span>
                        </li>
                    </ul>
                </section>

                {/* Proof: we ran it on ourselves first */}
                <section aria-labelledby="proof" className="mb-24 max-w-5xl mx-auto">
                    <h2 id="proof" className="font-heading text-3xl font-bold text-ink mb-6">
                        We ran it on our own site first. We failed.
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                        Before offering this audit, we pointed it at our own site, peyiai.com. Assistants
                        could read it — and still could not book with us. That gap is exactly what this
                        audit exists to find:
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <h3 className="font-heading text-xl font-bold text-ink mb-4">Before</h3>
                            <ul className="space-y-3 text-body">
                                <li>No plain-language guide for assistants — our services and key pages had no map an assistant could follow.</li>
                                <li>Booking required an emailed single-use link, so an assistant could not finish in one sitting.</li>
                                <li>A hidden anti-spam field acted as a trap that flagged automated requests as spam.</li>
                                <li>Our business details were thin: no clear services, no hours, vague service area.</li>
                            </ul>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-sand/60">
                            <h3 className="font-heading text-xl font-bold text-ink mb-4">After</h3>
                            <ul className="space-y-3 text-body">
                                <li>A plain-language guide that tells assistants what we offer, our hours, and how booking works.</li>
                                <li>Booking that finishes in one sitting: submit the form, the calendar unlocks immediately — spam handled by checks behind the scenes instead of an inbox gate.</li>
                                <li>Traps removed; forms use clear labels assistants and screen readers can operate.</li>
                                <li>Complete business details: services, weekday hours, and nationwide service from our South Florida base.</li>
                            </ul>
                        </article>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mt-8">
                        One honest note: no single file or trick makes a business ready. What we test is
                        whether the assistant can actually finish — find you, understand you, and book you.
                        If it cannot finish the booking, nothing else on the page fixes that.
                    </p>
                </section>

                {/* Pricing — free launch spots, then $297 */}
                <section aria-labelledby="pricing" className="mb-24">
                    <h2 id="pricing" className="font-heading text-3xl font-bold text-ink mb-6 text-center">
                        Free for the first 10 businesses
                    </h2>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                        We are opening 10 free spots while we build this with real businesses.
                        After the free spots, the audit costs $297.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <article className="p-8 md:p-10 rounded-3xl border border-gold-soft bg-sand/60 flex flex-col">
                            <h3 className="font-heading text-2xl font-bold text-ink mb-2">Agent-Ready Audit — launch spots</h3>
                            <p className="mb-6">
                                <span className="text-4xl font-bold text-ink">Free</span>
                                <span className="text-body"> for the first 10 businesses</span>
                            </p>
                            <ul className="space-y-3 text-body mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>The full audit: plain-English report, recorded assistant test, fixes in order</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>To qualify: a real, operating business with a website or online booking page</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>In exchange: your honest feedback, and permission to use what we learn without your business name</span>
                                </li>
                            </ul>
                            <div className="mt-auto">
                                <Button size="lg" variant="hero" className="w-full" asChild>
                                    <Link href="/book">Claim a free audit spot</Link>
                                </Button>
                            </div>
                        </article>
                        <article className="p-8 md:p-10 rounded-3xl border border-gold-soft bg-paper flex flex-col">
                            <h3 className="font-heading text-2xl font-bold text-ink mb-2">Agent-Ready Audit</h3>
                            <p className="mb-6">
                                <span className="text-4xl font-bold text-ink">$297</span>
                                <span className="text-body"> one-time, after the free spots</span>
                            </p>
                            <ul className="space-y-3 text-body mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Plain-English report: what an assistant can and cannot do with your business</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Recorded test — we watch an assistant try to book or get a quote</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>The fixes that matter most, in order, plus a walkthrough call</span>
                                </li>
                            </ul>
                            <div className="mt-auto">
                                <Button size="lg" variant="heroOutline" className="bg-paper w-full" asChild>
                                    <Link href="/book">Book the Agent-Ready Audit</Link>
                                </Button>
                            </div>
                        </article>
                    </div>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mt-10">
                        Why free? This is new, and we are building it with real businesses. Your feedback
                        shapes the audit; your business name stays out of anything we publish. If the audit
                        finds problems and you want us to make the fixes, that work is quoted on the call,
                        based on what your audit actually finds.
                    </p>
                </section>

                {/* FAQ */}
                <FAQ
                    items={agentReadyFaqs}
                    title="Agent-Ready Audit FAQ"
                    description="What owners usually ask before we test their business."
                />

                {/* Final CTA */}
                <section aria-labelledby="final-cta" className="text-center py-16">
                    <h2 id="final-cta" className="font-heading text-3xl md:text-4xl font-bold text-ink mb-6">
                        Find out if AI can find you — before your customers can&apos;t
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                        Ten free spots while we build this with real businesses, then $297. Booking
                        completes in one sitting on this site — no confirmation-email step. That is rather
                        the point.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" variant="hero" asChild>
                            <Link href="/book">Claim a free audit spot</Link>
                        </Button>
                        <Button size="lg" variant="heroOutline" className="bg-paper" asChild>
                            <Link href="/ai-readiness-quiz">Take the AI Readiness Quiz first</Link>
                        </Button>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
