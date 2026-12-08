import markdownIt from "markdown-it";

const md = markdownIt({ html: true, linkify: true });

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/favicon.png");
  // GitHub Pages: custom domain, and turn off its Jekyll processing.
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/.nojekyll");

  // Render a short markdown string (e.g. a project summary) without a wrapping <p>.
  eleventyConfig.addFilter("mdInline", (str = "") => md.renderInline(str));

  // External links open in a new tab; links between your own pages don't.
  eleventyConfig.addTransform("externalLinks", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(
      /<a href="(https?:\/\/[^"]+)"(?![^>]*\btarget=)/g,
      '<a href="$1" target="_blank" rel="noopener"'
    );
  });

  // Newest first.
  eleventyConfig.addFilter("byDateDesc", (items) =>
    [...items].sort((a, b) => b.date.localeCompare(a.date))
  );

  return {
    // GitHub Pages (no workflow) can only serve the repo root or /docs, hence "docs".
    dir: { input: "src", output: "docs" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
