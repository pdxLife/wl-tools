// Makes azgaar/ from the source of Azgaar's Fantasy Map Generator: node maker/dev/azgaar.js <source folder>
// The source needs its packages first: npm ci --ignore-scripts. This removes parts of the source, so give it a copy.
import { execFileSync } from "node:child_process";
import { cpSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2], here = dirname(fileURLToPath(import.meta.url)), out = join(here, "../../azgaar");
const drop = (...path) => rmSync(join(source, ...path), { recursive: true, force: true });

for (const f of readdirSync(join(source, "src/locales"))) if (/\.json$/.test(f) && f !== "en.json") drop("src/locales", f);
// Many coats of arms may only be used non-commercially.
drop("src/assets/icons/charges");
for (const path of ["images/textures", "images/preview.png", "heightmaps", "sw.js", "manifest.webmanifest", "dropbox.html"]) drop("public", path);

execFileSync("npx", ["vite", "build", "--mode", "electron"], { cwd: source, stdio: "inherit" });
rmSync(out, { recursive: true, force: true });
cpSync(join(source, "dist-electron/renderer"), out, { recursive: true });
cpSync(join(source, "LICENSE"), join(out, "LICENSE"));
cpSync(join(here, "azgaar-frame.js"), join(out, "frame.js"));

// GitHub Pages doesn't publish files whose names start with an underscore.
const files = readdirSync(out).filter((f) => /\.(js|css|html)$/.test(f));
for (const f of files.filter((f) => f.startsWith("_"))) {
  for (const other of files) {
    const path = join(out, other), text = readFileSync(path, "utf8");
    if (text.includes(f)) writeFileSync(path, text.replaceAll(f, f.replace(/^_+/, "")));
  }
  renameSync(join(out, f), join(out, f.replace(/^_+/, "")));
}

const policy = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; form-action 'none'";
const page = join(out, "index.html"), html = readFileSync(page, "utf8");
if (/googletagmanager|gtag/.test(html)) throw new Error("The page still has visitor tracking.");
writeFileSync(page, html
  .replace(/<head>/, `<head>\n    <meta http-equiv="Content-Security-Policy" content="${policy}">\n    <script src="frame.js"></script>`)
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta (property|name)="(og|twitter):[^>]*>/g, ""));

const size = (dir) => readdirSync(dir, { withFileTypes: true }).reduce((s, f) => s + (f.isDirectory() ? size(join(dir, f.name)) : statSync(join(dir, f.name)).size), 0);
console.log(`azgaar/: ${(size(out) / 1e6).toFixed(1)} MB`);
