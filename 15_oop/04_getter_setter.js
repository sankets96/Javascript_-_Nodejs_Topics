class User {
    constructor(username,password){
        this.username = username
        this.password = password
    }
    get password(){
        return this._password.toUpperCase()
    }
    set password(pass){
        this._password = pass
    }

}
let a = new User("sanket","abc")
console.log(a.password)