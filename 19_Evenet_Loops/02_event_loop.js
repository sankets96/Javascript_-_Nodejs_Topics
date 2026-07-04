const fs = require('node:fs')
var a=12

setImmediate(()=>console.log("SetImmediate"));
setTimeout(() => {
    console.log("Timmer is expired")
}, 0);

Promise.resolve(()=>console.log("promises esolved"))

fs.readFile('./sync.json', "utf8", () => {
    setTimeout(() => {
        console.log("Timmer is expired 2")
    }, 0);
    process.nextTick(() => console.log("process tick 2")
    )
    setImmediate(() => console.log("SetImmediate"));
    console.log("File is read");

})



process.nextTick(()=>console.log("process tick")
)

console.log("Last line of the file");
