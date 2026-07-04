

const p1 = new Promise((res,rej)=>{
    setTimeout(() => {
        console.log("JS1")
        res("Promise Completed Successfully");
    }, 10000);
})
//without async await

function hadl (){
    p1.then((res)=>{
        console.log(res)
    }).catch((err)=>{
        console.log(err)
    })  
}
hadl()
//with async await
async function handler(){
    let val = await p1
    console.log(" Hellow world")
    console.log(val)
}
handler()


//two promies declare having same declaraed
// async function handler(){
//     let val1 = await p1
//     console.log(" Hellow world1")
//     console.log(val1)                   //after 10sec both are run becuse promise p1 is same it already resolved

//     let val2 = await p1
//     console.log(" Hellow world2")
//     console.log(val2)


// }
// handler()

//two promises with diffrent declaration
const p2 = new Promise((res,rej)=>{
    setTimeout(() => {
        console.log("JS2")
        res("Promise2 Completed Successfully");
    }, 20000);
})
// async function handler(){
//     let val1 = await p1                 //p1 10 sec resolved 
//     console.log(" Hellow world1")
//     console.log(val1)                  

//     let val2 = await p2                 //p2 20 sec resolved but top level it take 10 sec afetr 10 sec it will print
//     console.log(" Hellow world2")
//     console.log(val2)


// }
// handler()
async function handler(){
    let val1 = await p2                 //p1 20 sec resolved 
    console.log(" Hellow world1")
    console.log(val1)                  

    let val2 = await p2                 //p2 10 sec resolved but top level it take 10 sec afetr 10 sec it will print immidiately becuse p2 already resolved and waiting for push into stack
    console.log(val2)


}
handler()