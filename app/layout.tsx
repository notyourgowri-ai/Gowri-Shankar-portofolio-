import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { CommandPalette } from "@/components/CommandPalette";
import { TerminalModal } from "@/components/TerminalModal";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "S. Gowri Shankar — Cybersecurity Enthusiast | Developer | Technology Explorer",
    template: "%s — S. Gowri Shankar",
  },
  description:
    "Interactive 3D portfolio of S. Gowri Shankar, B.Tech Computer Science and Engineering (Cyber Security) student at Karunya Institute of Technology, Tamil Nadu, India.",
  keywords: [
    "S. Gowri Shankar",
    "Cybersecurity",
    "Karunya Institute of Technology",
    "Velammal Bodhi Campus",
    "ESP32",
    "IoT",
    "3D Portfolio",
  ],
  openGraph: {
    title: "S. Gowri Shankar — Cybersecurity & 3D Interactive Portfolio",
    description:
      "Cybersecurity Enthusiast | Developer | Technology Explorer. Explore projects in Mobile Security, IoT Fault Localization, and Embedded Systems.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "S. Gowri Shankar — Portfolio",
    description:
      "Cybersecurity Enthusiast | Developer | Technology Explorer — B.Tech CSE (Cyber Security).",
  },
};

export const viewport: Viewport = {
  themeColor: "#32145F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <CustomCursor />
          <CommandPalette />
          <TerminalModal />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
