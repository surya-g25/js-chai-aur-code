// ******************************** REST operator ********************************
function calculateCartPrice(...num1){ // rest operator , returns an array
    return num1
}

console.log(calculateCartPrice(200,300,400,500,2000)) // returns [200,300,400,500,2000]

function calculateCartPrice2(val1,val2, ...num2){ // 2 variables , then 1 rest operator
    return num2
}
console.log(calculateCartPrice2(200,300,400,500,2000))//return [400,500,2000];and val1=200,val2=300


// ******************************** passing object in functions ********************************
 const user={
    username:"Surya",
    price:900
 }
 function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
 }
 
handleObject(user) // one method to call

handleObject({  // another method to call
    username:"Hitesh",
    price:999,
    age:25,
    email:"Hitesh@gmail.com"
})


// ******************************** passing arrays in functions ********************************
const arr=[1,2,3,4,5,6]

function getSecondValue(getArray){
    console.log(getArray[1])
}
getSecondValue(arr)