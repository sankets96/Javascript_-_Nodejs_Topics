//nasic
//Filter only even numbers from an array.
let arr =[11,13,12,45,23,32]
let iseven = arr.filter((i)=>{
    return i%2==0
})
console.log(iseven)

//Filter numbers greater than 18.
let greater18 = arr.filter((i)=>i>18)
console.log(greater18)

//Filter strings that have more than 4 characters.
let names = ["sanket","vijay","suvarana","ss"]
let characters = names.filter((i)=>{
    return i.length > 4
})
console.log(characters)

//Filter users whose isActive is false.
let users = [
    {name:"sanket",lastname:"suryavanshi",age:12,isActive:true,role:"Admin"},
    {name:"jon",lastname:"snow",age:45,isActive:true,role:"Admin"},
    {name:"ned",lastname:"stark",age:12,isActive:true,role:"SuperAdmin"},
    {name:"arya",lastname:"stark",age:20,isActive:false,role:"Admin"},
]

let isactive = users.filter((i)=>{
    if(i.isActive == false){
        return i
    }
})
console.log(isactive)

//Filter users whose age is above 30.
let greater30 = users.filter((i)=>i.age > 30)
console.log(greater30)

//INTERMEDIATE
//Filter users whose role is "admin".
let roles = users.filter((i)=>{
    if(i.role=="Admin"){
        return i
    }
})
console.log(roles)


//Filter products that are in stock.
let products=[
{name:"ABC12(YG)9k",price:200,stock:1,status:1},
{name:"ABC12(WG)9k",price:210,stock:3,status:1},
{name:"ABC12(RG)18k",price:300,stock:6,status:1},
{name:"ABC12(Plat)18k",price:200,stock:1,status:1},
]

let instock=products.filter((i)=>{
    if(i.stock >= 1){
        return i
    }
})
console.log(instock)

//Filter numbers divisible by 3
let div = arr.filter((i)=>{
    return i%3 ==0
})
console.log(div)

//Filter users whose name starts with "A".
let name_arr = ['sanket','aniket','vijay','arya']
let cap = name_arr.filter((i)=>{
    let c = i.toUpperCase()
    return c[0]=='A'
})
console.log(cap)

//Remove falsy values from an array.
let falsy = ["",0,false,true,"sanket",2]
let f = falsy.filter((i)=>{
    return (!i=="" || !i==0 || !i==false)
    
})
console.log(f)

//ADVANCED
//From an array of users, return full names of users older than 25.

let older25 = users.filter((i)=>{
    return i.age < 25

})
console.log(older25)