import type { Metadata } from "next";
import "./webflow-shared.css";
import "./globals.css";
import GlobalEffects from "@/components/GlobalEffects";

export const metadata: Metadata = {
  title: "Revica — Global Digital Agency",
  description:
    "Revica is a high-end global digital agency specialising in web development, mobile applications, AI systems, and UI/UX design. We build powerful digital solutions for ambitious brands worldwide.",
  openGraph: {
    title: "Revica — Global Digital Agency",
    description:
      "Revica is a high-end global digital agency specialising in web development, mobile applications, AI systems, and UI/UX design. We build powerful digital solutions for ambitious brands worldwide.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Revica — Global Digital Agency",
    description:
      "Revica is a high-end global digital agency specialising in web development, mobile applications, AI systems, and UI/UX design. We build powerful digital solutions for ambitious brands worldwide.",
  },
  icons: {
    icon: "/assets/images/favicon.svg",
    apple: "/assets/images/webclip.svg",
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
