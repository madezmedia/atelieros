import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AtelierOS · Manifestation Dashboard",
  description: "Luminous Depth — where culture becomes creation",
};

/**
 * Mobile-first viewport configuration.
 *
 * - `viewportFit: "cover"` enables `env(safe-area-inset-*)` on iOS notched
 *   and home-indicator devices so safe-area CSS variables resolve correctly.
 * - Always pairs with `width: device-width` + `initialScale: 1` for proper
 *   responsive scaling (no 980px virtual viewport).
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body
          className="
            min-h-full min-h-dvh flex overflow-x-hidden
            /* Safe-area padding for notch / home indicator — values
               fall back to 0px when env() is unsupported. */
            pt-[var(--sat)]
            pb-[var(--sab)]
            pl-[var(--sal)]
            pr-[var(--sar)]
          "
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
