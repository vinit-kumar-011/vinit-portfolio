import { personal } from "@/config/personal";
import { siteUrl } from "@/config/site";

type JsonLd = Record<string, unknown>;

/**
 * Schema.org structured data. Only facts already published elsewhere on the
 * site are used — no employer, affiliation, award or qualification is invented.
 */
export function PersonJsonLd() {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    url: siteUrl,
    description: personal.description,
    email: `mailto:${personal.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    sameAs: personal.socials
      .filter((social) => social.icon !== "mail")
      .map((social) => social.url),
    knowsAbout: [
      "Full-stack development",
      "React",
      "Next.js",
      "TypeScript",
      "Artificial intelligence",
      "Machine learning",
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function WebsiteJsonLd() {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${personal.wordmark} ${personal.name}`,
    url: siteUrl,
    description: personal.description,
    inLanguage: "en",
    author: { "@type": "Person", name: personal.name },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/** ProfilePage wrapper for the About route. */
export function ProfilePageJsonLd() {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/about`,
    name: `About ${personal.name}`,
    description: personal.about.intro,
    mainEntity: {
      "@type": "Person",
      name: personal.name,
      url: siteUrl,
      sameAs: personal.socials
        .filter((social) => social.icon !== "mail")
        .map((social) => social.url),
    },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/** Breadcrumb trail for a case study. */
export function BreadcrumbJsonLd({
  name,
  path,
  parent,
}: {
  name: string;
  path: string;
  parent: string;
}) {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: parent, item: `${siteUrl}/projects` },
      { "@type": "ListItem", position: 3, name, item: `${siteUrl}${path}` },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/**
 * CreativeWork node describing one case study. `author` is only emitted when
 * the project is not a team effort with unconfirmed individual attribution.
 */
export function CreativeWorkJsonLd({
  name,
  path,
  description,
  stack,
  author,
  datePublished,
}: {
  name: string;
  path: string;
  description: string;
  stack: string[];
  author: string | null;
  datePublished?: string;
}) {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    headline: name,
    description,
    url: `${siteUrl}${path}`,
    inLanguage: "en",
    keywords: stack.join(", "),
    ...(datePublished ? { datePublished } : {}),
    ...(author ? { author: { "@type": "Person", name: author } } : {}),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
