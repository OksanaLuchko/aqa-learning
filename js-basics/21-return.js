function showSum(a, b) {
  console.log(a + b);
}

function getSum(a, b) {
  return a + b;
}

const x = showSum(2, 3);
const y = getSum(2, 3);
console.log("x:", x);
console.log("y:", y);

function checkPassword(password) {
  if (password.length < 8) {
    console.log(`"${password}": FAIL: too short`);
    return false;
  }
  console.log(`"${password}": PASS`);
  return true;
}

const passwords = ["qwerty", "Bogdan!2", "12345678", "short"];
let passed = 0;
let failed = 0;

for (const password of passwords) {
  if (checkPassword(password)) {
    passed = passed + 1;
  } else {
    failed = failed + 1;
  }
}

console.log(`Total: ${passwords.length}, passed: ${passed}, failed: ${failed}`);
console.log(checkPassword("abc"));