let str = "sanket    "
console.log(str.length) //10

String.prototype.truelength = function(){
    return `Given String legth is : ${this.trim().length}`
}

console.log(str.truelength())  //Given String legth is : 6

//object prototype
let arr = [1,2,3,4,5]
let str2 = "sanket"
let obj = {
    name : "sanket",
    age : 22
}

Object.prototype.latestfunction = function(){
    return `this is latest function added to object prototype`
}
console.log(arr.latestfunction())  //this is latest function added to object prototype
console.log(str2.latestfunction()) //this is latest function added to object prototype
console.log(obj.latestfunction())  //this is latest function added to object prototype  

//=?this is accessible for all object likes array,string,object =>top level herirachy

//prototypal inheritance
const animal = {
    eats : true,
    walk : function(){
        return `animal is walking`
    }
}   

const rabbit = {
    jumps : true,
    __proto__ : animal
}   

console.log(rabbit.eats)  //true
console.log(rabbit.walk()) //animal is walking

//modern syntax
Object.setPrototypeOf(rabbit,animal)
console.log(rabbit.eats)  //true
console.log(rabbit.walk()) //animal is walking