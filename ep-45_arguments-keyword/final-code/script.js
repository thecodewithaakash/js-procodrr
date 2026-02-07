function add(a, b) {
   // arguments : it contains Array like Object.
  // arguments keyword contains -> [argument values passed to the function like an array like 10, 5, 10,callee: ƒ add(a, b),Symbol(Symbol.iterator): ƒ values()]

  // console.log(arguments); // it contains all the arguments passed to the function even if they are not defined in the function parameters.
  // console.log(arguments[0]);
  // console.log(arguments[1]);
  // console.log(arguments[100]); // "undefined" if not found.
 
  // return a + b
}

// console.log(add(10,5,10));

// sum of arguments : in this function,we can accept infinite numbers inside arguments keyword.

// function declaration
// function sumOfArg(){
//   let sum = 0;
//   for(let i = 0;i<arguments.length;i++){
//     sum += arguments[i];
//   }
//   return sum;
// }

// console.log(sumOfArg(10,5,10));

// Arrow function does not have arguments keyword
// script.js:29 Uncaught ReferenceError: arguments is not defined

// const add1 = () => {
//   let sum = 0
//   for (let i = 0; i < arguments.length; i++) {
//     sum = sum + arguments[i]
//   }
//   return sum
// }

// instead of arguments
// const add1 = (...nums) => {
//   let sum = 0
//   for (let i = 0; i < nums.length; i++) {
//     sum = sum + nums[i]
//   }
//   return sum
// }

// console.log(add1(10,5,10));

// function expression

const add3 = function () {
  let sum = 0
  // console.log(typeof arguments);
  // console.log(Array.from(arguments))

  // console.log(Object.values(arguments).slice());
  
  
  
  
  
  
  
  for (let i = 0; i < arguments.length; i++) {
    // console.log(arguments[i]);
    sum = sum + arguments[i]
  }
  return sum
}

console.log(add3(10,5,10));


const add4 = function () {
  // let arr = Object.values(arguments)
  // let arr = Array.from(arguments)
  // console.log(arr);
  
  let sum = 0
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i]
  }
  return sum
}

// console.log(add4(10,5,10));


/*
### Questions:
1.What is automatically created within every function in JavaScript?
ans: The 'arguments' keyword

2.What is the primary purpose of the 'arguments' keyword in JavaScript?
ans: To access all the arguments passed to a function.

3.Is the arguments keyword an array in JavaScript?
ans: No, it is an array-like object.

4.How do you convert the 'arguments' object to an array in JavaScript?
ans: Using the 'Array.from()' method, Using the 'arguments.slice()' method

5.What is the significance of the 'arguments' keyword in JavaScript for old browsers?
ans: It is a necessary feature for backward compatibility with older browsers.
*/