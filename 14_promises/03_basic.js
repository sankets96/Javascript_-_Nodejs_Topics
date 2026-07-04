//Promise.all() =>waits for all to fulfill, rejects if any fail
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);

Promise.all([p1, p2]).then(result => console.log(result)); // [10, 20]
