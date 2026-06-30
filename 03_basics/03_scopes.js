let a=300
if(true)
{
    let a=10
    console.log("INNER:",a)
}
console.log("OUTER:",a)


function one(){
    let username="Hitesh"
    function two(){
        let website="youtube"
        console.log(username)
    }
    // console.log(website) // in-accessible / website is not defined
    two()
}
one()

// **************************************** INTERESTING ****************************************

function addone(num){ // one method to declare functions
    return num+1
}
console.log(addone(5)) // this can be written above function declaration

//another method to declare functions, also known as FUNCTION EXPRESSIONS
const addtwo = function(num){ 
    return num+2
}
console.log(addtwo(5)) // this cannot be written above function declaration