/*
 - this keyword : A function's this keyword behaves a little differently in JavaScript compared to other languages.
 - it also has some differences between "strict mode" and non-strict mode.
 - in most cases, the value's of "this" is determined by how function is called(runtime binding).

 - "this" keyword uss object ko refer krta hai jis object ne kisi function ko call kiya ho.
 - **“The `this` keyword refers to the object that calls the function.”** 
 - The this keyword points to the object from which it is called.
*/

// console.log(this); // here "this" pointing to the Window Object due to Global scope

//###  window function
// function Hii(){
// console.log(this); // pointing -> "window" Object
// }

// Hii()
// window.Hii()

// ### "new" keyword & this keyword
/*
    - A new empty object is created
    - "this" is set to that new object
    - The object is linked to Hi.prototype
    - The object is returned implicitly
    - So "this" points to the newly created Hi instance, not the global object.

    Interview one-liner:
    When a function is called with new, this refers to the newly created instance.
*/

// constructor function start with capital letter -> Hi
// function Hi() {
//   this.hello = 'world'
//   console.log(this);
// }

// new Hi() // constructor function

// arrow functions cannot be used as a "constructor" due to not having "this" & "super" bindings.
// const Hi = () => {
//   this.hello = "world";
//   console.log(this);
// }

// new Hi(); // const Hi = () =>

const user = {
  firstName: "Anurag",
  lastName: "Singh",
  tags: ["a", "b", "c"],

  // Arrow functions -> which pointing to the window "object"  because arrow function don't have "this" keyword.
  // arrow functions don't have their own bindings to "this","arguments" or "super" and should not be used as methods.
 
  // fullName: () => { // Arrow functions capture this from outer scope; methods get this from the calling object.
  //   console.log(this); // pointing to the "window" Object
  // },
  // printTags: () => { // anonymous function - pointing to the "window" Object.
  //   console.log(this);
  //   // console.log(this.tags);
  // }

  // // normal method's
  // fullName() {
  //   console.log(this); // pointing to the "user" Object
  // },

  //  fullName: function() {
  //   console.log(this); // pointing to the "user" Object
  // },

  // printTags() {
  //   console.log(this.tags);
  //   this.tags.forEach(function (tag) {
  //     // here `this` points to the window object
  //     // because `forEach` is calling the function, not the `user` object
  //     console.log(this);
  //     console.log(tag, this.firstName);
  //   });
  // },

  // but we can fix this using `thisArg`
  // syntax: forEach(callback, thisArg)

//   printTags() {
//     console.log(this.tags);
//     this.tags.forEach(function (tag) {
//       // here `this` correctly refers to the `user` object
//       console.log(this);
//       console.log(tag, this.firstName);
//     }, this); // try with {},[]
//   },
};

// console.log(user.fullName());
// console.log(user.printTags());

// const h1 = document.querySelector('h1');

// h1.addEventListener('click',function(){
//   console.log(this); // pointing to the "h1" tag, because "this" refer -> which Object is calling here "h1" tag is called
// })

// const body  = document.querySelector('body')

// body.addEventListener('click', function(e) {
//   console.log(e.target); // it's pointing the exact element which/where is clicked, for example if we click on "h1" tag then it's pointing to the "h1" tag
//   console.log(e.currentTarget); // it's pointing to the element on which event listener is attached, in this case it's pointing to the "body" tag because we attach event listener on "body" tag
//   console.log(this); // pointing to the "body" tag because "this" refer -> which element is trigger the event/called...
// })


// body.addEventListener('click', (e) => {
//   console.log(e.target);
//   console.log(e.currentTarget);
//   console.log(this); // pointing to the "window" Object due anonymous function
// })

class User {
  constructor () {
    this.firstName = 'Anurag'
    console.log(this);
  }

  getUser() {
    console.log(this);
  }
}

const user1 = new User(); // "this" keyword pointing to the newly created Object using "User" class
console.log(user1);
console.log(user1.getUser());



/* 

### Notes:
- Arrow functions don't have their own bindings to this, arguments, or super, and should not be used as methods.
- Arrow functions cannot be used as constructors. Calling them with new throws a TypeError. They also don't have access to the new.target keyword.
- Arrow functions cannot use yield within their body and cannot be created as generator functions.

### Questions:
- if arrow/anonymous function don't have "this" keyword so how "this" pointing to the window Object ? 
- e.target vs e.currentTarget ? 

*/
