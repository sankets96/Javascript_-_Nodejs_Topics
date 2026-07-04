//Buffer : buffer is used to deals with binary data
const buffer = Buffer.from("Hello");

console.log(buffer);
console.log(buffer.toString());

const decoded =
      Buffer.from(
          "SGVsbG8=",
          "base64"
      );

console.log(
    decoded.toString()
);
console.log(process.pid);
console.log(process.platform);
