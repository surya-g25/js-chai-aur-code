const arr=[0,1,2,3,4,5]
const arr2=[0,1,2,true,"surya"]//array can have any dataype value,include objects and nested arrays

const arr3=new Array(1,2,3,4) // no need to use []

console.log(arr[2]) // 0-indexing
console.log(arr.length) // length is not a function

// Array methods
arr.push(6)
arr.push(7)// push element at back
arr.pop() // pop element from back
arr.unshift(9) // insert element at start 
arr.shift() // pop element from front
console.log(arr)

console.log(arr.includes(9)) // typeof => boolean , return false
console.log(arr.indexOf(9)) // typesof => number , returns -1 (not present)
console.log(arr.indexOf(3)) //returns index (3)

const arrToString=arr.join() // converts arr elements into string ; ',' seperated
console.log(arrToString) // typeof => string

// ******************************** slice and splice ********************************

let new_arr=[0,1,2,3,4,5]

console.log("A",new_arr) // printing original array

// input are range(values) not index
let arr_slice=new_arr.slice(1,3) // does not remove the portion from original array and excludes '3'  
console.log(arr_slice)

console.log("B",new_arr)

// input are range(values) not index
let arr_splice=new_arr.splice(1,3)// remove the portion from original array and includes '3' , 
console.log(arr_splice)

console.log("C",new_arr)