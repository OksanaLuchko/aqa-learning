const password = "123456789";
console.log(password.length);

if (password.length >= 8) {  
    console.log(`PASS: password length OK (${password.length})`);
}  else {
    console.log(`FAIL: password too short (${password.length}) min 8`);
}