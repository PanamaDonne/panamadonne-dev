import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ENGAGEMENT_IDS,
  composeInquiry,
  engagementHint,
  engagementLabel,
  validateInquiry,
  type Inquiry,
} from "./inquiry.ts";

const valid: Inquiry = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  engagement: "build",
  timing: "",
  message: "We have a React Native app that needs a release in February.",
};

describe("validateInquiry", () => {
  it("asks for the fields a reply needs", () => {
    const errors = validateInquiry({
      name: "  ",
      email: "",
      company: "",
      engagement: "",
      timing: "",
      message: "   ",
    });

    assert.equal(errors.name, "Add your name.");
    assert.equal(errors.email, "Add an email I can reply to.");
    assert.equal(errors.engagement, "Choose a shape. Not sure yet is welcome.");
    assert.equal(errors.message, "Say what you are trying to ship.");
  });

  it("rejects an incomplete email", () => {
    const errors = validateInquiry({ ...valid, email: "ada@" });
    assert.equal(errors.email, "That email looks incomplete.");
  });

  it("rejects a note that will not fit in an email", () => {
    const errors = validateInquiry({ ...valid, message: "a".repeat(4001) });
    assert.match(errors.message ?? "", /few paragraphs/);
  });

  it("accepts a complete note", () => {
    assert.deepEqual(validateInquiry(valid), {});
  });
});

describe("composeInquiry", () => {
  it("returns null until the note is valid", () => {
    assert.equal(composeInquiry({ ...valid, name: "" }, "dev@example.com"), null);
  });

  it("omits blank optional lines and addresses the mailbox", () => {
    const composed = composeInquiry(valid, "dev@example.com");
    assert.ok(composed);
    assert.equal(composed.subject, "January 2027 — Build — Ada Lovelace");
    assert.equal(composed.body.includes("Company:"), false);
    assert.equal(composed.body.includes("Timing:"), false);
    assert.match(composed.body, /Shape: Build/);
    assert.match(composed.body, /React Native app/);
    assert.equal(
      composed.href.startsWith("mailto:dev@example.com?subject="),
      true,
    );
    assert.match(composed.href, /body=/);
    assert.equal(composed.href.includes("%0A"), true);
  });

  it("keeps company and timing when they are filled in", () => {
    const composed = composeInquiry(
      {
        ...valid,
        company: "Northwind",
        timing: "February",
        engagement: "rescue",
      },
      "dev@example.com",
    );
    assert.ok(composed);
    assert.match(composed.body, /Company: Northwind/);
    assert.match(composed.body, /Timing: February/);
    assert.match(composed.subject, /Rescue/);
  });
});

describe("engagement copy", () => {
  it("has a label and a hint for every shape", () => {
    for (const id of ENGAGEMENT_IDS) {
      assert.ok(engagementLabel(id).length > 0);
      assert.ok(engagementHint(id).length > 0);
    }
  });
});
