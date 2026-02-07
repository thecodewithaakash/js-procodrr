
// function multiply(a,b){
//   return a * b;
// }

// console.log(multiply(10,2)); // 20
// console.log(multiply(10)); // NaN

function multiply(a, b = 1) {
  return a * b
}


// console.log(multiply(10)); // 10 because "b" has default params
// console.log(multiply(10,2));  // 20 
// console.log(multiply(10,undefined)); // default params ignores "undefined" because "undefined".
// console.log(multiply(10,null));
// console.log(multiply(10,""));


// function rollADie(numberOfSides) {
//   if(numberOfSides === undefined){
//     numberOfSides = 6;
//   }

//   return Math.floor(Math.random() * numberOfSides) + 1
// }



// function rollADie(numberOfSides = 6) {
//   //  **`Math.random()` returns a floating-point number in the range `[0, 1)` — inclusive of `0`, exclusive of `1`.**

//   // return Math.random(); 
//   // return Math.floor(Math.random()) + 1
//   return Math.floor(Math.random() * numberOfSides) + 1
// }

// console.log(rollADie());



// console.log(2 * undefined); // NaN
// console.log(true * undefined); // NaN
// console.log(false * undefined); // NaN
// console.log(undefined * null); // NaN
// console.log(2 * null); // 0


// console.log(typeof null); // > **`typeof null` logs `"object"` due to a legacy bug in JavaScript, but `null` itself is a primitive, not an actual object.**
// console.log(typeof undefined);// undefined
// console.log(null === {}); // false
// console.log(null === 0); // false
// console.log(undefined === false); // false
// console.log(null === false); // false
// console.log(null === 0); // false
// console.log(null == 0); // false
// console.log(undefined == false); // false
// console.log(null == false); // false




// undefined -> not defined
// null -> 0

// ES6  - came in 2015.


/* 
### Questions:
1.What feature introduced in ES6 allows setting default values for function parameters?
ans: Default Parameters

2.Default parameters in JavaScript are used when:
ans: Both a and b

3.What happens to null or false values in JavaScript multiplication?
ans: hey are converted to zero

4.How are default parameters set in JavaScript functions?
ans: By assigning values directly to parameters
*/

// 5.Write a JavaScript function called sendMessage that returns a message. Set the default value of name to "Myself" and the default value of msg to "Good Morning".

// Write your code here

function sendMessage(name = "Myself", msg = "Good Morning") {
  return `${name} says: ${msg}`;
}

console.log(sendMessage());