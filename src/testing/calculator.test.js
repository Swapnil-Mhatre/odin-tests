import { calculator } from "../functions/calculator";

test("should calculate", () => {
  expect(calculator().add(60, 30)).toBe(90);
  expect(calculator().subtract(60, 30)).toBe(30);
  expect(calculator().multiply(60, 30)).toBe(1800);
  expect(calculator().divide(60, 30)).toBe(2);
});
