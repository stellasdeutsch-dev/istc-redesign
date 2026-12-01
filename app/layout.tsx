import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { getSingle } from "@/lib/cms";
import type { Navigation, SiteSettings } from "@/lib/types";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RouteTransition from "@/components/RouteTransition";
import { themeScript } from "@/components/ThemeToggle";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Marks the document as JavaScript-capable before first paint. Entrance and
 * reveal states are scoped to `html.js`, so a reader without JavaScript sees
 * finished content instead of elements waiting for an observer that will never
 * run.
 */
const jsFlagScript = `document.documentElement.classList.add("js");`;

export const metadata: Metadata = {
  title: {
    default: "ISTC — International Science and Technology Center",
    template: "%s — ISTC",
  },
  description:
    "ISTC funds and delivers research in complex and sensitive environments, bridging science, policy and real-world implementation.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [navigation, settings] = await Promise.all([
    getSingle<Navigation>("navigation"),
    getSingle<SiteSettings>("site-setting"),
  ]);

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: jsFlagScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-text">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader navigation={navigation} />
        <main id="main" className="flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <SiteFooter navigation={navigation} settings={settings} />
      </body>
    </html>
  );
}
