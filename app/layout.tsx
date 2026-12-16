import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { profile, contact, site, projects } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  // Needed so the link-preview image (app/opengraph-image.png) gets an absolute URL.
  metadataBase: new URL(site),
  title: `${profile.name} | ${profile.role}`,
  description: profile.seoDescription,
  alternates: { canonical: "/" },
  // Google Search Console ownership check.
  verification: { google: "FYf-qUeuXrRYxvsDDhxCiG_AAzBklHT4TDOJBy5V8MY" },
  authors: [{ name: profile.name, url: site }],
  keywords: [
    profile.name, "Nagendra Rawat", "Senior Backend Engineer", "Node.js developer", "TypeScript",
    "microservices", "RabbitMQ", "distributed systems", "multi-tenant SaaS", "Dehradun",
  ],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.seoDescription,
    type: "profile",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

// Structured data so search engines know this page is about a person.
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site,
  image: `${site}${profile.photo}`,
  email: `mailto:${contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressCountry: "IN" },
  sameAs: [contact.linkedin, contact.github],
  knowsAbout: ["Node.js", "TypeScript", "Microservices", "RabbitMQ", "MySQL", "PostgreSQL", "Redis", "Elasticsearch", "Docker"],
  workExample: projects.map((p) => ({ "@type": "SoftwareApplication", name: p.name, url: p.url })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js')},2500)",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      {/* Browser extensions (Grammarly, ColorZilla, etc.) inject attributes on <body> before React hydrates. */}
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
