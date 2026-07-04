let a =100.23
let b = new Number(100)

console.log(a);     //100
console.log(b);      //[Number: 100]
console.log(a==b);  //true
console.log(a===b);  //false

console.log(a.toString().length);    //3

//tofixed
console.log(a.toFixed(2));    //100.00

//toprecision
console.log(a.toPrecision(4));   //100.0
//tolacalstring


//with en-IN


console.log(Number.MAX_VALUE);
console.log(Number.EPSILON)      //2.220446049250313e-16
console.log(Number.POSITIVE_INFINITY)   //Infinity
console.log(Number.isFinite)           //[Function: isFinite]s

