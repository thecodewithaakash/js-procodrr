console.log('setTimeout & setInterval in Js');


// Q1. 
// function a() {
//   console.log('A');
// }

// setTimeout(a(), 1000); // internally --> setTimeout(undefined, 1000);
// setTimeout(a, 0);

// console.log('B');

/* 
- setTimeout(a(), 1000); : we are calling a() function immediately so it's return undefined so it's run immediately before delay time bceause it's return undefined.
    - No function is scheduled
    - No delayed execution will happen
    - so this will run first &  immediatley because no function delay
    - internally --> setTimeout(undefined, 1000);

- console.log('B'); // then this will run 
    - Synchronous code
    - Executes immediately

- setTimeout(a,0) : it will goes in macrotask queue
    - a(function reference) is passed correctly
    - Timer is registered with 0 ms delay
    - Callback is queued in the macrotask queue
    - will execute after the current call stack is empty

### Event loop phase:
    - Call stack is empty
    - setTimeout(a, 0) callback executes


*/

// Q2. 

// let x = 10; // declared, initialized in Global Space.

// setTimeout("console.log(x)", 0); // At execution time, x === 20


// x = 20; // The same global variable is mutated before the timer executes.

// console.log('Done');

/* 
- console.log('Done'); // it will run first due to synchronous code

- setTimeout("console.log(x)", 0); // it will & print 20
    - A string is passed, not a function.
    - Browser behavior:
        - The string is stored
        - Execution is deferred
        - The string is evaluated later, not now
        - No value of x is captured here.
        - The same global variable (x) is mutated before the timer executes.

#### Event loop executes macrotask
    - The string is executed as code // internally similer --> eval("console.log(x)")
    - At execution time, x === 20

### Observations:
    - “String passed to setTimeout is evaluated like eval”
    - “Variable lookup happens at execution time, not scheduling time”

*/

// Q3. 

// function test() {
//   console.log(arguments.length); // 3 ->  ['A',100,true]
//   console.log(arguments[0]); // A
//   console.log(arguments[3]); //  undefined,Index 3 does not exist
// }

    
// ❌ arguments is NOT deprecated
//     - Correct statement:
//         - arguments still works
//         - But it is discouraged in modern JavaScript
// Preferred alternatives: why ?
    // - Arrow functions do not have arguments
    // - Rest parameters are clearer and safer

// function test(...args) {
//   console.log(args.length);
//   console.log(args[0]);
//   console.log(args[3]);
// }

// setTimeout(test, 0, 'A', 100, true);

/*
- setTimeout(test, 0, 'A', 100, true) -> setTimeout(callback, delay, param1, param2, ...)
    - All parameters after the delay are passed to the callback when it executes.
    - internally --> test('A', 100, true);

- arguments.length -> ['A', 100, true] → = 3
    - arguments contains only the parameters actually passed
*/


// Q4. 
// console.log('Start');  // first execute this,synchronous code

// setTimeout(() => {
//   console.log('Timeout'); // then execute this,asynchronous code
// }, -500);// JavaScript does not support negative delays so it starts with 0.

// console.log('End'); // second execute this,synchronous code

/* - setTimeout(callback, 0) // Callback is placed in the macrotask queue
     -  It will execute only after the current call stack is empty
        - Execute asynchronously
        - Run after synchronous code
        - Are subject to browser minimum delay clamping (~4ms in practice)
*/

// later i will do
// const x = [1,2,3,4];
// let y = x;
// x.push(5);

// console.log(x);

// Q5. 
// const id1 = setTimeout(() => console.log('A'), 1000);  // A
// const id2 = setInterval(() => console.log('B'), 500);

// // - “clearTimeout and clearInterval are interchangeable in browsers because they both cancel timers by ID.”
// // recommendation: instead of clearTimeout we can use setInterval
// clearTimeout(id2); // “It is valid because timers share the same underlying mechanism”


// setTimeout(() => console.log('C'), 1500); // C

// Q6. 
// debugger;
// 'Hello';
// undefined;
// console.log('Done'); // here debugger pause & the above lines will be “Evaluated but has no observable effect” becuase dubugger only pauses executable code

// “The debugger pauses only on executable statements with side effects or explicit breakpoints. 
//  Raw values and standalone expressions are evaluated but do not trigger pauses.”



// Q7. 
// setTimeout(() => console.log('A')); // then second execute this because setTimeout is browser web api's so like this async code -> web api's -> callback queue -> event loop pushes code into callstack.
// console.log('B'); // first execute this

/*
### Why It Does NOT Execute Immediately

- Browser behavior:
    - Callback is registered with the Web API
    - Delay is clamped
    - Callback is queued as a macrotask
    - Executes only after the call stack is empty
    
    - In practice:
        - Browsers enforce a minimum delay (~4 ms) for nested or repeated timers
        - Even without nesting, it is always asynchronous

    - “setTimeout(fn) defaults to a 0 ms delay, but the callback is still deferred to the macrotask queue and cannot run until the call stack is empty.”

*/

// Q8. 
let x = 0;

const id = setInterval(() => {
  console.log(x); // 0 1
  x++; // 1 2

  if (x === 2) {
    setTimeout(() => console.log('Timeout'), 0);
    clearInterval(id);
  }
}, 0);

console.log('End');

// output: End -> 0 1 -> Timeout
// Timers scheduled inside another macrotask always execute in a future macrotask cycle, never the current one.



/*
### Questions:
- what is execution-time variable resolution ?
- macrotask queue & microTask queue ? 
- call by value in JS ?
- call by reference in JS ?
- Deep copy vs Shallow Copy in JS ? 
- Clamping prevents immediate execution in setTimeout ? how ? why ? as a first principle ? 


### What you clearly understand
    - Execution order
    - Sync vs async
    - setTimeout / setInterval behavior
    - Timer cancellation
    - Immediate invocation traps
    - Browser Web APIs vs JS engine


### You must practice rephrasing explanations using engine terminology:
    - “macrotask queue”
    - “call stack empty”
    - “execution context”
    - “evaluation vs execution”
    - “observable side effects”


### Event Loop Precision (Critical)

- You understand the sequence, but not always the rules.
    - A macrotask cannot preempt the currently executing task
    - Timers scheduled inside a task run in a future event loop tick
    - 0 ms ≠ immediate execution
    - Browser timer clamping applies
    - You should be able to say this from memory

- “Timers are registered with the Web API, placed into the macrotask queue, and only executed when the call stack is empty.”
*/ 
