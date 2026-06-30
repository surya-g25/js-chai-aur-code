// ******************************** de-structuring the object ********************************
const course={
    name:"JS in hindi",
    price:"999",
    tutor:"Hitesh sir"
}

console.log(course.tutor) // 1 way to access
const {tutor: abc}=course // another way to access (De-structuring)
console.log(abc) 

//JSON format
//{
//    "name":"surya",
//    "age":21,
//    "tutor":"Hitesh sir"
//}