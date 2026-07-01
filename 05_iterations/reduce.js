//**************************************** REDUCE ********************************

// it returns a new array
const nums=[1,2,3,4,5]

// in normal function
// const nums2=nums.reduce( function(acc,num){
//     console.log(`acc:${acc} , curr:${num}`)
//     return acc+num
// },0 ) // 0 is the initial value
// console.log(nums2)

//in arrow function
const nums3=nums.reduce( (acc,num)=>acc+num,0 )
console.log(nums3)


// real life implementation of REDUCE
const cart=[
    {
        item:"js course",
        price:900
    },
    {
        item:"mobile phone",
        price:20000
    },
    {
        item:"laptop",
        price:1000
    },
    {
        item:"clothes",
        price:1300
    },
    {
        item:"headphone",
        price:3200
    },
]
const priceToPay=cart.reduce( (acc,obj)=>acc+obj.price,0)
console.log(priceToPay)