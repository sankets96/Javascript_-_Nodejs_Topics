//types
//1 Promise.resolve()
//Creates a promise that is already resolved
Promise.resolve(10).then(console.log);

//2 Promise.reject()
//Creates a promise that is already rejected
Promise.reject("Error occurred").catch(console.log);

// 3 Promise.all()
//Runs multiple promises in parallel
//Fails if any one promise fails
Promise.all([p1, p2, p3])
  .then(results => console.log(results))
  .catch(err => console.log(err));

//4 Promise.allSettled()
//Waits for all promises
//Gives result of each (success or failure)
Promise.allSettled([p1, p2])
  .then(results => console.log(results));

//5 Promise.race()
//Returns the first promise that settles (resolve/reject)
Promise.race([p1, p2]).then(console.log);

//6 Promise.any()
//Returns the first promise that resolves
Promise.any([p1, p2])
  .then(console.log)
  .catch(err => console.log("All promises failed"));
  