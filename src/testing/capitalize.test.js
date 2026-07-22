import { capitalize } from "../functions/capitalize.js";

test("should return a first Letter as Capital letter", () => {
  expect(capitalize("swapnil")).toBe("Swapnil");
  expect(capitalize("s")).toBe("S");
  expect(capitalize("")).toBe("");
  expect(capitalize("caliFornIa")).toBe("California")
});
