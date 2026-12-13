import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { CommandPalette } from "@/components/CommandPalette";
import { TerminalModal } from "@/components/TerminalModal";
import { Showcase3DModalHost } from "@/components/showcase3d/Showcase3DModalHost";
import { BackToTop } from "@/components/BackToTop";
import { IS_STATIC_EXPORT, withBasePath } from "@/lib/basePath";

const fontFaceCss = `
@font-face {
  font-family: "Cormorant Garamond";
  src: url("${withBasePath("/fonts/CormorantGaramond-Latin.woff2")}") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "DM Sans";
  src: url("${withBasePath("/fonts/DMSans-Latin.woff2")}") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: swap;
}
`;

export const metadata: Metadata = {
  metadataBase: new URL(
    IS_STATIC_EXPORT
      ? "https://notyourgowri-ai.github.io/Gowri-Shankar-portofolio-"
      : "http://localhost:3000"
  ),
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
      <head>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <CustomCursor />
          <CommandPalette />
          <TerminalModal />
          <Showcase3DModalHost />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
