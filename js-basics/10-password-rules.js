const email = "oksana@test.com";
const password = "11111111";
const commonPasswords = ["123456", "qwerty", "password", "11111111", "admin"];

if (password.length === 0) {
  console.log('FAIL: password is empty');
} else if (password.length > 20) {
  console.log(`FAIL: too long (${password.length}), max 20`);
} else if (password.length < 8) {
  console.log(`FAIL: too short (${password.length}), min 8`);
} else if (password === email) {
  console.log('FAIL: password equals email');
} else if (commonPasswords.includes(password)) {
  console.log('FAIL: password is too common');
} else {
  console.log('PASS: password is valid');
}