//********************************************** JS CLASSES **************************************

// on or after ES6

// by using class concept (syntactic sugar)
class User{
    constructor(username,email,password){
        this.username=username
        this.email=email
        this.password=password
    }
    encryptPassword(){
        return `${this.password}abc`
    }
    changeUserName(){
        return `${this.username.toUpperCase()}`
    }
}

const chai=new User("chai","chai@gmai.com","123")
console.log(chai)
console.log(chai.encryptPassword())
// console.log(chai.changeUserName())
// 
// BEHIND THE SCENE (without using class concept)

function User(username,email,password){
    this.username=username
    this.email=email
    this.password=password
}
User.prototype.encryptPassword=function(){
    return `${this.password}abc`
}
User.prototype.changeUserName=function(){
    return `${this.username.toUpperCase()}`
}
const tea=new User("tea","tea@gmai.com","123")
console.log(tea)
console.log(tea.encryptPassword())
console.log(tea.changeUserName())
