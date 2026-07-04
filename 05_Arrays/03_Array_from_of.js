//Array.from() and Array.of() are two static methods of JavaScript's Array object. 
// They are often used to create arrays, but they serve different purposes.
//Array.from()

//Array.from() creates a new array from an array-like object or an iterable object.
const str = "Hello";

const arr = Array.from(str);

console.log(arr);  //['H', 'e', 'l', 'l', 'o']


const set = new Set([10, 20, 30]);

const arr = Array.from(set);

console.log(arr); //[10, 20, 30]


const numbers = Array.from({ length: 5 }, (_, index) => index + 1);

console.log(numbers);//[1, 2, 3, 4, 5]


//remove dupliactes from array
const arr = [1, 2, 2,3,3,3, 3, 4, 4];

const unique = Array.from(new Set(arr));

console.log(unique);


//Array.of()

//Array.of() creates a new array from the arguments passed to it.

const arr = Array.of(1, 2, 3);

console.log(arr);

const arr = Array.of("Java", "Spring", "React");

console.log(arr); //['Java', 'Spring', 'React']