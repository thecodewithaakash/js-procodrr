// new Date().getFullYear() - user.age

// abstraction means hiding unnecessary details and showing only essential information to the user.
function getAgeYear(age) {
  return new Date().getFullYear() - age;
}

// console.log(getAgeYear(21));

// const user = {
//   firstName: "Aakash",
//   lastName: "saha",
//   age: 21,

//   // encapulation means wrapping data and code together inside a single entity & data hiding.
//   // here getAgeYear is method of user object that is single entity but it is not data hiding because we can access user.age from outside also.
//   getAgeYear: function () {
//     return new Date().getFullYear() - user.age;
//   },
// };

// console.log(user.getAgeYear());

// factory function
function createUser(firstName, lastName, age) {
  // in es6 we can directly write like this when key and value both are same.
  const user = {
    firstName,
    lastName,
    age,
    getAgeYear() { // in es6 we can directly write methods like this without function keyword.
      // methods
      // return new Date().getFullYear() - user.age;
      // return new Date().getFullYear() - this.age;
      // return getAgeYear(this.age);

      return new Date().getFullYear() - age;
    },
  };

  return user;
}



const user1 = createUser("Aman", "Mishra", 32);
const user2 = createUser("Anurag", "Singh", 72);

// below code return -> "false" because both are different method in memory.so this is the problem with factory function.we are creating same method again and again in memory for each object.
// we can solve this problem by using prototype in constructor function.
// console.log(user1.getAgeYear === user2.getAgeYear); 

const arr1 = [1, 2];
const arr2 = [3, 4];

// console.log(arr1 === arr2); // false  here also both are different array in memory.so this is same problem like above.
// console.log(arr1.pop());
// console.log(arr1);
console.log(arr1.pop === arr2.pop); // "true" because pop method is in prototype of array.so both are accessing same method from prototype.


// abstraction : showing neccessary details only.
// encapsulation : hiding data to restrict access from outside.

/* 
### Notes:
- OOP means everything like data,code,logic wrap inside a Objects.
- Angular based on OOP but React mainly based on functional Programming.

### Questions:
- what is Object oreinted programming Exactly ? as a first principle ?
- why we need this OOP Paradigm ? what real world problems it solves ?
- can we  solve that problems OOP ? if yes then why we need OOP ? 
- can we achieve abstraction in functional programming ? 
- can we do OOP in a functiona Programming way ? 
- how to see variable/Object/method/function address in devTools ? 
*/


/* 
1.What is Encapsulation in JavaScript?
ans: The process of hiding the implementation details of an object and only exposing the necessary functionalities.

2.What is Abstraction in JavaScript?
ans: A way to hide internal implementation details of an object.

3.What is a Factory Function in JS?
ans: A function that creates and returns an object.

4.Why do we need Constructor Functions in JavaScript?
ans: To create a new object
*/