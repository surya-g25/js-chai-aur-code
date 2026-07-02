class User{
    constructor(username){
        this.username=username
    }
    logMe(){
        console.log(`Username: ${this.username}`)
    }
    static createID(){
        console.log('123')
    }
}

// const hitesh=new User('hitesh')
// hitesh.logMe()
// hitesh.createID() // 'hitesh' instance of User class cannot access static method

class Teacher extends User{
    constructor(username,email){
        super(username)
        this.email=email
    }   
}

const iphone=new Teacher('iphone','i@phone.com')
iphone.logMe()
// iphone.createID() // 'iphone' instance of Teacher class cannot access static method