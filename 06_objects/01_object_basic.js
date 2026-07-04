
//object : collection of key and value
//createion 



//1 boject literals
let obj = { 
    name:'sanket',
    age:12
}

console.log(obj);
console.log(obj.name);
console.log(obj['age']);


let sym = Symbol('key1')


let newobj = {
    sym:'mykey1'
}

console.log(newobj.sys,"typeof ",typeof newobj.sys);

let sym2 = Symbol('key1');
let newobj2 = {
    [sym2]: 'mykey1'
};
console.log(newobj2[sym2], "typeof ", typeof newobj2[sym2]);

//freez
Object.freeze(newobj2)
newobj2.sanket ="personanme"
console.log(newobj2);

//2 Object.create()  //constructor method =>singletone
let persons = new Object()  //singletone object
persons.name="sanket"
persons.age=12
persons.number=9090900

console.log(persons);
persons.adress={
    city:'ichalkaranaji',
    pincode:123456,
    currentadress:{
        city:'pune',
        pincode:987654
    }
}
persons.iscurrentandpermanatadress = false
console.log(persons);

//combine two objects
//1
let a1 = {0:'a',1:'b'}
let a2 = {2:'c',4:'d'}
let a3 = {a1,a2}
console.log(a3);  //{ a1: { '0': 'a', '1': 'b' }, a2: { '2': 'c', '4': 'd' } }
let a4 = Object.assign({},a1,a2)
console.log(a4);   //{ '0': 'a', '1': 'b', '2': 'c', '4': 'd' }

//2
let a5 = {...a1,...a2}
console.log(a5);

console.log(Object.keys(a4));   //[ '0', '1', '2', '4' ]
console.log(Object.values(a4));   //[ 'a', 'b', 'c', 'd' ]
console.log(Object.entries(a4));   //[ [ '0', 'a' ], [ '1', 'b' ], [ '2', 'c' ], [ '4', 'd' ] ]




console.log(a2.hasOwnProperty(2));  //true
console.log(a2.hasOwnProperty(3));  //false 