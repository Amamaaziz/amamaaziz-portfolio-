import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Fraunces } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getSiteSettings } from "@/services/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const title = s.seoTitle || s.siteTitle;
  const description = s.seoDescription || s.siteDescription;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: title, template: `%s | ${s.siteTitle}` },
    description,
    keywords: s.seoKeywords.length ? s.seoKeywords : undefined,
    openGraph: {
      type: "website",
      siteName: s.siteTitle,
      title,
      description,
      images: s.ogImageUrl ? [s.ogImageUrl] : undefined,
    },
    twitter: { card: s.ogImageUrl ? "summary_large_image" : "summary", title, description },
    icons: s.faviconUrl ? { icon: s.faviconUrl } : undefined,
  };
}

// Sets the theme class before first paint, so there is no light/dark flash.
// `fallback` is the admin's default theme; a visitor's own choice wins.
const themeInit = (fallback: string) =>
  `(function(){try{var t=localStorage.getItem("theme")||"${fallback}";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { defaultTheme } = await getSiteSettings();
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Script id="theme-init" strategy="beforeInteractive">{themeInit(defaultTheme)}</Script>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}