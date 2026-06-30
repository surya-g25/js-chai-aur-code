// IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)

(function chai(){
    console.log("DB CONNECTED")
})();
//here , first () is used for function declaration and second () is for execution 
// and , we have to include the semicolon at the end , otherwise it will give error 

// Normally JavaScript inserts semicolons automatically (ASI - Automatic Semicolon Insertion), 
// but it doesn't insert one before a line starting with ( because ( can legally continue the 
// previous expression. So, given code is considered one expression instead of two separate statements
// without semicolon

(function code(){
    console.log("DB CONNECTED 2")
})();

((name)=> {
    console.log(`DB CONNECTED 3 ${name}`)
})('hitesh');