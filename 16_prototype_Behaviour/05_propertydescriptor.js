//can we chnage value of math.pi = >no becuse set 
console.log(Math.PI)
let discriptor = Object.getOwnPropertyDescriptor(Math,"PI")
console.log(discriptor)
/*
{
  value: 3.141592653589793,
  writable: false,
  enumerable: false,
  configurable: false
}

*/

let obj = {
    name:"sanket",
    age:12
}

console.log(Object.getOwnPropertyDescriptor(obj,"name"))
Object.defineProperty(obj,"name",{
    writable:false,
    enumerable:false
})
console.log(Object.getOwnPropertyDescriptor(obj,"name"))