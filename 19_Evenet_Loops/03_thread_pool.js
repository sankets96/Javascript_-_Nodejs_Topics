//thread pool is managed by libuv
//mainly defualt 4 threadpool size

const crypto = require("crypto");

console.log("Start");

crypto.pbkdf2("password", "salt", 100000, 650, "sha512", () => {
  console.log("PBKDF2 1 done");
});

crypto.pbkdf2("password", "salt", 100000, 640, "sha512", () => {
  console.log("PBKDF2 2 done");
});

crypto.pbkdf2("password", "salt", 100000, 640, "sha512", () => {
  console.log("PBKDF2 3 done");
});

crypto.pbkdf2("password", "salt", 100000, 640, "sha512", () => {
  console.log("PBKDF2 4 done");
});
crypto.pbkdf2("password", "salt", 100000, 640, "sha512", () => {
  console.log("PBKDF2 5 done");
});
console.log("End");

