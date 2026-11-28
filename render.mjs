// Renders poster.html to entry.png (1024x1024) with the local Chrome.
// Run from this directory:  node render.mjs
// Uses puppeteer-core from the shared chrome-local install; the render is
// a local file:// load, so no proxy is needed.
import { createRequire } from "node:module";
import { statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("/home/hatch/workspace/chrome-local/package.json");
const puppeteer = require("puppeteer-core");

const dir = dirname(fileURLToPath(import.meta.url));
const chromeHome = "/home/hatch/workspace/chrome-local/chrome-home";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--enable-webgl",
    "--window-size=1024,1024",
    "--force-device-scale-factor=1",
    "--hide-scrollbars",
  ],
  defaultViewport: { width: 1024, height: 1024, deviceScaleFactor: 1 },
  env: { ...process.env, HOME: chromeHome },
});

try {
  const page = await browser.newPage();
  await page.goto("file://" + join(dir, "poster.html"), { waitUntil: "load", timeout: 30000 });
  await new Promise((resolve) => setTimeout(resolve, 500));
  const out = join(dir, "entry.png");
  await page.screenshot({ path: out, type: "png", clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  console.log("wrote " + out + " (" + statSync(out).size + " bytes)");
} finally {
  await browser.close();
}
