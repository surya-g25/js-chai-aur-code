//in milliseconds since the beginning at the midnight of 1 January 1970 (the epoch)
let myDate=new Date()
console.log(myDate) // typeof => object
console.log(myDate.toString()) // typeof => string
console.log(myDate.toDateString()) // typeof => string
console.log(myDate.toLocaleString()) // typeof => string

// let myCreatedDate=new Date(23,0,5) // 0 means jan and further 
let myCreatedDate=new Date(2023,0,5,5,4) // 5,4 are time in hours and mins
console.log(myCreatedDate.toLocaleString())

let timeStamp=Date.now() // gives the milliseconds from 1st Jan 1970 
console.log(timeStamp)
console.log(myCreatedDate.getTime()) // give the milliseconds from 1st Jan 1970 for myCreatedDate
console.log(Math.floor(Date.now()/1000)) //gives the seconds from 1st Jan 1970 

let newDate=new Date()
console.log(newDate)
console.log(newDate.getMonth()+1) // returns the month , +1 due to 0-indexing for months
console.log(newDate.getDay()) // returns 1=>monday , 2=>tuesday , ... , etc

console.log(newDate.toLocaleString('default',{ // to customise the localeString method output 
    weekday:"long"
}))