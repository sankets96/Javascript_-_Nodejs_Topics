
//function object
function animals(name,type){
    this.name = name,
    this.type = type,
    this.makeSound = function(){
        return `${this.name} makes a sound.`;
    }
}

let a1 = new animals("Dog","Mammal");
console.log(a1)
console.log(a1.makeSound()); 


class Person {
    constructor(name,age){
        this.name= name,
        this.age = age
    }
    greet(){
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}

let p1 = new Person("Alice",30);
console.log(p1);
console.log(p1.greet());
