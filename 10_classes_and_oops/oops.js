//******************************** OBJECT LITERAL AND THIS KEYWORD ************************
const user={ // this is a object literal
    username:"Surya",
    email:"surya@gmail.com",
    gotUserDetails: function(){
        console.log(this) // returns current context ,i.e.,complete 'user' object
        console.log(`UserName: ${this.username}`)
        console.log(`Email: ${this.email}`)
    }
}
console.log(user.gotUserDetails())

//**************************************** CONSTRUCTOR FUNCTION ********************************

// new => constructor function
//for example,
// const date=new Date() ; const promise=new Promise ; etc...

// without using 'new'
function User(username,email,age){
    this.username=username
    this.email=email
    this.age=age
    return this // what if i remove this return line ??
}
const user1 = User("hitesh","hitesh@gmail.com",40)
console.log(user1) // before creating user2 
const user2 = User("surya","surya@gmail.com",21)
console.log(user1) // values of user1 is overwritten by user2
console.log(user2)


// using 'new'
function User(username,email,age){
    this.username=username
    this.email=email
    this.age=age
    // return this // no need to return 'this' , in case of new keyword use
}
const user1 = new User("hitesh","hitesh@gmail.com",21)
console.log(user1) // before creating user2 
const user2 = new User("surya","surya@gmail.com",21)
console.log(user1) // values of user1 is not overwritten by user2
console.log(user2)

// on using 'new' keyword , an empty object is created (known as instance)