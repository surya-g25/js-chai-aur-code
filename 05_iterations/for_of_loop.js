// //**************************************** FOR OF LOOP ********************************

// // ["","",""...] => array of strings 
// // [{},{},{}...] => array of objects

// // FOR OF loop on ARRAYS
// const arr=[1,2,3,4,5]
// for (const num of arr) {
//     console.log(num)
// }

// // FOR OF loop on STRINGS
// const greetings="Hello world"
// for(const greet of greetings){
//     console.log(`character is ${greet}`)
// }

//**************************************** MAP ********************************

//maintains the insertion order and contains only unique values
const map=new Map()
map.set('name','surya')
map.set('age',20)
map.set('city','orai')
console.log(map)

// FOR OF loop on MAP

for(const key of map){
    console.log(key) // prints every key-value pair in seperate arrays
}

for(const [key,value] of map){
    console.log(key,' :- ',value) // de-strucuturing of map 
}

// FOR OF loop cannot iterate over OBJECTS , it will give error 
// for objects we use FOR IN loop