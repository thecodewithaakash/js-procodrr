
## Why JavaScript Stores Functions Early : memory creation phase

JavaScript must determine **lexical scope** *before* running code.

### 1. Lexical Scope Is Fixed at Creation Time

* Scope in JavaScript is **static**, not dynamic.
* A function’s accessible variables are decided by **where the function is written**, not where it is called.
* To do this, the engine must **build the scope chain upfront**.

That happens during the **memory creation phase**.

---

### 2. Closures Depend on This Guarantee

A closure is:

> A function + the lexical environment it was created in.

If functions were created only at runtime:

* Scope resolution/determination would be unpredictable
* Closures could capture different variables depending on execution order
* Optimizations would be impossible

So JS **creates function objects early**, binds them to their lexical environment, and then executes later.

---

### 3. Why Execution Must Be Separate

During execution:

* JS should only **run logic**
* Not discover new scopes or redefine environments

This separation ensures:

* Deterministic behavior
* Single-pass execution
* Safe recursion and nested calls

---

## One Big Real-World Example (React-like Scenario)

### Code

```js
// ### Lexical scope and closures

// 1. Global scope
let count = 10;
// var count = 10;

function createCounter() {
  let count = 0; //  local scope variable

  function increment() {
    count++; // accessing variable from parent scope (closure)
    return count;
  }

  return increment;
}

const counter = createCounter();
console.log(counter());
console.log(counter());
```

---

### What Happens Internally

#### Memory Creation Phase

* `createCounter` is stored in memory.
* Inside it, `increment` is also registered **with a reference to `count`**.
* Lexical scope is fixed.
* Lexical scope : Variables are accessible based on where they are defined in the code, not where functions are called.
    - global
    - function,block level scoped

```text
Global Scope:
  createCounter → function

createCounter Scope:
  count → ?
  increment → function (closure over count)
```

---

#### Execution Phase

1. `createCounter()` runs
2. `count` is initialized to `0`
3. `increment` closes over `count`
4. `increment` is returned

Now `counter` **retains access** to `count`, even though `createCounter` has finished.

---

### Why Early Function Creation Matters Here

Because:

* `increment` was bound to the **correct lexical scope**
* The closure remains stable across calls
* `count` is preserved predictably

If functions were created only during execution:

* `increment` could lose access to `count`
* Closure behavior would be inconsistent
* Bugs would appear based on call order

---



> **JavaScript creates functions during the memory phase to lock lexical scope and closures early, ensuring predictable execution and reliable variable access at runtime.**


Q. Why does the JavaScript engine build the scope chain upfront during the creation phase, before executing any code?
This means:

Before any line of JavaScript code is executed, the JavaScript engine **analyzes the code structure** and **creates all lexical scopes** (global, function, block scopes) and **links them together** into a scope chain.

**Why this is done upfront:**

* So identifier resolution (`x`, `count`, etc.) is **deterministic and fast** at runtime.
* So **closures work correctly**, even after outer functions have finished execution.
* So variable access always follows **lexical (written) order**, not call order.

**In one line:**
The engine precomputes the scope chain during the creation phase so variable lookups are predictable, efficient, and closure-safe during execution.
