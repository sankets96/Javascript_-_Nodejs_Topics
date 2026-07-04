//js based on defualt prototype behaviour
//prototype => every object has hidden property called [prototype]


function func(num){
    return num*3

}
func.power =2

console.log(func(2)); //6
console.log(func.power) //2
console.log(func.prototype)  //{}   =>method with internal properties  = > method ka this
console.log(func(2));  //6


function createuser(username,score){
    this.username = username,
    this.score = score
}

createuser.prototype.increament = function(){
    this.score++
    return this.score
}

createuser.prototype.printme = function(){
    return `this is ${this.username} and score is ${this.score}`


}

const p1 = new createuser("sanket",12)
console.log(p1.printme())
console.log(p1.increament())

/*
Here what happen behind the sence the new keyword is used
A object is created: the new keyword intitates the creation of a js new object.
A prototype is linked : the newly created object is linked to the prototype property of the constructor function.
this means that it has acess to properties and methods defined on the prototye.
the new object is returned : After the constructor function has been called if it doesn't return a non-primitive values [object,array,function ] 
the newly created object is returned 


*/