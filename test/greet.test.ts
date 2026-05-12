import { describe, expect, it } from "vitest";
import { greet } from "../src/greet";

describe("greet", () => {
  it('returns "Hello, World!" for "World"', () => {
    expect(greet("World")).toBe("Hello, World!");
  });

  it('returns "Hello, !" for an empty string (no validation)', () => {
    expect(greet("")).toBe("Hello, !");
  });

  it("preserves non-ASCII names verbatim", () => {
    expect(greet("Ève")).toBe("Hello, Ève!");
  });
});
