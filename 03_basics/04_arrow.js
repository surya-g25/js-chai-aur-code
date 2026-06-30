//******************************** THIS KEYWORD ********************************
const user={
    username:"Hitesh",
    age:40,
    message:function(){
        console.log(`${this.username} is my username`)
        console.log(this) // refers and returns the current context of object
    }
}
user.message() 
user.username="Sam" //username is changed , that's why we use this 
user.message()

console.log(this) // return empty object , since we're in node environment
//but will return window object , while executing in browser

//******************************** ARROW FUNCTION ********************************

const add = (num1,num2) => {
    return num1+num2
}

//another method to declare ARROW FUNCTION , known as IMPLICIT RETURN
// const add = (num1,num2) => num1+num2 
//or , const add = (num1,num2) => (num1,num2) , optional to use () here 

console.log(add(3,4))

// return objects by implicit return method
const obj = () => ({username:"Surya"}) // we need ot include () , to return object
