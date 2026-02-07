debugger

// sayHi()

// const username = 'Anurag'
// const userAge = 25

// function sayHi() {
//     const a = 14
//     const b = 12
//     add(7, 9)
// }

// function add(x, y) {
//     kuchhBhi()
//     return x + y
// }

// function kuchhBhi() {
//     console.log('Kuchh bhi');
// }

function introduceMe() {
    console.log('Hi, My name is Anurag.');

    // create infinite execution context until maximum call stack not exceeded.
    introduceMe() // recursion : No base condition → infinite recursion → call stack overflow -> RangeError: Maximum call stack size exceeded
}

introduceMe()

console.log('Program Ended');


/* 
### Notes:
- **Call Stack** is a mechanism that helps the JavaScript engine **track function execution order** by pushing function calls onto callStack and removing them off when they finish execution.
- After a function is popped/removed from the call stack, its execution context is removed/erased that function and no longer accessible.
- if callStack empty then it means our program is end.
- The JavaScript **call stack follows the LIFO principle** — **Last In, First Out**.
- press F9 for moving next step of debugger.


1.What is execution context in JavaScript?
ans: The environment in which JavaScript code is executed, including variable scope and function declarations

2.What is the call stack in JavaScript?
ans: A mechanism for managing the order of function calls and their execution contexts

3.Why is understanding the call stack crucial for debugging and optimizing code in JavaScript?
ans: It provides insights into the order of function calls and helps identify errors and performance bottlenecks 

4.What happens when the call stack becomes too large in JavaScript?
ans: A call stack overflow error occurs, indicating that there are too many nested function calls

5.When is an execution context created for each function call in the call stack?
ans: For every function call, synchronous or asynchronous
*/