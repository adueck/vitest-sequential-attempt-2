import { expect, test } from "vitest"; // Or your preferred test runner
import { log } from "./state";

test.sequential("2*3=6", async () => {
  log.content = log.content + " 3️⃣ ";
  console.log({ logAt3: log });
  console.log("running test 3");
  expect(2 * 4).toBe(8);
});
