class Person{
    constructor(name,age){
        this.name = name,
        this.age = age
    }
    greet(){
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}
let p1 = new Person("sanket",24)
console.log(p1)
console.log(p1.greet())


//*****************Another way  */

function PersonNew (name,age){
    this.name= name,
    this.age= age
}

PersonNew.prototype.greet = function(){
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
}

let p2 = new PersonNew("vijay",80)
console.log(p2)
console.log(p2.greet())

//********************Inheritance */

class Animals{
    constructor(name,sound){
        this.name= name,
        this.sound = sound
    }
    logme(){
        console.log(`The animal ${this.name} makes sound ${this.sound}`);
    }

}

class Dog extends Animals{
    constructor(name,sound,age){
        super(name,sound)
        this.age = age
    }

}

let a1 = new Dog("puppy","bhhh",12)
console.log(a1)
a1.logme();
console.log(a1 instanceof Dog);


