
1. What is an execution context in JavaScript, and what are the different types of execution contexts?
ans: it is a environment where the current code is evaluated and executed.

### Execution Context in JavaScript

An **execution context** is an internal JavaScript engine construct that defines **how and where a piece of code is executed**. It determines:

* Which variables and functions are accessible
* What the value of `this` is
* How the scope chain is formed
 
- it as an **environment** in which JavaScript code runs.

---

### Types of Execution Contexts

JavaScript has **three types of execution contexts**:

---

#### 1. **Global Execution Context (GEC)**

* Created **when the JavaScript file first loads**
* There is **only one** global execution context
* It:

  * Creates the **global object** (`window` in browsers, `global` in Node.js)
  * Sets `this` to the global object
  * Allocates memory for global variables and function declarations

**Example**

```js
var x = 10;
function foo() {}
```

---

#### 2. **Function Execution Context (FEC)**

* Created **every time a function is invoked**
* Each function call gets its **own execution context**
* It contains:

  * Function arguments
  * Local variables
  * Inner function declarations
  * Its own `this` value

**Example**

```js
function foo(a) {
  let b = 20;
}
foo(10);
```

> Multiple calls to the same function create **multiple execution contexts**.

---

#### 3. **Eval Execution Context (Rare / Discouraged)**

* Created when code is executed using `eval()`
* Has its own execution context
* **Avoided** due to security and performance issues

**Example**

```js
eval("let x = 5");
```

---

### Key Internal Components of an Execution Context

Each execution context consists of:

1. **Variable Environment** – stores variables and function declarations
2. **Lexical Environment** – manages scope and scope chain
3. **`this` Binding** – determines the value of `this`

---

### Execution Context Stack (Call Stack)

* JavaScript uses a **call stack** to manage execution contexts
* Global execution context is pushed first
* Function execution contexts are pushed and popped as functions are called and returned

---


> An execution context is the runtime environment where JavaScript code is evaluated and executed, and JavaScript has **global, function, and eval execution contexts**.

3.What is the global execution context in JavaScript?
ans: The outermost execution context, created when a script is run

4.What happens when a function is called and the debugger is enabled on that line?
ans: The function is executed, and the debugger pauses execution at the function's entry point

5.What happens when a variable declaration inside a block using const is changed to var?
ans: The variable's scope changes from block to function or global depending upon the location of that block

6.What is the local execution context in JavaScript?
ans: The execution context within a function

7.What is the scope chain in JavaScript and its role within the execution context?
ans: 
It refers to the order in which functions are executed within the code, ensuring synchronous behavior.