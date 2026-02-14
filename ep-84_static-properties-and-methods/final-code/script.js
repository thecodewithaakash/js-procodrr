class CreateUser {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // Static members belong to the class, not the instance—so instances cannot access them.
  // it is used for class-level data or utilities shared across all objects.
  static run = "running";

  // static getFullName = function () {
  //   return this.firstName + " " + this.lastName;
  // };

  // static block - **Yes — a static block runs automatically once when the class is loaded, without being explicitly called.**
  static {
    console.log(this); // it is pointing to the - "createUser" class.
    console.log('hello,mom!');
    
    this.hi = 'hello'
    this.getFullName = function() {
      return this.firstName + ' ' + this.lastName
    }

    // console.log(this.getFullName());
    // console.log(this.hi);
  }

  getBirthYear() {
    return new Date().getFullYear() - this.age;
  }
}

// if property
// CreateUser.myName = "Aakash Saha"; // CreateUser.myName = "Aakash Saha"; // static property

// const user1 = new CreateUser("Aman", "Mishra", 32); // user1 only has instance properties,Static fields live on CreateUser, not user1
// const user2 = new CreateUser("Anurag", "Singh", 72);

// console.log(user1); // we can't access static property here
// console.log(user1.run); // undefined because static members are stored on the constructor (class), not on the instance.

// but we can
// console.dir(CreateUser);
// console.log(CreateUser.run);
// console.log(CreateUser.myName);

// Prototype properties are accessible only via instance objects, not directly on the class (static).
// console.log(CreateUser.getBirthYear()); // Uncaught TypeError: CreateUser.getBirthYear is not a function.

// but if we add "static" keyword at the start of any methods/field then it is accessible via "createUser" class.
console.dir(CreateUser);
// console.log(CreateUser.getFullName());  // undefined undefined due to "this" keyword context.


// CreateUser (class)
//  ├─ static run
//  ├─ static myName
//  │
//  └─ prototype
//       └─ instance methods
//           ↓
//        user1 (object)
