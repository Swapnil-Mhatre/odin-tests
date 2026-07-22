export function ceasarCipher(str, shiftNum) {
  const char = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  let cipherText = "";

  for (let i = 0; i < str.length; i++) {
    if (checksymbols(str[i])) {
      cipherText += str[i];
      continue;
    }

    let index = char.indexOf(str[i].toLowerCase()) + shiftNum;
    index = index % char.length;

    cipherText += checkUpperCase(str[i])
      ? char[index].toUpperCase()
      : char[index];
  }

  return cipherText;
}

function checkUpperCase(char) {
  if (char === char.toUpperCase()) return true;
  return false;
}

function checksymbols(char) {
  if (char.toUpperCase() === char.toLowerCase()) return true;
  return false;
}
