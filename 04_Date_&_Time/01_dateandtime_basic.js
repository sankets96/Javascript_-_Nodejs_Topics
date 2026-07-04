const date = new Date()

console.log(date);   //2025-03-25T08:04:45.826Z
console.log(date.toString());  //Tue Mar 25 2025 14:01:51 GMT+0530 (India Standard Time)
console.log(date.toDateString());  //Tue Mar 25 2025
console.log(date.toLocaleDateString());  //25/3/2025
console.log(date.toLocaleString());  //25/3/2025, 2:02:41 pm
console.log(date.toISOString());  //2025-03-25T08:33:41.370Z

console.log(typeof date);  //object

let mucreate = new Date(2025,0,12) //year , month, date
console.log(mucreate.toString()); //Sun Jan 12 2025 00:00:00 GMT+0530 (India Standard Time)

let mu = new Date("2023-01-12") //year , month, date
console.log(mucreate.toString()); //Sun Jan 12 2025 00:00:00 GMT+0530 (India Standard Time)

let myundia = new Date("12-01-2023")
console.log(myundia.toString());  //Fri Dec 01 2023 00:00:00 GMT+0530


let mytimestamp = Date.now()  //1742892019363
console.log(mytimestamp);

//customised localstring
console.log(date.toLocaleString('defualt',{
    weekday:"long",
    month:"long",
    day:"numeric"
})
);

console.log(date.getDate())
console.log(date.getDate())
console.log(date.getMonth())






