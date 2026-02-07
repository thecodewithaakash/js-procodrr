// function a(b) {
//   console.log(typeof b);
//   b();
// }

// a(function () {
//   console.log("Hi");
// });

/* 
- Correct Answer:
    - typeof b → "function" because functions have a distinct callable type in JavaScript.
    - b() executes the callback, printing "Hi".
    - Since a accepts a function as an argument, it is a Higher-Order Function.
    - b is the callback function.

*/

// Q2
// function test() {}

// test.age = 21;

// console.log(test.age); // 21

/* 
### What does console.dir(test) show?
    - When you expand test in the browser console, you will see:
    - age: 21 as a direct property of the function
    - [[Prototype]] pointing to Function.prototype
    - Inside prototype: → the object used when new test() is called

    - age is NOT inside prototype.
    - It is attached directly to the function object.

### Why does JavaScript allow this?
    - Functions in JavaScript are objects first, callable second.
    Technically:
        - Every function is an object created by the Function constructor
        - Objects can have properties
        - Therefore, functions can have properties

    This does not affect:
        - Function execution
        - Arguments
        - Return value
        - Prototype chain for instances
        - It only affects the function object itself.

- "In JavaScript, functions are first-class objects. They can be invoked like functions and also behave like objects by storing properties."
*/

// console.dir(test);

// This below code: I will understand later.

// function A() {}
// A.x = 10;

// const a = new A();
// console.log(a.x); // output is NOT 10 -> undefined

/* 
Why?
    - A.x → property on the function
    - a.x → looks inside A.prototype
    - They are different memory locations.
*/

// Q3

// function Foo() {}

// // breaking down the below two lines:
// Foo.bar = 10; // This is the callable object.
/* 
so now it looks like this:
Foo = {
  bar: 10,
  [[Prototype]]: Function.prototype
}
*/

// Foo.prototype.bar = 20; // This object is NOT the same as Foo function.

/* 
Foo.prototype = {
  bar: 20,
  constructor: Foo
}
This object is used only when new Foo() is called.
*/

// const f = new Foo();
// console.log(f);

// console.log(Foo.bar); // 10
// console.log(f.bar); // 20

// // mySide
// console.log(Foo.bar); // 10
// console.log(Foo.prototype.bar); // 20


// Q4. 

// with Arrow functions
// const add = () => {};
// console.log(add.prototype);  // undefined

// const newAdd = new add(); // Uncaught TypeError: add is not a constructor
// console.log(newAdd.prototype);

// with function keyword

// function add(){}
// console.log(add.prototype);  // {}

// const newAdd = new add()
// console.log(newAdd.prototype); // undefined

/* 
### Above code explanantion:
Step 1: What is prototype actually for?
    - The .prototype property exists only to support the new keyword.
    - When you do new Foo()
    - JavaScript looks for Foo.prototype
    - It assigns that object to the instance’s internal [[Prototype]]

Q. Can arrow functions be used with new?

Arrow functions:
    - Do not have a [[Construct]] internal method
    - Cannot act as constructors
    - Cannot be called with new
    - They do not need a .prototype.

- What JavaScript actually creates
    
code: function fn() {} 

JavaScript creates:
    - A function object 
    - A .prototype object automatically
- but with Arrow functions:
    - JavaScript creates:
        - A function Object
        - ❌ No prototype object
        - console.log(fn.prototype); // undefined
- .prototype exists only on functions(function keyword of Js) that can be used as constructors.
- Arrow functions:
    - No prototype
    - No this
    - No arguments
    - No new
*/

// Q5. 

// const Arrow = () => {};
// Arrow.age = 10;

// console.log(Arrow.age);
// console.dir(Arrow); // undefined


// if we nothing return then return value -> "Undefined" it means by default is "undefined"
// intentaionally we are returning "null".

// - “Arrow functions are callable objects but not constructible objects, so JavaScript does not create a prototype for them.”

// Q6. 

// function sum(a, b) {
//   a + b;
// }

// console.log(sum(10, 20)); // undefined, If a function completes execution without hitting a return statement, it implicitly returns undefined.

/* 
- Internally, Js Behaves like this:
function sum(a, b) {
  a + b;
  return undefined;
}
*/

// Q6.1 

// function sum(a, b) {
//   return;
// }

// console.log(sum(10, 20));  // undefined

// Q6.2 
// const add = (a, b) => {
//   a + b;
// };

// console.log(add(1, 2)); // undefined

// Q6.3 
// const add = (a, b) => a + b;
// console.log(add()); // NAN
// console.log(add(10,20));

// - “If a JavaScript function finishes execution without encountering a return statement, it implicitly returns undefined.”


// Q7.

// function a(b) {
//   console.log(typeof b); // String
// //   b(); // Uncaught TypeError: b is not a function

//   // best practices

// //   if(typeof b === 'function'){
// //     b()
// //   }
// }

// a("Hi"); // "Hi" is a primitive string & strings are not function,not callable


// Q8. 

// function a(b) {
//   b.count++; // JavaScript is pass-by-value, but for objects the value is a reference, that's a reason obj.count are also updating by 1.
// }

// const obj = { count: 0 };
// a(obj);

// console.log(obj.count); // 1

// Q8.1 
// function a(b){
//     return b++;
// }
// const b = 0;

// a(b)
// console.log(b);  // 0 because JavaScript is pass-by-value, but for objects the value is a reference,

/*
So: 
- Mutating object → visible outside
- Reassigning parameter → NOT visible outside
*/

// Q9. 

// function a(b) {
// //   b = { count: 100 }; // “Reassigning the parameter breaks the reference; it does not mutate the original object.”
//     // b.count = 100;
// }

// const obj = { count: 0 };
// a(obj);

// console.log(obj.count); // 0, because we are not mutating object  & “Reassigning the parameter breaks the reference; it does not mutate the original object.”

// Q10. 

// “JavaScript passes arguments by value, and for objects the value is a reference.”

// function fn() {}

// function modify(f) {
//   f.age = 30;
// }

// modify(fn);

// console.log(fn.age); // 30 because fn() is a function object,Objects (including functions) are passed as a reference value


// - fn → function object
// - f → copy of reference to the same function object
// - Mutation affects both

// - “Functions are objects, so mutating a function’s property behaves the same as mutating any object.”



// Q11. 

// function Test() {}

// Test.age = 40; // Adds "age" to the function object due to property assignment inside Object
// Test.prototype.age = 50; // Adds "age" to the prototype object,This property is shared by instances created via new

// const t = new Test();

// console.log(Test.age); // 40 -> Test → Function.prototype -> 40  
// console.log(t.age); // 50 -> t → Test.prototype → Object.prototype -> 50


/* 
### The Above explanation :

This creates two different objects:
    - Function object → Test
    - Prototype object → Test.prototype
    - They are not the same object.

- “Properties on the constructor function and properties on its prototype live in different objects.
     Instances access prototype properties through the prototype chain.” ->  Function.property ≠ Function.prototype.property

*/


// Q12. 

// “hof is a higher-order function because it returns a function that closes over the callback and executes it later.”
// function hof(cb) {
//   return function () {
//     cb();
//   };
// }

// function sayHi() {
//   console.log("Hi");
// }

// const x = hof(sayHi);
// x(); // “returning a function that closes over the callback”


// Q13. 
// - Closures preserve references, not snapshots.
// - “The closure retains a reference to the same function object, so mutations persist across invocations.”

// function hof(cb) {
//   cb.count = 0;
//   return function () {
//     // cb.count++; // 0 -> 1 , Increment happens before logging that's a reason first count is 1 then 2;
//     // console.log(cb.count); 

//     // if we want first 0 , 1
//     console.log(cb.count++); // 0 1
    
//   };
// }

// function fn() {}

// const x = hof(fn);
// x(); // 1
// x(); // 2


// Q14. 

function hof(cb) {
  cb.age = 10;
  return function () {
    console.log(cb.age);
  };
}

function Test() {}

const x = hof(Test);
x(); // 10
console.log(Test.age); // 10




// convert Array to Object by ID
// const users = [
//     {id:1,name:"A"},
//     {id:2,name:"B"}
// ]



// result
// const users2 = {
//     1:{
//     name:"A"
//     },

//     2:{
//         name:"B"
//     }
// }

// console.log(users2);

// let obj = {}

// for (let i = 0; i < users.length; i++) {
//     obj = {...obj,user:users[i]}
// }

// console.log(obj);






/* 
### Questions:
- typeof b → "function" because functions have a distinct callable type in JavaScript.? why ? how ? as a first principle
- What is constructor in JavaScript ?
- How many things are Objects in JavaScript ? 
- Why so many things are Objects in JavaScript ? think as a First principle ? 
- when Return value is come undefined/null/NaN/0/1/False/true/{}/[] ?
- is JavaScript passes a reference copy by default ? 
- pass by Value & pass of reference in JavaScript ? 
- how i make pass by value to pass by reference ?
- how i make pass by reference to pass by value ?

#### Note:
- don't be  panic, be patient, understand & observe the question then answer it properly.
- JavaScript is pass-by-value, not pass-by-reference, by default 
*/
