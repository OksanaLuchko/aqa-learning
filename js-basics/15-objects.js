const user = {
  firstName: "Oksana",
  email: "oksana@test.com",
  password: "Bogdan!2",
  age: 42,
  acceptedTerms: true,
};

console.log("Name:", user.firstName);
console.log("Email:", user.email);
console.log("Age type:", typeof user.age);
console.log("Phone:", user.phone);
console.log(`Login: ${user.email} / ${user.password}`);

user.age = 43;
user.city = "Kyiv";
console.log(user);
user.firstName = "Test";
console.log(user.firstName);