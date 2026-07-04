//early time uses bluebird and queue

//promise :The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

// A Promise is in one of these states:

// pending: initial state, neither fulfilled nor rejected.
// fulfilled: meaning that the operation was completed successfully.
// rejected: meaning that the operation failed.

let a1 = new Promise(function(resolve,reject){
    setTimeout(() => {
        console.log("promise resolved");
        resolve();
    }, 2000);
})

a1.then(function(){
    console.log("fully resolved");
})

// //with reject
let a2 = new Promise(function(resolve,reject){
    let errror = false
    if(!errror){
        setTimeout((msg) => {
            console.log(`${msg} promise resolved`);
            resolve("promise resolved successfully");
        }, 2000,"sanket");
    }   
    else{   
        reject("sorry promise rejected");
    }

});
a2.then(function(message){
    console.log("fully resolved");
    console.log(message);
}).catch(function(message){
    console.log("inside catch");
    console.log(message);
});


// //promises chnaining
console.log("promise chaining example");
let a3 = new Promise(function(resolve,reject){
    setTimeout(() => {
        console.log("promise resolved");
        resolve({name:"sanket",age:24});
    }, 2000);   })

    a3.then(function(user){
        console.log("fully resolved" , user);
        console.log(user);
        return user.age;
    }).then(function(age){
        console.log("age is ",age);
    }).catch(function(message){
        console.log("inside catch");
        console.log(message);
    }).finally(()=>{
        console.log("final block")
    })


// let a4 = new Promise((resolve,reject)=>{
//     let errror = true
//     if(!errror){
//         setTimeout((msg) => {
//             console.log(`${msg} promise resolved`);
//             resolve("promise resolved successfully");
//         }, 2000,"sanket");
//     }   
//     else{   
//         reject("sorry promise rejected");
//     }


// })

// async function a4asynhandler(params) {
//     try{
//         let responce = await fetch('https://jsonplaceholder.typicode.com/posts')
//         let data = await responce.json()
//         console.log(data)
//     console.log("async await")
//     }catch(e){
//         console.log(e)
//     }
    
// } 

let p2 = new Promise(function(resolve,reject){
    let f = true
    if(f){
        setTimeout((msg)=>{
            console.log(msg," settimeout done")
            resolve("this is messgae from resolve")
        },2000,"vijay")
    }else{
        reject("this is message from rejec")
    }
})
p2.then((msg)=>{
    console.log(msg)
    console.log("Then BLOCK")
}).catch((msg)=>{
    console.log(msg)
    console.log("CATCH Block")
}).finally(()=>{
    console.log("DONE")
})