import { content, em } from "../config/content.js";
import { coverOf } from "../config/assets.js";
import "./projects.css"; // the Blog page reuses the Projects catalog's heading and rows, so each theme styles both alike

const number = (n) => String(n + 1).padStart(2, "0");
const out = (href, inner, attrs = "") => `<a href="${href}" target="_blank" rel="noopener noreferrer"${attrs}>${inner}</a>`;

function postRow(post, index) {
  const cover = coverOf(post);
  return `<li class="catalog-row blog-row">
    ${cover ? out(post.url, `<img src="${cover}" alt="" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" width="1600" height="1000" />`, ' class="catalog-image m" tabindex="-1" aria-hidden="true"') : ""}
    <article class="catalog-copy">
      <p class="catalog-meta">${number(index)} / ${post.date} · ${post.read} read <span>${post.topic}</span></p>
      <h2>${out(post.url, `${post.title} <span aria-hidden="true">↗</span>`)}</h2>
      <p class="catalog-summary">${em(post.excerpt ?? "")}</p>
      <div class="catalog-actions">${out(post.url, `${content.blog.read} ↗`, ` aria-label="${content.blog.read}: ${post.title.replace(/"/g, "&quot;")}"`)}</div>
    </article>
  </li>`;
}

/** blog.html in every theme: one row per writing entry, newest first. */
export const blogPage = () => `<section class="project-catalog blog-index" aria-labelledby="blog-title">
    <header class="catalog-heading">
      <p class="catalog-eyebrow">Writing / ${number(content.writing.length - 1)}</p>
      <h1 id="blog-title">${content.blog.title}<span>.</span></h1>
      <p>${content.blog.intro}</p>
    </header>
    <ol class="catalog-list blog-list">${content.writing.map(postRow).join("")}</ol>
  </section>`;
