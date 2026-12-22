import { test } from "node:test";
import assert from "node:assert/strict";
import { repoLinkUrl } from "./repoLink";

const BASE = "https://github.com/o/r/blob/main/";
const DIR = "openspec/specs/binding-surface";

test("a link that leaves openspec/ goes under the base URL", () => {
  assert.equal(
    repoLinkUrl("../../../docs/canonical-json.md", DIR, BASE),
    "https://github.com/o/r/blob/main/docs/canonical-json.md",
  );
});

test("the query and the fragment are kept, and a base without a trailing slash works", () => {
  assert.equal(
    repoLinkUrl("../../../docs/a b.md?plain=1#sec", DIR, "https://x.test/b"),
    "https://x.test/b/docs/a%20b.md?plain=1#sec",
  );
});

test("a link that stays inside openspec/ is left as written", () => {
  assert.equal(repoLinkUrl("../other/spec.md#requirement-x", DIR, BASE), null);
  assert.equal(repoLinkUrl("./notes.md", DIR, BASE), null);
});

test("a fragment, an absolute path, a scheme and an empty link are left as written", () => {
  for (const href of ["#top", "/docs/a.md", "https://example.com/a.md", "mailto:a@b.c", "", undefined]) {
    assert.equal(repoLinkUrl(href, DIR, BASE), null, String(href));
  }
});

test("a link that climbs above the repository root is left as written", () => {
  assert.equal(repoLinkUrl("../../../../../x.md", DIR, BASE), null);
});
