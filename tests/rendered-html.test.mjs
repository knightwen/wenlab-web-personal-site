import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

const require = createRequire(import.meta.url);

test("production server renders all portfolio routes in both languages", { timeout: 60000 }, async (t) => {
  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", "0"], {
    env: { ...process.env, NO_COLOR: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let log = "";
  for (const stream of [server.stdout, server.stderr]) stream.on("data", chunk => { log += chunk; });
  t.after(async () => {
    if (server.exitCode === null && server.signalCode === null) {
      const exited = once(server, "exit");
      server.kill();
      await exited;
    }
  });
  for (let i = 0; i < 150 && !log.includes("Ready") && server.exitCode === null; i++) await delay(100);
  const origin = log.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(origin, log);
  const routes = [
    ["/", "我擅长有限元仿真", "I specialise in FEA"],
    ["/projects/finite-elements", "MIDAS Civil 桥梁模型", "MIDAS Civil Bridge Models"],
    ["/projects/structural-dynamics", "多自由度系统响应分析", "Multi-degree-of-freedom System Response"],
    ["/projects/management", "工程项目工作流工具", "Engineering Project Workflow Tools"],
    ["/projects/inspection", "结构巡检建模与缺陷标注", "Structural Inspection Modelling and Defect Mapping"],
  ];
  for (const [path, zh, en] of routes) {
    for (const [query, text] of [["", zh], ["?lang=en", en]]) {
      const response = await fetch(origin + path + query);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.ok(html.includes(text), path + query);
      if (path === "/") {
        for (const section of ["home", "work", "about", "resume", "contact"]) assert.ok(html.includes('id="' + section + '"'));
        assert.match(html, /og\.png/);
      }
      if (path === "/projects/finite-elements") {
        assert.match(html, /id="midas-civil"[\s\S]*?\/models\/midas\/nujiang-bridge-completed\.glb[\s\S]*?\/models\/midas\/nujiang-bridge-max-cantilever\.glb[\s\S]*?<\/section>/);
        assert.doesNotMatch(html, /nujiang-bridge-arch-closure\.glb/);
        assert.match(html, /aria-labelledby="spacegass-title"[\s\S]*?\/models\/spacegass\/steel-frame-and-hopper\.glb[\s\S]*?<\/section>/);
      }
    }
  }
  for (const asset of ["/favicon.svg", "/og.png"]) assert.equal((await fetch(origin + asset)).status, 200);
  for (const asset of [
    "/models/midas/nujiang-bridge-completed.glb",
    "/models/midas/nujiang-bridge-max-cantilever.glb",
    "/models/spacegass/steel-frame-and-hopper.glb",
    "/models/spacegass/steel-frame-structure.glb",
    "/models/spacegass/transfer-chute.glb",
  ]) {
    const response = await fetch(origin + asset);
    assert.equal(response.status, 200, asset);
    const model = Buffer.from(await response.arrayBuffer());
    assert.equal(model.toString("ascii", 0, 4), "glTF", asset);
    assert.equal(model.readUInt32LE(8), model.length, asset);
  }
});
