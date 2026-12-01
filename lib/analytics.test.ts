/** Which links count as booking / WhatsApp / email clicks. Run: `npm test`. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { linkEvent } from "./analytics.ts";

test("classifies contact links", () => {
  assert.equal(linkEvent("mailto:jaydhakan11@gmail.com"), "email_click");
  assert.equal(linkEvent("https://wa.me/916352463411?text=Hi"), "whatsapp_click");
  assert.equal(linkEvent("https://calendly.com/jaydhakan11/30min"), "booking_click");
});

test("ignores everything else", () => {
  for (const href of ["/contact", "#book", "https://www.linkedin.com/in/jay-dhakan/", "https://evil.example/wa.me/x", "https://notcalendly.com/x"]) {
    assert.equal(linkEvent(href), null, href);
  }
});
