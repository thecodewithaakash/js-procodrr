console.log("Higher Order functions in JS");

/* 
- What is Higher Order functions(HOF) ?
    - A Higher-Order Function is a function that :
    - Takes one or more functions as arguments or
    - or Returns a function as its result
    - This is possible in JavaScript because functions are first-class citizens (they can be stored in variables, passed around, and returned).
*/

// greet is a Higher-Order Function
function greet(fn){
    fn();
}

// sayHello is a callback function
const sayHello = () =>{
    console.log("Hello,Mom!");
}

greet(sayHello);


//  function returining a function

// function multiplier(factor){
//     return function(number){
//         return number * factor;
//     }
// }

// const double = multiplier(2);
// console.log(double(5));

// Built-in Higher-Order Functions

// const arr = [1,2,3,4,5];
// const squares = arr.map((num) => num * num);
// console.log(squares);

// const nums = [1, 2, 3, 4];
// const evens = nums.filter(n => n % 2 === 0);
// console.log(evens);

// const arr = [1,2,3,4,5]
// const res = arr.reduce((acc,num) => {
//     // acc : accumulator start with 0 by defualt.
//     // num start with 2.
//     return acc + num
// });
// console.log(res);


// button.addEventListener("click", handleClick); // HOF




/* 
### Notes:



### Questions:
- What is functions are first-class citizens ? 
- what is currying ? 
- implement closure-based HOF ? 


*/