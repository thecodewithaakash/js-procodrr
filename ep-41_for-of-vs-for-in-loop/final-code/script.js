// "use strict";

const fruits = ["banana", "apple", "peach", "mango", "grapes"];

// for(let i = 0; i < fruits.length; i++) {
//     // console.log(i);
//     // console.log(fruits[i]);
//     // console.log(fruits[i] = i);
// }

// below code: it will run first time & print -> "banana" then throws -> Uncaught TypeError: Assignment to constant variable because
// Error — i must change (i++), but const variables cannot be reassigned.

// for(const i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
//     // console.log(i);
//     // console.log(fruits[i] = i);
// }

// console.log('*************************');

// without dataType assignment -> it will comes under Global object

// for(fruit of fruits) {
//     // debugger;
//     console.log(fruit);
//     // console.log(window.fruit); // it will print ->  ['banana', 'apple', 'peach', 'mango', 'grapes'] because "fruit" comes under Global Object.
// }

// // check in browser console,we can access "fruit" outside loop because it stored in Global Object & even after for of loop End/finish that time last value is stored inside "fruit".
// console.log(fruit); // 'graphes' or whatever last value is stored.

// without datatype assignment - just last above thing works only in "without strict mode" if we add "use strict" on the top of script then it will throw error -> Uncaught ReferenceError: fruit is not defined
// even if we use "var fruit" that time it works same as above because "var" has function & Global Scope & also work with/without strict mode.
// we must use 'use strict' mode during development to remove bugs & error, so it will not throw error during runtime.

// The for...of statement executes a loop that operates on a sequence of values sourced from an iterable object(which takes values not keys).
// - like Array,String,Map,Set,NodeList,arguments object etc...

// here below "const" work very well with for...of loop because
// value is not reassigned,
// A new binding is created for each iteration.

// for(const fruit of fruits) {
//     debugger;
//     console.log(fruit);
//     // console.log(window.fruit); // undefined because const "fruit" hoisted but in TDZ.
// }

// console.log(fruit); // Uncaught ReferenceError: fruit is not defined because "const fruit" is block scoped.

// for..in loop

// for(const element in fruits){
//   console.log(element); // returns index of fruits -> 0 1 2 3 4

// }

// const user = 'Anurag Singh'

// for(const letter of user) {
//     console.log(letter);
// }

const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue",
  city: "Bangalore",
  key: "hii",
};

// for (const element of person) {
//     //  Uncaught TypeError: person is not iterable

//     // it means forof loop works only in iterable object not key value pairs object.
//     // so, when we want to iterate only element/values/key then use forof loop.
//     // if we want to interate key-value pairs then use forin loop

//     console.log(element);
// }

// for in loop is not performant
// for in loop only takes keys...

// for (const key in person) {
//       console.log(key, ': ' ,person[key]); // bracket notation
//   // console.log(person.key); // it returns value of given "key" but if not found then it returns "undefined".
// }

const personKeys = Object.keys(person); // it returns Arrays of keys from the Given Object.
// console.log(personKeys); //  ['firstName', 'lastName', 'age', 'eyeColor', 'city']

const personValues = Object.values(person); // it returns Arrays of values from the given Object.
// console.log(personValues); //  ['John', 'Doe', 50, 'blue', 'Bangalore']

const personEntries = Object.entries(person); // it returns pair of Arrays for each Object key like below
// console.log(personEntries);
/* 
['firstName', 'John']
['lastName', 'Doe']
['age', 50]
['eyeColor', 'blue']
['city', 'Bangalore']
*/

// for..in loop takes keys/index of Array/Objects & returns also keys/index
// for (const key in personKeys) {
//     // console.log(key); // 0 1 2 3 4 5, it returns index key of object like this {0:[],1;[],2:[]}

//     // console.log(personKeys[key]); //  ['firstName', 'lastName', 'age', 'eyeColor', 'city']
// }

// for(const key in personValues){
//   console.log(key); // 0 1 2 3 4
//   // console.log(personValues[key]); //  ['John', 'Doe', 50, 'blue', 'Bangalore']
// }

// for(const key in personEntries){
//   console.log(key); // 0 1 2 3 4 5
//   console.log(personEntries[key]); // same result as personEntries
// }

// this is more performant then for in loop.
// for (const key of personKeys) {
//     // console.log(key); //  ['firstName', 'lastName', 'age', 'eyeColor', 'city']
//     // console.log(person[key]); // ['John', 'Doe', 50, 'blue', 'Bangalore']
// }

// for (const element of personValues) {
//     console.log(element);
// }

// for(const element of personEntries){

// /*
//  ['firstName', 'John']
//  ['lastName', 'Doe']
//  ['age', 50]
//  ['eyeColor', 'blue']
//  ['city', 'Bangalore']
// */

// console.log(element);
//  console.log(element[0]); //it prints key -> firstName lastName age eyeColor city
// // console.log(element[1]); // it prints values ->  John Doe 50 blue Bangalore
// }

// console.log('firstName' in person); // it returns "true" if found otherwise "false".
// console.log('state' in person); // false

/* 
### Notes:
Ques: why i am not able to use "const" in normal traditional for loop but in forof everything works fine ? 
ans: - Traditional for → same variable, repeatedly reassigned
    - for...of → new const binding per iteration

- For...of loop : it returns values of iterable Object.
- For...In loop : it returns keys/index of Object.


- is String iterable in JavaScript ?
- is forIn loop is not performant for large scale projects ?
- The "for of" loop provides better performance compared to the "for in" loop. ? how ? why ? as a first principle


### Questions:
- forof vs forin ? when we use for of or forin in real world sccenario ? 
- u know forof loop is work only on iterable object but how we can idetify that is a iterable object or not ?  


1.Why is a for...of loop preferred over a standard for loop?
ans: It simplifies iterating over iterable objects such as arrays, strings, and sets.


2.What is the primary difference between the "for of" and "for in" loops in JavaScript?
ans: 

### For of loop
  - Iterates over enumerable property keys of an object.
  - For arrays, those keys are indexes (as strings).

### For of loop
  - Iterates over values of an iterable.
  - Works with: Array, String, Map, Set, NodeList, etc

3.In which scope does "for of" loop create its variable in each iteration?
ans:  a new block scope” when using let or `const`

4.What is the significance of using the "for of" loop over the "for in" loop in JavaScript?
ans: The "for of" loop provides better performance compared to the "for in" loop.
    -  The "for of" loop offers more readability and avoids pitfalls related to object iteration present in the "for in" loop. 

5.You are working on a JavaScript program where you have an object representing student information. The object student contains various properties such as name, age, and grade.

Your task is to write a JavaScript code snippet using the for...in loop to iterate over each property of the student object and concatenate the property names into a string separated by commas.

const student = {

    name: 'John Doe',

    age: 20,

    grade: 'A'

};

let properties = "";

// Write your code here

console.log(properties);


6.Write a program to print all the keys and values of the below object.

i. Using for...of loop along with Object.entries()

ii. Using for...in loop

const student = {

name: 'John Doe',

age: 20,

grade: 'A'

};


*/

// Solution of question #5.

// const student = {
//   name: "John Doe",

//   age: 20,

//   grade: "A",
// };

// let properties = "";
// for (const key in student) {
//   if(properties !== ""){
//     properties += ','
//   }
//   properties = properties.concat(key)

// }

// properties = `"${properties}"`
// console.log(properties);

// solution of Question #6

// const student = {
//   name: "John Doe",
//   age: 20,
//   grade: "A",
// };

// // i. Using for...of loop along with Object.entries()

// const StudentResult = Object.entries(student);
// console.log(StudentResult);

// for(const values of StudentResult){
//   console.log(values[0]); // all keys
//   console.log(values[1]); // all values
// }

// // optimized solution

// for(const [key,value] of StudentResult){
//   console.log(key);
//   console.log(value);
// }

// // ii. Using for...in loop

// for(const key in student){
//   console.log(key); // all keys from student Object
//   console.log(student[key]); // all values from Student Object
// }
