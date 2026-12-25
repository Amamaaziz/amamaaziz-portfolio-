import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export const THEME_MODES = ["system", "light", "dark"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  footerText: string;
  defaultTheme: ThemeMode;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  ogImageUrl: string | null;
}

// Used only if the website_settings table has no row yet.
export const defaultSiteSettings: SiteSettings = {
  siteTitle: "Portfolio",
  siteDescription: "Personal portfolio website",
  logoUrl: null,
  faviconUrl: null,
  footerText: "",
  defaultTheme: "system",
  seoTitle: "",
  seoDescription: "",
  seoKeywords: [],
  ogImageUrl: null,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag("website_settings");

  const { data, error } = await createPublicClient()
    .from("website_settings")
    .select("*")
    .maybeSingle();
  if (error) throw new Error(`Supabase query failed (website_settings): ${error.message}`);
  if (!data) return defaultSiteSettings;

  // Whitelisted, because this value ends up inside the inline theme script.
  const saved = (data.theme_settings as { default_theme?: string } | null)?.default_theme;
  const defaultTheme = THEME_MODES.find((m) => m === saved) ?? "system";

  return {
    siteTitle: data.site_title || defaultSiteSettings.siteTitle,
    siteDescription: data.site_description ?? "",
    logoUrl: data.logo_url,
    faviconUrl: data.favicon_url,
    footerText: data.footer_text ?? "",
    defaultTheme,
    seoTitle: data.seo_title ?? "",
    seoDescription: data.seo_description ?? "",
    seoKeywords: data.seo_keywords ?? [],
    ogImageUrl: data.og_image_url,
  };
}