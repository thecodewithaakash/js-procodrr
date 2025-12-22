// console.log("start");

// async function Name(name) {
//     return name
// }

// function greeting(){
//     console.log("Good Morning");
// }

// console.log('End');

// const res = await Name("Aakash saha");
// console.log(res);

// greeting()


// Node.js global just like window object in browser

// console.log(global);
// console.log(globalThis);


// interview

// this is will give undefined because
// all "var" declarations are hoisted & initialized to "undefined".

// console.log(a);
// var a = 5;


// this will give reference error ->  Cannot access 'b' before initialization because
// "let" and "var" are hoisted but placed in Temporal dead zone means not accessible until execution reaches.

// let → hoisted but in Temporal Dead Zone (TDZ), so accessing before initialization throws a ReferenceError.

// console.log(b); 
// let b = 10; 


// Q2. Output based question ? 

// here, "var" is hoisted & intiliazed to "undefined"

// console.log(foo); // return "undefined"
// var foo = "hello"; 

// here "bar()" print - "Inside baz" because function is also hoisted with full functions declarations

// bar();
// function bar() {
//   console.log("Inside bar");
// }


//  here below, it throw reference error - Cannot access 'baz' before initialization because
//  "const" hoisted but placed in temporal dead zone means not reachable until execution

// baz();
// const baz = () => console.log("Inside baz");


// Question 3 (Execution Context + Async)

// console.log("Start"); 

// setTimeout(() => console.log("Timeout"), 0);

// Promise.resolve().then(() => console.log("Promise1"));

// console.log("End");

// Promise.resolve().then(() => {
//   console.log("Promise2");
// });


/* 
Output:

    ### synchronous code - execute first
    start
    End

    ### microtask
    Promise1
    Promise2

    ### macrotask
    Timeout
*/



// Question 4 (Tricky Async + Functions):

async function async1() {
  console.log("async1 start"); // 2 - async task -> microtask
  await async2();
  console.log("async1 end");
}

async function async2() {
  console.log("async2"); // 3 - async task -> microtask
}

console.log("script start"); // 1 - synchronous task

setTimeout(() => console.log("setTimeout"), 0); // at the last

async1();

new Promise((resolve) => {
  console.log("promise1");
  resolve();
}).then(() => console.log("promise2"));

console.log("script end");

/*
Output:
    script start
    async1 start
    async2
    promise1
    script end
    async1 end
    promise2
    setTimeout


### **The Code**

```js
async function async1() {
  console.log("async1 start");
  await async2();
  console.log("async1 end");
}

async function async2() {
  console.log("async2");
}

console.log("script start");

setTimeout(() => console.log("setTimeout"), 0);

async1();

new Promise((resolve) => {
  console.log("promise1");
  resolve();
}).then(() => console.log("promise2"));

console.log("script end");
```

---

### **Step 1: Global Execution Context (Synchronous Code)**

JS starts executing **line by line** in the global context.

1. `console.log("script start");`

   * Output: `script start`

2. `setTimeout(...)`

   * Scheduled as a **macrotask**, will run later after **sync + microtasks**.

3. `async1();`

   * **Call async1** function. Execution enters `async1`:

---

### **Step 2: Enter `async1`**

```js
console.log("async1 start");
```

* Output: `async1 start`

```js
await async2();
```

* Calls `async2()` **synchronously first**:

```js
console.log("async2");
```

* Output: `async2`

* `async2()` completes → returns a **resolved Promise**.

* `await` pauses `async1` at this line → the rest (`console.log("async1 end")`) is scheduled as a **microtask**.

---

### **Step 3: Continue Global Sync Code**

Next lines in global context:

```js
new Promise((resolve) => {
  console.log("promise1");
  resolve();
}).then(() => console.log("promise2"));
```

1. **Executor runs immediately** (sync) → prints: `promise1`
2. `.then()` is queued as a **microtask** (after currently running microtasks).

Next line:

```js
console.log("script end");
```

* Output: `script end`

---

### **Step 4: Microtasks Execute (after sync code)**

Microtasks queue (FIFO):

1. **`async1` continuation after await**

   * Prints: `async1 end`

2. **`promise2` then callback**

   * Prints: `promise2`

---

### **Step 5: Macrotasks Execute (after microtasks)**

* `setTimeout(...)` callback executes:
* Prints: `setTimeout`



### **Key Concepts Highlighted**

1. **Async/Await:**

   * `await` pauses function → continuation becomes **microtask**.
2. **Promises:**

   * `.then()` callbacks are **microtasks**, run after current sync code.
3. **setTimeout:**

   * Always a **macrotask**, runs after sync + microtasks.
4. **Execution order:**

   ```
   sync code → microtasks → macrotasks
   ```



*/
