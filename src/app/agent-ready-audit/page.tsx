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
    title: "Agent-Ready Audit | Can AI Agents Book With Your Business? | Peyi Solutions",
    description:
        "SEO gets you found. AEO gets you recommended. Agent Experience (AX) is whether a customer's AI agent can actually complete the booking, quote, or purchase. Free teaser scorecard; full Agent-Ready Audit $297 with a recorded agent task test.",
    alternates: {
        canonical: "https://www.peyiai.com/agent-ready-audit",
    },
    openGraph: {
        title: "Agent-Ready Audit — Can a Customer's AI Agent Book With You?",
        description:
            "A recorded agent task test plus a scored report across discoverability, comprehension, transaction, accessibility tree, and trust. Free teaser scorecard; full audit $297.",
        type: "article",
        url: "https://www.peyiai.com/agent-ready-audit",
        authors: ["Peyi Solutions"],
    },
};

const agentReadyFaqs = [
    {
        question: "What is Agent Experience (AX), and how is it different from SEO and AEO?",
        answer:
            "SEO is whether Google can find your business. AEO (Answer Engine Optimization) is whether ChatGPT, Perplexity, and similar tools recommend you when someone asks. AX — Agent Experience — is the third step: when a customer's AI agent tries to act on that recommendation and book an appointment, request a quote, or buy, can it actually complete the task on your website? Many businesses pass the first two and fail the third without knowing it."
    },
    {
        question: "What do I get in the $297 Agent-Ready Audit?",
        answer:
            "A scored report across five categories — discoverability, comprehension, transaction, accessibility tree, and trust — plus a recorded agent task test: we send an AI agent to your site to attempt a real booking or quote request and show you, timestamped, exactly where it succeeds or gets stuck. You also get a prioritized fix list ordered by impact, so you know what to fix first whether you fix it with us or on your own."
    },
    {
        question: "What is the free teaser scorecard?",
        answer:
            "A one-page scorecard covering five checks on your site, including one verified finding specific to your business — not a generic checklist. It is a quick way to see whether a full audit is worth it. Book a call and ask for the teaser, or start with the full audit if you already suspect your booking path is the problem."
    },
    {
        question: "Do I need an llms.txt file to be agent-ready?",
        answer:
            "Not necessarily. An llms.txt file is a convention some tools read — a plain-language guide to your key pages and services — not a standard any major agent guarantees to use. We check for it as one signal among many, but what we actually test and sell is task completion: can an agent finish the booking, quote, or purchase? A site with no llms.txt and a clean, well-labeled booking form beats a site with the file and a broken form."
    },
    {
        question: "What happens after the audit if my site fails?",
        answer:
            "Most failures are fixable: completing your business schema, labeling form fields properly, removing traps that flag agent submissions as bots, and repairing the booking path so it closes in one session. If you want us to implement the fixes, we offer a Fix Sprint after the audit, and an Agent Watch option for periodic retests as your site and the agents change. Both are quoted on the call based on what your audit actually finds — we do not publish prices for work we have not scoped yet."
    },
    {
        question: "How do I start?",
        answer:
            "Book through the form on this site — it completes in one session, no confirmation-email step, which is rather the point. Tell us your website and the task your customers most often try to complete (booking, quote, purchase), and we will run the teaser or the full audit from there. [→ Book an AI audit](/book)"
    }
];

const categories = [
    {
        icon: Search,
        title: "1. Discoverability",
        desc: "Can agents find and read your site at all? AI-crawler rules in robots.txt, sitemap coverage, server-rendered content instead of a JavaScript shell, and an llms.txt guide where it helps.",
    },
    {
        icon: Eye,
        title: "2. Comprehension",
        desc: "Does the agent understand who you are and what you sell? Business schema completeness — services, hours, service area — and consistency between your site, your Google Business Profile, and directories.",
    },
    {
        icon: CalendarCheck,
        title: "3. Transaction",
        desc: "Can the agent finish? Booking, quote, and purchase paths tested end to end: form semantics, error recovery, guest checkout, and whether the task closes in one session or dies waiting on an inbox.",
    },
    {
        icon: Accessibility,
        title: "4. Accessibility tree",
        desc: "Agents navigate the same accessibility tree as screen readers. Labeled fields, alt text, heading order, and real buttons and radio inputs decide whether an agent can operate your pages at all.",
    },
    {
        icon: ShieldCheck,
        title: "5. Trust",
        desc: "Would an agent recommend you with confidence? Reviews, clear policies, and pricing transparency an agent can quote accurately instead of guessing — or skipping you for a competitor it can verify.",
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
                        "serviceType": "Agent Experience (AX) audit",
                        "url": "https://www.peyiai.com/agent-ready-audit",
                        "description":
                            "Audit of whether a customer's AI agent can discover, understand, and complete a booking, quote, or purchase on a business website. Scored report across discoverability, comprehension, transaction, accessibility tree, and trust, with a recorded agent task test and a prioritized fix list.",
                        "provider": {
                            "@type": "ProfessionalService",
                            "name": "Peyi Solutions",
                            "url": "https://www.peyiai.com"
                        },
                        "areaServed": { "@type": "Country", "name": "United States" },
                        "offers": [
                            {
                                "@type": "Offer",
                                "name": "Agent-Ready Teaser Scorecard",
                                "description": "One-page scorecard: five checks plus one verified finding specific to the business.",
                                "price": "0",
                                "priceCurrency": "USD",
                                "url": "https://www.peyiai.com/agent-ready-audit"
                            },
                            {
                                "@type": "Offer",
                                "name": "Agent-Ready Audit",
                                "description": "Full scored report across five categories, recorded agent task test, and prioritized fix list.",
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
                eyebrow="Agent Experience (AX)"
                title="Can a Customer's AI Agent Actually"
                gradientWord="Book With You?"
                description="SEO gets you found. AEO gets you recommended. Agent Experience is whether the customer's AI agent can complete the booking, quote, or purchase once it arrives. We test it — on camera — and score what breaks."
            />

            <div className="container mx-auto px-6 mb-24">
                <Breadcrumbs
                    items={[
                        { label: "Solutions", href: "/#solutions" },
                        { label: "Agent-Ready Audit", href: "/agent-ready-audit" }
                    ]}
                />

                {/* Direct answer: SEO vs AEO vs AX */}
                <section aria-labelledby="seo-aeo-ax" className="mb-24">
                    <h2 id="seo-aeo-ax" className="font-heading text-3xl font-bold text-ink mb-6">
                        Three different tests. Most businesses only know about two.
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary pl-6 mb-10 max-w-3xl">
                        Customers increasingly send an AI agent to do the legwork: find a provider, compare
                        options, and book. Your website now has to pass three tests in sequence — and the
                        third one is where the money quietly leaks out.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <Search className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">SEO — Findable</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Can Google find your business and understand what you offer? This is the test
                                most owners already know about.
                            </p>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <Sparkles className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">AEO — Recommended</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                When someone asks ChatGPT or Perplexity for a recommendation, does your business
                                come up — with accurate services, hours, and service area?
                            </p>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-sand/60">
                            <Bot className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">AX — Completable</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                When the customer&apos;s agent arrives to act, can it complete the booking, quote
                                request, or purchase in one session — or does it hit a wall your human visitors
                                never see?
                            </p>
                        </article>
                    </div>
                </section>

                {/* What the audit does */}
                <section aria-labelledby="what-we-check" className="mb-24">
                    <h2 id="what-we-check" className="font-heading text-3xl font-bold text-ink mb-6 text-center">
                        What the Agent-Ready Audit checks
                    </h2>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                        Five scored categories, checked against your live site — not a template. The audit
                        bundles the SEO and AEO checks inside it, then goes where they stop: the transaction.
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
                            <h3 className="font-heading text-xl font-bold text-ink mb-3">The recorded agent task test</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                We send an AI agent to your site to attempt a real booking or quote request and
                                record it. Where it succeeds, where it stalls, and where it gives up — timestamped,
                                so you see exactly what your customers&apos; agents experience.
                            </p>
                        </article>
                    </div>
                    <ul className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <li className="flex items-start gap-3">
                            <ClipboardCheck className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>Scored report</strong> across all five categories, with the evidence behind every score.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <ListChecks className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>Prioritized fix list</strong> ordered by impact — what to fix first, and what can wait.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <FileText className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                            <span className="text-body"><strong>Yours to keep</strong> — implement the fixes with us or hand the list to your own developer.</span>
                        </li>
                    </ul>
                </section>

                {/* Proof: we ran it on ourselves first */}
                <section aria-labelledby="proof" className="mb-24 max-w-5xl mx-auto">
                    <h2 id="proof" className="font-heading text-3xl font-bold text-ink mb-6">
                        We ran it on our own site first. We failed.
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                        Before offering this audit, we pointed it at peyiai.com. The site passed the AEO layer —
                        readable content, structured data, clean headings — and failed the transaction layer,
                        which is exactly the gap this audit exists to find:
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                        <article className="p-8 rounded-2xl border border-gold-soft bg-paper">
                            <h3 className="font-heading text-xl font-bold text-ink mb-4">Before</h3>
                            <ul className="space-y-3 text-body">
                                <li>No llms.txt guide for agents — key pages and services had no machine-readable map.</li>
                                <li>Booking required an emailed single-use link, so an agent could not finish in one session.</li>
                                <li>A hidden anti-spam field labeled &quot;Website&quot; acted as a trap that flagged agent submissions as bots.</li>
                                <li>Business schema was thin: no services, no hours, vague service area.</li>
                            </ul>
                        </article>
                        <article className="p-8 rounded-2xl border border-gold-soft bg-sand/60">
                            <h3 className="font-heading text-xl font-bold text-ink mb-4">After</h3>
                            <ul className="space-y-3 text-body">
                                <li>An llms.txt guide that tells agents what we offer, our hours, and how booking works.</li>
                                <li>One-session booking: submit the form, the calendar unlocks immediately — spam handled by layered checks instead of an inbox gate.</li>
                                <li>Agent traps removed; forms use real labels and semantics agents and screen readers can operate.</li>
                                <li>Complete schema: services, weekday hours, and nationwide service from our South Florida base.</li>
                            </ul>
                        </article>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mt-8">
                        One honest note: an llms.txt file is a convention, not a standard any major agent
                        guarantees to read. We added one because it helps some tools — but what we test, and
                        what we sell, is task completion. If an agent cannot finish the booking, no file
                        presence fixes that.
                    </p>
                </section>

                {/* Pricing — audit only */}
                <section aria-labelledby="pricing" className="mb-24">
                    <h2 id="pricing" className="font-heading text-3xl font-bold text-ink mb-6 text-center">
                        Audit pricing
                    </h2>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                        Two ways in. Start free, or go straight to the full picture.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <article className="p-8 md:p-10 rounded-3xl border border-gold-soft bg-paper flex flex-col">
                            <h3 className="font-heading text-2xl font-bold text-ink mb-2">Teaser Scorecard</h3>
                            <p className="mb-6">
                                <span className="text-4xl font-bold text-ink">Free</span>
                            </p>
                            <ul className="space-y-3 text-body mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>One-page scorecard across five checks</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>One verified finding specific to your business</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>A straight answer on whether the full audit is worth it</span>
                                </li>
                            </ul>
                            <div className="mt-auto">
                                <Button size="lg" variant="heroOutline" className="bg-paper w-full" asChild>
                                    <Link href="/book">Request the free teaser scorecard</Link>
                                </Button>
                            </div>
                        </article>
                        <article className="p-8 md:p-10 rounded-3xl border border-gold-soft bg-sand/60 flex flex-col">
                            <h3 className="font-heading text-2xl font-bold text-ink mb-2">Agent-Ready Audit</h3>
                            <p className="mb-6">
                                <span className="text-4xl font-bold text-ink">$297</span>
                                <span className="text-body"> one-time</span>
                            </p>
                            <ul className="space-y-3 text-body mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Full scored report across all five categories</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Recorded agent task test — booking or quote attempt, timestamped</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Prioritized fix list ordered by impact</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Walkthrough call to go over the findings</span>
                                </li>
                            </ul>
                            <div className="mt-auto">
                                <Button size="lg" variant="hero" className="w-full" asChild>
                                    <Link href="/book">Book the $297 Agent-Ready Audit</Link>
                                </Button>
                            </div>
                        </article>
                    </div>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto mt-10">
                        If the audit finds problems, we can implement the fixes for you in a Fix Sprint, and
                        keep watch with periodic retests as your site and the agents change. Both are quoted
                        on the call, based on what your audit actually finds — no published price for work we
                        have not scoped yet.
                    </p>
                </section>

                {/* FAQ */}
                <FAQ
                    items={agentReadyFaqs}
                    title="Agent-Ready Audit FAQ"
                    description="What owners usually ask before sending an agent at their own website."
                />

                {/* Final CTA */}
                <section aria-labelledby="final-cta" className="text-center py-16">
                    <h2 id="final-cta" className="font-heading text-3xl md:text-4xl font-bold text-ink mb-6">
                        Find out where your customers&apos; agents get stuck
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                        Booking completes in one session on this site — no confirmation-email step. That is
                        rather the point. Tell us your website and the task that matters most, and we will
                        run the test.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" variant="hero" asChild>
                            <Link href="/book">Book an AI audit</Link>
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
