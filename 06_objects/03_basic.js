//combine 2 object in single unit
let a = {
    name:"sanket"
}
let b = {
    surname:"suryavanshi"
}

//combine two objects
let c = Object.assign({},a,b)

//using rest operator
let d = {...a,...b}

console.log(c);
console.log(d);