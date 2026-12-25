import React, { useState } from "react";
import { profile } from "../../profile";
import { FiArrowUpRight } from "react-icons/fi";
import { SiMedium } from "react-icons/si";

const MEDIUM_PROFILE_URL = profile.social.medium;
const ARTICLES = profile.articles;

const INITIAL_COUNT = 4;

function TechBlogs() {
  const [showAll, setShowAll] = useState(false);
  if (!ARTICLES.length) return null;
  const visibleArticles = showAll ? ARTICLES : ARTICLES.slice(0, INITIAL_COUNT);

  return (
    <div className="tech-blogs-section">
      <div className="tech-blogs-header">
        <div className="tech-blogs-heading-wrap">
          <h1
            className="project-heading"
            style={{ paddingTop: 0, marginBottom: "4px" }}
          >
            Technical <strong className="purple">Writing</strong>
          </h1>
          <p className="tech-blogs-byline">
            Articles by{" "}
            <span className="purple">{profile.name}</span>
          </p>
        </div>
        <a
          href={MEDIUM_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="tech-blogs-profile-link"
        >
          <SiMedium /> My articles <FiArrowUpRight />
        </a>
      </div>

      <div className="tech-blogs-list">
        {visibleArticles.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="tech-blog-row"
          >
            <div className="tech-blog-content">
              <div className="tech-blog-top">
                <span className="tech-blog-tag">{post.tag}</span>
                <span className="tech-blog-title">{post.title}</span>
              </div>
              <p className="tech-blog-subtitle">{post.subtitle}</p>
            </div>
            <div className="tech-blog-meta">
              <span className="tech-blog-author">
                {post.author} · {post.date}
              </span>
              <FiArrowUpRight className="tech-blog-arrow" />
            </div>
          </a>
        ))}
      </div>

      {ARTICLES.length > INITIAL_COUNT && (
        <div className="tech-blogs-footer">
          <button
            type="button"
            className="tech-blogs-toggle"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show fewer articles"
              : `View all ${ARTICLES.length} articles`}
          </button>
        </div>
      )}
    </div>
  );
}

export default TechBlogs;
