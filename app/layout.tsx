import type { Metadata } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  // Needed so the link-preview image (app/opengraph-image.png) gets an absolute URL.
  metadataBase: new URL("https://nagendra-rawat.vercel.app"),
  title: `${profile.name} | ${profile.role}`,
  description: profile.summary,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.summary,
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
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
      </head>
      {/* Browser extensions (Grammarly, ColorZilla, etc.) inject attributes on <body> before React hydrates. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
