import test from "node:test";
import assert from "node:assert/strict";
import { enquirySchema } from "../src/lib/enquiry.ts";
import { serviceChoices, enquiryCategory, prepareEnquiry } from "../src/lib/service-choices.ts";

test("each public service retains the exact request within the existing intake format", () => {
  for (const { value } of serviceChoices) {
    const details = "Our customers need a way to check their orders.";
    const data = enquirySchema.parse({
      name: "Test User",
      email: "test@example.com",
      website: "",
      service: enquiryCategory(value),
      details,
    });
    const payload = prepareEnquiry(data, value);
    assert.deepEqual(enquirySchema.parse(payload), payload);
    assert.ok(payload.details.endsWith(details));
    assert.ok(payload.service === value || payload.details.startsWith(value + "\n\n"));
  }
});
