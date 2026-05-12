import { describe, it, expect } from "vitest";
import { greet } from "../src/greet";

describe("greet", () => {
  it("greets a named user", () => {
    expect(greet("World")).toBe("Hello, World!");
  });

  it("returns 'Hello, !' for an empty string without validation", () => {
    expect(greet("")).toBe("Hello, !");
  });
});
