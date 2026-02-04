import fs from "node:fs/promises";
import path from "node:path";

function decodeHtmlEntities(input) {
  // Minimal decoder good enough for this exported file
  return input
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

function unwrapCocoaHtmlWriter(bodyChunk) {
  // Turn <p> rows into lines, preserve <br>
  let s = bodyChunk;
  s = s.replace(/<span class="Apple-converted-space">\s*<\/span>/g, " ");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<\/p>\s*<p[^>]*>/g, "\n");
  s = s.replace(/<\/?p[^>]*>/g, "");
  s = s.replace(/<\/?span[^>]*>/g, "");
  s = s.replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

function stripTailwindCdnAndConfig(html) {
  html = html.replace(
    /<script[^>]*src="https:\/\/cdn\.tailwindcss\.com"[^>]*>\s*<\/script>\s*/i,
    ""
  );
  // Remove inline tailwind.config block that follows
  html = html.replace(
    /<script>\s*tailwind\.config\s*=\s*\{[\s\S]*?\}\s*<\/script>\s*/i,
    ""
  );
  return html;
}

function stripLucideCdn(html) {
  return html.replace(
    /<script[^>]*src="https:\/\/unpkg\.com\/lucide@latest"[^>]*>\s*<\/script>\s*/i,
    ""
  );
}

function injectViteAssets(html) {
  if (!html.includes('/src/styles.css')) {
    html = html.replace(
      /<\/head>/i,
      `    <link rel="stylesheet" href="/src/styles.css">\n  </head>`
    );
  }

  if (!html.includes('/src/main.js')) {
    html = html.replace(
      /<\/body>/i,
      `  <script type="module" src="/src/main.js"></script>\n  </body>`
    );
  }
  return html;
}

async function main() {
  const root = process.cwd();
  const inputPath = path.join(root, "jowebsite_2feb_01.html");
  const outPath = path.join(root, "index.html");

  const raw = await fs.readFile(inputPath, "utf8");

  const match = raw.match(
    /<p class="p1">&lt;!DOCTYPE html&gt;<\/p>[\s\S]*?<p class="p1">&lt;\/html&gt;<\/p>/
  );

  if (!match) {
    throw new Error(
      "Could not locate embedded HTML. Expected Cocoa HTML Writer export with escaped HTML in <p> tags."
    );
  }

  let extracted = unwrapCocoaHtmlWriter(match[0]);
  extracted = decodeHtmlEntities(extracted);
  extracted = stripLucideCdn(extracted);
  extracted = stripTailwindCdnAndConfig(extracted);
  extracted = injectViteAssets(extracted);

  await fs.writeFile(outPath, extracted, "utf8");
  console.log(`Wrote ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

