// const marvel=['thor','ironman','hulk']
// const dc=['flash','superman','batman']

// // marvel.push(dc) // this inserts teh whole 'dc' array as a single element 
// // console.log(marvel)
// // console.log(marvel[3][0])

// const heros=marvel.concat(dc) // combines both and returns a new array
// console.log(marvel)
// console.log(dc)
// console.log(heros)


// // ******************************** spread operator ********************************
// const heros2=[...marvel,...dc] // spread operator , can have multiple input arrays , works as concat
// console.log(marvel)
// console.log(dc)
// console.log(heros2)


// ******************************** flat ********************************
// const new_arr=[1,2,[3,4,5],6,[7,8,[9,0]]]
// //flatten the array upto the given depth(input) and returns a new array 
// console.log(new_arr.flat(Infinity)) 


// checks whether given input is array or not
console.log(Array.isArray("Hitesh")) 
// convert array from given input
console.log(Array.from("Hitesh"))
console.log(Array.from({name:"surya"})) // returns an empty array

let score1=100,score2=200,score3=300
console.log(Array.of(score1,score2,score3)) // returns a new array from set of elements