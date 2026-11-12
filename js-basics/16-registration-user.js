const newUser = {
  firstName: "Oksana",
  email: "oksana@test.com",
  password: "Bogdan!2",
  age: 42,
  acceptedTerms: false,
};
console.log("acceptedTerms:", newUser.acceptedTerms);
if (newUser.firstName === "") {
  console.log("FAIL: first name is required");
} else if (newUser.email.includes("@") === false) {
  console.log("FAIL: email must contain @");
} else if (newUser.password.length < 8) {
  console.log("FAIL: password must be at least 8 characters long");
} else if (newUser.age < 18) {
  console.log("FAIL: user must be at least 18 years old");
} else if (newUser.acceptedTerms !== true) {
  console.log("FAIL: user must accept terms and conditions");
} else {
  console.log("PASS: user can register");
}