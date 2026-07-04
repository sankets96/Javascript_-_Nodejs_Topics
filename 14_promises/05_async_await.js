//async
//async is keyword is used to declare a function as asynchronous. 
// It allows us to write asynchronous code in a more synchronous way, 
// making it easier to read and understand. An async function returns a promise, 
// and we can use the await keyword inside an async function to wait for a promise 
// to resolve before proceeding with the next line of code.


//await is always presnet inside async function
//combination of async and await is always return promises
//it deals with promieses

async function abc(){
    return "sanket"    // in this case u return string but inbuild it wrapped into promiese

}

async function xyz(){
     return "sanket suryavanshi"
}
let a = xyz()
a.then((res)=>console.log(res));

//incase of promiese

const p1 = new Promise((res,rej)=>{
    res("DONE");
});

async function tryy(){
     return p1
}
const b = tryy()
b.then((res)=>console.log(res)).catch((err)=>console.log(err))