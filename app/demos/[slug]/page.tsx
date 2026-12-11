import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, meta } from "@/app/components/consulting/Page";
import { demos } from "../catalog";
import Simulation from "../Simulation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => demos.map(({ id }) => ({ slug: id }));

async function lookup({ params }: Props) {
  const { slug } = await params;
  return demos.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const demo = await lookup(props);
  return meta(`/demos/${demo.id}`, `${demo.title} simulation`, demo.intro);
}

export default async function Demo(props: Props) {
  const demo = await lookup(props);
  return (
    <Page label="INTERACTIVE SIMULATION" title={demo.title} intro={demo.intro}>
      <Simulation key={demo.id} id={demo.id} />
      <section>
        <h2>Moving to a private pilot</h2>
        <p>{demo.limitations}</p>
        <div className="biz-links">
          <Link href={demo.related[0]}>{demo.related[1]}</Link>
          <Link href="/demos">All demos</Link>
          <Link href="/data-and-ownership">Access and ownership</Link>
        </div>
      </section>
    </Page>
  );
}
