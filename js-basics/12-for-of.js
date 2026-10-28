const emails = ["a@test.com", "b@test.com", "wrong-email", "","ctest.com"];
let failed = 0;

for (const email of emails) {
  if (email.length === 0) {
    console.log(`"${email}": FAIL (empty)`);
    failed = failed + 1;
  } else if (email.includes("@")) {
    console.log(`"${email}": PASS`);
  } else {
    console.log(`"${email}": FAIL (no @)`);
    failed = failed + 1;
  }
}

console.log(`Total: ${emails.length}, failed: ${failed}`);