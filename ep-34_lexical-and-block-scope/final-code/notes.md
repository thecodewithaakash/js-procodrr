## 1. JavaScript Code Runs in Two Phases (Critical Foundation)

Every JavaScript program runs in **two phases**:

### Phase 1: Memory Creation Phase (Hoisting Phase)

* Variables are **allocated memory**
* Functions are **fully defined**
* No code is executed

### Phase 2: Execution Phase

* Code runs line by line
* Values are assigned
* Function calls create new execution contexts

This explains **hoisting**, **undefined values**, and **why functions behave differently from variables**.

---

## 2. Global Execution Context (GEC)

When the program starts, JavaScript creates the **Global Execution Context**.

### Inside GEC:

* `this` → `window` (in browser)
* Memory is allocated for:

  * `var` variables → initialized as `undefined`
  * `let` / `const` → allocated but **uninitialized** (Temporal Dead Zone)
  * Function declarations → fully stored
* Global scope is created

Example:

```js
const username = 'Anurag'
let userAge = 25
var a = 50
```

Memory phase:

```
username → <uninitialized>
userAge → <uninitialized>
a → undefined
```

Execution phase:

```
username = 'Anurag'
userAge = 25
a = 50
```

---

## 3. Hoisting Explained Properly

### `var` Hoisting

```js
console.log(age) // undefined
var age = 21
```

Why?

* `age` is hoisted
* Initialized as `undefined` in memory phase
* Assigned `21` during execution

### `let` / `const` Hoisting (TDZ)

```js
console.log(x) // ReferenceError
let x = 10
```

Why?

* Memory is allocated
* But access before initialization is **illegal**
* This period is called **Temporal Dead Zone (TDZ)**

### Function Hoisting

```js
add() // Works

function add() {
  console.log("Hello")
}
```

Why?

* Function declarations are fully hoisted
* Stored as complete functions in memory phase

---

## 4. Function Execution Context (FEC)

Every function call creates a **new execution context**.

Each FEC has:

1. Memory Phase
2. Execution Phase
3. Own scope
4. Own `this`

---

## 5. Deep Dive: Nested Functions & Scope Chain

### Example Function

```js
function subtract() {
  const x = 15
  const y = 18
  const z = 28

  function child() {
    const childName = 'Golu'
    console.log(x, z)

    if (true) {
      let num1 = 78
      var num2 = 987
      num3 = 456
    }

    console.log(num2)

    function grandChild() {
      const grandChildName = 'Molu'
    }

    grandChild()
  }

  child()
}
```

---

## 6. Lexical Scope (Core Concept)

**Lexical scope means:**

> Scope is decided by where the function is written in the code, not where it is called.

### Rule:

* Inner function can access outer variables
* Outer function cannot access inner variables

This creates the **scope chain**:

```
grandChild →
child →
subtract →
global
```

---

## 7. Closure (Often Misunderstood)

### Definition:

A **closure** is created when a function remembers variables from its **lexical parent**, even after the parent has finished execution.

In this code:

```js
console.log(x, z)
```

* `child()` forms a **closure** over `subtract()` variables
* JavaScript preserves `x` and `z` in memory

**Closure is not a feature you write—it's a behavior of lexical scoping.**

---

## 8. Block Scope vs Function Scope

### `let` & `const` → Block Scoped

```js
if (true) {
  let num1 = 78
}
console.log(num1) // ReferenceError
```

### `var` → Function Scoped

```js
if (true) {
  var num2 = 987
}
console.log(num2) // Works
```

### Key Insight:

* `{}` creates **block scope**
* `var` ignores block scope
* `let` and `const` respect it

---

## 9. Accidental Globals (Very Dangerous)

```js
num3 = 456
```

Without `var`, `let`, or `const`:

* Variable becomes **global**
* Attached to `window`
* Causes memory leaks and bugs

```js
console.log(window.num3) // 456
```

---

## 10. Why `num3` Is Not Accessible Before `child()` Call

```js
console.log(num3) // ReferenceError
```

Why?

* `num3` is created **only when child() executes**
* Execution context has not been created yet
* Scope does not exist until execution

---

## 11. Execution Context Stack (Call Stack)

Execution order:

```
Global
→ subtract()
  → child()
    → grandChild()
```

Each function:

* Pushes execution context
* Pops when finished

---

## 12. Understanding Scope in DevTools

In Chrome DevTools → **Sources → Scope**:

1. **Block** → `{}` (let, const)
2. **Local** → Function variables
3. **Closure** → Outer lexical variables
4. **Script / Module** → top-level let/const
5. **Global** → var, functions

This visualization matches the scope chain.

---

## 13. `'use strict'` Mode (Must Know)

### What Strict Mode Does:

* Prevents accidental globals
* Throws errors for silent bugs
* Makes JavaScript safer and predictable

```js
'use strict'
num = 10 // ReferenceError
```

### Without strict mode:

```js
num = 10 // becomes global
```

### Always use strict mode because:

* Catches bugs early
* Improves maintainability
* Mandatory in ES modules

---

## 14. Script Scope vs Global Scope

```js
let a = 10
var b = 20
```

* `a` → Script scope (not on `window`)
* `b` → Global scope (`window.b`)

This distinction prevents pollution of the global object.

---

## 15. Module Scope (Modern JavaScript)

In ES Modules:

```js
export const x = 10
```

* Variables are module-scoped
* Not accessible globally
* Automatically runs in strict mode

### Benefits:

* No global pollution
* Better encapsulation
* Predictable imports/exports

---

## 16. Mental Model Summary (Must Memorize)

### Scoping Rules

* Scope is lexical
* Inner → Outer access allowed
* Outer → Inner access forbidden

### Variable Rules

| Keyword | Scope    | Hoisting        | Global Attachment |
| ------- | -------- | --------------- | ----------------- |
| var     | Function | Yes (undefined) | Yes               |
| let     | Block    | Yes (TDZ)       | No                |
| const   | Block    | Yes (TDZ)       | No                |

### Execution Rules

* Memory first, execution later
* Each function call = new execution context
* Closures preserve lexical memory

---



#### JavaScript Execution phases:

1. Memory Creation Phase:
    - "var" is fully hoisted & initialized means we can access before intialization.
    - "functions" are also hoisted & defined/declared & we can call before intialization
    - "let" & "const" is also hoisted but uninitialized(temporarl dead zone).

2. Code execution phase:
    - code executes line by line 
    - when we call function then function creates their own execution context.