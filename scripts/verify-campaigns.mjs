import assert from "node:assert/strict";
import {
  calculateCampaignPrice,
  validateCampaignPayload,
  isLocationEligible,
} from "../lib/campaign-utils.js";

// 1. Discount calculations
{
  const pct = calculateCampaignPrice(1400, "percentage", 15);
  assert.equal(pct.originalPrice, 1400);
  assert.equal(pct.discountedPrice, 1190);
  assert.equal(pct.savings, 210);
  assert.equal(pct.discountLabel, "15% OFF");

  const fixed = calculateCampaignPrice(1400, "fixed", 300);
  assert.equal(fixed.discountedPrice, 1100);
  assert.equal(fixed.savings, 300);

  const clamped = calculateCampaignPrice(200, "fixed", 500);
  assert.equal(clamped.discountedPrice, 0);
  assert.equal(clamped.savings, 200);

  const none = calculateCampaignPrice(1400, "none", 50);
  assert.equal(none.discountedPrice, 1400);
  assert.equal(none.savings, 0);
}

// 2. Payload validation (dates, percentage bounds, required title)
{
  const missingTitle = validateCampaignPayload({
    title: "   ",
    startDate: "2026-12-01T00:00:00Z",
    endDate: "2026-12-05T00:00:00Z",
  });
  assert.ok(missingTitle.error);

  const badDates = validateCampaignPayload({
    title: "Eid Offer",
    startDate: "2026-12-10T00:00:00Z",
    endDate: "2026-12-05T00:00:00Z",
  });
  assert.ok(badDates.error);

  const badPct = validateCampaignPayload({
    title: "Eid Offer",
    discountType: "percentage",
    discountValue: 99,
    startDate: "2026-12-01T00:00:00Z",
    endDate: "2026-12-05T00:00:00Z",
  });
  assert.ok(badPct.error);

  const valid = validateCampaignPayload({
    title: "Eid Special Barfi",
    template: "festive-special",
    displayLocation: "both",
    discountType: "percentage",
    discountValue: 20,
    startDate: "2026-12-01T00:00:00Z",
    endDate: "2026-12-05T00:00:00Z",
    productIds: [1, "2", 1],
  });
  assert.ok(valid.value);
  assert.deepEqual(valid.value.productIds, [1, 2]);
  assert.equal(valid.value.displayDelaySeconds, 6);
  assert.equal(valid.value.frequencyHours, 24);
}

// 3. Location targeting
{
  assert.equal(isLocationEligible({ targetZones: ["ALL"], targetCities: [] }, "ZONE_1", "Gujranwala"), true);
  assert.equal(isLocationEligible({ targetZones: ["ZONE_1"], targetCities: [] }, "ZONE_1", "Gujranwala"), true);
  assert.equal(isLocationEligible({ targetZones: ["ZONE_1"], targetCities: [] }, "ZONE_2", "Lahore"), false);
  assert.equal(isLocationEligible({ targetZones: ["ALL"], targetCities: ["Lahore"] }, "ZONE_2", "Lahore"), true);
  assert.equal(isLocationEligible({ targetZones: ["ALL"], targetCities: ["Lahore"] }, "ZONE_1", "Gujranwala"), false);
}

console.log("✅ All campaign service verification tests passed!");
