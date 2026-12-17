import { describe, expect, it } from "vitest";
import { validateLink } from "./validate";

describe("validateLink", () => {
  it("accepts a valid https link", () => {
    expect(validateLink("Mein Blog", "https://example.com")).toBeNull();
  });

  it("trims whitespace around title and url", () => {
    expect(validateLink("  Blog  ", "  https://example.com  ")).toBeNull();
  });

  it("rejects an empty or whitespace-only title", () => {
    expect(validateLink("   ", "https://example.com")).toBe(
      "Titel darf nicht leer sein.",
    );
  });

  it("allows a title of exactly 50 characters, rejects 51", () => {
    expect(validateLink("a".repeat(50), "https://example.com")).toBeNull();
    expect(validateLink("a".repeat(51), "https://example.com")).toBe(
      "Titel darf höchstens 50 Zeichen haben.",
    );
  });

  it("rejects urls longer than 2048 characters", () => {
    const longUrl = "https://example.com/" + "a".repeat(2048);
    expect(validateLink("Titel", longUrl)).toBe("URL ist zu lang.");
  });

  it("rejects a url without protocol", () => {
    expect(validateLink("Titel", "example.com")).toBe("Ungültige URL.");
  });

  it.each([
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "ftp://example.com",
  ])("rejects non-http protocol: %s", (url) => {
    expect(validateLink("Titel", url)).toBe(
      "Nur http- und https-Links sind erlaubt.",
    );
  });
});
