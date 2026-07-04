
//static keywod
//keyword is used in classes to defined properties and method into class
//properties belogs to classs iteself not to the object creted from it
//a static meneber is acessed using the class name , not the object

class Person{
    static greet(){
        return `this is Person class`
    }
}
let p1 = new Person()
//console.log(p1.greet())   //=>error  1.greet is not a function

class Counters{
    static counter = 0
    static increament(){
        Counters.counter++;
    }

}
Counters.increament()
console.log(Counters.counter)