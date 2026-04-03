import { DynamicSection } from "@/components/features/dynamic-section";

type Params = Promise<{ slug: string[] }>;

export default async function CategoryPage(props: { params: Params }) {
  const params = await props.params;
  return <DynamicSection title="Category Catch-all Route" params={params} />;
}
