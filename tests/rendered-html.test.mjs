import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the birthday story shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Happy Birthday \| A luminous story<\/title>/i);
  assert.match(html, /Happy Birthday/);
  assert.match(html, /Begin the Journey/);
  assert.match(html, /A premium interactive birthday journey/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|_sites-preview/i);
});

test("includes the interactive journey content", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /A Gallery of Little Galaxies/);
  assert.match(html, /The Things That Make You\.\.\. You/);
  assert.match(html, /The Extraordinary Issue/);
  assert.match(html, /Interactive Night Sky/);
  assert.match(html, /Birthday Wish Generator/);
  assert.match(html, /Keep shining/);
});
