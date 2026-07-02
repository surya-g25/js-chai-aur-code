//**************************************** CALL method and THIS keyword ********************************
function setName(username){
    this.username=username
    // console.log("Called")//this line confirms that the function is called,but the variable is not declared/defined
}

function createUser(username,email,password){
    // setName(username) 
    //this line does not gives the current ccontext,that to which context username is to be set 

    setName.call(this,username) //now using '.call' method and passing current context by using 'this' ,
    this.email=email
    this.password=password
}

const chai=new createUser("chai","chai@google.com","!23")
console.log(chai)