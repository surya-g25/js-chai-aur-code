const email="Surya@gmail.com" // non empty string is considered as TRUE
const email2="" // empty string is condsidered as FALSE
let arr=[] // empty array is also considered as TRUE
if(email){
    console.log("Got user email")
}
else{
    console.log("Don't have user email")
}

// falsy value :- 
// false , 0 , -0 , 0n(BigInt) , "" , null , undefined , NaN 

// truthy values :-
// "0" , 'false' , " " , [] , {} , function(){} , 

//false=='' , return true
//false==0 , return true


// to check whether ARRAY is empty or not
let arr2=[]
if(arr2.length===0)
{
    console.log("Array is empty")
}
else{
    console.log("Array is not empty")
}

// to check whether OBJECT is empty or not
const obj={}
if(Object.keys(obj).length===0){
    console.log("Object is empty")
}