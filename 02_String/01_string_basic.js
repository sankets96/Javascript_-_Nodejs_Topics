//string : sequenec of charater
//creation methods
let a = "sanket"
let b= 'vijay'
let c = new String('suvarna')
console.log(c)                    //[String: 'suvarna']

//touppercase
console.log(a.toUpperCase())      //SANKET

//tolowercase
console.log(b.toLowerCase())      //vijay

//substring
console.log(a.substring(0,4))     //sank


//charAt
console.log(b.charAt(2))         //j

//indexof
console.log(b.indexOf('j'))     //2

//slice

console.log(a.slice(0,4))       //sank     start inclusive and end exclusive

//trim
let d = "     hello world     "
console.log(d.trim())            //hello world  

//replace
let url = "https://www.google.com%20"
console.log(url.replace("%20","-"))   //https://www.google.com-
//includes
console.log(a.includes('ket'))    //true
//split
console.log(url.split('.'))   //[ 'https://www', 'google', 'com%20' ]


//diffrence in substring or slice
//1)Basic Behaviour
let str = "JavaScript";

console.log(str.slice(0, 4));      // Java end exclusive
console.log(str.substring(0, 4));  // Java

//2Negative Index Handling
console.log(str.slice(-6));    //Script
console.log(str.substring(-6));   //""

 //3 Behavior when start > end
 console.log("JavaScript".slice(5, 2));   //""
    console.log("JavaScript".substring(5, 2));   //vas


