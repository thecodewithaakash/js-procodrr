/*
1.What does the this keyword refer to at the top level (outside of any function) in a browser environment in JavaScript?
ans: The window object

2.How is the 'this' keyword correctly defined in JavaScript?
ans: It refers to an object determined by the context of its invocation.

3.How does the 'this' keyword work with an object, method inside a method of an object, constructor function, and Event Listener in JavaScript?
ans: It depends on the context of invocation, pointing to different objects.

*/

// 4.In what way does the 'this' keyword work with the Arrow function in JavaScript?
// ans: Arrow functions inherit 'this' from the parent scope where they are defined.


const obj = {
  name: 'JS',
  say() {
    const arrow = () => console.log(this.name);
    arrow();
  }
};

obj.say(); // JS


