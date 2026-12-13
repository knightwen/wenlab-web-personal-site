import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { before, after, test } from "node:test";

let child;
let base;
let output = "";

before(async () => {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  await new Promise((resolve) => socket.close(resolve));

  base = `http://127.0.0.1:${port}`;
  child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    env: { ...process.env, SITE_URL: base, NEXT_PUBLIC_SANITY_PROJECT_ID: "", SANITY_API_READ_TOKEN: "" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (chunk) => { output += chunk; });
  child.stderr.on("data", (chunk) => { output += chunk; });
  for (let attempt = 0; attempt < 80; attempt++) {
    if (child.exitCode !== null) break;
    try { if ((await fetch(base + "/en")).ok) return; } catch { /* Server is starting. */ }
    await delay(250);
  }
  assert.fail(`Next.js failed to start:\n${output}`);
}, { timeout: 30_000 });

after(async () => {
  if (child?.exitCode === null && child.signalCode === null) {
    const exit = once(child, "exit");
    child.kill();
    await exit;
  }
});

const request = (path, options) => fetch(base + path, options);

async function html(path) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("root defaults to English and honors stored and explicit language choices", async () => {
  for (const [path, cookie, expected] of [
    ["/", "", "/en"],
    ["/", "portfolio_locale=zh", "/zh"],
    ["/?lang=en", "portfolio_locale=zh", "/en"],
    ["/", "portfolio_locale=invalid", "/en"],
  ]) {
    const response = await request(path, { redirect: "manual", headers: { cookie } });
    assert.equal(response.status, 307);
    assert.equal(new URL(response.headers.get("location"), base).pathname, expected);
    assert.match(response.headers.get("cache-control") ?? "", /no-store/);
  }
});

test("both homepages render on the server with anchors, logo and language metadata", async () => {
  for (const [locale, language, heading] of [
    ["en", "en", /I use computation, simulation and software/],
    ["zh", "zh-CN", /我用计算、仿真与软件/],
  ]) {
    const page = await html("/" + locale);
    assert.match(page, new RegExp(`<html lang="${language}"`));
    assert.match(page, heading);
    assert.match(page, /Wen Zhou/);
    assert.match(page, /\/brand\/wenlab-icon-small\.svg/);
    assert.match(page, /og\.png/);
    for (const id of ["home", "work", "about", "resume", "contact"]) {
      assert.ok(page.includes(`id="${id}"`), `Missing section ${id}`);
    }
  }
  assert.equal((await request("/brand/wenlab-icon-small.svg")).status, 200);
});

test("career selection is distinct and links back to the same profile from its case", async () => {
  const full = await html("/en/full");
  const careers = await html("/en/careers");
  const visibleCards = (page) => [...page.matchAll(/<article class="project-card/g)].length;
  assert.equal(visibleCards(full), 7);
  assert.equal(visibleCards(careers), 3);
  assert.match(careers, /\/zh\/careers/);
  assert.match(careers, /\/en\/projects\/nujiang-bridge\?view=careers/);
  assert.doesNotMatch(careers, /id="exploration"/);
  const casePage = await html("/en/projects/nujiang-bridge?view=careers");
  assert.match(casePage, /href="\/en\/careers#work"/);
  assert.match(casePage, /href="\/zh\/projects\/nujiang-bridge\?view=careers"/);
});

test("the bridge case exposes three stages without starting GLB downloads", async () => {
  const page = await html("/en/projects/nujiang-bridge");
  for (const label of ["Maximum cantilever", "Arch closure", "Completed bridge", "Load 3D model"]) {
    assert.ok(page.includes(label), label);
  }
  assert.doesNotMatch(page, /<canvas/);
  assert.match(page, /nujiang-bridge-max-cantilever\.webp/);
  const model = await request("/models/nujiang-bridge-arch-closure.glb", { headers: { Range: "bytes=0-3" } });
  assert.equal(model.status, 206);
  assert.equal(await model.text(), "glTF");
  assert.match(await html("/zh/projects/nujiang-bridge"), /怒江大桥/);
  assert.equal((await request("/en/projects/unknown")).status, 404);
  assert.equal((await request("/en/unknown")).status, 404);
});

test("Studio has a setup screen and drafts remain disabled without a read token", async () => {
  assert.match(await html("/studio"), /Portfolio Studio/);
  assert.equal((await request("/api/draft/enable")).status, 503);
});
