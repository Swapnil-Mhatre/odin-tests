import { analyseArray } from "../functions/analyseArray.js";

test("should return an object which contains avg, min, max, lenght of the passed argument array", () => {
  expect(analyseArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
  expect(analyseArray([5, 7, 3, 4, 9, 2, 6, 4])).toEqual({
    average: 5,
    min: 2,
    max: 9,
    length: 8,
  });
});
