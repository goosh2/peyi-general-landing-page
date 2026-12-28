import type { Metadata } from "next";
import { Inter, Playfair_Display, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { Analytics } from "@vercel/analytics/react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

// Display serif for headlines and buttons — high contrast, with a true italic
// for the single emphasised word in a headline ("Profit").
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap"
});

// Signature script. Decorative only ("A brighter way to work"), never for
// anything someone needs to read to use the site.
const script = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script-face",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.peyiai.com'),
  title: "Peyi Solutions | AI Implementation for Small Businesses & Real Estate",
  description: "We help small businesses and real estate professionals implement AI tools that automate workflows, capture leads 24/7, and drive revenue. Strategy, automation, and training — no jargon, just results.",
  keywords: ["AI for small business", "AI implementation", "AI for real estate agents", "business automation", "AI CRM", "AI lead generation", "AI customer service", "AI marketing automation"],
  alternates: {
    canonical: "https://www.peyiai.com/",
  },
  openGraph: {
    title: "Peyi Solutions | AI Implementation for Small Businesses & Real Estate",
    description: "Turn AI into profit for your business. We implement AI tools that automate workflows, capture leads, and drive revenue.",
    type: "website",
    url: "https://www.peyiai.com/",
    images: [{ url: "/og-image.jpg" }], // Assuming default or will need to act on it
  },
  twitter: {
    card: "summary_large_image",
    title: "Peyi Solutions | AI Implementation for Small Businesses",
    description: "Turn AI into profit for your business. Strategy, automation, and training for small businesses and real estate professionals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(inter.variable, playfair.variable, script.variable, "antialiased font-sans bg-background text-foreground overflow-x-hidden")}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Peyi Solutions",
              "url": "https://www.peyiai.com",
              "description": "AI implementation partner helping small businesses and real estate professionals choose, configure, and deploy AI tools for automation, lead generation, and growth.",
              // Based in Miami-Dade/Broward, serving clients nationwide
              // (owner-confirmed Dec 28, 2026). No street address, phone,
              // or public email is published yet — contact is form-first
              // via /book. TODO: once the owner-approved public email alias
              // exists in Google Workspace and is verified receiving mail,
              // add an "email" field here and in llms.txt (one line each).
              // Never publish a personal email, home address, or phone.
              "areaServed": [
                { "@type": "Country", "name": "United States" },
                { "@type": "AdministrativeArea", "name": "Miami-Dade County, Florida" },
                { "@type": "AdministrativeArea", "name": "Broward County, Florida" }
              ],
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "17:00"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "sales",
                "url": "https://www.peyiai.com/book"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Peyi Solutions services",
                "itemListElement": [
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Audit", "url": "https://www.peyiai.com/book" } },
                  { "@type": "Offer", "price": "297", "priceCurrency": "USD", "itemOffered": { "@type": "Service", "name": "Agent-Ready Audit", "url": "https://www.peyiai.com/agent-ready-audit" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Customer Service for Small Business", "url": "https://www.peyiai.com/ai-customer-service-small-business" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Lead Generation and CRM Automation", "url": "https://www.peyiai.com/ai-lead-generation-small-business" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Marketing Automation", "url": "https://www.peyiai.com/ai-marketing-automation-small-business" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Operations Automation", "url": "https://www.peyiai.com/ai-operations-automation" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Voice AI Receptionist", "url": "https://www.peyiai.com/voice-ai-agent" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Grants Support for Nonprofits and Small Businesses", "url": "https://www.peyiai.com/grants" } }
                ]
              },
              "knowsAbout": ["Artificial Intelligence", "Business Automation", "CRM Implementation", "AI for Real Estate", "AI for Small Business", "Marketing Automation", "Lead Generation", "GoHighLevel", "Voice AI"],
              "sameAs": [
                "https://www.facebook.com/people/Peyi-Solutions/61578259621787/",
                "https://www.youtube.com/channel/UClyFCi9ex6v2xhCx5TKppyQ",
                "https://www.linkedin.com/company/peyi-solutions"
              ]
            })
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
