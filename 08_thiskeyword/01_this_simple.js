//this keyword pointing to current context

let user = {
    username:'sanket',
    age:12,
    greetmessage:function(){
        console.log(`hey ${this.username} welcome to our world`);
        
    }
}

//console.log(user.greetmessage);   //[Function: greetmessage]
user.greetmessage()
user.username='vijay'
user.greetmessage()