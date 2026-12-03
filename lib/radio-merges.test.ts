import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatMergedOn, mergesFromCommits } from "./radio-merges.ts";

describe("mergesFromCommits", () => {
  it("keeps pull requests merged into main, in order", () => {
    const merges = mergesFromCommits([
      commit(
        "Merge pull request #38 from PanamaDonne/cursor/pan-294\n\nPAN-294: Local Piper or Kokoro speech",
        "2026-12-03T12:43:18Z",
      ),
      commit("Merge branch 'main' into cursor/vera-lazek-on-push", "2026-12-03T06:49:35Z"),
      commit("Merge pull request #37 from PanamaDonne/feature/env\n\nFeature/env", "2026-12-03T12:28:39Z"),
      commit("feat: something else", "2026-12-03T01:00:00Z"),
    ]);

    assert.deepEqual(
      merges.map((merge) => merge.number),
      [38, 37],
    );
    assert.equal(merges[0]?.title, "PAN-294: Local Piper or Kokoro speech");
    assert.equal(merges[0]?.href, "https://github.com/PanamaDonne/radio-days/pull/38");
    assert.equal(merges[0]?.mergedOn, "3 Dec");
  });

  it("uses the subject when a merge has no title line", () => {
    const merges = mergesFromCommits([
      commit("Merge pull request #2 from PanamaDonne/fix", "2026-01-02T00:30:00Z"),
    ]);

    assert.equal(merges[0]?.title, "Merge pull request #2 from PanamaDonne/fix");
    assert.equal(merges[0]?.mergedOn, "2 Jan");
  });

  it("returns nothing for a payload that is not a commit list", () => {
    assert.deepEqual(mergesFromCommits({ message: "nope" }), []);
  });
});

describe("formatMergedOn", () => {
  it("uses the Stockholm date", () => {
    assert.equal(formatMergedOn("2026-12-03T23:30:00Z"), "4 Dec");
    assert.equal(formatMergedOn("not-a-date"), "");
  });
});

function commit(message: string, date: string) {
  return { commit: { message, committer: { date } } };
}
