import { DynamicSection } from "@/components/features/dynamic-section";
import { allBlogPosts } from "@/data/blog-posts";

type Params = Promise<{ slug: string }>;

export default async function BlogPage(props: { params: Params }) {
  const params = await props.params;
  const post = allBlogPosts.find(p => p.slug === params.slug);
  
  if (post) {
    return (
      <DynamicSection 
        title={post.title} 
        params={params} 
        content={post.content} 
        date={post.date}
        category={post.category}
      />
    );
  }

  return <DynamicSection title="Blog Post Not Found" params={params} />;
}
