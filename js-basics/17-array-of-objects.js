const users = [
  { firstName: "Oksana", email: "oksana@test.com", age: 42 },
  { firstName: "Ivan", email: "ivan@test.com", age: 17 },
  { firstName: "Olena", email: "olena@test.com", age: 25 },
  { firstName: "Petro", email: "petro@test.com", age: 18 }
];

console.log("Total users:", users.length);
console.log("First user:", users[0].firstName);
console.log("Second email:", users[1].email);

let adults = 0;

for (const user of users) {
  if (user.age >= 18) {
    console.log(`${user.firstName}: adult`);
    adults = adults + 1;
  } else {
    console.log(`${user.firstName}: minor`);
  }
}

console.log(`Adults: ${adults} of ${users.length}`);