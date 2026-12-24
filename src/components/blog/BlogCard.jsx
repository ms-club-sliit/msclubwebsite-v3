import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const BlogCard = ({ blog }) => {
  return (
    <a
      href={blog.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-raised">
        {blog.image && (
          <Image
            src={blog.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="stamp">
          {blog.pubDate}
          {blog.author && <span aria-hidden="true"> · </span>}
          {blog.author && <span>{blog.author}</span>}
        </p>
        <h3 className="mt-2 text-[17px] font-medium leading-snug text-fg line-clamp-2">
          {blog.title}
        </h3>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent-ink">
          Read on Medium
          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </a>
  );
};

export default BlogCard;
