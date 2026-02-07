debugger

// In Object,if we try to access a property which is not present in that object,it will return "undefined" & window is Object.
console.log(window.username); // undefined
console.log(window.userAge); // undefined

console.log(username);  // Uncaught ReferenceError: Cannot access 'username' before initialization


const username = 'Anurag'
let userAge = 25

console.log(window.username); // undefined
console.log(window.userAge); // undefined



console.log(window.a); // undefined
console.log(this.a); // undefined
var a = 50

console.log(window.a);  // 50
console.log(this.a); // 50


// function creates their own execution context(local) scope.
// if function is removed from call stack then "local" scope is also removed from memory.
function add() {
  // debugger
  const username = 'Akash'
  const x = 5
  const y = 8
  console.log(x + y)
  console.log(username) // "Akash" because of scope chain / lexical scoping, it takes nearest/closest variable first then it will look outside.
}


function subtract() {
  const x = 15
  const y = 18
  console.log(x - y)
  console.log(username)
}

// console.log(x); // Uncaught ReferenceError: x is not defined because x is const inside function & it is function & block scoped.


add()
subtract()

console.log('Program Ended')

const obj = {}

// In Object,if we try to access a property which is not present in that object,it will return "undefined".
// console.log(obj.title); // undefined



/* 

### Notes:

### Scope
1. Var
  - hoisted & initialized so we acess before initialization & also with like this --> console.log(window.x)
  - Function Scope, Only cares about function boundaries.
  - Global Scope
  - No Block Scope(Even if you declare a "var" inside a block, you can still access it from the outside or have Access outside block)

2. let/const
  - hoisted but in TDZ
  - Block Scope
  - Function Scope
  - Global Scope
  - No access outside block(we can't access outside due to block level scope)

- const : immutable binding

- i noticed one thing when we run our code in the browser, if there is no error in our code, 
  then the browser will not stop execution of the code, it will run all the code, but if there is an error,
  then it will stop execution at that point and will not run the remaining code.

- let/const goes to the "script" scope but "var" goes to "Global(window)" scope.
- In Object,if we try to access a property which is not present in that object,it will return "undefined".

- one more thing i observed,in debug mode(debuuger),In console,if we try to access a variable which is in TDZ(temporal dead zone),
  inside window.add() it will throw "ReferenceError : cannot access 'x' before initialization".


1.What does local scope refer to in JavaScript?
ans: Variables accessible only within a specific function

2.What is global scope in JavaScript?
ans: Variables accessible anywhere in the code

3.When does a variable have global scope in JavaScript?
ans: When it is declared outside any function or block

4.Which keyword can be used to declare a variable with local scope in JavaScript?
ans: All of the above


### Homework
- learn about Scope chain & lexical Scoping in Js ? 
*/
