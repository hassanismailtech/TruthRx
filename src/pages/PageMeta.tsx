import { useEffect } from "react";

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function PageMeta({ title, description, path, noIndex = false }: PageMetaProps) {
  useEffect(() => {
    document.title = title;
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
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="robots"]', "content", noIndex ? "noindex,follow" : "index,follow");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, path, noIndex]);

  return null;
}
