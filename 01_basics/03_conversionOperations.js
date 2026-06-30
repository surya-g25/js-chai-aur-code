let score="33abc"
console.log(typeof score);
console.log(score);
console.log(typeof (score));

let convertToNumber=Number(score);
console.log(typeof convertToNumber);
console.log(convertToNumber);

//( CONVERSION TO NUMBER ) :-
//"33" => 33
//"33abc" => NaN
//true/false => 1/0
//null/undefined => 0/NaN

let num=1
let numInBool =Boolean(num)
let str="abcc"
let strInBool=Boolean(str)
console.log(numInBool);
console.log(strInBool);

//( CONVERSION TO BOOLEAN ) :-
// 1/0 => true/false
// "abc" => true and "" => false

// ****************************************** OPERATIONS ******************************************

let val=1
let negVal=-num
console.log(negVal)

//console.log(2+2) => addition
//console.log(2-2) => subtraction
//console.log(2*2) => multiplication
//console.log(2**2) => power
//console.log(2/2) => divide
//console.log(2%2) => modulo

let str1="surya"
let str2=" prakash"
let str3=str1+str2
console.log(str3) // string concatnetion

console.log("1"+2) // output is 12
console.log(1+"2") // output is 12
console.log("1"+2+2) // output is 122
console.log(1+2+"2") // output is 32
console.log("1"+2) // output is 12

console.log(+true) //output is 1 , i.e. , true is converted to number
console.log(+"") //output is 0 , i.e. , string is converted to number