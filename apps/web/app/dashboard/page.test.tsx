import { describe, expect, it } from "vitest";
import { databaseEntities } from "@jobpilot/database";

describe("dashboard data", () => {
  it("lists the milestone one entities", () => {
    expect(databaseEntities).toHaveLength(4);
  });
});
