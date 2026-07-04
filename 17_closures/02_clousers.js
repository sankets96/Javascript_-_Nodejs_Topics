function outer(){
    let a = "sanket"
    function inner(){
        console.log("inner ",a)
    }
    return inner               //=>it will return function with lexicalscope
}

let a = outer()
a()