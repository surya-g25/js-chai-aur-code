const score=400 // it is number but it can be bigint also
console.log(score)

const balance=new Number(100) // guarenteed to be a NUMBER
console.log(balance)

console.log(balance.toString()) // a new string "100" is created , balance is still 100(number)
console.log(balance.toFixed(1)) // to gove 1 decimal point value

const num=1000000
console.log(num.toLocaleString()) // in US standards , typeof => string
console.log(num.toLocaleString('en-IN')) // Indian standards , typeof => string
console.log(num.toLocaleString('en-IN')) // Indian standards , typeof => string

//******************************** MATHS *********************************
console.log(Math) // is an object , have many prototypes/properties ,check in browser
console.log(Math.abs(-4))
console.log(Math.round(4.6))
console.log(Math.ceil(4.2))
console.log(Math.floor(4.9))
console.log(Math.min(3,2,5,7,5))
console.log(Math.max(3,2,5,7,5))

// console.log(Math.random())
// console.log(Math.random()*10)

//to generate number between a and b ,
const min=10;
const max=20;
console.log(Math.floor(Math.random()*(max-min+1))+min)