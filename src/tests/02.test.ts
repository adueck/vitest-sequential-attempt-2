import { test, expect } from "vitest";
import { log } from "./setup";

test.sequential("4-1=3", async () => {
  log.content = log.content + " bar";
  console.log({ logAt2: log });
  console.log("running test 2");
  expect(4 - 1).toBe(3);
});
