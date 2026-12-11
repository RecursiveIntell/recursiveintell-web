import { contact, site } from "../config/site";

export const profiles = {
  GitHub: "https://github.com/RecursiveIntell",
  "crates.io": "https://crates.io/users/RecursiveIntell",
  LinkedIn: "https://www.linkedin.com/in/josh-stevenson-063a4118b",
  X: "https://x.com/RecursiveIntell",
} as const;

const personId = site.url + "/josh#person";
export const studio = {
  "@type": "Organization",
  "@id": site.url + "/#organization",
  name: site.name,
  url: site.url,
  logo: site.url + "/brand/recursiveintell-mark.svg",
  email: contact.email,
  description: site.description,
  founder: { "@id": personId },
};
const person = {
  "@type": "Person",
  "@id": personId,
  name: contact.name,
  url: site.url + "/josh",
  jobTitle: contact.role,
  description:
    "Independent AI systems engineer and founder of RecursiveIntell in Albertville, Alabama. Josh builds local-first AI systems, automation and custom software.",
  worksFor: { "@id": studio["@id"] },
  sameAs: Object.values(profiles),
  email: contact.email,
};
const website = {
  "@type": "WebSite",
  "@id": site.url + "/#website",
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: { "@id": studio["@id"] },
};

export function PublicIdentity({ page }: { page: "/" | "/josh" | "/about" }) {
  const profile = page === "/josh";
  const graph =
    page === "/"
      ? [website, studio, person]
      : [
          {
            "@type": profile ? "ProfilePage" : "AboutPage",
            "@id": site.url + page + "#page",
            url: site.url + page,
            name: profile ? contact.name : "About RecursiveIntell",
            isPartOf: { "@id": website["@id"] },
            mainEntity: profile ? person : studio,
          },
          profile ? studio : person,
          website,
        ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
