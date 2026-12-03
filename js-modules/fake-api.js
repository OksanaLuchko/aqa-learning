// Імітація сервера: відповідає не одразу, а через 1 секунду.
// Як це працює всередині, розбирати не треба.

export function getUserFromServer(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: id, firstName: "Oksana", email: "oksana@test.com", age: 42 });
    }, 1000);
  });
}

export function getUsersFromServer() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { firstName: "Server1", email: "s1@test.com", password: "password123", age: 30, acceptedTerms: true },
        { firstName: "Server2", email: "s2test.com", password: "password123", age: 30, acceptedTerms: true },
        { firstName: "Server3", email: "s3@test.com", password: "password123", age: 16, acceptedTerms: true },
      ]);
    }, 1000);
  });
}