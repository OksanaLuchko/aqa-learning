const commonPasswords = ["123456", "qwerty", "password", "11111111", "admin"];

console.log("Total:", commonPasswords.length);
console.log("First:", commonPasswords[0]);
console.log("Last:", commonPasswords[3]);
console.log("Has qwerty:", commonPasswords.includes("QWERTY"));
console.log("Has admin:", commonPasswords.includes("admin"));

const visitedPages = ["Home"];
visitedPages.push("Login");
visitedPages.push("Dashboard");
console.log("Visited:", visitedPages);
console.log("Pages count:", visitedPages.length);