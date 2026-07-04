
// let a = new Promise((resolve,reject)=>{
//     let error = false;
//     if(!error){
//         setTimeout((msg) => {
//             console.log("Promise resolved");
//             resolve(`Promise resolved successfully with message: ${msg}`);
//         }, 2000,"ssanket");
//     } else {
//         reject("Promise rejected");
//     }
// })
// a.then((message)=>{
//     console.log("Inside then block");
//     console.log(message);
// }).catch((message)=>{
//     console.log("Inside catch block");
//     console.log(message);
// })
async function handler(){
    console.log("B")
    await Promise.resolve("Promise resolved successfully")
    console.log("C")

}
console.log("A")
handler()
console.log("D")