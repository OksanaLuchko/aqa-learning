const expectedTitle = "Sign up";
const actualTitle = "Sign up";
const expectedStatus = 200;
const actualStatus = 200;

console.log("Title OK:", actualTitle === expectedTitle);
console.log("Status OK:", actualStatus === expectedStatus);
console.log("Status is not 404:", actualStatus !== 404);
console.log("Age 20 is adult:", 20 >= 18);