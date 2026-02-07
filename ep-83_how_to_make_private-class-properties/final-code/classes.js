class CreateUser {
  #age // if we not write here then i got --> Uncaught SyntaxError: Private field '#age' must be declared in an enclosing class 
  constructor(firstName, lastName, age) {
    this.firstName = firstName
    this.lastName = lastName
    // this._age = age; // convention/assumption it is considered/represent as a Private but even we can access outside - old time
    this.#age = age  
  }

  h2 = " Hello,Mom!"
  #hi = 'Hello World'
  getBirthYear() {
    console.log(this.#hi)
    console.log(this.#getFullName())
    return new Date().getFullYear() - this.#age
  }
  #getFullName() {
    return this.firstName + ' ' + this.lastName
  }
}

const user1 = new CreateUser('Aman', 'Mishra', 32)
const user2 = new CreateUser('Anurag', 'Singh', 72)

console.log(user1);
// console.log(user1.h2); // it is accessible because it is public class field
// console.log(user1.hi); // undefined because "h1" is a private property of class createUser
// console.log(user1.age); // undefined
// console.log(user1.#age); // Property '#age' is not accessible outside class 'CreateUser' because it has a private identifier.

console.log(user1.getBirthYear());
// console.log(user1.getFullName()); // user1.getFullName is not a function because it is private
console.log(user1['#age']); // undefined




// const a = {
//   name:"Aakash saha",
//   // #age:21 // Unexpected identifier '#age' - in Objects, we can't define private field like this.. -> Private identifiers are not allowed outside class bodies
//   '#age':21
// }

// // console.log(a.#age); // Private field '#age' must be declared in an enclosing class 
// console.log(a['#age']); // but we can access "private" field like this, means it's not fully private field




/*
### Notes:
- https://caniuse.com/?search=private+class+field

### Questions:

1.What new feature related to private properties was introduced in JavaScript?
ans: Private class fields

2.What are the features collectively called private properties in JavaScript?
ans: Instance fields, Instance methods, Class fields, Class methods

3.How are private properties declared in JavaScript classes?
ans: Using the hash prefix convention

4.What is the syntax error when referring to private properties from outside of a class in JavaScript according to the sources?
ans: Syntax error Private field must be declared in an enclosing class

5.What is the primary way to access a private property in JavaScript classes according to the sources?
ans: Using dot notation
*/