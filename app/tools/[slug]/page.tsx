import { notFound } from "next/navigation";
import { Page, meta } from "@/app/components/consulting/Page";
import { integrations } from "@/app/data/consulting/integrations";
import { getPrice, prices, preview } from "@/app/data/consulting/pricing";
import {
  estimatePriceIds,
  toolList,
  type Options,
} from "@/app/lib/consulting/tools";
import { Workspace } from "../Workspace";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return toolList.map(({ id }) => ({ slug: id }));
}

async function getTool({ params }: Props) {
  const { slug } = await params;
  return toolList.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { id, title, intro } = await getTool(props);
  return meta("/tools/" + id, title, intro);
}

export default async function Tool(props: Props) {
  const { id, title, intro } = await getTool(props);
  const options: Options = {};
  if (id === "integration-check") options.vendors = integrations;
  if (id === "solution-finder") {
    const rate = prices.find((item) => item.id === "automation");
    if (rate?.min && rate.max && rate.max > rate.min)
      options.budget = { min: rate.min, max: rate.max };
  }
  if (id === "project-estimator") {
    options.preview = preview;
    options.prices = Object.fromEntries(
      estimatePriceIds.map((key) => [key, getPrice(key)]),
    );
  }
  return (
    <Page label="Free planning tool" title={title} intro={intro}>
      <Workspace key={id} tool={id} options={options} />
    </Page>
  );
}
