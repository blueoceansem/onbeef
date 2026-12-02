import { describe, expect, it } from "vitest";
import { readAttribution } from "@/lib/tracking";

describe("readAttribution", () => {
  it("captures the six attribution params and ignores others", () => {
    expect(readAttribution("?utm_source=fb&utm_medium=cpc&utm_campaign=c1&utm_content=a&utm_term=t&fbclid=X1&nome=Joao")).toEqual({
      utm_source: "fb", utm_medium: "cpc", utm_campaign: "c1", utm_content: "a", utm_term: "t", fbclid: "X1",
    });
  });
  it("omits missing or empty params", () => {
    expect(readAttribution("?utm_source=&utm_medium=email")).toEqual({ utm_medium: "email" });
  });
});
