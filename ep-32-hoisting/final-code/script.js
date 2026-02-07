// "use strict"

// debugger

// this is hoisting
// hoisting means if we access a variable or function before its declaration, it will not throw an error.
console.log(a)  // undefined
var a = 'Anurag'



console.log("fullName",window.fullName); // "undefined"
// // if in "use strict" mode then it will throw error -- "Uncaught ReferenceError: fullName is not defined"
fullName = "Aakash"  
console.log(fullName);
console.log(window.fullName); // "Aakash"

/* 
### Observations
- Without var, let, or const, JavaScript creates an implicit global variable (only in non-strict mode).
- fullName becomes a property of the global object (window in browsers).
*/


hi()


// Function Definition
// Function Declaration

// this is hoisting
function hi() {
    console.log('Hello');
}

// this below code throw error due to function expressions and we are calling "undefined()" as function
// undefined() // Uncaught TypeError: undefined is not a function

// sayHi()  //  Uncaught TypeError: sayHi is not a function -> due to function expressions


// functions expressions with let/const
// sayHi() // Uncaught ReferenceError: Cannot access 'sayHi' before initialization


// Function Definition
// Function Expression 
// var sayHi = function() {    //anonymous function
//     console.log('Hiii');
// }

// let sayHi = function() {    //anonymous function
//     console.log('Hiii');
// }

// const sayHi = function() {    //anonymous function
//     console.log('Hiii');
// }

// - IIFE(Immediately Invoked Function Expression)

// sayHi()


// anonymous functions
// console.log(result(10,20)); // Uncaught TypeError: result is not a function - due to function Expression


var result = (a,b) => {
    return a + b;
}

// console.log(result(10,20));


/*
### Notes:

- we can't debug memory creation phase because it is handled by JS engine internally but we can debug code execution phase.
- hoisting means if we access a variable or function before its declaration, it will not throw an error.
- In case of variables declared with `var`, they are hoisted and initialized with `undefined`.
- In case of variables declared with `let` and `const`, they are hoisted but not initialized, leading to a "temporal dead zone" error if accessed before declaration.
- Function declarations are hoisted completely, meaning they can be called before their definition in the code.
- Function expressions are treated like variable declarations; they are hoisted but initialized with `undefined`, so calling them before their definition will result in an error.
- Hoisting is not a term normatively defined in the ECMAScript specification.

- function expression not hoisted but initialized as "undefined".

### Questions:
- what is Temporal Dead Zone(TDZ) ?
- is classes is also hoisted in JavaScript ? how ? why ? in depth explanation with first principle


1.What is hoisting in JavaScript?
ans: The process during the memory creation phase where variables, functions, and classes are allocated memory before execution

2.How does hoisting affect variable declarations in JavaScript?
ans: var is initialized to undefined, while let/const are hoisted but left uninitialized (TDZ) until their declaration line. 

3.Is it safe to access variables before their declaration in JavaScript?
ans: No, var variables return undefined, while let and const throw a ReferenceError (TDZ)

4.Does hoisting apply to function definitions as well as declarations in JavaScript?
ans: Yes, hoisting applies to function declarations, but not to function expressions or arrow functions

5.How does hoisting impact the order of execution of code in JavaScript?
ans:  It ensures that all variable and function declarations are processed before any code is executed 
*/