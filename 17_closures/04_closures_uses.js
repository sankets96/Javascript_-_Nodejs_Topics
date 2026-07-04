//closures are used ->function curring , data privacy, fnction factorire , memoization

//data privacy (encapsulation)

// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         console.log(count)
//     }

// }

// let a=counter()
// a()
// a()
// a()
// let b = counter()
// b()
// b()

//write code with scalable 
// function Counter(){
//     var count=0
//     this.increament=function(){
//         count++
//         console.log(count)
//     }
//     this.decreament=function(){
//         count--
//         console.log(count)
//     }
// }

// let a=new Counter()
// a.increament()
// a.increament()

//garbage collector
//logic and code which can collect unutilize varibles in menory
//closures are direcly related to garbage collector

// function outer(){
//     var a=10;
//     return function inner(){
//         console.log(a);
        
//     }
// }

// let aa=outer()()
//idealy when outer() function is executed then it will delete from memory
//but closures case inner function is uses lexical scope of parent outer function and 
//execute into line 51 outside the scope 


//smartly garbage collector

function outer(){
    var a=10, b=20
    return function inner(){
        console.log(a);
        
    }
}
let bb = outer()()