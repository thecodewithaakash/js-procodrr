
// [[Prototype]]: HTMLHeadingElement means the object is created using the HTMLHeadingElement class, and
//  it inherits all properties and methods defined on HTMLHeadingElement through the prototype chain.

// Additionally, since HTMLHeadingElement itself extends HTMLElement,
// the object also inherits all properties and methods from HTMLElement through the prototype chain.

// console.dir(document.querySelector("h1")); // [[Prototype]]: HTMLHeadingElement -> also inherit from HTMLElement
// console.log(HTMLHeadingElement); // constructor function

/*
  ProtoType Inheritanceh chain example of HTMLHeadingElement
  HTMLHeadingElement
    ↓
  HTMLElement
    ↓
  Element
    ↓
  Node
    ↓
  EventTarget
    ↓
  Object

- An HTMLHeadingElement inherits all properties and methods from HTMLElement, Element, Node, and EventTarget via the prototype chain.
- The prototype chain in JavaScript ends at **`Object.prototype`** because it is the **root/base object**. 
Every object ultimately inherits from it, and since `Object.prototype.__proto__` is `null`,
 there is **no parent object beyond it**, so the chain stops there.

*/

// console.dir({}) // protoType : Object
// console.dir([]) // prototype : Array -> Object
// console.dir(function hii(){}) // prototype: function -> Object


class Person {
  live() {
    console.log("living");
  }
}

const person1 = new Person();
console.log(person1);
// console.log(person1.__proto__);
// console.log(person1.constructor.name); // Person

//  in JavaScript, calling super() is mandatory in a derived class if you use this.
// if you don’t use this and don’t define a constructor, super() isn’t required explicitly.
// here "Test" class is derived class & Person class is Parent/Base class.

// class Test extends Person{

// }

// class Test extends Person{
//   constructor(){
//     // Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
//   super();  // if we use "this" keyword and constructor then it is mandatory to use "super()" keyword.
//   }
// }

const test1 = new Test();
console.log(test1.live());


class User extends Person {
  constructor(firstName, lastName, age) {
    // in JavaScript, calling super() is mandatory in a derived class if you use this.
    super(); // Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  getBirthYear() {
    return new Date().getFullYear() - this.age;
  }

  work() {
    console.log("user is working");
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(value) {
    const [firstName, lastName] = value.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

const user1 = new User('Aman', 'Mishra', 32)
const user2 = new User('Anurag', 'Singh', 72)

console.log(user1);
// console.log(user1.constructor.name);



// console.log(user1.live());
// console.log(user1.fullName);
// console.log(user1.getBirthYear());

// class Student {} // check without inheritance
// class Student extends User {} // check with inheritance

// const student1 = new Student("Aman", "Mishra", 32, "BCA");
// console.log(student1);


// class Student extends User {
 
//   // Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor.
//   // A derived class (or subclass) is a new class created from an existing base class, inheriting its members, methods, and properties.
//   // here "Student" is a derived class -> means "student" inherit properties form "User" class.

//   constructor(firstName, lastName, age, standard){
//     // We call super(firstName, lastName, age) to invoke the parent class constructor so that "this" in the child class can access and initialize the parent’s properties.
//     super(firstName, lastName, age)
//     this.standard = standard;
//   }
//   study() {
//     console.log("studying");
//   }
// }

// const student1 = new Student("Aman", "Mishra", 32, "BCA");
// console.log(student1); 

class Student extends User {
  constructor(firstName, lastName, age, standard) {
    super(firstName, lastName, age);
    this.standard = standard;
  }
  study() {
    console.log("studying");
  }
}

const student1 = new Student("Aman", "Mishra", 32, "BCA");
console.log(student1); // prototype: User -> Person -> Object

// console.log(student1.getBirthYear());
// console.log(student1.fullName);
// console.log(student1.study());
// console.log(student1.standard);

// let proto = Object.getPrototypeOf(student1);

// while (proto) {
//   console.log(proto.constructor.name); // Student -> User -> Person -> Object
//   proto = Object.getPrototypeOf(proto);
// }



class Employee extends User {
  constructor(firstName, lastName, age, company) {
    super(firstName, lastName, age);
    this.company = company;
  }

  // ### Method overriding
  // If Employee defines its own work(), it overrides User’s work().
  // Employee’s work() is called, not User’s.
  // JavaScript looks for the method on the object first, then up the prototype chain.
  work() {
    console.log("Working");
  }


}



const employee1 = new Employee("Anurag", "Singh", 20, "Google");
console.log(employee1);

// console.log(employee1.getBirthYear());
// employee1.fullName = 'Aakash saha'
// console.log(employee1.fullName);
// console.log(employee1.work());


/* Above observations
  - person prototype is -> Object & constructor is -> Person
  - user prototype is -> Person & constructor is -> User 
  - student prototype is -> User & constructor is -> Student
  - employee prototype is -> User & constructor is -> Employee 

- when you use the extends keyword, JavaScript sets up the prototype chain so the child’s prototype points to the parent’s prototype (e.g., User → Person → Object).
- but "Object.prototype is the root of the JavaScript prototype chain, and it ends at null."

  - flow like this(User1): User -> Person -> Object
  - flow like this(student1): Student -> User -> Person -> Object
  - flow like this(employee1): Employee -> User -> Person -> Object 
  - Person inherit kr raha hai Object ko, User inherit kr raha hai Person ko, Student inherit kr raha hai User ko, Employee inherit kr raha hai User ko,

  so at the end -> all JavaScript inheritance ultimately starts from Object.prototype and ends at null.


  - `super` calls the **parent class’s constructor or methods**, allowing a child class to access and initialize **inherited properties and behavior**.

    **Question:**
    When a class extends another class in JavaScript, does its prototype inherit from the parent class’s prototype?

    **Answer:**
    Yes — when a class extends another class, its prototype is automatically linked to the parent class’s prototype,
    so methods are resolved from the child to the parent through the prototype chain.

*/

/* 
### Notes:
- a JavaScript class is a type of object

### Questions:
- ProtoType chain ? first principle ? 
- JavaScript looks for the method on the object first, then up the prototype chain. ? deep dive

*/