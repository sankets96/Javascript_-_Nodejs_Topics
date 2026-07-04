const fs = require('node:fs')
var a=12

setImmediate(()=>console.log("SetImmediate"));
Promise.resolve(()=>console.log("promises esolved"))

fs.readFile('./sync.json',"utf8",()=>{
    console.log("File is read");
    
})


setTimeout(() => {
    console.log("Timmer is expired")
}, 5000);

process.nextTick(()=>console.log("process tick")
)
function printA(){
    console.log("A =",a);
    
}

printA()
console.log("Last line of the file");
