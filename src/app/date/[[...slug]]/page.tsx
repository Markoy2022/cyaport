import { DynamicSection } from "@/components/features/dynamic-section";

type Params = Promise<{ slug?: string[] }>;

export default async function DateFilterPage(props: { params: Params }) {
  const params = await props.params;
  return <DynamicSection title="Date Filter Optional Catch-all Route" params={params} />;
}
