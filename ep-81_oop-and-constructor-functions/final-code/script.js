// this function act as 'polymorphic function' because it's behavior is changing according to the context where it's being used - polymorphism
// polymorphism -> many forms like Animals can take many forms like Dog, Cat, Lion etc
// here getBirthYear function is taking many forms according to the Object which is calling it.

// function getBirthYear(){
//   // pointing to the that Object where this function is being called like outside it's pointing to window object,
//   // if called by user1 object it's pointing to user1 object
//   console.log(this); // it's pointing to the that Object  -> where this function is being called like outside it's pointing to window object & user1 object.
//   return new Date().getFullYear() - this.age
// }

// console.log(this); //  pointing to the window Object...it's changing according to the context where it's being used..

// Note : in above ,we are achieved polymorphism but we break "encapsultion" & abstraction principle of OOP here

// function createUser(firstName, lastName, age) {
//   const user = {
//     firstName,
//     lastName,
//     age,
//     getBirthYear,
//   };
//   return user;
// }

// const user1 = createUser("Aman", "Mishra", 32);
// const user2 = createUser("Anurag", "Singh", 72);
// console.log(user1.getBirthYear());
// console.log(user1.getBirthYear === user2.getBirthYear); // true because both are pointing to the same function in the memory.

// createUser itself is also an Object in JavaScript so we can add properties to it like below:

// createUser.hello = "World"; // here "hello" is a key & "World" is a value
// console.log(createUser.hello);
// console.log(createUser["hello"]);

// const hello = "hello";
// createUser[hello] = "World";
// console.log(createUser.hello); // key is hello
// console.log(createUser["hello"]); // key is hello
// console.log(createUser[hello]); // here hello is a variable whose value is "hello" so it's looking for the key "hello"

// console.dir(createUser);

/* 
createUser.hello → hello is the key
createUser.hello = "World" → creates a property
createUser[hello] ❌ → looks for a variable hello; should be createUser["hello"]
*/

// better way
// this is a "Constructor function" which is used to create Objects in JavaScript, 
// it's a convention to start with capital letter to differentiate it from regular functions.
// function createUser(firstName, lastName, age) {
//   const user = {
//     firstName,
//     lastName,
//     age,
//     getBirthYear:createUser.commonMethods.getBirthYear
//   };
//   return user;
// }

// so now it follow "encapsulation" & abstraction principle of OOP.

// createUser.commonMethods = {
//   // getBirthYear: function() {
//   //   return new Date().getFullYear() - this.age;
//   // },

//   getBirthYear () { // this method act as -> polymorphism,encapsulation & abstraction.
//     return new Date().getFullYear() - this.age;
//   },
// };

// console.dir(createUser);
// console.log(createUser.commonMethods);

// console.log(getBirthYear()); // Uncaught ReferenceError: getBirthYear is not defined so "encapsulation" is achieved here.

// const user1 = createUser("Aman", "Mishra", 32);
// const user2 = createUser("Anurag", "Singh", 72);
// console.log(user1.getBirthYear());
// console.log(user1.getBirthYear === user2.getBirthYear); // "true" because both are pointing to the same function in the memory.

// optimized way using Constructor Function

// in every function , there is an hidden property called "prototype" with 'constructor' key pointing to the function itself.
// prototype -> constructor: ƒ sayHi()i

// function sayHi(){
//   // console.log("Hello,mom!");
//   // return 'Hello,mom!';

//   console.log(this);

// }

// console.log(sayHi()); // here "this" is pointing to the window Object because it's called in the global context.
// // console.dir(sayHi)

// // here below , we are using 'new' keyword to create an Object from the sayHi function, this will return an empty Object.
// // "new" keyword use for creating Object using Constructor Function.- it's returns a newly created Object from the Constructor Function.

// const newSayHi = new sayHi(); // here sayHi is acting as constructor function
// console.log(newSayHi); // sayHi {}, but "this" is pointing to the newly created Object because it's called in the context of that Object.

// it means "this" is pointing to that Object where the function is being called.
// so in Constructor Function , "this" is pointing to the newly created Object.
// console.log(sayHi()); // here "this" is pointing to the window Object because it's called in the global context.


// function createUser(firstName, lastName, age) {
//   this.firstName = firstName;
//   this.lastName = lastName;
//   this.age = age;
// }

// "new" keyword returns newly created Object by using constructor function ->createUser()
// const newCreateUser = new createUser();
// const newCreateUser = new createUser("Aakash", "Saha", 21);
//  const newCreateUser = new createUser("Aakash");
// console.log(newCreateUser);

// console.dir(createUser)

// const user1 = createUser("Aman", "Mishra", 32);
// const user2 =  createUser("Anurag", "Singh", 72);
// // console.log(user1); // it's return "undefined" because we does not return anything inside createUser() function.

// // Since we are not using "new" keyword here , so "this" is pointing to the window Object.
// // So the properties are being added to the window Object.but only last assignment will persist for each property. -> user2 only

// console.log(window.firstName); // if not found in window Object , it will return "undefined"
// console.log(this.lastName);
// console.log(window.age);


// const user1 = new createUser("Aman", "Mishra", 32);
// const user2 = new createUser("Anurag", "Singh", 72);

// console.log(user1);
// console.log(user2);

// console.log(createUser.prototype);
// console.log(createUser.prototype.constructor);

// console.log(user1.__proto__);
// console.log(user1.__proto__.constructor);
// console.log(user1.constructor);

// constructor function starts with capital letter by convention to differentiate it from regular functions.
function CreateUser(firstName, lastName, age) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
}



const user1 = new CreateUser("Aman", "Mishra", 32);
const user2 = new CreateUser("Anurag", "Singh", 72);

// this below method will be available to all the Objects created from createUser constructor function even also createUser function itself.
// this is polymorphism
CreateUser.prototype.getBirthYear = function () {
  return new Date().getFullYear() -  this.age;
}

CreateUser.prototype.getFullName = function (){
  return this.firstName + ' ' + this.lastName;
}

// console.log(CreateUser.prototype);
// console.log(user1.__proto__);

// console.log(user1.__proto__.getBirthYear()); // it will return "NaN" because "this.age" is undefined here as "this" is pointing to the prototype Object where there is no age property.

// but if we do like this: 
// createUser.prototype.age = 21;
// console.log(user1.__proto__.getBirthYear()); // now it will return 2005 because "this.age" is 21 here as "this" is pointing to the prototype Object where age property is 21 now.

// here we achieved inheritance, child objects can access parent methods.
// console.log(user1.getBirthYear());


// "True" because "getBirthYear" is saved in same memory location.it's only created once -> inside createUser objects -> constructor prototype -> so we are able to access inside child objects user1 & user2.
// console.log(user1.getBirthYear === user2.getBirthYear); 

console.log(user1.getFullName());



// ### Observations:
// - in JavaScript, functions are also Objects.
// - every function has a  property called "prototype" which is also an Object.
// - "prototype" Object has a key called "constructor" which is pointing to the function itself.
// - when we create an Object using "new" keyword by using  constructor function, the newly created Object's hidden property "__proto__" is pointing to the constructor function's "prototype" Object of that function.
// - we can add methods to the constructor function's "prototype" Object, so that all the Objects created from that constructor function can access those methods via their hidden "__proto__" property.
// - this way we can save memory as the method is not created for each Object but shared among all the Objects via prototype chain.





const arr1 = [1, 2];
const arr2 = [3, 4];

/* 
### Notes:
- 'this' keyword provided by browser
- Global scope, Script scope, Module scope, Function scope, Block scope, Lexical scope, Closure scope, `with` scope (deprecated), and Browser scopes: Window (global object), Document, Event scope, Web Worker scope.


### Questions:
- properties vs keys in Objects?
- properties vs methods in Objects?
- prototype chain in javaScript ? prototype inheritance by frontend masters

*/
