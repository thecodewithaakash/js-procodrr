
// difference between parameter & argument.
// function test(parameter){
    //   console.log(parameter);
// }

// test('argument')


// // Function Declaration

// console.log(square(2)); // we can access before initialization.

// function square(num){
//     return num * num
// } 

// // Function Expression

// square(2) // Uncaught ReferenceError: Cannot access 'square' before initialization

// anonymous function

// const square = function(num) {
//     return num * num
// }

// // Arrow Function Expression

// square(2) // Uncaught ReferenceError: Cannot access 'square' before initialization

// const square = (num) => {
//     return num * num  // explicit return
// }

// Arrow function with implicit return 
// const square = (num) => num * num  // implicit return

// when we have only one parameter/argument then no need to add bracket/parentheses.
// const square = num => num * num

// const add = (a, b) => a + b

// with parentheses
const random = () => (Math.floor(Math.random() * 10) + 1)

// without parentheses
// const random = () => Math.floor(Math.random() * 10) + 1

// anonymous as well as arrow functions inside setTimeout
// setTimeout(() => {
//     console.log('hiii');
// }, 2000)


/* 
### Notes:
- implicit means "automatic"
- explicit means "mannually"

### Questions:

1.What is an arrow function in JavaScript?
ans: A shorthand syntax for writing anonymous functions using the => arrow operator.

2.How do arrow functions differ from other function declarations in JavaScript?
ans: They have a special syntax using the => arrow operator and do not require the function keyword. 

3.What are the advantage of using arrow functions in JavaScript?
ans: They have a shorter syntax compared to regular function declarations.
- They automatically bind to the this value of the enclosing scope.

4.Which of the following statements about arrow functions in JavaScript is true?
ans:Arrow functions have a concise syntax and can omit curly braces for single-line expressions.

5.How do arrow functions handle the this keyword compared to regular functions?
ans:Arrow functions automatically inherit the this value of the enclosing lexical scope.
*/