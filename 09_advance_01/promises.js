
// EXAMPLE: 01
const promise1=new Promise(function(resolve,reject){
    // do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log("Async task is complete.")
        resolve() // .then => resolve
    },1000)
})
promise1.then(function(){
    console.log("Promise-01 consumed.")
})

// EXAMPLE: 02 (direct implementation)
new Promise(function(resolve,reject){
    //do an asyn task
    setTimeout(function(){
        console.log('Async task 2 is completed.')
        resolve() // resolve => .then
    },1000)
}).then(function(){
    console.log('Promise-02 completed.')
})

// // EXAMPLE: 03 (passing the data through resolve)
// const promise3=new Promise(function(resolve,reject){
//     setTimeout(function(){
//         // does its async task
//         resolve({name:"surya",email:"surya@gmail.com",age:21})
//     },1000)
// })

// promise3.then(function(user){
//     console.log(user)
// })

// // EXAMPLE: 04 (learning about .catch and .finally)
// const promise4=new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=true
//         if(!error){
//             resolve({username:"surya",password:'surya@123'})
//         }
//         else{
//             reject('ERROR: Something Went Wrong')
//         }
//     },1000)
// })
// promise4.then(function(user){
//     console.log(user)
//     return user.username
// }).then(function(username){
//     console.log(username)
// }).catch(function(error){
//     console.log(error)
// }).finally(function(){
//     console.log('Promise is either resolved or rejected')
// })


// // EXAMPLE: 05 (learning about asyn-await function)
// const promise5=new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=true
//         if(!error){
//             resolve({username:'Javascript',password:'123'})
//         }
//         else{
//             reject('ERROR: JS Went Wrong')
//         }
//     },1000)
// })
// //this async-await function does not implicitly handle errors , we have to explicitly handle it
// async function consumePromise5(){
//     try{
//         const response=await promise5
//         console.log(response)
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// consumePromise5()

// // EXAMPLE: 06 (using await-async function with fetch)
// async function getAllUsers(){
//     try {
//         const response=await fetch('https://api.github.com/users/hiteshchoudhary')
//         const data=await response.json()
//         console.log(data)
//     } 
//     catch (error) {
//         console.log("E:",error)    
//     }
// }
// getAllUsers()

// EXAMPLE: 07 (using .then/.catch function with fetch)
fetch('https://api.github.com/users/hiteshchoudhary')
.then(function(response){
    return response.json()
})
.then(function(data){
    console.log(data)
})
.catch(function(error){
    console.log(error)
})