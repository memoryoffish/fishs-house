import { describe, it, expect } from "vitest";
import { greet } from "@/lib/utils";

describe("greet", () => {
  it("returns a greeting with the name", () => {
    expect(greet("world")).toBe("Hello, world!");
  });

  it("handles empty string", () => {
    expect(greet("")).toBe("Hello, !");
  });
});
