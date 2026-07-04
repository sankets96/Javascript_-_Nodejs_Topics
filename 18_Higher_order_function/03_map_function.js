//basic

let arr = ["sanket","vijay","suvarana"]
//Convert an array of strings to uppercase.
let cap = arr.map((i)=>{
    return i.toUpperCase()
})
console.log(cap)

//Extract only the name property from an array of user objects.
let users = [
    {name:"sanket",lastname:"suryavanshi",age:12,_id:"1"},
    {name:"jon",lastname:"snow",age:45,_id:"2"},
    {name:"ned",lastname:"stark",age:12,_id:"3"},
    {name:"arya",lastname:"stark",age:20,_id:"4"},
]

let names = users.map((i)=>i.name)
console.log(names)

//Add 10 to each number in an array.
let arr2 =[11,13,12,45,23,32]

let addingten = arr2.map((i)=>i+10)
console.log(addingten)

//Convert an array of numbers to strings.
let stringsconvert = arr2.map((i)=>String(i))
console.log(stringsconvert)


//INTERMEDIATE
//Create a full name (firstName + lastName) for each user.

let fullname = users.map((i)=>i.name+" "+i.lastname)
console.log(fullname)


//Add a new property isAdult based on age ≥ 18
let isadult = users.map((i)=>{
    if(i.age> 18){
        i["isAdult"]=true
    }else{
        i["isAdult"]=false
    }
    return i
})

console.log(isadult)

//Convert prices from USD to INR.


//Extract only IDs from an array of objects.
let ids =users.map((i)=>i._id)
console.log(ids)


//Return a new array containing string lengths.
let lengthss = users.map((i)=>i.name.length)
console.log(lengthss)

