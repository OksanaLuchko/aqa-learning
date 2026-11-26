 import { isAdult, hasAt } from "./validators.js";
import { emails } from "./test-data.js";

console.log("17 adult:", isAdult(17));
console.log("42 adult:", isAdult(42));

for (const email of emails) {
  console.log(`"${email}" has @:`, hasAt(email));
}