//lexical scope :
//inner function have acess of outer fnction scope

//A closure is the combination of a function bundled together (enclosed) 
// with references to its surrounding state (the lexical environment).
//1
function outer(){
    let username="sanket"
    function inner(){
        console.log("inner",username)
    }
    inner()
}

outer()

//2
function outer2(){
    let username="sanket"
    function inner2(){
        console.log("inner",username)
    }
    function inner22(){
        console.log("inner22",username)
    }
    inner2()
    inner22()
}

outer2()

//3

function outer3(){
    let username="sanket"
    function inner3(){
        let abc="vijay"
        console.log("inner",username)
    }
    function inner32(){
        console.log("inner22",username)
       // console.log("vinajy ",abc)   =>not acess
    }
    inner3()
    inner32()
}

outer3()