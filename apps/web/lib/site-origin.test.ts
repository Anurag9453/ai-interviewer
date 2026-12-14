import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveSiteOrigin } from "./site-origin.js";

test("prefers a valid Origin header over env vars", () => {
  assert.equal(
    resolveSiteOrigin("https://app.example.com", {
      NEXT_PUBLIC_SITE_URL: "https://other.example.com",
      VERCEL_URL: "preview.vercel.app",
    }),
    "https://app.example.com",
  );
});

test("falls back to NEXT_PUBLIC_SITE_URL when Origin header is absent", () => {
  assert.equal(
    resolveSiteOrigin(null, { NEXT_PUBLIC_SITE_URL: "https://interviewer.example.com/" }),
    "https://interviewer.example.com",
  );
});

test("falls back to VERCEL_URL with https when NEXT_PUBLIC_SITE_URL is unset", () => {
  assert.equal(
    resolveSiteOrigin(null, { VERCEL_URL: "ai-interviewer-abc.vercel.app" }),
    "https://ai-interviewer-abc.vercel.app",
  );
});

test("falls back to localhost only when neither header nor env is configured", () => {
  assert.equal(resolveSiteOrigin(null, {}), "http://localhost:3000");
});

test("ignores malformed or non-http origins", () => {
  assert.equal(
    resolveSiteOrigin("javascript:alert(1)", { NEXT_PUBLIC_SITE_URL: "https://safe.example.com" }),
    "https://safe.example.com",
  );
});
