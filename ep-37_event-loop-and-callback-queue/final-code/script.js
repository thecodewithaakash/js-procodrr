console.log('Hi-1');

function hello() {
    console.log('Hello World!');
}

// synchronous code
for(let i = 1; i <=4; i++){
    console.log(i);
}

// debugger;
// setTimeout(function(){
//     console.log('Hi-3');
// },0)

hello() // check in browser console also -> it will return "undefined" because function returns nothing.

// asynchronous code
setTimeout(hello, 5000)
setTimeout(function(){
    console.log('Hi-3');
},2000)

console.log('Hi-2');


// simulation : http://latentflip.com/loupe/

console.log('Hi-1');

function hello() {
    console.log('Hello World!');
}

hello()

// Asynchronous code - Web api's & callBack Queue
setTimeout(hello, 1000)
setTimeout(hello, 2000)
setTimeout(function(){
    console.log('Hi-3');
},3000)

// synchronous code
for(let i = 1; i <=4; i++){
    console.log(i);
}

console.log('Hi-2');


/* 

- call Stack
    - Global : Anonymous
    - function(Local Scope) 

- Total Scopes;
    -  Global scope – shared across scripts
    - Script scope – top-level scope of a non-module script (differs from global in browsers)
    - Function scope – created by functions
    - Block scope – {} with let / const
    - Module scope – top-level scope of ES modules

- simulation of call stack and event loop : http://latentflip.com/loupe/

- setTimeout → Web APIs (timer) → Task / Callback Queue → Event Loop → Call Stack
    - setTimeout runs in the Web APIs, queues the callback, and the event loop pushes it to the call stack when ready.
    - whenever setTimeout encounters, it sets a timer in Web APIs and continues executing the rest of the code.
    - once the timer expires, the callback is moved to the Callback Queue then Event Loop pushes it to Call Stack when it's empty.
    - event loop is a mechanism that handles asynchronous callbacks in JavaScript.
    - event loop look like circular process which continuously checks the call stack and callback queue.
    - so it's means setTimeout doesn't guarantee the exact time of execution, it guarantees the minimum time after which the callback will be executed due to event loop mechanism.


- JavaScript does not execute async callbacks until all synchronous code finishes and the call stack is empty.
    - Async callbacks wait until the call stack clears after synchronous execution.


1.What is the role of the event loop in JavaScript?
ans: Ensuring JavaScript remains single-threaded and non-blocking. It puts functions in callback queue to the callstack whenever callstack it free.

2.What happens during synchronous code execution in JavaScript?
ans: JavaScript remains single-threaded, and each line of code is executed one after the other, blocking further execution until completion.

3.How are asynchronous tasks managed in JavaScript?
ans: They are scheduled in the callback queue and microtask queue, allowing them to be processed when the main thread is free.
*/