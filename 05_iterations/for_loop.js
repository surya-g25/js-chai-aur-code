//**************************************** FOR LOOP ********************************

for (let index = 0; index < 10; index++) {
    const element = index;
    console.log(element)
}

// nested for loops
for(let i=0;i<10;i++){
    for(let j=0;j<10;j++){
        console.log(`${i} , ${j}`)
    }
}

//loops on array
const array=['flash','batman','superman']
for (let index = 0; index < array.length; index++) {
    const element = array[index];
    console.log(element)
}

//**************************************** BREAK and CONTINUE ********************************

// break
for(let i=1;i<=20;i++){
    if(i===5)
    {
        console.log("Detected 5")
        break;
    }
    console.log(i)
}

//continue
for(let i=1;i<=10;i++){
    if(i===5)
    {
        console.log("5 continued")
        continue;
    }
    console.log(i)
}