import apiClient from "@/utils/apiUtils";
import { BUILD_CONSTANTS } from "@/constants/build-constants";
import {
  JOIN_API_ENDPOINT,
  CONTACT_API_ENDPOINT,
  BLOG_REVALIDATE_SECONDS,
} from "@/constants/apiConstants";

const BLOG_POST_LIMIT = 6;

function extractImageSrc(description = "") {
  const figureImg = description.match(
    /<figure[^>]*>[\s\S]*?<img[^>]*\ssrc="([^"]+)"/i,
  );
  if (figureImg) {
    return figureImg[1];
  }
  const anyImg = description.match(/<img[^>]*\ssrc="([^"]+)"/i);
  return anyImg ? anyImg[1] : "";
}

function formatPubDate(dateString = "") {
  const date = new Date(dateString.replace(" ", "T"));
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Server-only: fetches the Medium feed through Next's data cache, so the
 * external API is hit at most once per BLOG_REVALIDATE_SECONDS.
 */
export const fetchBlogPosts = async () => {
  if (!BUILD_CONSTANTS.BLOG_API_URL) {
    return [];
  }

  try {
    const response = await fetch(BUILD_CONSTANTS.BLOG_API_URL, {
      next: { revalidate: BLOG_REVALIDATE_SECONDS },
    });
    if (!response.ok) {
      throw new Error(`Blog feed responded with ${response.status}`);
    }
    const data = await response.json();
    const items = Array.isArray(data?.items) ? data.items : [];

    return items.slice(0, BLOG_POST_LIMIT).map((post, index) => ({
      id: post.id || post.guid || `blog-${index}`,
      title: post.title || "",
      link: post.link || "",
      author: post.author || "",
      image: extractImageSrc(post.description),
      pubDate: formatPubDate(post.pubDate),
    }));
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    // At build time, don't let a flaky feed fail the build. At runtime, throw
    // so a failed revalidation keeps serving the last good page.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return [];
    }
    throw error;
  }
};

export const submitJoinForm = async (submissionData) => {
  const response = await apiClient.post(JOIN_API_ENDPOINT, submissionData);
  return response.data;
};

export const submitContactForm = async (data) => {
  const response = await apiClient.post(CONTACT_API_ENDPOINT, data);
  return response.data;
};
