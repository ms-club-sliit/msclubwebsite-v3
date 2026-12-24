import BlogList from "@/components/blog/BlogList";
import { fetchBlogPosts } from "@/apis";

const BlogSection = async () => {
  const posts = await fetchBlogPosts();
  return <BlogList posts={posts} />;
};

export default BlogSection;
