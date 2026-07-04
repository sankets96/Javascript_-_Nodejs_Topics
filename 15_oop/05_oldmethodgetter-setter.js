function Person(name,age){
    this._name= name
    this._age=age

    Object.defineProperty(this,"name",{
        get:function(){
            return this._name.toUpperCase()
        },
        set:function(value){
            this._name=value
        }
    })
    Object.defineProperty(this,"age",{
        get:function(){
            return this._age
        },
        set:function(value){
            this._age=value
        }
    })
}

let a = new Person("sanket",12)
console.log(a.name)





//object based
let user = {
    _name:"sanket",
    _age:12,

    get name(){
        return this._name.toUpperCase()
    },
    set name(val){
        this._name = val
    }
}

let b = Object.create(user)
console.log(b.name)