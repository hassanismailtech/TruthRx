import { useEffect } from "react";
import sitePages from "@/lib/site-pages.json";

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function PageMeta({ title, description, path, noIndex = false }: PageMetaProps) {
  const page = sitePages.find((item) => item.path === path);
  const resolvedTitle = page?.title ?? title;
  const resolvedDescription = page?.description ?? description;
  const resolvedNoIndex = noIndex || page?.index === false;

  useEffect(() => {
    document.title = resolvedTitle;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        if (selector.startsWith('meta[property="')) element.setAttribute("property", selector.slice(15, -2));
        else if (selector.startsWith('meta[name="')) element.name = selector.slice(11, -2);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    const canonicalUrl = `https://www.truthrx.tech${path}`;
    setMeta('meta[name="description"]', "content", resolvedDescription);
    setMeta('meta[property="og:title"]', "content", resolvedTitle);
    setMeta('meta[property="og:description"]', "content", resolvedDescription);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", resolvedTitle);
    setMeta('meta[name="twitter:description"]', "content", resolvedDescription);
    setMeta('meta[name="robots"]', "content", resolvedNoIndex ? "noindex,follow" : "index,follow");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [resolvedTitle, resolvedDescription, path, resolvedNoIndex]);

  return null;
}
