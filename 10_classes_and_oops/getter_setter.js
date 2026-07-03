//*************************************** CLASS based GETTER/SETTER *******************************
// new method (because of the presence of Class concept)
class User{
    constructor(email,password){
        this.email=email
        this.password=password
    }

    
    set password(value){
        this._password=value
    }
    get password(){
        return this._password.toUpperCase()
    }
}

const hitesh=new User('hitesh@gmail.com','abc123')
console.log(hitesh.password) // return '123'

//*************************************** Function based GETTER/SETTER *******************************

// old method ( chai aur code )
function User(email,password){
    this.email=email
    this._password=password

    Object.defineProperty(this,'password',{
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password=value
        }
    })
}

const chai= new User('chai@gmail.com','chai@123')
console.log(chai.password)


// old method ( ChatGPT )
function User(email,password){
    this.email=email
    
    Object.defineProperty(this,'password',{
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password=value
        }
    })
    this.password=password
}

const chai= new User('chai@gmail.com','chai@123')
console.log(chai.password)

//*************************************** object based GETTER/SETTER *******************************

const obj={
    _email:"chai@google.com",
    _password:'chai@code123',

    get password(){
        return this._password.toUpperCase()
    },
    set password(value){
        this._password=value
    }
}
const chai=Object.create(obj)
console.log(chai)
console.log(chai.email)
console.log(chai.password)
