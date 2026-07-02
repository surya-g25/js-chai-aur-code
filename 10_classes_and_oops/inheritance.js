//********************************************** INHERITANCE **************************************
class User{ // PARENT CLASS
    constructor(username){ //a special function,runs automatically whenever an instance is created

        this.username=username
    }
    logMe(){
        console.log(`Username is:${this.username}`)
    }
}

class Teacher extends User{ //Teacher inherits properties of User, PARENT CLASS=>User, CHILD CLASS=>Teacher
    constructor(username,email,password){
        super(username) //this is called by default internally ,It means call the constructor of the parent class
        //Must call super constructor before accessing 'this',because the parent class must initialize the object first.
        this.email=email
        this.password=password       
    }
    addCourse(){
        console.log(`A new course was added by ${this.username}`)
    }
}

const chai=new Teacher("chai",'chai@gmail.com','123')
chai.logMe()
chai.addCourse()

const tea=new User("Tea")
// tea.addCourse() // tea instance of USer class does not have access to the addCourse method 
tea.logMe()