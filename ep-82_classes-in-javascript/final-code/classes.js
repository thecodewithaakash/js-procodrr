
// A class is a user-defined blueprint or prototype from which objects are created.
// It represents the set of properties or methods that are common to all objects of one type.

// class CreateUser {};

// CreateUser.prototype.getBirthYear = function() {
//   return new Date().getFullYear() - this.age
// }

// CreateUser.prototype.getFullName = function() {
//   return this.firstName + ' ' + this.lastName
// }


// console.log(typeof CreateUser); // "function", because behind the scene "class" is a constructor function
// console.dir(CreateUser);

// CreateUser() // Uncaught TypeError: Class constructor CreateUser cannot be invoked without 'new' keyword.

// const data = new CreateUser();
// console.log(data); // CreateUser {}


// const user1 = new CreateUser('Aman', 'Mishra', 32)
// const user2 = new CreateUser('Anurag', 'Singh', 72)

// console.log(user1);
// console.log(user1.getBirthYear());
// console.log(user2.getBirthYear());
// console.log(user1.getBirthYear === user2.getBirthYear); // "True"



// better way 

class CreateUser {
  // inside "constructor",we can access our arguments passed values.

  // this "contructor" runs automatically when we create an object of the class, and it is used to initialize the properties of the class.
  // -> new CreateUser() -> constructor() will be called automatically, and it will initialize the properties of the class with the values passed as arguments.

  constructor(firstName, lastName, age) { // constructor method

    // console.log("hii"); // it's called - how many times our "constructor" called -> new CreateUser()
    // console.log(this); // pointing to the object which is being created by the class, and we can access that object properties by "this" keyword.
    
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
  }

  // console.log("hello,mom!"); // we can't directly write console's inside classes.
  

  // this is will stored in the prototype of the class, and it will be shared by all the objects created by the class.
  getBirthYear() {
    // console.log("Hello,mom!");  
    return new Date().getFullYear() - this.age
  }
  getFullName() {
    return this.firstName + ' ' + this.lastName
  }
}

const data = new CreateUser();
console.log(data); // CreateUser {firstName: undefined, lastName: undefined, age: undefined}


const user1 = new CreateUser('Aman', 'Mishra', 32)
const user2 = new CreateUser('Anurag', 'Singh', 72)

console.log(user1);
console.log(user1.getBirthYear());
console.log(user2.getBirthYear());
console.log(user1.getBirthYear === user2.getBirthYear); // "True"



/* 
### Notes:
- 

### Questions:
- BTS, class is a constructor function ? so can i implement my own custom class ? 

*/