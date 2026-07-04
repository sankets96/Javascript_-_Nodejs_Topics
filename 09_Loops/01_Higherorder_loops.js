let arr = [11,12,13,14,15]

for (const element of arr) {
    console.log(element)
}

for (const key in arr) {
    console.log('arr keys',key)
}
//string

let str = "sanket s"
for (const element of str) {
    console.log(element)
}

for (const key in str) {
    console.log('str keys',key)
}

//map
let map = new Map()
map.set('IND','INDIA')
map.set('UK','United states of America')
map.set('Br','Brazil')

console.log(map)

for (const element of map) {
    console.log(element)     //[ 'IND', 'INDIA' ]  [ 'UK', 'United states of America' ]
}
for (const [key,value] of map) {
    console.log(key," :- ",value)     //IND  :-  INDIA   UK  :-  United states of America
}


let obj = {
    name:'sanket',
    surname:'suryavanshi',
    age:12
}

for (const key in obj) {
    console.log(key)     //print all keys

}

for (const key in obj) {
    console.log(obj[key])     //print all values

}




//foreach

let newarr = arr.forEach((item)=>{
        console.log(item+item)
})