import type { Metadata } from "next";
import "./webflow-shared.css";
import "./globals.css";
import "./identity.css";
import GlobalEffects from "@/components/GlobalEffects";

const DESCRIPTION =
  "Revica designs and builds productized AI agents that qualify, package, hand off, and report — plus the web and product engineering around them. Precision-built, made to scale.";

export const metadata: Metadata = {
  title: "Revica — AI Agents & Digital Products",
  description: DESCRIPTION,
  openGraph: {
    title: "Revica — AI Agents & Digital Products",
    description: DESCRIPTION,
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Revica — AI Agents & Digital Products",
    description: DESCRIPTION,
  },
  icons: {
    icon: "/assets/images/R-logo.png",
    apple: "/assets/images/R-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="w-mod-js w-mod-ix w-mod-ix3">
      <body>
        <GlobalEffects />
        {children}
      </body>
    </html>
  );
}
