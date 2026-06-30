let name="surya"
let repoCount=50
console.log(name+repoCount+" value") // old way to concatenate strings

//modern way to concatenate string , known as STRING INTERPOLATION
console.log(`my name is ${name} and my repoCount is ${repoCount}`); 

const getName= new String('hites-hc-com') // another way to declare string , 
// this way will give us many methods to work with strings

console.log(typeof getName)// typeof => object
console.log(getName[0])// output is 'h'
console.log(getName.__proto__)
console.log(getName.length)
console.log(getName.toUpperCase())
console.log(getName.charAt(2))
console.log(getName.indexOf('t'))

const new_str=getName.substring(0,4)
console.log(new_str) // output is "hite"

const str2=getName.slice(-8,4) // in this method we can use NEGATIVE INDEXING
console.log(str2) //output is "hite"

const newString="    Surya     "
console.log(newString)
console.log(newString.trim())

const url="https://www.codehelp.com/surya%20prakash%20reja"
console.log(url.replace('%20','-')) // outpur is 'https://www.codehelp.com/surya-prakash%20reja'
console.log(url.includes('babbar')) //output is false

console.log(getName.split('-')) // output is [ 'hites', 'hc', 'com' ]