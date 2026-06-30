// COMPARISON OPERATORS (with same data types) :-

//console.log(2>1)
//console.log(2<1)
//console.log(2>=1)
//console.log(2<=1)
//console.log(2==1)
//console.log(2!=1)

//(with different data types) :- 

console.log("2">1) // output is true
console.log("02">1) // output is true

console.log(null>0) // output is false
console.log(null==0) // output is false
console.log(null>=0) // output is true
//REASON is that the equality check(==) and comparisons (>,<,>=,<=) works differently.
//comparisons convert null to a nnumber,treating as 0.Thats's why null>=0 is TRUE and null==0 is False.

console.log(undefined>0) // output is false
console.log(undefined==0) // output is false
console.log(undefined>=0) // output is false

// "===" strict equallity check , it check both the value and data type
console.log("2"==2)