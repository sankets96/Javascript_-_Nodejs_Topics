let arr = [11,12,13,14,15]
//collection of multiplle items in single unit
//shallow copy => pinting to same reffrence point

console.log(arr);

let a = arr
console.log("a ",a);
a[0]=90  //it will create deep copy
console.log("arr",arr);  //[ 90, 12, 13, 14, 15 ]
console.log("b",a);   //[ 90, 12, 13, 14, 15 ]

let myarr = new Array(1,2,3,4,5)
console.log(myarr);


//methods 
//push
myarr.push(78)
console.log(myarr);

//pop
myarr.pop()

//unshift  ->add into first element
myarr.unshift(56)
console.log(myarr);

//shift  ->remove first elemet
myarr.shift()

//includes
console.log(myarr.includes(11))

//indexof
console.log(myarr.indexOf(56))

let newarr = myarr.join()   //=>convert into single array
console.log(typeof myarr);  //object
console.log(typeof newarr);  //string

//slice
let b=[90,80,70,60,50,40,30,20,10]
let myn1 = b.slice(1,3)  //=>start inclusive end exclusive
console.log("myn1",myn1);   //[ 80, 70 ]
console.log("origional ",b);  //[90, 80, 70, 60, 50,40, 30, 20, 10]

//splice
let myn2 = b.splice(1,3)    //=>start and end inclusive
console.log(myn2);                //[ 80, 70, 60 ]
console.log("origional ",b);   //[ 90, 50, 40, 30, 20, 10 ]

