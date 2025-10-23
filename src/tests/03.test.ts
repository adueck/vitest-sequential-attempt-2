import { expect, test } from "vitest"; // Or your preferred test runner
import { log } from "./setup";

test.sequential("2*3=6", async () => {
  log.content = log.content + " baz";
  console.log({ logAt3: log });
  console.log("running test 3");
  expect(2 * 4).toBe(8);
});
