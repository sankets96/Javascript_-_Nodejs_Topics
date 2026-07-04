//primitive datatypes
//call by value store in stack memory
//string,number,float,boolean,null,undefined,symbol


//non primitive datatpes
//call by reff stored in headp memory
//array , object ,function

let id = Symbol('123')
let d = Symbol('123')
console.log(id==d);  //false

const big = 123456789010n
console.log(typeof big);

