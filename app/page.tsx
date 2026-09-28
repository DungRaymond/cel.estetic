import HomeClient, {
  type HomeBlogPost,
  type HomeProduct,
} from "@/app/components/HomeClient";
import { getPublishedBlogPosts } from "@/lib/blog-posts";
import { getProducts } from "@/lib/products";

export default async function HomePage() {
  const products: HomeProduct[] = (await getProducts())
    .slice(0, 8)
    .map((product) => ({
      slug: product.slug,
      "img-link": product["img-link"],
      "product-name": product["product-name"],
      category: product.category,
      description: product.description,
      usage: product.usage.slice(0, 1),
    }));

  const blogPosts = await getPublishedBlogPosts();
  const posts: HomeBlogPost[] = blogPosts.map((post) => ({
    slug: post.slug,
    tag: post.tag,
    title: post.title,
    desc: post.desc,
    image: post.image,
  }));

  return <HomeClient products={products} blogPosts={posts} />;
}
