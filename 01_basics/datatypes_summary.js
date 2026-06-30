//Primitive : 7 types
// string , boolean ,number,bigint,null,undefined,symbol

//Non-Primitive(Reference) : arrays,object,functions

let score=100 //number
let score2=100.3 //number

let isVal=false //boolean
let temp=null //object
let email; //undefined

const id=Symbol('123') //symbol

let bigNumber=4252739309226246384n //bigint

let heroes=["shaktiman","spiderman","ironman"] //object

let obj={               //object
    name:"surya",
    age:21,
    gender:"Male"
}
 
let myFunc= function(){ //function
    console.log("Hello world")
}
console.log(myFunc)
console.log(typeof myFunc)