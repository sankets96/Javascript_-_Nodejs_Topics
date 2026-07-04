//function : function is block of code which can use repeatrative manner to perfrom some task or operation

//named function
function abc(){
    return "This is ABC"
}

let a = abc()   //This is ABC
console.log(a);

//annomnus function
const sayHello = function() {
    console.log("Hello!");
};
sayHello()       //Hello!

//arrow function implict return
const adding = (a, b) => a + b;
console.log(adding(12,1))

//arrow function explicit return
const adding = (a, b) => {
    return a+b;
}
console.log(adding(12,1))

//callback function
//function which can pass to another function as a argument
function clbk(a){
    return a
}

function hfn(fn){
   let b = fn;
    console.log("inside", b(10));
}

hfn(clbk)


//constructor function
function Person(name) {
    this.name = name;
}
const person = new Person("John");
console.log(person);


function add(n1,n2){
    console.log(n1+n2);
    
}

let b = add(1,2)
console.log(b);


function calculate(n1,n2,...restop){
   return restop
    
}
console.log(calculate(1,2,3,4,5,6,7))

let user = {
    name:"sanket",
    price:12
}

function chekd(anyobj){
    return `my name is ${anyobj.name} and price is ${anyobj.price}`
}
console.log(chekd(user))


function acceptandreturn(arr){
    return arr[1]
}

console.log(acceptandreturn([
    1,2,3,4,5
]));
