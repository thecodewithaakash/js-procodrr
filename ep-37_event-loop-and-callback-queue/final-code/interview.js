
// Q1. 

// console.log('Hi-1');

// function hello() {
//   console.log('Hello World!');
// }

// setTimeout(hello, 0);

// for (let i = 1; i <= 2; i++) {
//   console.log(i);
// }

// hello();

// console.log('Hi-2');


/* 

### output
- Hi-1
- 1
- 2
- Hello world!
- Hi-2
- Hello World!

// explanation:
- JavaScript engine execute synchronous code but if js engine see async code then it callback registered in Web APIs(setTimeout) & queued as a macrotask
- setTimeout callback goes to the web api's, here it's wait until timer expires.
- then callBack goes to callBack queue & even loop wait until call stack will be empty.
- if call stack empty  then macrotask executes -> event loop pushes callback to the callStack


better : “The callback is queued as a macrotask and cannot execute until the call stack is empty.”
*/

// Q2. 

console.log('Start');

setTimeout(() => {
  console.log('Timeout-1');

  setTimeout(() => {
    console.log('Timeout-2');
  }, 0);

}, 0);

console.log('End');
