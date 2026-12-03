import { getUserFromServer } from "./fake-api.js";

function withoutAwait() {
  const user = getUserFromServer(1);
  console.log("Without await:", user);
}

 async function withAwait() {
  console.log("Waiting for server...");
  const user = await getUserFromServer(1);
  console.log("With await:", user);
  console.log("Name:", user.firstName);
}

withoutAwait();
withAwait();
console.log("End of file");