import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

/**
 * SEO Component
 *
 * Sets meta tags for SEO optimization
 *
 * Setup Instructions:
 * 1. Replace the default values with your actual site information
 * 2. Update the domain URL when deployed
 * 3. Add Open Graph image for social sharing
 */

export function SEO({
  title = "NextUp - Digital Marketing & KNX Courses",
  description = "Empower your career with expert-led Digital Marketing and KNX courses. Professional training and marketing solutions for the modern professional.",
  keywords = "digital marketing, KNX training, marketing courses, building automation, smart home, professional development, online courses",
  image = "https://nextup.com/og-image.jpg", // Replace with actual image URL
  url = "https://nextup.com", // Replace with actual domain
  type = "website",
}: SEOProps) {
  useEffect(() => {
    // Set page title
    document.title = title;

    // Helper function to update or create meta tag
    const setMetaTag = (
      name: string,
      content: string,
      property?: boolean,
    ) => {
      const attribute = property ? "property" : "name";
      let element = document.querySelector(
        `meta[${attribute}="${name}"]`,
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Standard meta tags
    setMetaTag("description", description);
    setMetaTag("keywords", keywords);
    setMetaTag("author", "NextUp");
    setMetaTag("robots", "index, follow");
    setMetaTag(
      "viewport",
      "width=device-width, initial-scale=1.0",
    );

    // Open Graph tags (for social media sharing)
    setMetaTag("og:title", title, true);
    setMetaTag("og:description", description, true);
    setMetaTag("og:image", image, true);
    setMetaTag("og:url", url, true);
    setMetaTag("og:type", type, true);
    setMetaTag("og:site_name", "NextUp", true);

    // Twitter Card tags
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", title);
    setMetaTag("twitter:description", description);
    setMetaTag("twitter:image", image);

    // Additional SEO tags
    setMetaTag("application-name", "NextUp");
    setMetaTag("theme-color", "#171717"); // neutral-900

    // Language
    document.documentElement.lang = "en";

    // Canonical URL
    let canonical = document.querySelector(
      "link[rel='canonical']",
    ) as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, keywords, image, url, type]);

  return null;
}