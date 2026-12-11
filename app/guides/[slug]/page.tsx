import styles from "./article.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, meta } from "@/app/components/consulting/Page";
import { guides } from "@/app/data/consulting/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ id }) => ({ slug: id }));
}

type Props = { params: Promise<{ slug: string }> };

async function findGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await findGuide(props);
  return meta(`/guides/${guide.id}`, guide.name, guide.summary);
}

export default async function Guide(props: Props) {
  const guide = await findGuide(props);
  return (
    <Page label="FIELD GUIDE" title={guide.name} intro={guide.summary}>
      <div className={styles.spread}>
        <article className={styles.article}>
          <p>
            <Link href="/guides">All guides</Link> · Reviewed{" "}
            <time dateTime={guide.reviewedAt}>
              {new Date(guide.reviewedAt).toLocaleDateString("en-US", {
                dateStyle: "long",
                timeZone: "UTC",
              })}
            </time>
          </p>
          {guide.sections.map(([heading, body]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          <section className="biz-panel">
            <h2>Try it with your team</h2>
            <p>{guide.exercise}</p>
          </section>
          {guide.sources.length > 0 && (
            <section>
              <h2>Further reading</h2>
              <ul>
                {guide.sources.map(([name, href]) => (
                  <li key={href}>
                    <a href={href}>{name}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
        <section className={styles.related}>
          <h2>Next steps</h2>
          {guide.related.map(([name, href]) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
        </section>
      </div>
    </Page>
  );
}
