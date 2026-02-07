// function but not method.
function add(a, b) {
  return a + b;
}

const maths = {
  E: 2.718281828459045,

  //   a: function add(a, b) {
  //   return a + b
  // },

  add: function (a, b) {
    return a + b;
  },

  // square: function (num) {
  //   console.log(num * num);
  //   // after that check this inside browser console -> maths.square(2) + 2 // NaN because function return value is undefined so -> undefined + 2 => NaN,
  //   //  so better is return....
  // },

  square: function (num) {
    return num * num;
  },

  //  after ES6,we can define/create methods without object Key or without function keyword like that below...
  subtract(a, b) {
    return a - b;
  },
  cube(num) {
    // return num * num * num;
    return num ** 3;
  },
};

console.log(maths);

/* 
### Notes:
- Not every function is a method,but every method is a function.
- Function inside object called method.


### Questions :

1.What is the main distinction between functions and methods in JavaScript?
ans: Functions are standalone blocks of code, while methods are functions defined inside objects. 

2.How are methods distinguished from functions in JavaScript syntax?
ans: Methods are functions defined inside objects, while functions are standalone blocks of code.

3.When is a function considered a method in JavaScript?
ans:  When it is placed inside an object as a property.

4.What is the role of the return statement in both functions and methods in JavaScript?
ans: It is used to return a value from the function or method back to the caller.

5.How do methods differ from functions in terms of invocation?
ans:  Methods are invoked using dot notation, while functions are invoked using parentheses.
*/
