import React from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import posts from "../../data/posts.js";

// Import all markdown files under /src/posts as raw strings.
const markdownFiles = import.meta.glob("/src/posts/**/*.md", {
  as: "raw",
  eager: true,
});

function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug);
}

function getMarkdownContent(filePath) {
  if (!filePath) return "";
  // import.meta.glob keys look like "/src/posts/2026/my-first-post.md"
  const normalizedPath = filePath.startsWith("/")
    ? filePath
    : `/${filePath}`;
  return markdownFiles[normalizedPath] || "";
}

function BlogPostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section className="page">
        <h1 className="page-title">Post not found</h1>
        <p>
          The post you are looking for does not exist.{" "}
          <Link to="/blog" className="text-link">
            Back to all posts
          </Link>
          .
        </p>
      </section>
    );
  }

  const content = getMarkdownContent(post.filePath);

  return (
    <article className="page">
      <header className="post-header">
        <h1 className="page-title">{post.title}</h1>
        <p className="post-meta">
          <span>{post.author}</span>
          <span> · </span>
          <time dateTime={post.publishDate}>
            {new Date(post.publishDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          {post.category && (
            <>
              <span> · </span>
              <span className="post-category">{post.category}</span>
            </>
          )}
        </p>
        {post.summary && <p className="post-summary">{post.summary}</p>}
      </header>
      <div className="post-body markdown-body">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
      <p className="post-back-link">
        <Link to="/blog" className="text-link">
          ← Back to all posts
        </Link>
      </p>
    </article>
  );
}

export default BlogPostPage;

