// < , > , <= , >= , == , === , != , !==


//********************************** IF STATEMENT *****************************************
// const temp=41
// if(temp<50)
// {
//     console.log("Temp is less than 50")
// }
// else{
//     console.log("Temp is greater than 50")
// }

// // SHORT-HAND NOTATION
// if(temp<50) console.log("Temp is less than 50") ;
//only one statement can be included in this way 

//******************************** IF ELSE IF STATEMENT ********************************
let score=1000
if(score<500)
{
    console.log("Less than 500")
}
else if(score<750)
{
    console.log("Less than 750")
}
else if(score<900)
{
    console.log("Less than 900")
}
else{
    console.log("Less than 1200")
}

//***************************************** LOGICAL OPERATOR *****************************************
const loggedIn=true
const debitcard=true
if(loggedIn && debitcard){
    console.log("Allowed to purchase")
}


const loggedInFromGoogle=false
const loggedInFromEmail=true
if(loggedInFromGoogle && loggedInFromEmail){
    console.log("User is logged in")
}


//******************************** NULLISH COALESCING OPERATOR(??) ********************************

// used for null and undefined

let val1=5 ?? 10 // val1=5
let val2=null ?? 20 // val2=20
let val3=undefined ?? 30 ?? 40 // first value to encounter is stored
console.log(val1,val2,val3)


//******************************** TERNARY OPERATOR ********************************

// condition ? true : false

const price=100
price>80 ? console.log("More than 80") : console.log("Less than 80")