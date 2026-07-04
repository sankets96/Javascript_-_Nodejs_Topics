//modules
//abality to import or acess var and function from another file to current file
//we can implement using 2 ways
//1 cjs =>commonJS
//2 esm =>es6 modules

//1 cjs
const {add, sub} = require('./addfile')

let c=add(2,3)
console.log(c);

//(function(
//     exports,
//     require,
//     module,
//     __filename,
//     __dirname
// ) {

//     // Your Code

// });