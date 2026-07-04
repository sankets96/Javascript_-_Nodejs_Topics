let arr = [1,2,3,4,5]
//array prototype

arr.__proto__
Array.prototye // both are same

let obj = {
    name:"sanket"
}
obj.__proto__
Object.prototype // both are same

//function prototype    
function func(){}

func.__proto__
Function.prototype // both are same

arr.__proto__.__proto__
Object.prototype // both are same

func.__proto__.__proto__
Object.prototype // both are same

//prototype chain
console.log(arr.__proto__.__proto__ === Object.prototype) //true
console.log(func.__proto__.__proto__ === Object.prototype) //true

//top level prototype
console.log(Object.prototype.__proto__) //null
console.log(Function.prototype.__proto__) //Object.prototype
console.log(Array.prototype.__proto__) //Object.prototype



let obj1 = {
    name:"sanket",
    city:"MH"
}

let obj2 = {
    name:"vijay"
}
obj2.__proto__ = obj1
console.log(obj2.city) //MH

//modern way
Object.setPrototypeOf(obj2,obj1)
console.log(obj2.city) //MH
console.log(obj2.name) //vijay
console.log(obj1.name)  //sanket