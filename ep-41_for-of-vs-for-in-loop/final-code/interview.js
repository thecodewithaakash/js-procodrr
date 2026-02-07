const employee = {
  name: "Alice",
  department: "Engineering",
  salary: 75000,
};

// for (const key in employee) {
//   console.log(key); // all keys
//   console.log(employee[key]); // all values
// }

// for...in may not be safe for iterating arrays in production code:
//  - it iterates over all enumerable properties of an object's prototype chain, not just the array's elements.

// - At a low level, a JavaScript array is just an object:
// const arr = ["a", "b", "c"];
// console.dir(arr)
// internally
// {
//   0: "a",
//   1: "b",
//   2: "c",
//   length: 3
// }

// So arrays have:
//     - Numeric keys (0,1,2)
//     - Normal object properties
//     - A prototype chain

/* 
### What for...in actually does
    for...in:
    - Iterates over all enumerable property keys, including inherited properties
    ### It does not care whether:
        - The keys are numeric
        - The order is sequential
        - The properties belong to the array itself or its prototype
*/

// Array.prototype.custom = "bug";

// const arr = [10, 20];

// for (const i in arr) {
//   console.log(i); // 10, 20 , custom
// - "custom" is not an array element, but for...in still iterates it.
// - This is a real production bug source.
// }

// console.dir(arr)

// for (const value of arr) {
//   console.log(value); // 10 20 -> not custom
// }

/* 
### Order is not guaranteed : know about it
    - for...in does not guarantee numeric order
    - Engines often iterate in order, but the spec does not promise it
    - For arrays, order matters → for...in is unsafe.

### Performance reason (important)
    for...in must:
        - Traverse the object
        - Check the prototype chain
        - Filter enumerable properties
This makes it slower than for...of or a normal for loop for arrays.


### Why for...of is correct for arrays

for...of:
    - Uses the iterator protocol
    - Reads values via Symbol.iterator
    - Ignores prototype properties
    - Preserves order
    - Is optimized by JS engines


- for...in is unsafe for arrays because it iterates enumerable keys—including inherited
 ones—without guaranteeing order, which can introduce bugs and performance issues in production code.
*/

// ### Q2.

// const arr = [1,2,3];
// console.dir(arr) // Symbol(Symbol.iterator)

// const person = {
//   name: "John",
//   age: 30,
// };

// for (const x of person) {
//   console.log(x); // Uncaught TypeError: person is not iterable
// }

// 1.What makes an object iterable in JavaScript?
// ans: which Object/Array start with Array Braces like this [] and contain "Symbol(Symbol.iterator)" in ProtoType chain. 

// 2. How can you programmatically check whether something is iterable or not?
// ans:  console.dir(person) -> here we can check if "Symbol(symbol.iterator)" contains in prototype chain then it is iterable Object

// 3. Why does this fail, and how would you fix it?

// const person = {
//     *[Symbol.iterator](){
//         yield  "Aakash";
//         yield  21;
//     }
// }

// for(const x of person){
//     console.log(x);
// }


// Question 4 : Why does for...of create a new binding per iteration, and how does that affect closures?
// var arr = [1, 2, 3];

// "var" is one shared binding
// for (var i = 0; i < arr.length; i++) {
//     // console.log(arr[i]); // 1,2,3
//     // console.log(i); // 0 1 2

//   setTimeout(() => console.log(i), 0);

// }

// for (var element of [1,2,3]) {
//     console.log(element);   
// }

// for (const x of [1, 2, 3]) {
//   setTimeout(() => console.log(x), 0);
// }

// Uncaught TypeError: Assignment to constant variable.
// in traditional for loop "const" has same binding that's a reason it's throwing error
// but in for...of loop it does not throw error because in each iteration it creates new binding.

// for (const i = 0; i < 3; i++) {
//     console.log(i);   
// }


// impact on clousures: without new bindings
let handlers = [];

for (var i = 0; i < 3; i++) {
    // console.log(i);
  handlers.push(() => i);
}

const res = handlers.map(fn => fn()); // [3, 3, 3]
console.log(res);



/* 
in Short:
 - forin loop means iterate over keys
 - for.of loop means iterate over values
 - Iterable Objects -> Arrays,TypedArray,Map,set,String

### Questions:
- Iteration protocols / iterator protocol in Javacript : mdn 
- why "var" is one shared binding ? 
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator
- https://developer.mozilla.org/en-US/docs/Glossary/IIFE
*/
