let a =[1,2,3,5,6]
let b = [12,13,14,15] //[ 1, 2, 3, 5, 6, [ 12, 13, 14, 15 ] ]
a.push(b)
console.log(a);
console.log(a[5]);   //[ 12, 13, 14, 15 ]
console.log(a[5][1]);  //13

let c =['sanket','vijay']
let d = ['pooja','poonam','suvarna']


console.log(c.concat(d));      //[ 'sanket', 'vijay', 'pooja', 'poonam', 'suvarna' ]
console.log(c);                //[ 'sanket', 'vijay   =>it will return new array 

//another way = >spread operator
let newheros = [...c,...d]
console.log(newheros);

let e = [1,2,3,[4,5,[9,10],2]]
let f = e.flat(3)   //depth
let g = e.flat(Infinity)
console.log(f);
console.log(g);


//isArray
console.log(Array.isArray(g));

//from   ==>convertinto char array
console.log(Array.from("sanket")); //[ 's', 'a', 'n', 'k', 'e', 't' ]
console.log(Array.from({name:"sanket"}))    //[]

//Array.from   =>converts array from string,set map
let nums = Array.from([1, 2, 3], x => x * 2);
console.log(nums);

console.log(Array.of('vijay'));  //[ 'vijay' ]
let score1 = 10
let score2 = 20
let score3 = 30
console.log(Array.of(score1,score2,score3)); //[ 10, 20, 30 ]




