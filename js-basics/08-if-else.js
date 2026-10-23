const expectedTitle = "Dashboard";
const actualTitle = "Dashboard";

if (actualTitle === expectedTitle) {
  console.log("PASS: title is correct");
} else {
  console.log(`FAIL: expected ${expectedTitle}, got ${actualTitle}`);
}

const age = 14;

if (age >= 18) {
  console.log("Adult");
} else if (age >= 14) {
  console.log("Teen");
} else {
  console.log("Child");
}