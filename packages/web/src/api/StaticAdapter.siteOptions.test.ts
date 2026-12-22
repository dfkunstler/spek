import { test } from "node:test";
import assert from "node:assert/strict";
import { StaticAdapter } from "./StaticAdapter.js";

function adapterOf(data: Record<string, unknown>): StaticAdapter {
  (globalThis as unknown as Record<string, unknown>).window = { __DEMO_DATA__: data };
  return new StaticAdapter();
}

test("a payload without site options changes nothing on the page", () => {
  assert.deepEqual(adapterOf({}).siteOptions(), { banner: null, project: null, linkBase: null });
});

test("the project name, the banner and the link base come from the payload", () => {
  const options = adapterOf({
    banner: "Unreleased",
    project: "cairn-proofs/oscal-bindings-specs",
    linkBase: "https://example.test/blob/main/",
  }).siteOptions();
  assert.deepEqual(options, {
    banner: "Unreleased",
    project: "cairn-proofs/oscal-bindings-specs",
    linkBase: "https://example.test/blob/main/",
  });
});
