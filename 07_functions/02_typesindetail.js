//types
//1 named function
function add(n1,n2){
    return n1 + n2;
}
let a = add(2,3)
console.log(a);  //5

//annonomus function
let b = function(msg){
    return msg.toUpperCase();
}
console.log(b("hello"));  //HELLO

//callback fucntion
function greet(name, callback){
    return "Hello " + callback(name);
}       
function toUpperCase(name){
    return name.toUpperCase();
}
let a1= greet("sanket", toUpperCase)   //Hello SANKET
console.log(a1);

//slef invoke function
(function() {
    console.log("Hello from IIFE");
})();

(function(msg) {
    console.log(msg);
})("sanket from this side");

//higher order function
let arr = [1,2,3,4,5];
let newarray = arr.map(function(num){
    console.log(num * 2);
})

//arraow functionm
//implicit return type
const abc = (a,b)=>a+b;
console.log(abc(2,3));  //5

//explicit return type  
const xyz = (a,b)=>{
    return a*b;
}       
console.log(xyz(2,3));  //6