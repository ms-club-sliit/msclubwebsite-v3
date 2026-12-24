"use client";

import React, { useState, useEffect } from "react";
import BlogCard from "@/components/blog/BlogCard";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import { fetchBlogPosts } from "@/apis";
import ToastUtils from "@/utils/toastUtils";
import { Search } from "lucide-react";

const BlogSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [blogData, setBlogData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAllPosts = async () => {
      try {
        const allPosts = await fetchBlogPosts();
        const limitedPosts = allPosts.slice(0, 6);
        const transformedPosts = limitedPosts.map((post, index) => ({
          ...post,
          id: post.id || post.guid || `blog-${index}`,
          image: extractImageSrc(post.description),
          pubDate: formatPubDate(post.pubDate),
        }));
        setBlogData(transformedPosts);
      } catch (_err) {
        ToastUtils.warn("Couldn't load blog posts. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadAllPosts();
  }, []);

  function extractImageSrc(description) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(description, "text/html");
    const imgElement = doc.querySelector("figure img");
    return imgElement ? imgElement.getAttribute("src") || "" : "";
  }

  function formatPubDate(dateString) {
    const date = new Date(dateString.replace(" ", "T"));
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const filteredBlogs = blogData.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <BackgroundContainer>
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
            Recent posts
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fg-2">
            The latest articles, updates and stories from our community
          </p>
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search
            size={16}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-3"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="field pl-10"
          />
        </div>
      </div>

      {isLoading && (
        <p className="py-16 text-center text-fg-3">Loading posts</p>
      )}

      {!isLoading && filteredBlogs.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}

      {!isLoading && filteredBlogs.length === 0 && (
        <div className="rounded-2xl border border-line bg-card px-6 py-14 text-center">
          <p className="text-[17px] font-medium text-fg">No posts found</p>
          <p className="mt-2 text-sm text-fg-2">
            {searchTerm
              ? "Try a different search term"
              : "Posts from our Medium page will show up here"}
          </p>
        </div>
      )}
    </BackgroundContainer>
  );
};

export default BlogSection;
