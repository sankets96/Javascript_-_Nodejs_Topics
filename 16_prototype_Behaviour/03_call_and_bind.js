//call
//call()
//What it does
//Invokes the function immediately
//Sets this explicitly
//Arguments are passed one by one
function setusername(username){
 this.username = username
 console.log("username set function")
}

function setuser(username,email,password){
    setusername.call(this,username)
    this.email = email,
    this.password=password
}

let p1 = new setuser("snket","email@gmail.com","1234")
console.log(p1)

//bind
//What it does
//Does NOT invoke the function
//Returns a new function
//Permanently binds this