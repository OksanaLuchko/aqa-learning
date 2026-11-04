const emails = ["oksana@test.com", "admin@test.com", "", "testgmail.com", "OKSANA@test.com", "@gmail.com", "test@", "test@gmail", 
   "test@@gmail.com", "test@tempmail.com", "qa@mailinator.com", "test..user@gmail.com", "test user@gmail.com", "test@gmail.com", "test.user@gmail.com", "test+qa@gmail.com",
    "TEST@gmail.com", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@test.com", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@test.com"];
const registeredEmails = ["oksana@test.com", "admin@test.com"];
const commonEmails = ["tempmail", "mailinator"];
let failed = 0;
let passed = 0;

for (const email of emails) {
    if (email.length === 0) {
        console.log(`"${email}": FAIL: email is empty`);
        failed = failed + 1;
    } else if (registeredEmails.includes(email.toLowerCase())) { 
        console.log(`"${email}": FAIL: email is already registered`);
        failed = failed + 1;
    } else if (email.includes("@") === false) {
  console.log(`"${email}": FAIL: email must contain @`);
        failed = failed + 1;
    } else if (email.includes("@@")) {
  console.log(`"${email}": FAIL: email must not contain @@`);
  failed = failed + 1;
    } else if (email.includes(".") === false) {
        console.log(`"${email}": FAIL: email must contain a dot`);
        failed = failed + 1;
    } else if (email.length > 50)  {
        console.log(`"${email}": FAIL: ${email} is ${email.length} characters and is too long`);
        failed = failed + 1;
    } else if (email.includes("tempmail")) {
        console.log(`"${email}": FAIL: email is a common disposable email`);
        failed = failed + 1;
    } else if (email.includes("mailinator")) {
        console.log(`"${email}": FAIL: email is a common disposable email`);
        failed = failed + 1;
    }  else {
        console.log(`"${email}": PASS: email is valid`);
        passed = passed + 1;
    }
}

console.log(`Total: ${emails.length}, failed: ${failed}`);
console.log(`Total: ${emails.length}, passed: ${passed}`);