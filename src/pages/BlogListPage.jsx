import React from "react";
import { Link } from "react-router-dom";
import posts from "../../data/posts.js";

function BlogListPage() {
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
  );

  return (
    <section className="page">
      <h1 className="page-title">Blog</h1>
      <p className="lead">All posts, newest first.</p>
      <div className="post-list">
        {sortedPosts.map((post) => (
          <article key={post.slug} className="post-list-item">
            <header>
              <h2 className="post-title">
                <Link to={`/blog/${post.slug}`} className="text-link">
                  {post.title}
                </Link>
              </h2>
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
            </header>
            <p className="post-summary">{post.summary}</p>
            <p className="post-read-link">
              <Link to={`/blog/${post.slug}`} className="text-link">
                Read post →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BlogListPage;

