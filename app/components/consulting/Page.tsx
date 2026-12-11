import { guidesApproved } from "@/app/data/consulting/guides";
import Link from "next/link";
import type { ReactNode } from "react";
import { StudioHeader, StudioFooter } from "../StudioChrome";
import { pageMetadata } from "@/app/lib/page-metadata";
import { studio } from "../PublicIdentity";
import { site } from "@/app/config/site";

export function meta(path: string, title: string, description: string) {
  return pageMetadata(path, {
    title,
    description,
    ...(!guidesApproved && path.startsWith("/guides")
      ? { robots: { index: false, follow: false } }
      : {}),
  });
}

export function ProjectCTA() {
  return (
    <section className="biz-cta">
      <div>
        <p className="studio-eyebrow">Talk with Josh</p>
        <h2>What takes too long?</h2>
        <p>
          Describe one task and where it gets stuck. Leave out private records.
          We can start by checking what your current software already does.
        </p>
      </div>
      <div className="biz-actions">
        <Link className="studio-button primary" href="/contact/project">
          Plan a conversation →
        </Link>
        <Link href="/contact">Direct contact</Link>
      </div>
    </section>
  );
}

export function Page({
  label,
  title,
  intro,
  children,
  path,
  cta = true,
}: {
  label: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
  path?: string;
  cta?: boolean;
}) {
  const service = path?.startsWith("/services/") && {
    "@context": "https://schema.org",
    "@type": "Service",
    name: label,
    ...(typeof intro === "string" ? { description: intro } : {}),
    url: site.url + path,
    provider: {
      "@type": studio["@type"],
      "@id": studio["@id"],
      name: studio.name,
      url: studio.url,
    },
  };
  return (
    <main className="studio-page">
      <StudioHeader />
      {service && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(service).replaceAll("<", "\\u003c"),
          }}
        />
      )}
      <div className="studio-shell biz">
        <header className="biz-head">
          <p className="studio-eyebrow">
            <span className="studio-dot" />
            {label}
          </p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        <div className="biz-body">{children}</div>
        {cta && <ProjectCTA />}
      </div>
      <StudioFooter />
    </main>
  );
}
