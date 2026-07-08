// Render docs/BUILD_STATUS.md -> a print-styled PDF with embedded screenshots.
import { marked } from "marked";
import puppeteer from "puppeteer";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = join(ROOT, "docs");

const md = readFileSync(join(DOCS, "BUILD_STATUS.md"), "utf8");
const body = marked.parse(md);

const css = `
  @page { size: A4; margin: 16mm 14mm; }
  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #14233d; font-size: 10.5px; line-height: 1.5;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  h1 { font-size: 23px; letter-spacing: -0.02em; margin: 0 0 6px; color: #15294f; }
  h2 { font-size: 16px; margin: 22px 0 6px; padding-bottom: 6px;
       border-bottom: 2px solid #3b93b0; color: #15294f; break-after: avoid; }
  h3 { font-size: 12.5px; margin: 16px 0 4px; color: #1e3c72; break-after: avoid; }
  h4 { font-size: 11.5px; margin: 12px 0 3px; color: #2a4e8c; break-after: avoid; }
  p { margin: 0 0 8px; }
  a { color: #2d7691; text-decoration: none; }
  strong { color: #14233d; }
  blockquote { margin: 8px 0; padding: 8px 12px; background: #eff7f9;
               border-left: 3px solid #3b93b0; border-radius: 4px; color: #4a5c78; }
  code { background: #f2f5fa; padding: 1px 4px; border-radius: 3px; font-size: 9.5px; }
  pre { background: #f2f5fa; padding: 10px 12px; border-radius: 6px; overflow: hidden;
        font-size: 9px; line-height: 1.4; break-inside: avoid; }
  pre code { background: none; padding: 0; }
  ul, ol { margin: 0 0 8px; padding-left: 18px; }
  li { margin: 2px 0; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 9.5px; break-inside: avoid; }
  th, td { border: 1px solid #d9e4ea; padding: 5px 8px; text-align: left; vertical-align: top; }
  th { background: #eef5f8; font-weight: 600; color: #15294f; }
  /* image tables (mobile screenshot grids) */
  table img { width: 100%; margin: 0; border-radius: 6px; border: 1px solid #e3e9f1; }
  /* standalone screenshots */
  p > img { max-width: 100%; border: 1px solid #d9e4ea; border-radius: 8px;
            box-shadow: 0 2px 8px rgba(20,35,61,.08); margin: 4px 0; }
  p:has(img) { break-inside: avoid; }
  figure, img { break-inside: avoid; }
  hr { border: none; border-top: 1px solid #d9e4ea; margin: 18px 0; }
`;

const html = `<!doctype html><html><head><meta charset="utf-8">
<base href="file://${DOCS}/">
<style>${css}</style></head><body>${body}</body></html>`;

const htmlPath = join(DOCS, "_status-print.html");
writeFileSync(htmlPath, html);

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.goto("file://" + htmlPath, { waitUntil: "networkidle0", timeout: 60000 });
await page.pdf({
  path: join(DOCS, "Hatua-Build-Status.pdf"),
  format: "A4",
  printBackground: true,
  margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" },
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate:
    '<div style="width:100%;font-size:8px;color:#8aa0c4;padding:0 14mm;display:flex;justify-content:space-between;"><span>Hatua — Master Build Status</span><span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
});
await browser.close();
console.log("DONE");
