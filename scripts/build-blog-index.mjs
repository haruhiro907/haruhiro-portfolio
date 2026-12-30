// Regenerate posts/index.json from posts/*.md frontmatter.
// Run by GitHub Actions on every push that touches posts/.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = join(root, "posts");

function parseFrontmatter(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error(`${file}: frontmatter がありません`);
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let [, key, value] = kv;
    value = value.trim();
    if (value.startsWith("[")) {
      // Allow a trailing comment after the closing bracket (see _template.md),
      // but never strip "#..." from plain values like titles.
      const end = value.indexOf("]");
      if (end === -1) throw new Error(`${file}: ${key} の [ ] が閉じていません`);
      data[key] = value
        .slice(1, end)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return data;
}

const posts = readdirSync(postsDir)
  .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  .map((file) => {
    const slug = file.replace(/\.md$/, "");
    if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) throw new Error(`${file}: slug は英小文字・数字・ハイフンで`);
    const fm = parseFrontmatter(readFileSync(join(postsDir, file), "utf8"), file);
    for (const key of ["title", "date", "tags", "description"]) {
      if (!fm[key] || (Array.isArray(fm[key]) && fm[key].length === 0)) {
        throw new Error(`${file}: frontmatter に ${key} がありません`);
      }
    }
    if (!Array.isArray(fm.tags)) {
      throw new Error(`${file}: tags は [雑談] のように [ ] で書いてください`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.date)) throw new Error(`${file}: date は YYYY-MM-DD で`);
    const [y, mo, d] = fm.date.split("-").map(Number);
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
      throw new Error(`${file}: date「${fm.date}」は存在しない日付です`);
    }
    const entry = { slug, title: fm.title, date: fm.date, tags: fm.tags, description: fm.description };
    if (fm.image) entry.image = fm.image;
    return entry;
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

writeFileSync(join(postsDir, "index.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`index.json: ${posts.length} posts`);
