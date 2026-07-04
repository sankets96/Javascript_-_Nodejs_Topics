//foreach function not return new array
//but map function return new array
let arr = [11,12,13,14,15]


//map
let a = arr.map((it)=>{
    return it*2
})
console.log(a)

//filter
let newarra = arr.filter(function(item){
    return item > 13
})
console.log(newarra)

//reduce = >reduce ti single value
let summing = arr.reduce((accumlator,currentvalue)=>{
    return accumlator+currentvalue
},0)

console.log(summing)