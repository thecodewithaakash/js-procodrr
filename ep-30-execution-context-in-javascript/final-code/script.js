"use strict";

// debugger

// Global Execution Context - full hoisted during memory creation phase
// sayHi()
window.sayHi();
// this.sayHi();

// console.log(text);
// console.log(this.text); // here "this" keyword refer to the window Object

// ReferenceError: Cannot access 'username' before initialization because "username" is in Temporal Dead Zone (TDZ)
// console.log(username);


// local scope - execution context
const username = 'Anurag'
const userAge = 25

// global scope - execution context

var text = 'Hello World'
// console.log(this.text); // here "this" keyword refer to the window Object

// even function creates its own execution context -  function Local Scope
function sayHi() { 

    console.log("text ",this.text); 

    const a = 14
    const b = 12
    var text = 'hello mom!'
     console.log("text ",this.text); 
    console.log(a,b);
    
    add(7, 9)


    /* 
    - Function execution context : Local(sayHi())
        - Memory creation phase:
            - a: undefined
            - b: undefined
            - text: undefined
        - Code execution phase:
            - a = 14
            - b = 12
            - text = 'hello mom!'
            - add(7, 9) -> creates own new Execution Context for add function
    ### Observations:
    - at the end of sayHi execution context is destroyed and control goes back to global execution context
       - i mean function local scope is removed from call stack, it will not shown in scope section of dev tools.
       - it's removed from call stack.
    */
}

function add(x, y) {
    kuchhBhi()
    return x + y
}

function kuchhBhi() {
    console.log('Kuchh bhi');
}

console.log('Program Ended');


// in call stack, anonymous means global execution context.
// but inside global execution context we have sayHi function which also creates its own execution context when called -> sayHi execution context.
// arrow in call stack shows which execution context is currently being executed like anonymous -> sayHi -> add -> kuchhBhi
// in nested function calls, each function call creates its own execution context and added to call stack.
// if any function execution context is completed, it is removed from call stack and control goes back to previous execution context in call stack.
// for example, when add function execution context is completed, it is removed from call stack and control goes back to sayHi execution context
// callStack remove process(if function execution context is completed):
//    anonymous  ->  sayHi  ->  add  -> kuchBhhi()
//    if kuchBhi() completed then remove "kuchhbhi()" then remove "add()" then "sayHi()" and finally anonymous(global execution context).

/* 

### Notes :
- Global Exection Context:
    Memory creation phase:
        - sayHi: function sayHi() {...}
        - variables & parameters : undefined
            - username: undefined
            - userAge: undefined
    Code execution phase:
        - username = 'Anurag'
        - userAge = 25
        - sayHi() -> creates own new Execution Context for sayHi function

- even every function call creates a own Execution Context
    - inside function own execution,function variables and parameters are created in memory creation phase
        - sayHi Execution Context:
            Memory creation phase:
                - a: undefined
                - b: undefined
            - code execution phase:
                - a = 14
                - b = 12
                - add(7, 9) -> creates own new Execution Context for add function


- in global execution context 'this' points to 'window' object.
- in function execution context 'this' also points to  function 'window' object.
- in strict mode 'this' inside function execution context will be 'undefined'.

### What actually happens in the Memory Creation Phase
- Function declarations are fully hoisted
    → The entire function body is stored in memory.
- Variables (var) are hoisted and initialized as undefined.
- let / const are hoisted but not initialized (TDZ) means they cannot be accessed before their declaration.
- var & function declarations are hoisted in the Global Execution Context.
    - we can access var/function in console.log(window.varName) or console.log(window.functionName()) because it is present inside Global object(window).
- Each function call creates a new Execution Context with its own Memory Creation and Execution phases.

# Q. During the memory creation phase, JavaScript stores function declarations in memory but does not execute them.? why ?

    > **Because JavaScript first needs to know *what exists* (variables and functions) before deciding *what to run* during execution.**

    ### Why this design exists
    * JavaScript uses a **two-phase execution model**:

    1. **Memory Creation (Hoisting)** → allocate space for variables and functions
    2. **Execution Phase** → run code line by line

    * Storing function declarations early allows:

    * Functions to be called **before their definition**
    * Predictable execution order
    * Avoiding reference errors during execution
    * predictable scoping and closures

    ---

    > **Functions are stored early so the engine can safely execute code later in a single, linear pass.**


    **Concise clarification:**

    JavaScript stores function declarations during the memory creation phase to ensure **predictable scoping and reliable closures**.

    * Scope chains must be **fully known before execution**.
    * Closures depend on functions capturing variables from their **lexical environment**, which is determined at creation time, not runtime.
    * Pre-registering functions guarantees consistent scope resolution regardless of where the function is called.


    > Functions are stored early so JavaScript can establish lexical scope and closures deterministically before executing code.


### Questions:
- what is Temporal Dead Zone (TDZ) ?
- Why JavaScript uses a two-phase execution model ?
- https://www.geeksforgeeks.org/javascript/temporal-dead-zone-in-javascript/



*/



/*
1.What is an execution context in JavaScript, and what are the different types of execution contexts? 

- it as an **environment** in which JavaScript code runs.

 Types of Execution Contexts

 1. **Global Execution Context (GEC)**:
 - it created when first time JavaScript file loaded. 
 - Phases of Global Execution Context:
    - Memory Creation Phase
        1. Variables are fully hoisted means we can access before initialization.
        2. functions is also fully hoisted & declared means we can access before initialization.
        3. let & const also hoisted but in temporal dead zone.
        4. "this or window" keyword point the global object

        ex: userName: undefined
            userAge: undefined

    - Code Execution phase:
        - userName: "Anurag Singh Procodrr"
        - userAge: 26

2. Function Execution Context:
- Each function creates their own execution context.
- "this" keyword or window object point to the function Scope(local).
    


2.How is the execution context created and managed during the execution of JavaScript code?
*/