
//**************************************** FOR EACH LOOP ********************************

// for each loop on arrays
const arr=[10,20,30,40,50]

// METHOD 1: by using normal fucntion
arr.forEach( function (val){ 
    console.log(val)
})

// METHOD 2: by using arrow fucntion
arr.forEach( (val)=>{
    console.log(val)
})

// METHOD 3: by declaring and using function as seperate 
function printMe(val){
    console.log(val)
}
arr.forEach(printMe)

// complete FOR EACH loop is ,
arr.forEach((val,index,arr)=>{
    console.log(val,index,arr)
})


// FOR EACH loop on ARRAYS containing OBJECTS
const coding=[
    {
        langName:'javascript',
        langFileName:'js'
    },
    {
        langName:'java',
        langFileName:'java'
    },
    {
        langName:'python',
        langFileName:'py'
    }
]

coding.forEach( (item)=>{
    console.log(item.langName)
})


// what does FOR EACH loop returns 
const codes=['js','cpp','rb','py']
const values=codes.forEach( (item)=>{
    console.log(item)
    return item
})
console.log(values) // this will return undefined , as FOR EACH loop returns nothing (undefined)
// to return items based on call back function, we use FILTER