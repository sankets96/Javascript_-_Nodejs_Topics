async function getall (){
    try {
        const responce = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await responce.json();
    console.log(data);
    }  catch (error) {
        console.log("error occured", error);
    };
    }
getall()

let a = fetch("https://jsonplaceholder.typicode.com/posts").then((reaponce)=>{
    return reaponce.json();
}).then((data)=>{
    console.log(" = >data ",data);
}).catch((error)=>{
    console.log("error occured", error);
});
console.log(a);