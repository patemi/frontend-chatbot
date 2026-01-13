import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Astheron - AI-Powered WhatsApp Customer Service",
  description: "Transform your WhatsApp into a smart AI assistant. Automate customer conversations 24/7 with intelligent AI that understands context and responds like a human.",
  keywords: ["WhatsApp chatbot", "AI customer service", "automated messaging", "business automation"],
  authors: [{ name: "Astheron Technologies" }],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Astheron - AI-Powered WhatsApp Customer Service",
    description: "Transform your WhatsApp into a smart AI assistant for 24/7 customer support.",
    type: "website",
    locale: "en_US",
    siteName: "Astheron",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astheron - AI-Powered WhatsApp Customer Service",
    description: "Transform your WhatsApp into a smart AI assistant for 24/7 customer support.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
