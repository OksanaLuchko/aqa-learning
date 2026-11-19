function printSeparator() {
  console.log("----------");
}

function checkPassword(password) {
  if (password.length < 10) {
    console.log(`"${password}": FAIL: too short (${password.length}), min 10`);
  } else {
    console.log(`"${password}": PASS`);
  }
}

printSeparator();
checkPassword("1234567");
checkPassword("12345678");
printSeparator();

const passwords = ["qwerty", "Bogdan!2", "short"];

for (const password of passwords) {
  checkPassword(password);
}
printSeparator();