import { test } from "node:test";
import assert from "node:assert/strict";
import { initialRepoPath } from "./RepoContext";

test("a host's fixed path is the initial path, before any recent path", () => {
  assert.equal(initialRepoPath("demo", ["/home/a"]), "demo");
  assert.equal(initialRepoPath("demo", []), "demo");
});

test("without a fixed path the most recent path starts, else none", () => {
  assert.equal(initialRepoPath(undefined, ["/home/a", "/home/b"]), "/home/a");
  assert.equal(initialRepoPath(undefined, []), "");
});
