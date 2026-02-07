const username = 'Anurag Singh'
// console.log(username[2]);


// generally Array is collection of similar & continous Data structure but in JavaScript,
//  BTS,Array is Object so inside Arrays we write any type of data like string,Number,null,undefined,Boolean,even Object,nexted Object inside Arrays.

const fruitsCollection = ['Apple', 'Banana', 'Grapes', 'Dates']
// const fruitsCollection = ['Apple', 'Banana', 'Grapes', 'Dates',21,null,undefined,true,false,{age:20,name:{test:'AakashSaha'}},{},[1,2,3,4]]
// console.log(fruitsCollection);
// console.log(typeof fruitsCollection);
// console.log(fruitsCollection[2]);

// if "const" variables cannot be reassigned, then how is it possible to change elements inside "const" array or object ?
    // - a "const" array,here we are not changing actual Object/Array, we are just updating the values which is present inside Arrays.
    // - it means we are not changing the address of "const fruitsCollection" but we are updating the values of fruitsCollection.

// fruitsCollection[0] = "chiku" // arrays are mutable
// fruitsCollection[2] = "mango"; 
// fruitsCollection[3] = 'almonds'
// fruitsCollection[4] = "peanuts"

// console.log(fruitsCollection[10]); // if nothing found then undefine
// fruitsCollection[10] = 'water melon'
// console.log(fruitsCollection); // here we can see "fruitsCollection" array but inside 10th index we have "water melon" & middle of index betwween 5 to 9 all are "undefined" -> empty x 5
// console.log(fruitsCollection[10]); // water melon
// console.log(fruitsCollection.length); // 11 because Array started from 0 to 10th -> that is 11.
// console.log(fruitsCollection[5]); // undefined
// fruitsCollection[100] = "papaya";
// console.log(fruitsCollection); // (101) ['Apple', 'Banana', 'mango', 'almonds', 'peanuts', empty × 5, 'water melon', empty × 89, 'papaya'], empty × 89(empty slots)
// console.log(fruitsCollection.length); // 101


// ### performing operations/methods on Arrays

// 1. Arrays are  mutable
// fruitsCollection[4] = 'almonds';

// fruitsCollection[fruitsCollection.length] = 'almonds' // this is same as just last one.
// fruitsCollection[fruitsCollection.length] = 'mango' 
// fruitsCollection[fruitsCollection.length] = 'Guava' 

// ### Adding new fruits inside Arrays by using index

// check in browser console after console.log(arr) -> collapse out that Array then check ->  this values was evaluated upon first expanding.it may have changes since then.
// console.log(fruitsCollection); 
// fruitsCollection[4] = "Aamla" // adding new 
// console.log(fruitsCollection);

// better way
// fruitsCollection[fruitsCollection.length] = 'Mango';
// console.log(fruitsCollection);

// optimized way
// const length = fruitsCollection.push('pineApple') // it adds -> last in the Array...
// console.log(length);  // .push() returns length of Array

// pushing multiple values inside Arrays.

// const size = fruitsCollection.push(null,undefined,88,true,'pineApple'); // it will addded in the last of Array in Sequence -> null,undefined,88,true,'pineApple'
// console.log(size); // .push() ->  it returns length of Array
// console.log(fruitsCollection);


// - we can't directly write key-value pairs in Array
// const newArray = [firstName:"Aakash"]; // Uncaught SyntaxError: Unexpected token ':' 

// - but we can do like this :
const newArray = [];
newArray.firstName = "Aakash Saha",
newArray.age = 21;
console.log(newArray);
console.log(typeof newArray);

console.log(newArray.length);
console.log(newArray.firstName);
console.log(newArray.age);

// same thing with Objects
const newObject = {}
newObject.firstName = "Aakash Saha",
newObject.age = 21;
console.log(newObject);
console.log(typeof newObject);

// console.log(newObject.length); // undefined because Objects do not have a length property; use Object.keys(obj).length to get the number of properties.
// console.log(Object.keys(newObject).length);
console.log(newObject.firstName);
console.log(newObject.age);



// now it's give error for this below code : Uncaught TypeError: Assignment to constant variable,
// because we are re-assignning a constant variable.
// fruitsCollection = []


// check in browser console
// typeof {} // Object
// typeof [] // Object


// const newObject = {}
// const newArray = []

// console.log(typeof [].concat()); // Object

// const test = [function test(){console.log('Hello,mom!')},{name:"Aakash saha"}]
// console.log(test);
// console.log(test[0]()); // Hello,mom!



/* 
Objects: Only  non-primitive DataType
    - Function
    - Arrays
    - Object
*/


/* 
### Notes:
- Behind the scene, Array is a Object.
- Array is a  collection of similar & continous Data Structure.
- In JavaScript, there is only Object is a non-primitive Datatype.
- The browser console works like a live REPL(Read-Evaluate-Print Loop) and console.log shows references, so logged objects can reflect later state changes.

### Questions:
- Why Array index start with Zero ? think as a first Principle ? 
- I noticed one thing in JavaScript, Behind the scene, most of things are Objects in JavaScript ? so i can create my own stuffs Using Object like Arrays,functions are created using Object ?
- how to identify the given stuffs/things typeof is Object in JavaScript ? 
- if Arrays/functions are Object behind the secene then can we able to use Objects methods/features inside Arrays/Functions ? 
- if Array is a Object then how it is possible are we writing values without keys -> i mean how possible without key-value pairs inside Arrays ? 
- If strings are primitive values and not arrays, how does JavaScript allow indexed access like username[2]?
- if "const" variables cannot be reassigned, how is it possible to change elements inside a const array or object?
- if Array is a Object ? so can i create my own Array like Data Structure using Object in JavaScript ? 
- if Array is a Object then why we can't store like a Object -> const newArray = [firstName:"Aakash"]; ? as a first Principle
- how to see memory Address in Javascript ? 
- let suppose two values of Array are same then it means it is same in memory in JavaScript ? 
*/


/* 
### Practice Questions:

1.What is an array in JavaScript?
ans: A data structure used to store multiple values
*/