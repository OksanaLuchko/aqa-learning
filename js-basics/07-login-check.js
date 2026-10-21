const expectedEmail = "oksana@example.com";
const actualEmail = "oksana@example.com";
const expectedPage = "Dashboard";
const actualPage = "Dashboard";
const expectedStatusCode = 200; //очікуємо число, не текст
const actualStatusCode = "200"; // баг: "200" є текстом

console.log("Email OK:", actualEmail === expectedEmail);
console.log("Page OK:", actualPage === expectedPage);
console.log("Status code OK:", actualStatusCode === expectedStatusCode);
console.log(`Status code: expected ${expectedStatusCode}, got ${actualStatusCode}`);
console.log(`Status code: expected ${typeof expectedStatusCode}, got ${typeof actualStatusCode}`);