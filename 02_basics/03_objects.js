//singelton object creation method
// Object.create


//object literal creation method

const mySym=Symbol("key1")

const obj={
    name:"surya",
    // mySym:'Reja', // wrong declaration , mySym is string not symbol
    [mySym]:'Reja', // here, mySym is symbol
    age:20,
    location:"orai",
    email:"surya@gmail.com",
    isLoggesdIn:false,
    lastLoggedDays:['mon','tue','wed']
}

// console.log(obj.email)
// //or , console.log(obj["email"])
// console.log(obj[mySym])

// //overwriting values
// obj.email="surya@chatGPT.com"
// console.log(obj)
// //freezeing the object , os that any changes will not reflect and also not give any error
// Object.freeze(obj)
// obj.email="Hitesh@chatGPT.com"
// console.log(obj)


obj.greetings=function(){
    console.log("Hello JS users")
}
console.log(obj.greetings) // returns a reference to the function
console.log(obj.greetings()) // calls the function 

obj.greetingTwo=function(){
    console.log(`my name is ${this.name}`) // 'this' gives reference to the same object
}

console.log(obj.greetingTwo())