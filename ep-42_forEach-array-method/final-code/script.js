// const fruits = ['banana', 'apple', 'peach', 'mango', 'grapes'] // 5 items


// for(const fruit of fruits) {
//     console.log(fruit);
// }


// forEach is a HOF(Higher order function).
// here forEach call callback function -> jitni Array ki length hai -> below:
//  forEach runs the callback function  for  each and every item in the array, based on its length (it skips empty slots).
// forEach will call the callback 5 times, once for each fruit, because the array has 5 existing elements.

// fruits.forEach(function() {
//     console.log('hi'); // see it is called 5 times because length of fruits is 5.
// })

// fruits.forEach(function(fruit) { // in paramter, we can keep anyName in place of "fruit" like x,y,result..
//     console.log(fruit);
// })

// fruits.forEach((fruit) => {
//     console.log(fruit);
// })

// function abc(el) {
//     console.log(el);
// }

// fruits.forEach(abc)

// check this below code in browser console.
// const res = fruits.forEach((fruit) => {
//     console.log(fruit);
// })

// console.log(res); // <- undefined, it's a return value of forEach loop

// you think we are not returning anything that's a reason we are getting "undefined" as an return value of forEach loop ? 
// No because forEach always returns undefined because it is designed for side effects, not for producing a new value or array.
// A side-effect loop is a loop where the goal is to do something, not to return a value—such as mutating data, updating state, logging, or triggering effects.

// const res = fruits.forEach((fruit) => {
//     console.log(fruit.toUpperCase());    
//     return  fruit;
// })

// console.log(res); // <- undefined,


// but with .map() -> it's return new Array

// const res = fruits.map((fruit) => {
//     console.log(fruit.toUpperCase());    
//     return  fruit.toUpperCase();
// })

// console.log(res); //  ['BANANA', 'APPLE', 'PEACH', 'MANGO', 'GRAPES']



/* 
### Notes:
- forEach loop is a Array method.
- forEach loop is an higher order function which accepts function as an callback function.

### Questions:
- how strings are works on Arrays like this  fruits.forEach((fruit) => {
    return  fruit.toUpperCase();
}) ? 

1.What is the primary purpose of the forEach method in JavaScript?
ans: To loop through each element of an array

2.In what scenario might you use the forEach method in JavaScript?
ans:When you need to iterate over the elements of an array and perform a specific operation on each element.

3.What is a callback function in the context of the forEach method?
ans: A function that is passed as an argument to the forEach method and is executed for each element of the array

4.Can the forEach method be used with objects in JavaScript?
ans: Yes, but only with specific types of objects (like array-like objects such as NodeList). 

- No. `forEach` works only on arrays; for objects, use `Object.keys()`, `Object.values()`, or `Object.entries()` with `forEach`.


5.const numbers = [1, 2, 3, 4, 5];

Using the forEach loop, write a JavaScript code snippet to calculate the sum of all the numbers in the array.

ans: const numbers = [1,2,3,4,5];
let sum = 0;
numbers.forEach((number)=>{
    sum += number;
})
console.log(sum);



6.Given an array of strings, use the forEach method to count the number of times each string appears and store the result in an object.

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const fruitCount = {};

// Your code here

console.log(fruitCount);

// Expected Output: { apple: 3, banana: 2, orange: 1 }

### resources:
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach



*/


/*  
Q. Why does this `forEach` code not return or accumulate the total sum of the array?
 ans: Because `sum` is declared inside the callback, it is reset on every iteration, and `forEach` does not return accumulated values.

// ans:
// const numbers = [1,2,3,4,5];
// numbers.forEach((number)=>{
//     let sum = 0;
//     sum += number;
//     console.log(sum);
// })


### solution
- Why it works: sum is declared outside the forEach callback, so each iteration updates the same variable, allowing the values to accumulate properly.

const numbers = [1,2,3,4,5];
let sum = 0;
numbers.forEach((number)=>{
    sum += number;
})
console.log(sum);


*/

// Q6. 
// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana','apple'];

// let fruitCount = { apple: 0, banana: 0, orange: 0 };
// let appleCount = 0;
// let bananaCount = 0;
// let orangeCount = 0;
// fruits.forEach((fruit)=>{
//     if(fruit.includes('orange')){
//         fruitCount = {...fruitCount,orange:orangeCount += 1}
//     }
//     if(fruit.includes('banana')){
//         fruitCount = {...fruitCount,banana:bananaCount += 1}
//     }
//     if(fruit.includes('apple')){
//         fruitCount = {...fruitCount,apple:appleCount += 1};
//     }
   
// })

// console.log(fruitCount);



// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// const fruitCount = {};

// fruits.forEach((fruit) => {
//     fruitCount[fruit] = (fruitCount[fruit] || 0) + 1;
    
// });

// console.log(fruitCount);


// Q7.Given an array of strings, use the forEach method to find the sum of the lengths of all strings in the array.

// const fruits = ['apple', 'banana', 'cherry'];

// let totalLength = 0;

// // Your code here

// console.log(totalLength);

// //Expected Output: 17

const fruits = ['apple', 'banana', 'cherry'];

let totalLength = 0;
fruits.forEach((fruit)=>{
    totalLength += fruit.length;
})

console.log(totalLength);
