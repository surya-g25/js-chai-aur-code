//singelton object
// const myObj=new Object()

//non-singelton object
const user={}
user.id="abc123"
user.name="surya"
user.isLoggedIn=false
console.log(user)
console.log(Object.keys(user)) // returns an array consisting of keys 
console.log(Object.values(user)) // returns an array consisting of values 
console.log(Object.entries(user)) // returns an array consisting of key-value pairs 
console.log(user.hasOwnProperty('isLoggedIn'))//returns whether the object contains that property or not


//nesting objects
const regularUser={
    email:"some@Gmail.com",
    fullname:{
        user_fullname:{
            firstName:"surya",
            middleName:"prakash",
            lastName:"reja"
        }
    }
}
console.log(regularUser.fullname.user_fullname.firstName)


//merging objects
const obj1={1:'a',2:'b'}
const obj2={3:'a',4:'b'}
const obj3={5:'a',6:'b'}

//WRONG WAY to merge 2 or more objects
// const obj4={obj1,obj2,obj3}
// console.log(obj4)

// ASSIGN returns a new object and update the target
const obj4=Object.assign({},obj1,obj2,obj3)//input is {target,sources},
console.log(obj1)
console.log(obj2)
console.log(obj3)
console.log(obj4)

// spread method to merge 2 or more objects
const obj5={...obj1,...obj2,...obj3}
console.log(obj5)