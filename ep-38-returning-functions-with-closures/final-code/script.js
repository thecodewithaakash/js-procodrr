function outer() {
  debugger;
  const a = 4
  function parent() {
    const b = 6
    return function() {
      console.log(a + b)
    }
  }
  return parent()
}

// const add1 = outer()

// console.dir(add1)

// const res = add1();
// console.log(res);

// when function is erased that time execution context & scopes will also erased from callStack but not in the case of closures & lexical scoping.

//  ctrl + shift + t : reopen the last tab you closed.

// const a = 10;
// const b = 20;

// // here parent is hOF - "parent function takes callback function as an arguments or return callback function as a return value."
// // here parent function is returning add() function.

// function parent(){
//   // debugger;
  // function add(){ // named function
//     console.log(a + b);
//   }
//   return add;
// }
// console.dir(parent());

// const add = parent();
// console.log(add());

// ### closures
// - A closure is when a function retains access to its outer scope variables even after the outer function has finished execution.
// closure : inner function keeps retain access of outer scope variables even after function has finished execution.

// function parent() {
//   // debugger;

//   const a = 10;
//   const b = 20;
//   const c = 10
//   function add() {
//     // A closure keeps only the variables that are actually referenced by the inner function, not the entire outer scope.
//     // so here,closure keeps only -> a & b;
//     console.log(a + b);
//   }
//   return add;
// }
// console.dir(parent());

// const add = parent();
// console.log(add());

// closure & it's scope

function outer() {
  // debugger;
  const a = 4;
  function parent() {
    const b = 6;
    // function add() {
    //   console.log(a + b)
    // }

    // return add;

    // anonymous function
    return function () {
      console.log(a + b);
    };
  }
  return parent;
}

const parent = outer();
console.dir(parent);

const add = parent();
console.dir(add);

const res = add();
console.log(res);
