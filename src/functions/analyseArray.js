export function analyseArray(arr) {
  let sum = 0;
  let n = arr.length;
  const arrayProp = {
    average: 0,
    min: Infinity,
    max: 0,
    length: n,
  };

  for (let i = 0; i < n; i++) {
    sum += arr[i];
    if (arr[i] < arrayProp.min) arrayProp.min = arr[i];
    if (arr[i] > arrayProp.max) arrayProp.max = arr[i];
  }

  arrayProp.average = sum / n;

  return arrayProp;
}
