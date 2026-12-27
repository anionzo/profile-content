import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "data");
const postsDir = join(root, "posts");
const filesDir = join(root, "files");

let errors = 0;
let warnings = 0;

function fail(msg) {
  console.error(`❌ ${msg}`);
  errors += 1;
}

function warn(msg) {
  console.warn(`⚠️  ${msg}`);
  warnings += 1;
}

function ok(msg) {
  console.log(`✅ ${msg}`);
}

function readJson(name) {
  const fullPath = join(dataDir, name);
  if (!existsSync(fullPath)) {
    fail(`Thiếu file JSON: data/${name}`);
    return null;
  }
  try {
    const raw = readFileSync(fullPath, "utf-8");
    scanSecrets(`data/${name}`, raw);
    const parsed = JSON.parse(raw);
    ok(`data/${name}`);
    return parsed;
  } catch (err) {
    fail(`JSON không hợp lệ tại data/${name}: ${err.message}`);
    return null;
  }
}

const SECRET_PATTERNS = [
  { label: "KNOWNS_LICENSE_KEY", regex: /KNOWNS_LICENSE_KEY/i },
  { label: "KNOWNS license token", regex: /\bKNOWNS-[A-Za-z0-9_-]{4,}/ },
  {
    label: "Internal RFC1918 IP",
    regex: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/,
  },
  {
    label: "Internal DB connection string",
    regex: /(?:Server|Data Source)\s*=[^;\n]+;[^\n]*(?:Password|Pwd)\s*=/i,
  },
];

function scanSecrets(label, text) {
  for (const { label: rule, regex } of SECRET_PATTERNS) {
    if (regex.test(text)) {
      fail(`Phát hiện thông tin nhạy cảm (${rule}) trong ${label}`);
    }
  }
}

function assertPublicAsset(publicPath, label) {
  if (!publicPath || publicPath.startsWith("http")) return;
  const rel = publicPath.replace(/^\//, "");
  const target = join(root, rel);
  if (!existsSync(target)) {
    fail(`Thiếu tài nguyên cho ${label}: ${publicPath}`);
  }
}

// 1. Validate 9 JSON files
const profile = readJson("profile.json");
const about = readJson("about.json");
const experience = readJson("experience.json");
const education = readJson("education.json");
const projects = readJson("projects.json");
const skills = readJson("skills.json");
const contact = readJson("contact.json");
const pages = readJson("pages.json");
const social = readJson("social.json");

if (profile) {
  for (const key of ["name", "title", "tagline", "avatar", "location"]) {
    if (typeof profile[key] !== "string" || !profile[key].trim()) {
      fail(`profile.json thiếu trường chuỗi bắt buộc: ${key}`);
    }
  }
  if (!["light", "dark", "system"].includes(profile.theme ?? "system")) {
    fail(`profile.json theme không hợp lệ: ${profile.theme}`);
  }
  assertPublicAsset(profile.avatar, "profile.avatar");
  if (profile.avatarDark) {
    assertPublicAsset(profile.avatarDark, "profile.avatarDark");
  }
  assertPublicAsset(profile.resumeUrl, "profile.resumeUrl");
}

if (about) {
  if (typeof about.shortBio !== "string" || typeof about.longBioMarkdown !== "string") {
    fail("about.json thiếu shortBio hoặc longBioMarkdown");
  }
  if (typeof about.yearsOfExperience !== "number" || about.yearsOfExperience < 0) {
    fail("about.json yearsOfExperience phải là số >= 0");
  }
}

if (!Array.isArray(experience) || experience.length === 0) {
  fail("experience.json phải là mảng không rỗng");
} else {
  for (const item of experience) {
    for (const key of ["id", "company", "role", "startDate", "description"]) {
      if (typeof item[key] !== "string" || !item[key].trim()) {
        fail(`experience.json mục ${item.id ?? "?"} thiếu ${key}`);
      }
    }
  }
}

if (!Array.isArray(education) || education.length === 0) {
  fail("education.json phải là mảng không rỗng");
} else {
  for (const item of education) {
    if (typeof item.school !== "string" || typeof item.degree !== "string" || !Number.isInteger(item.startYear)) {
      fail(`education.json mục ${item.id ?? "?"} không hợp lệ`);
    }
  }
}

const ALLOWED_STATUSES = new Set(["active", "maintained", "archived"]);
if (!Array.isArray(projects) || projects.length === 0) {
  fail("projects.json phải là mảng không rỗng");
} else {
  const seenIds = new Set();
  const seenSlugs = new Set();
  for (const p of projects) {
    for (const key of ["id", "title", "slug", "description", "date"]) {
      if (typeof p[key] !== "string" || !p[key].trim()) {
        fail(`projects.json mục ${p.id ?? "?"} thiếu ${key}`);
      }
    }
    if (seenIds.has(p.id)) fail(`projects.json trùng id: ${p.id}`);
    seenIds.add(p.id);
    if (seenSlugs.has(p.slug)) fail(`projects.json trùng slug: ${p.slug}`);
    seenSlugs.add(p.slug);

    if (p.status === "in-progress") {
      fail(`projects.json mục ${p.id} dùng status "in-progress" (BỊ CẤM — phải dùng "active")`);
    } else if (p.status && !ALLOWED_STATUSES.has(p.status)) {
      fail(`projects.json mục ${p.id} có status không hợp lệ: ${p.status}`);
    }

    if (p.category === "huit") {
      if (p.repoPublic !== false) {
        fail(`projects.json mục nội bộ HUIT (${p.id}) phải giữ repoPublic: false`);
      }
      if (p.repoUrl !== null && p.repoUrl !== undefined) {
        fail(`projects.json mục nội bộ HUIT (${p.id}) phải giữ repoUrl: null`);
      }
      if (p.liveUrl !== null && p.liveUrl !== undefined) {
        fail(`projects.json mục nội bộ HUIT (${p.id}) phải giữ liveUrl: null`);
      }
    } else if (p.repoPublic === true) {
      if (typeof p.repoUrl !== "string" || !/^https:\/\/github\.com\//.test(p.repoUrl)) {
        fail(`projects.json mục công khai (${p.id}) phải có repoUrl GitHub hợp lệ`);
      }
    } else if (p.repoPublic === false) {
      if (p.repoUrl !== null && p.repoUrl !== undefined) {
        fail(`projects.json mục private (${p.id}) phải giữ repoUrl: null`);
      }
    } else {
      fail(`projects.json mục ${p.id} phải khai báo repoPublic kiểu boolean`);
    }

    if (p.liveUrl !== null && p.liveUrl !== undefined) {
      if (typeof p.liveUrl !== "string" || !/^https?:\/\//.test(p.liveUrl)) {
        fail(`projects.json mục ${p.id} có liveUrl không hợp lệ: ${p.liveUrl}`);
      }
    }

    assertPublicAsset(p.thumbnail, `project ${p.id} thumbnail`);
    assertPublicAsset(p.cover, `project ${p.id} cover`);
  }
  ok(`projects.json (${projects.length} dự án hợp lệ)`);
}

if (!skills || !Array.isArray(skills.categories) || skills.categories.length === 0) {
  fail("skills.json thiếu mảng categories");
} else {
  for (const cat of skills.categories) {
    if (typeof cat.name !== "string" || !Array.isArray(cat.items)) {
      fail(`skills.json category không hợp lệ: ${cat.name ?? "?"}`);
      continue;
    }
    for (const item of cat.items) {
      if (typeof item.name !== "string" || !Number.isInteger(item.level) || item.level < 1 || item.level > 5) {
        fail(`skills.json item không hợp lệ trong ${cat.name}: ${item.name ?? "?"}`);
      }
    }
  }
}

if (contact) {
  for (const key of ["hello", "sign", "handleNote"]) {
    if (typeof contact[key] !== "string") fail(`contact.json thiếu ${key}`);
  }
  if (!contact.labels || !contact.hints) fail("contact.json thiếu labels hoặc hints");
}

if (pages) {
  if (!pages.band?.body || !pages.blog?.lede || !pages.notFound?.title || !pages.notFound?.body || !pages.notFound?.home) {
    fail("pages.json thiếu trường bắt buộc trong band/blog/notFound");
  }
}

if (!Array.isArray(social) || social.length === 0) {
  fail("social.json phải là mảng không rỗng");
} else {
  for (const s of social) {
    if (typeof s.platform !== "string" || typeof s.url !== "string" || !/^https?:\/\//.test(s.url)) {
      fail(`social.json mục không hợp lệ: ${s.platform ?? "?"}`);
    }
  }
}

// 2. Validate required CV PDFs (> 5 KB)
const REQUIRED_PDFS = ["resume.pdf", "resume-vi.pdf", "resume-en.pdf"];
for (const pdf of REQUIRED_PDFS) {
  const p = join(filesDir, pdf);
  if (!existsSync(p)) {
    fail(`Thiếu file CV bắt buộc: files/${pdf}`);
    continue;
  }
  const size = statSync(p).size;
  if (size <= 5 * 1024) {
    fail(`File files/${pdf} quá nhỏ (${size} bytes, yêu cầu > 5 KB)`);
  } else {
    ok(`files/${pdf} (${(size / 1024).toFixed(1)} KB)`);
  }
}

// 3. Validate posts/*.md
if (!existsSync(postsDir)) {
  fail("Thiếu thư mục posts/");
} else {
  const files = readdirSync(postsDir).filter((name) => name.endsWith(".md")).sort();
  let publishedCount = 0;
  let draftCount = 0;

  for (const file of files) {
    const match = file.match(/^\d{4}-\d{2}-\d{2}-(.+)\.md$/);
    if (!match) {
      fail(`Tên file bài viết phải là YYYY-MM-DD-slug.md: ${file}`);
      continue;
    }
    const expectedSlug = match[1];
    const raw = readFileSync(join(postsDir, file), "utf-8");
    scanSecrets(`posts/${file}`, raw);

    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      fail(`Bài viết thiếu frontmatter YAML: posts/${file}`);
      continue;
    }
    const fm = fmMatch[1];
    const slugMatch = fm.match(/^slug:\s*["']?([^\s"']+)["']?/m);
    if (!slugMatch || slugMatch[1] !== expectedSlug) {
      fail(`slug frontmatter (${slugMatch?.[1] ?? "trống"}) ≠ tên file (${expectedSlug}) — posts/${file}`);
    }

    const statusMatch = fm.match(/^status:\s*["']?([^\s"']+)["']?/m);
    const status = statusMatch?.[1];
    if (status !== "draft" && status !== "published") {
      fail(`posts/${file} phải có status: draft | published (hiện tại: ${status ?? "trống"})`);
    } else if (status === "published") {
      publishedCount += 1;
      if (!raw.includes("<!-- lang:en -->")) {
        warn(`posts/${file} chưa có phân đoạn song ngữ <!-- lang:en -->`);
      }
    } else {
      draftCount += 1;
    }
  }
  ok(`posts/ (${publishedCount} published, ${draftCount} draft)`);
}

if (warnings > 0) {
  console.log(`ℹ️  Có ${warnings} khuyến cáo (không chặn build).`);
}

if (errors > 0) {
  console.error(`\n❌ Validation thất bại với ${errors} lỗi.`);
  process.exit(1);
}

console.log("\n🎉 profile-content hợp lệ 100%.");
