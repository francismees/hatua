// Full-resolution status screenshots for docs/BUILD_STATUS.md
// Captures every web dashboard route + drives both Expo-web mobile apps through their flows.
import puppeteer from "puppeteer";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs", "status");
["web", "parent", "teacher"].forEach((d) => mkdirSync(join(OUT, d), { recursive: true }));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });

// ─── Web dashboard routes (real URLs) ───────────────────────────────────────
const WEB = [
  ["landing", "/"],
  ["director-overview", "/director"],
  ["director-classes", "/director/classes"],
  ["director-teachers", "/director/teachers"],
  ["director-teachers-invite", "/director/teachers/invite"],
  ["director-families", "/director/families"],
  ["director-families-add", "/director/families/add-child"],
  ["director-safeguarding", "/director/safeguarding"],
  ["director-communications", "/director/communications"],
  ["director-reports", "/director/reports"],
  ["director-settings", "/director/settings"],
  ["teacher-today", "/teacher"],
  ["teacher-lesson-plans", "/teacher/lesson-plans"],
  ["teacher-class", "/teacher/class"],
  ["teacher-inbox", "/teacher/inbox"],
  ["teacher-content", "/teacher/content"],
  ["teacher-reports", "/teacher/reports"],
  ["internal-overview", "/internal"],
  ["internal-billing", "/internal/billing"],
  ["internal-families", "/internal/families"],
  ["internal-support", "/internal/support"],
  ["internal-audit", "/internal/audit"],
  ["internal-settings", "/internal/settings"]
];

{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  for (const [name, path] of WEB) {
    try {
      await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle0", timeout: 30000 });
      await wait(600);
      await page.screenshot({ path: join(OUT, "web", `${name}.png`), fullPage: true });
      console.log("web ✓", name);
    } catch (e) {
      console.log("web ✗", name, e.message);
    }
  }
  await page.close();
}

// ─── Mobile helpers (Expo web / react-native-web) ────────────────────────────
async function tap(page, label) {
  return page.evaluate((text) => {
    const els = [...document.querySelectorAll("div,span,a")].filter(
      (e) => e.innerText && e.innerText.trim() === text
    );
    // smallest matching node (fewest descendants) to avoid clicking a container
    els.sort((a, b) => a.querySelectorAll("*").length - b.querySelectorAll("*").length);
    const el = els[0];
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, pointerId: 1, isPrimary: true, pointerType: "mouse", button: 0, buttons: 1 };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new PointerEvent("pointerup", { ...o, buttons: 0 }));
    el.dispatchEvent(new MouseEvent("click", o));
    return true;
  }, label);
}
async function tapAria(page, label) {
  return page.evaluate((l) => {
    const el = document.querySelector(`[aria-label="${l}"]`);
    if (!el) return false;
    el.click();
    return true;
  }, label);
}
async function shot(page, dir, name) {
  await wait(650);
  await page.screenshot({ path: join(OUT, dir, `${name}.png`) });
  console.log(dir, "✓", name);
}

// ─── Parent app (8081) ───────────────────────────────────────────────────────
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto("http://localhost:8081/", { waitUntil: "networkidle0", timeout: 45000 });
  await wait(2500);
  // Onboarding (linear)
  await shot(page, "parent", "01-welcome");
  await tap(page, "Continue to Login"); await shot(page, "parent", "02-login");
  await tap(page, "Send code"); await shot(page, "parent", "03-otp");
  await tap(page, "Verify"); await shot(page, "parent", "04-confirm-child");
  await tap(page, "Confirm 2 children"); await shot(page, "parent", "05-notifications");
  await tap(page, "Complete setup"); await shot(page, "parent", "06-trial");
  await tap(page, "Set up mobile money"); await shot(page, "parent", "07-mobile-money");
  await tap(page, "Continue"); await shot(page, "parent", "08-complete");
  await tap(page, "Take me to Leo's day"); await wait(400);
  await shot(page, "parent", "10-feed-loaded");
  // Story viewer
  await tap(page, "View Story"); await shot(page, "parent", "11-story-view");
  await tapAria(page, "Close story"); await wait(400);
  // Growth
  await tap(page, "Growth"); await shot(page, "parent", "12-growth-overview");
  await tap(page, "First Letter Tracing"); await shot(page, "parent", "13-milestone-detail");
  await tapAria(page, "Back"); await wait(300);
  // Inbox
  await tap(page, "Inbox"); await shot(page, "parent", "14-inbox-home");
  await tap(page, "Ms. Sarah"); await shot(page, "parent", "15-message-thread");
  await tapAria(page, "Back"); await wait(300);
  // School
  await tap(page, "School"); await shot(page, "parent", "16-school-hub");
  await tap(page, "Family & Permissions"); await shot(page, "parent", "17-family-privacy");
  await tapAria(page, "Back"); await wait(300);
  await tap(page, "Pickup Auth."); await shot(page, "parent", "18-pickup-auth");
  // Child switcher
  await tap(page, "Feed"); await wait(300);
  await tapAria(page, "Switch child, currently Leo"); await shot(page, "parent", "19-child-switcher");
  await tap(page, "Maya Mwangi"); await wait(400); await shot(page, "parent", "20-feed-maya");
  await page.close();
}

// ─── Teacher app (8082) ──────────────────────────────────────────────────────
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto("http://localhost:8082/", { waitUntil: "networkidle0", timeout: 45000 });
  await wait(2500);
  await shot(page, "teacher", "01-today");
  await tap(page, "Capture this moment"); await shot(page, "teacher", "02-capture");
  await tap(page, "Class"); await shot(page, "teacher", "03-class");
  await tap(page, "Inbox"); await shot(page, "teacher", "04-inbox");
  await tap(page, "Sarah Mwangi"); await shot(page, "teacher", "05-inbox-thread");
  await tap(page, "Today"); await wait(300);
  await tap(page, "Queue"); await shot(page, "teacher", "06-queue");
  await page.close();
}

await browser.close();
console.log("DONE");
