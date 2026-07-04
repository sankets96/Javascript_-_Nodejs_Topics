//fs modue is used to file system

const fs= require('fs')

fs.writeFile('add.txt',"Hellow world", (err) => {

        if(err){
            console.log(err);
            return;
        }

        console.log("Written");
})
console.log("DONE")


//readfile

fs.readFile("add.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err)
    }else{
        console.log(data);
        
    }
})

//delete file
fs.unlink("add.txt",(err)=>{
    console.log(err);
    
})