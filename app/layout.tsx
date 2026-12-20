import type { Metadata, Viewport } from "next";
import { Noto_Sans_Bengali, Noto_Serif_Bengali, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { ScrollSpeedBoost } from "@/components/shared/ScrollSpeedBoost";
import { SplashScreen } from "@/components/shared/SplashScreen";
import { splashScript } from "@/lib/splash";

// Fonts from the Figma design, self-hosted by next/font. The CSS variables feed the
// font stacks in app/globals.css: font-sans (Plus Jakarta Sans) and font-display (Playfair Display).

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Bengali text (e.g. "আমাদের গল্প") isn't covered by the Latin fonts above, so these fill in
// those glyphs only. Not preloaded: the browser fetches them when Bengali text appears.
const bengaliSans = Noto_Sans_Bengali({
  variable: "--font-bengali-sans",
  subsets: ["bengali"],
  display: "swap",
  preload: false,
});

const bengaliSerif = Noto_Serif_Bengali({
  variable: "--font-bengali-serif",
  subsets: ["bengali"],
  display: "swap",
  preload: false,
});

const fontVariables = [jakarta, playfair, bengaliSans, bengaliSerif].map((f) => f.variable).join(" ");

// favicon.ico, robots.txt and sitemap.xml are picked up from the app folder.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: site.colors.primary,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // suppressHydrationWarning: the splash script may add data-splash to <html> before React loads.
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether to show the opening splash (first visit or 6+ hours away). */}
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <SplashScreen />
        {children}
        <ScrollToTop />
        <ScrollSpeedBoost />
      </body>
    </html>
  );
}
