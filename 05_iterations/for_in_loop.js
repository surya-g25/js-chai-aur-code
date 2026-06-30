//**************************************** FOR IN LOOP ********************************

const obj={
    js:'javascript',
    cpp:'c++',
    rb:'ruby',
    swift:'swift by apple'
}

// way to iterate over OBJECT to get its key and values by using FOR IN loop
for( const key in obj){
    console.log(`${key} is shortcut for ${obj[key]}`) 
}

// when we iterate over ARRAY using FOR IN loop ,
// then it return index , not values
const arr=[10,20,30,40,50]
for(const key in arr){
    console.log(key) // return [0,1,2,3,4]
}


// we cannot use FOR IN loop on MAP, because map is not iterable