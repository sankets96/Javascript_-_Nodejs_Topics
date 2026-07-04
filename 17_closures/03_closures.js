// //closures simple example
// function outer(){

//     function inner(){
//         console.log(a)
//     }
//     var a=10;
//     return inner
// }
// var closureFn=outer()
// closureFn()   //it will print 10 because of closure it have access of outer function variable even after outer function execution is completed  
// //console.log(closureFn);


//closures with settimeout

// function outer(){
//     var a=12;
//     setTimeout(() => {
//         console.log("outer",a)
//     }, 3000);
//     console.log("outer fnction executed")
// }

// outer()

//closures wth loop and settimeout
function outer(){
    for(var i=0;i<5;i++){
    setTimeout(()=>{
            console.log("outer",i)
    },i*1000)
    console.log("outer fnction executed")
    }
}
outer()

//closures with outer function recived parameter
function outer(num){
    return function inner(){
        console.log("inner",num)
    }
}
let a = outer(7)()

//nested level of functions

function outtest(){
    var a=12;
    return function outer(params){
        var b=13;
        return function inner(){
            console.log("inner",a,b,params)
        }
    }
}

let aa=outtest()(121)()

//conflicted name with in glbal scope

var a=10
function outer(){
    var a=12;
    return function inner(){
        console.log("inner",a)
    }   
}
let aa=outer()()