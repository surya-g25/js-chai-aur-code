//**************************************** FUNCTION IS AN OBJECT ********************************
// function multipleBy5(num){ // it is a function object
//     return num*5;
// }

// multipleBy5.power = 2 // acts as an object

// console.log(multipleBy5(5)); // acts as a function object
// console.log(multipleBy5.power); // returns the property value of function object
// console.log(multipleBy5.prototype); 

//******************************** CONSTRUCTOR FUNCTION and NEW keyword************************

// class syntax is mostly syntactic sugar over the same prototype-based mechanism.

// it is a constructor function.
function createUser(username,score){
    this.username=username
    this.score=score
}
// When JavaScript creates a function, 'function createUser(){}'
// it automatically creates another object called 'createUser.prototype'
createUser.prototype.increment=function(){ //adding increment property to the prototype object
    this.score++;
}
createUser.prototype.printMe=function(){ ////adding printMe property to the prototype object
    console.log(this.score)
}
const chai =new createUser("Chai",25)
const tea = new createUser("Tea",20)

tea.printMe()
chai.printMe()

/*
Here's what happens behind the scenes when the new keyword is used:
A new object is created: The new keyword initiates the creation of a new JavaScript object.
A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.
The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.
The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.
*/