import { users } from "./users-data.js";
import { checkUser } from "./registration.js";

function printSeparator() {
    console.log("----------");
}

let passed = 0;
let failed = 0;

for (const user of users) {
    if (checkUser(user) === true) {
        passed = passed + 1;
    } else {
        failed = failed + 1;
    }

    printSeparator();
}

console.log(`Total: ${users.length}, passed: ${passed}, failed: ${failed}`);