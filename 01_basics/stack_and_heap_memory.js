// Primitive => Stack memory (gives a copy of the value)
// Reference => Heap memory (give the reference to the value)

//STACK EXAMPLE
let name="Surya"
let name2=name
name2="Prakash"
console.log(name)
console.log(name2)

//HEAP EXAMPLE
let obj={
    name:"Surya",
    age:21,
    email:"user@ybl"
}
//gives a reference , not the copy 
let obj2=obj
obj2.email="Surya@google.com"
console.log(obj.email)
console.log(obj2.email)