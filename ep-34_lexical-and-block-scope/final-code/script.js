// 'use strict'

// debugger;

const username = 'Anurag'
// console.log(userAge); // ReferenceError: Cannot access 'userAge' before initialization

let userAge = 25
var a = 50

// console.log(age); // undefined due to "hoisting"
var age = 21;

// console.log(num3); // Uncaught ReferenceError: num3 is not defined because num3 is created when child() function is called inside subtract() function.


// function add() {
//   const username = 'Akash'
//   const x = 5
//   const y = 8
//   console.log(x + y)
//   console.log(username)
// }

function subtract() {
  const x = 15
  const y = 18
  const z = 28
  // console.log(x - y)
  // console.log(username)

  // function will be visible in "local" scope when we call that function because during memory creation phase -> function is declared & defined in memory not called.
  function child() {
  // debugger

    const childName = 'Golu'
    // console.log(childName);

    // when we using outer function variable inside inner function that time child function makes closure with parent function.

    
    console.log(x,z); // becaue due to lexical scoping / scope chain -> it can access x & z from parent function.

    // block scope
    if(true){
      let num1 = 78
      var num2 = 987 // "var" is comes under function scope so it is visible in "local" scope of child() function.
      num3 = 456 // if we do not use var,let,const that time it becomes global variable, we can access it anywhere in the code after its declaration.
      console.log(num1);
      console.log(num2);
    }
    console.log(num2); // because var is function scoped.
    // console.log(num1); // Uncaught ReferenceError: num1 is not defined because let is block scoped.
    
    function grandChild() {
      const grandChildName = 'Molu'
      // console.log(grandChildName);
      
      /* 
      - lexical scope of grandChild() function, so we can access variables from its own scope, 
      parent function scope(child function), grand parent function scope(subtract function) & global scope.
      
      console.log(childName); // from child() function
      console.log(x); // from subtract() function
      console.log(username); // from global scope      

      - lexical scope means -> inner function can access outer function variable but outer function can not access inner function variable.           
      */

    }

    // console.log(grandChildName); // Uncaught ReferenceError: grandChildName is not defined because const is block scoped & grandChildName is inside grandChild() function scope.
    

    // this will not shown at first when we call subtract() because grandChild() is inside child() function 
    // so we have to call child() first then only we can call grandChild() because each function creates its own execution context & lexical scoping / scope chain.
    grandChild()
  }

  // Uncaught ReferenceError: num3 is not defined because num3 is created when child() function is called inside subtract() function but we are calling before child() function call.
  // console.log(num3); 
  

  // Each function creates own execution context
  child()

  // console.log(num3);
  // console.log(window.num3);
  
  

}

// add()
subtract()



console.log('Program Ended')


/* 

- In sources tab of browser -> inside Scope:
  - block scope -> things inside { } like let,const
  1. Local -> function scope variables
  2. Closure -> outer function variables (lexical scope)
  3. Script -> this is also global scope but for module/script level like let,const
  4. Global -> global scope variables like var,functions
  5. module scope -> for module level scope(it is same as script scope)



1.What is the key difference between lexical scope and block scope in JavaScript?
ans:  Lexical scope is determined by the location of variable declarations in the code, while block scope is limited to a specific block of code

2.How are lexical and block scopes related in JavaScript?
ans: Block scope is a subset of lexical scope

3.What is lexical scope in JavaScript?
ans: Collection of all scopes determined by the location of variable declarations in the code

4.When does a variable have block scope in JavaScript?
ans: When it is declared using the let or const keywords within a block of code


*/

// - lexical scope & scope chain in JS ?
// - mastering 'use strict' mode in JS ?
// - module scope  & their use case in Js ?
// - Phases(memory,code execution) vs context like (GEC) in JS ? 
