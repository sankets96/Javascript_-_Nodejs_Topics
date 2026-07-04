//function statment & function declration

//
function abc(){

}
abc()

//function expression

let a = function(){

}
a()


//what is diffrence in function declration and expression
//-> main diffrence is hoisting function statment act as 
// function in global scope but expression create as variable

//anonomus function
let b = function(){

}
b()


//named function
let c=  function xyz(){
    console.log(xyz);  // print the function 
    
}
c()
//xyz( )  => give error


//first classs function or first class citizen
// ability to use function as value and pass aragument to another function or return function
// from another function


function parent(func){

}

parent(function(){
    var a=12
})

//or

function outer(){
    return function(){

    }
}
let aa=outer()()

//callback function 
//function wich is pass aragument for another function

//use settimout
setTimeout(() => {
    console.log("timmer");
    
}, 3000);

//function attached timmer with 3000ms and store in menory for later execution
//do not block main thread or non bocking code


//garabge collector and eventlister
//eventlister is havy for execution
//when u add evenetlisterner to componet it takes callback function anttache event on this and stored
//into menory when that event is trigger then it called