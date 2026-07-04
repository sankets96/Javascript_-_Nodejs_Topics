//map
let arr =[11,13,12,45,23,32]
//double
let double = arr.map((i)=>{
 return i*2
})
console.log(double)

//qube
let qube = arr.map((i)=>{
    return i*i
})

console.log(qube)

//filter
//odd numbers
let isodd = arr.filter((i)=>{
    return i%2
})
console.log(isodd)

//iseven
let iseven = arr.filter((i)=>{
    return i%2 == 0
})
console.log(iseven)

//reduce
//sum of all
let summing =arr.reduce((acc,curr)=>{
    acc +=curr
    return acc
},0)
console.log(summing)
//finign the max
let maximum = arr.reduce((acc,curr)=>{
    if(curr> acc){
        acc = curr
    }
    return acc
},0)
console.log(maximum)


//
let users = [
    {name:"sanket",lastname:"suryavanshi",age:12},
    {name:"jon",lastname:"snow",age:45},
    {name:"ned",lastname:"stark",age:12},
    {name:"arya",lastname:"stark",age:20},
]

//name with full name
let fullname = users.map((i)=>i.name+" "+i.lastname)
console.log(fullname)

//list of ages {12:2,45:1}
let ages = users.reduce((acc, curr) => {
    if (acc[curr.age]) {
        acc[curr.age] = acc[curr.age] + 1
    } else {
        acc[curr.age] = 1
    }
    return acc
}, {})
console.log(ages)






