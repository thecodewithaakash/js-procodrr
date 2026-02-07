// console.log(a) // undefined due hoisted & initiialized

// var a = 10

// function test() {
//   console.log(a) // undefined
//   var a = 20
//   console.log(a);  // 20 
// }

// test()
// console.log(a)  // 10 


// Q2. 
// JavaScript always uses the closest variable in the scope chain.
// This behavior is called shadowing.

// var a = 10

// function test() {
//     var a = 20;
//     console.log(a); // 20
// }

// test()


// Q2. 

// function outer() {
//   var x = 10
//   return function inner() {
//     console.log(x)
//     x++
//   }
// }

// const fn = outer()
// fn() // 10 
// fn() // 20 

// - Note: "Aakash" please aware when during interview....don't panic just surrender to the God...

// Q3. 

// let x = 1

// function foo() {
//   console.log(x)  // reference Error : x is not defined
//   let x = 2
// }

// foo()  


// Q4. 

// const username = 'Anurag'

// function subtract() {
//   const x = 15
//   const z = 28

//   function child() {
//     console.log(x, z)  // 15,28 due lexical / scope chain & closures
//   }

//   child()
// }

// subtract()



// Q5. 

// function test() {
//   if (true) {
//     let a = 10
//     var b = 20
//   }

//   console.log(b) // 20 
//   console.log(a)  // ReferenceError: a is not defined
// }

// test()


// Q6. 

// function foo() {
//   num = 100
// }

// foo()
// console.log(num)  // 100 because it is assigend gloabally inside window object
//  if we want avoid this  bugs then defined using var/let/const or write 'use strict' on the top of the script.js


// Q7. 
// 'use strict'



// - ❌ ReferenceError
// - Thrown inside foo() at num = 100
// - console.log(num) is never reached

// function foo() {
//   num = 100 // ReferenceError: num is not defined
// }

// foo()
// console.log(num)  


// Q8. 
// function subtract() {
//   function child() {
//     // - var num is hoisted inside the child() function execution context
//     // - It is initialized as undefined during child’s memory creation phase
//     // - This is function scope, not global scope
//     console.log(num) 
//     var num = 10
//   }
//   child()
// }

// subtract()


// Q9.
// function outer() {
//   let count = 0

//   return function inner() {
//     if (count === 0) {
//       let count = 1
//       console.log(count)  // 1
//     }
//     console.log(count) // 0 because "let" is block scoped.
//   }
// }

// const fn = outer()
// fn()

// Q10.

// console.log(a)  // undefined because "var" hoisted & initialized during memory creation phase inside global(window).

// var a = 10

// {
//   var a = 20
// }

// console.log(a) // 20

// console.log(age) // reference error : Cannot access 'age' before initialization because "let" is block scoped & TDZ.

// let age = 25


// Q11. 
// var x = 5

// function foo() {

// /* 

// - Inside foo(), var x is hoisted to the top of the function scope and initialized as undefined during the memory creation phase.
// - So, console.log(x) inside foo() refers to the local x, not the global x.
// - Then x = 10 executes after the log.
// */
//   console.log(x) // undefined
//   var x = 10
// }

// foo()


// Q12. 

// var a = 1

// function outer() {
//  // undefined because function creates it's own scope.
//   // during memory creation phase "var a" hoisted & initialized in function local scope  

  
//   console.log(a) 
//   var a = 2

//   function inner() {
//     console.log(a)  // same undefined
//     var a = 3
//     console.log(a) // 3
//   }

//   inner()
//   console.log(a) // 2
// }

// outer()
// console.log(a)  // 1

// Key improvement: Clearly say “function scope hoisting, local var shadows outer var” instead of vague “function creates its own scope.”


// function counter() {
//   let count = 0
//   return function() {
//     console.log(count) 
//     count++
//   }
// }

// const c1 = counter()
// c1() // 0
// c1() // 1
// const c2 = counter()
// c2() // 0 
// c1() // 2



// let x = 10

// function outer() {
//   let x = 20

//   return function inner() {
//     let x = 30  // Inner x shadows outer x.
//     return function grandInner() {
//       console.log(x) 
//       x++
//     }
//   }
// }

// const fn = outer()()  // call outer → inner → get grandInner
// fn()  // 30 
// fn() // 31


// recheck again :below code,very important
// let a = 5

// function outer() {
//   console.log(a)  // ReferenceError: Cannot access 'a' before initialization due to "let" is block scoped
//   let a = 10

//   function inner() {
//     console.log(a) // ReferenceError: Cannot access 'a' before initialization
//     let a = 20
//   }

//   inner()
// }

// outer()


/* 

### Just above code observations
- both console.log(a) is throwing "ReferenceError: Cannot access 'a' before initialization" due:
    - function creates it's own execution context 
    - during function execution context -> "let" is hoisted but in TDZ.

*/


// console.log(a) // undefined because "var" is hoisted & initialized during memory creation phase inside global scope(window)
// var a = 10
// console.log(a) // 10



// console.log(b)  // cannot access "b" before initialization due to Temporal dead zone
// let b = 20
// console.log(b) // The second console.log(b) is never reached because execution stops at the ReferenceError.


// var x = 5

// function foo() {
//     // undefined due function scope hoisting, local var shadows outer var
//   console.log(x) 
//   var x = 10
//   console.log(x) // 10
// }

// foo()
// console.log(x) // 5



// function test() {
//   if (true) {
//     let a = 10
//     var b = 20
//   }
//   console.log(b) // 20 
//   console.log(a) // reference error : a is not defined
// }

// test()


// const username = 'Anurag'

// function subtract() {
//   const x = 15
//   const z = 28

//   function child() {
//     console.log(x, z)  // 15,28 due to lexical / scope chain & closures
//   }

//   child()
// }

// subtract()








/* 

### Remember things
- "var" has function scope & function creates it's own execution scope



Questions: 
- Explain engine mechanics (GC, references) more precisely
- Avoid scope mislabeling (function vs global)
- Slow down state mutation tracing

- ask questions where i master --> traced hoisting + function scope + shadowing in JS ?


### improvements:

*/


// let x = 1

// function foo() {
//   console.log(x)
//   let x = 2 // block scoped
// }

// foo()


/*

### just above question Observations:
Inside foo(), let x = 2 creates a local block-scoped variable.
During memory creation phase, this x is hoisted but uninitialized → enters TDZ (Temporal Dead Zone).
console.log(x) tries to access the local x before initialization → ReferenceError.
Outer x = 1 is shadowed by inner x.

*/



// function counter() {
//   let count = 0
//   return function () {
//     console.log(count)
//     count++
//   }
// }

// const c1 = counter()
// c1() // 0
// c1() // 1
// const c2 = counter()
// c2() // 0
// c1() // 2



// function outer() {
//   let x = 10

//   return function inner() {
//     let x = 20
//     return function grandInner() {
//       console.log(x)
//       x++
//     }
//   }
// }

// const fn = outer()()  // outer → inner → get grandInner
// fn() // 20 because inner "x" shadows outer "x"
// fn() // 21



// 'use strict' // 'use strict' does not change var hoisting

// console.log(a)  // undefined because during memory creation phase "a" is hoisted & initialized inside Global(window) scope.
// var a = 10

// // console.log(b) // cannot not access "b" before initialization due to Temporal dead zone
// let b = 20

// function foo() {
// //   console.log(c) // cannot not access "c" before initialization due to Temporal dead zone
//   const c = 30
// }

// foo()


'use strict'

function foo() {
  bar = 100 // ReferenceError: bar is not defined
}

foo()
console.log(bar) // it will not execute due to reference error


/* 
Question. How to know which ReferenceError is thrown ?
ans: Rule of thumb:
- TDZ → Cannot access 'x' before initialization
- Non-existent variable → x is not defined

*/


