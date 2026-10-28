const email = "oksana@test.com";
const passwords = ["123456", "Bogdan!2", "passWORD","password", "11111111", "54321", "admin", "", "abcdefg", "abcdefghijklmnopqrst", "abcdefghijklmnopqrstu", "oksana@test.com"];
const commonPasswords = ["123456", "qwerty", "password", "11111111", "admin"];
let failed = 0;
let passed = 0;

for (const password of passwords) {
    if (password.length === 0) {
        console.log(`"${password}": FAIL: password is empty`);
        failed = failed + 1;
    } else if (password.length > 20) {
        console.log(`"${password}": FAIL: too long (${password.length}), max 20`);
        failed = failed + 1;
    } else if (password.length < 8) {
        console.log(`"${password}": FAIL: too short (${password.length}), min 8`);
        failed = failed + 1;
    } else if (password === email) {
        console.log(`"${password}": FAIL: password equals email`);
        failed = failed + 1;
    } else if (commonPasswords.includes(password)) {
        console.log(`"${password}": FAIL: password is too common`);
        failed = failed + 1;
    } else {
        console.log(`"${password}": PASS: password is valid`);
        passed = passed + 1;
    }
}

console.log(`Total: ${passwords.length}, failed: ${failed}`);
console.log(`Total: ${passwords.length}, passed: ${passed}`);