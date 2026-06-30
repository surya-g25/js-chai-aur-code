//function declalartion
// here , sayMyName => reference 
// and , sayMyName() => calling/executoin of the function
function sayMyName(){
    console.log("surya")
}
sayMyName()


function add(num1,num2){
    return num1+num2
}
let result=add(2,3)
console.log(result)

//name="sam" is a default value , which can be overwritten by input , if no input is given then 
// default value is processed
function print(name="sam"){ // if no input is given , then it stores undefined
    if(!name) //if(name===undefined) 
    {
        console.log("Please enter a user name")
        return // if nothing is returned , then it returns undefined
    }
    return `${name} logged in`;
}
console.log(print())