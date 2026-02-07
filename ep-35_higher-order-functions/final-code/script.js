/* 
 - A Higher-Order Function is a function that :
    - Takes one or more functions as arguments or
    - or Returns a function as its result
    - This is possible in JavaScript because functions are first-class citizens (they can be stored in variables, passed around, and returned).


*/

//higher order function
function a(b) {
    // console.log(typeof b);
  console.dir(b);

  b(); // callback given function
}

// a('Hii') // Uncaught TypeError: b is not a function if in a function we try to call b as function like b() otherwise it will work fine if we console.log(b).
// a({username:'Aakash Saha',age:21})
// a([1,2,3,4,5])  // array is also an object in JS

// function sayHi(){
//     console.log("Hii");

// }

// a(sayHi)

//callback function & anonymous function
a(function () {
  // function is also an object in JS
  console.log("Hiiiiiiiiiiiiiiiiiii");
});

// console.dir('Hii,Aakash') // it will print normal string text due to primitive datatype.
// console.dir(13284475) // it will print normal Number.
console.dir(a)  // a.age is also comes inside "a" function if we write below code.

a.age = 20; // check in browser console

// function sayHi(){
//     console.log("Hii,Mom!");
// }

// const x = sayHi
// x();

// x.age = 21;

// x.age; // 21, check in browser console
// sayHi.age // 21, check in browser console

// functions are objects.so we can assign in a variable just like other objects.
// var myFunc = function() {
//     console.log('This is my function');
// }

// myFunc()
// myFunc = "Aakash Saha";

// function add(a,b){
//     return a + b;
// }

// add.prototype = 'function'

// console.dir(add);

// console.dir(add.prototype);

// with arrow functions
// const add = (a, b) => a + b; //  no Prototype{} for arrow functions
// console.dir(add);

// undefined() //  Uncaught TypeError: undefined is not a function - same as for null(),true(),false(),'Aakash"(),777()

// function sum(a,b){
//     // console.log(a + b);
//     return a + b;
// }

// if nothing return then console return value will be "undefined"
// console.log(sum(10,20));

/* 
### Notes:
- Higher-order functions are functions that can take other functions as arguments or return functions as their result.
- Callback functions are functions that are passed as arguments to other functions and are executed after some operation has been completed.
- HOF means we are passing functions as a agruments if we pass any other like string,number as an agruments then it is not called HOF.

- passed function is called callback function.
- receive as an argument is called higher order function.

-  no need to learn syntax again & again, just understand & start building projects. if u forget syntax then check doc or other resources.

### Questions:
- is HOF immutable or mutable ? 
- how HOF used in Functional Programming or modern frwk like react.js ?



1.What is a higher-order function in JavaScript?
ans: A function that operates on other functions by taking them as arguments or returning them

2.What are callbacks in higher-order functions?
ans: They are functions passed as arguments to higher order functions to be executed later.

3.Which of the following is an example of a higher-order function in JavaScript?
ans: Array.prototype.map()

4.Which of the following best describes a callback function in JavaScript?
ans:A function passed as an argument to another function to be executed later
*/
