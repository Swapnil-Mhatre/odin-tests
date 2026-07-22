import { reverseString } from "../functions/reverseString.js";

test("should returns reverse word", () => {
  expect(reverseString("swapnil")).toBe("linpaws");
  expect(reverseString("this is a straight string")).toBe(
    "gnirts thgiarts a si siht",
  );
  expect(reverseString("")).toBe("");
});
