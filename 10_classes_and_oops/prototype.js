//**************************************** CUSTOM PROTOTYPE METHODS ********************************

let myname='hitesh    '

console.log(myname.length) // returns the length of the string 
// console.log(myname.truelength) // returns the true length of the string , excluding spaces, 
//  for thi s, we need to craete the function in the prototype object of string

let heroes=['thor','spiderman']

let heroPower={
    thor:"hammer",
    spiderman:"sliing",
    getSpiderPower:function(){
        console.log(`Spider power is ${this.spiderman}`)
    }
}

//we have created a method in prototype of Object , so it is accessed by all childrens (i.e., array,functions,string,etc)
// Object.prototype.hitesh=function(){
//     console.log('Hitesh is present in all objects')
// }

// heroes.hitesh() // returns 'Hitesh is present in all objects'
// heroPower.hitesh() //return 'Hitesh is present in all objects'

//we have created a method in prototype of Array , so it is accessed by arrays only , not by any other object
Array.prototype.heyhitesh=function(){
    console.log("Hitesh says hello")
}
heroes.heyhitesh() // returns 'Hitesh says hello'
heroPower.heyhitesh() //returns error because , heroPower object does not have 'heyhitesh' method


//********************************************** INHERITANCE **************************************

//making different independent objects
const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport // this makes 'TeachingSupport' as the prototype of 'TASupoort'
}

Teacher.__protot__ = User // in this way also , we can make one as the prototype of other

// MODERN SYNTAX 
Object.setPrototypeOf(TeachingSupport,Teacher) //Make Teacher the prototype (parent) of TeachingSupport



// // FIRST EXAMPLE continues....(truelength)

String.prototype.truelength=function(){
    console.log(`Treu length is : ${this.trim().length}`)
}
let anotherName='surya     '
anotherName.truelength()
myname.truelength();
"hitesh".truelength()
"icetea   ".truelength()