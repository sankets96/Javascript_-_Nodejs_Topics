//basic
//Find the sum of all numbers in an array.
let arr =[11,13,12,45,23,32,45]
let summing =arr.reduce((acc,curr)=>{
    acc +=curr
    return acc
},0)
console.log(summing)

//Find the maximum number in an array.
let maximum = arr.reduce((acc,curr)=>{
    if(curr > acc){
        acc=curr
    }
    return acc
},0)
console.log(maximum)

//Count total elements in an array.
let count = arr.reduce((acc,curr)=>{
    acc++;
    return acc
},0)
console.log(count)

//Multiply all numbers in an array.
let multiply = arr.reduce((acc,curr)=>{
    acc = curr*acc
    return acc
},1)

console.log(multiply)

let countings = arr.reduce((acc,curr)=>{
    if(acc[curr]){
        acc[curr]+=1
    }else{
        acc[curr]=1
    }
    return acc
},{})

console.log(countings)



//INTERMEDIATE
//Group users by city
let users = [
    {name:"sanket",lastname:"suryavanshi",age:12,isActive:true,role:"Admin",city:"Pune"},
    {name:"jon",lastname:"snow",age:45,isActive:true,role:"Admin",city:"Pune"},
    {name:"ned",lastname:"stark",age:12,isActive:true,role:"SuperAdmin",city:"Mumbai"},
    {name:"arya",lastname:"stark",age:20,isActive:false,role:"Admin",city:"Thane"},
]

let cities = users.reduce((acc,curr)=>{
    if(acc[curr.city]){
        acc[curr.city] += 1;
    }else{
        acc[curr.city] = 1;
    }
    return acc;
},{})

console.log(cities)


//Calculate total price of all products.
let products=[
{name:"ABC12(YG)9k",price:200,stock:1,status:1},
{name:"ABC12(WG)9k",price:210,stock:3,status:1},
{name:"ABC12(RG)18k",price:300,stock:6,status:1},
{name:"ABC12(Plat)18k",price:200,stock:1,status:1},
]

let total = products.reduce((acc,curr)=>{
    acc += curr.price
    return acc
},0)
console.log(total)

//Convert array of strings into an object { string: length }
let name_arr = ['sanket','aniket','vijay','arya']
let len = name_arr.reduce((acc,curr)=>{
    acc[curr] = curr.length
    return acc
},{})
console.log(len)

//Find the average age of users.
let totalAge = users.reduce((acc, curr) => {
    return acc + curr.age;
}, 0);

let avg = totalAge / users.length;

console.log(avg)


//ADVANCE
//Find total salary of employees in the "IT" department.
let company = [
    {name:"sanket",age:25,department:"IT",salary:20000},
    {name:"pooname",age:35,department:"HR",salary:80000},
    {name:"pooja",age:15,department:"IT",salary:40000},
    {name:"suvarna",age:50,department:"IT",salary:13000},
    {name:"vijay",age:56,department:"Mangment",salary:200000}
]

let itsalary = company.reduce((acc,curr)=>{
    if(curr.department == 'IT'){
        acc += curr.salary
    }
    return acc
},0)
console.log(itsalary,"PerMonth")

//Count users by deparment { IT: 2, HR: 3 }.

let countingdep = company.reduce((acc,curr)=>{
    if (acc[curr.department]) {
        acc[curr.department] += 1;
    } else {
        acc[curr.department] = 1;
    }
    return acc;

},{})
console.log(countingdep)

let countingdep2 = company.reduce((acc, { department }) => {
    acc[department] = (acc[department] || 0) + 1;
    return acc;
}, {});

console.log(countingdep2);

//Flatten a nested array using reduce
let nestedArr = [[1,2],[3,4],[5,6]]

let flatten = nestedArr.reduce((acc,curr)=>{
    return acc.concat(curr)
},[])
console.log(flatten)

//Remove duplicate values from an array using reduce.
let dep = [1,2,3,1,3,4,5,6,1]
let dd = dep.reduce((acc,curr)=>{
    if(!acc.includes(curr)){
        acc.push(curr)
    }
    return acc
},[])
console.log(dd)

//From orders, calculate total revenue.
let orders = [
    {
        _id: '1',
        products: [
            { name: 'ABK', price: 12, qty: 1 },
            { name: 'XYZ', price: 25, qty: 2 }
        ],
        user:"Bob"
    },
    {
        _id: '2',
        products: [
            { name: 'LMN', price: 40, qty: 1 },
            { name: 'ABK', price: 12, qty: 3 }
        ],
        user:"Bob"
    },
    {
        _id: '3',
        products: [
            { name: 'PQR', price: 90, qty: 2 }
        ],
        user:"Jon"
    },
    {
        _id: '4',
        products: [
            { name: 'XYZ', price: 25, qty: 1 },
            { name: 'LMN', price: 40, qty: 2 },
            { name: 'DEF', price: 15, qty: 5 }
        ],
        user:"Arya"
    }
];
let totalrevenue = orders.reduce((acc,curr)=>{
    let orderdetail = curr.products.reduce((summ,products)=>{
        summ += products.price * products.qty
        return summ
    },0)
    acc += orderdetail
    return acc
},0)
console.log(totalrevenue)

//Find the most expensive product.
let mostexp = orders.reduce((acc,curr)=>{
    let orderdetail = curr.products.reduce((ac,cu)=>{
        if(cu.price > ac){
            ac=cu.price
        }
        return ac
    },0)
    if(orderdetail > acc){
        acc = orderdetail
    }
    return acc
},0)
console.log(mostexp)

//Group products by category.
let product = [
    { id: 1, name: "Laptop", category: "Electronics", price: 55000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Headphones", category: "Electronics", price: 3000 },

    { id: 4, name: "Shirt", category: "Clothing", price: 1500 },
    { id: 5, name: "Jeans", category: "Clothing", price: 2500 },

    { id: 6, name: "Rice", category: "Grocery", price: 1200 },
    { id: 7, name: "Oil", category: "Grocery", price: 1800 },

    { id: 8, name: "Chair", category: "Furniture", price: 4000 },
    { id: 9, name: "Table", category: "Furniture", price: 7000 }
];
let cate= product.reduce((acc,curr)=>{
    if(acc[curr.category]){
        acc[curr.category]+=1
    }else{
        acc[curr.category]=1
    }
    return acc

},{})

console.log(cate)


//Get list of unique cities from users.
let unique = users.reduce((acc,{city})=>{
    if (!acc.includes(city)) {
        acc.push(city);
    }
    return acc;
},[])
console.log(unique)

//Find users who placed more than 3 orders.
let u = orders.reduce((acc,curr)=>{
    acc[curr.user] = (acc[curr.user] || 0) + 1;
     return acc;
},{})
console.log(u)
let output = ""
let ou = Object.keys(u).filter(user => u[user] > 1);
console.log(ou)