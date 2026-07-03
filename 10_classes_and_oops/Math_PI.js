
//*************************************Object.getOwnPropertyDescriptor ****************************


const descriptor=Object.getOwnPropertyDescriptor(Math,'PI') // input is {object,property}
console.log(descriptor) // returns Math.PI property descriptors

console.log(Math.PI) // const value 
Math.PI=5
console.log(Math.PI) // value does not change

// custom object
const chai={
    name:'Adrak chai',
    price:250,
    isAvailable:true,
    myFunction: function(){
        console.log('Code fat gya')
    }
}
console.log(chai)
console.log(chai.price)
console.log(Object.getOwnPropertyDescriptor(chai,'price')) //returns the property descriptor of custom object

// we can change our own property descriptor
Object.defineProperty(chai,'price',{
    writable:false,
    enumerable:false
})
console.log(Object.getOwnPropertyDescriptor(chai,'price')) // returns the updated property descriptor

chai.price=300
console.log(`Chai price is :${chai.price}`) // chai.price doesnot change 

// we cannot iterate over an object directly , we have to use Object.entries(object_name)
for (const [key,value] of Object.entries(chai))
{
    if(typeof value !== 'function') //a check to confirm we're only taking key:value pairs , not functions
    {
        // on making enumerable property of 'price' to false , we cannot iterate on that,
        // rest properties like 'name' and 'isAvailable' can be iterated upon
        console.log(`${key}:${value}`)   
    }
}