const users = [
    // 1. Валідний користувач
    { firstName: "Oksana", email: "oksana@test.com", password: "Bogdan!2", age: 42, acceptedTerms: true },

    // 2. Порожнє ім'я
    { firstName: "", email: "ivan@test.com", password: "password123", age: 25, acceptedTerms: true },

    // 3. Некоректний email
    { firstName: "Ivan", email: "ivantest.com", password: "password123", age: 25, acceptedTerms: true },

    // 4. Короткий пароль
    { firstName: "Olena", email: "olena@test.com", password: "1234567", age: 25, acceptedTerms: true },

    // 5. Вік менше 18
    { firstName: "Petro", email: "petro@test.com", password: "password123", age: 17, acceptedTerms: true },

    // 6. Умови не прийняті
    { firstName: "Anna", email: "anna@test.com", password: "password123", age: 25, acceptedTerms: false },

    // 7. Відсутнє поле acceptedTerms
    { firstName: "Maria", email: "maria@test.com", password: "password123", age: 25 }
];

let passed = 0;
let failed = 0;

for (const user of users) {
    if (user.firstName === "") {
        console.log(`"${user.firstName}": FAIL: first name is required`);
        failed = failed + 1;
    } else if (user.email.includes("@") === false) {
        console.log(`"${user.firstName}": FAIL: email must contain @`);
        failed = failed + 1;
    } else if (user.password.length < 8) {
        console.log(`"${user.firstName}": FAIL: password must be at least 8 characters long`);
        failed = failed + 1;
    } else if (user.age < 18) {
        console.log(`"${user.firstName}": FAIL: user must be at least 18 years old`);
        failed = failed + 1;
    } else if (user.acceptedTerms !== true) {
        console.log(`"${user.firstName}": FAIL: user must accept terms and conditions`);
        failed = failed + 1;
    } else {
        console.log(`"${user.firstName}": PASS: user can register`);
        passed = passed + 1;
    }
}

console.log(`Total: ${users.length}, failed: ${failed}, passed: ${passed}`);
