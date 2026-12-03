import { getUsersFromServer } from "./fake-api.js";
import { checkUser } from "../registration-modules/registration.js";

async function runRegistrationTests() {
  const users = await getUsersFromServer();

  let passed = 0;
  let failed = 0;
  
  for (const user of users) {
      if (checkUser(user) === true) {
          passed = passed + 1;
      } else {
          failed = failed + 1;
      }
  }
  console.log(`Passed: ${passed}, Failed: ${failed}`);
  console.log(`Total: ${users.length}, passed: ${passed}, failed: ${failed}`);
}

runRegistrationTests();