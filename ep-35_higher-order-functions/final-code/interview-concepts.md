
---

# 1. Functions as First-Class Objects

**Concepts used**

* Functions are objects
* Functions can:

  * Be assigned to variables
  * Be passed as arguments
  * Be returned from other functions
  * Have properties attached (`fn.age = 10`)

**Key implications**

* `typeof fn === "function"`
* Functions participate in reference semantics
* Function properties ≠ prototype properties

---

# 2. Higher-Order Functions (HOF)

**Concepts used**

* Definition:

  * Function that **accepts a function** OR
  * **returns a function**
* HOF classification is based on **function design**, not runtime input correctness
* A function remains an HOF even if passed a non-function (it may just fail)

**Examples covered**

* Function taking a callback
* Function returning a function
* Function doing both

---

# 3. Callback Functions

**Concepts used**

* Callback = function passed as an argument
* Execution is **controlled by the receiving function**
* Callback ≠ returned function
* Callbacks can be:

  * Named
  * Anonymous
  * Arrow functions

---

# 4. Execution Order & Call Flow

**Concepts used**

* Synchronous execution
* Immediate invocation vs deferred invocation
* Function call stack behavior
* Evaluation before invocation (e.g., `fn(console.log("X"))`)

---

# 5. `typeof` Operator

**Concepts used**

* `typeof function` → `"function"`
* `typeof string` → `"string"`
* `typeof undefined` → `"undefined"`
* Used to:

  * Guard function calls
  * Prevent runtime errors

---

# 6. Runtime Errors & Callability

**Concepts used**

* What makes something callable
* `TypeError: x is not a function`
* Calling:

  * `undefined()`
  * `null()`
  * primitives as functions

**Key idea**

* Only objects with `[[Call]]` internal method are callable

---

# 7. Implicit `return undefined`

**Concepts used**

* Functions without `return` return `undefined`
* `return;` also returns `undefined`
* Expression evaluation ≠ return

---

# 8. Reference vs Mutation

**Concepts used**

* JavaScript is **pass-by-value**
* Objects are passed as **reference values**
* Mutating an object affects all references
* Reassigning a parameter does not affect the original object

**Critical distinction**

* Mutation → visible outside
* Reassignment → local only

---

# 9. Closures

**Concepts used**

* Inner function closes over outer variables
* Closures preserve **references**, not copies
* Mutations persist across calls
* Closure + object mutation interaction

---

# 10. Function Object Mutation

**Concepts used**

* Attaching properties to function objects
* Mutating functions like normal objects
* Persistence across calls and closures

---

# 11. Prototype System

**Concepts used**

* Constructor functions
* `.prototype` vs function object
* Prototype lookup chain:

  ```
  instance → constructor.prototype → Object.prototype
  ```

**Distinctions tested**

* `Fn.prop` ≠ `Fn.prototype.prop`
* Instance access vs constructor access

---

# 12. `new` Keyword Semantics

**Concepts used**

* What `new` does internally:

  1. Create empty object
  2. Link prototype
  3. Bind `this`
  4. Return object
* Prototype usage is **instance-only**

---

# 13. Arrow Functions vs Normal Functions

**Concepts used**

* Arrow functions:

  * No `prototype`
  * Not constructible
  * Still objects
* Normal functions:

  * Have `.prototype`
  * Can be constructors

---

# 14. Property Lookup Rules

**Concepts used**

* Own property lookup
* Prototype chain lookup
* Shadowing vs inheritance
* When lookup stops

---

# 15. Console Inspection (`console.log` vs `console.dir`)

**Concepts used**

* `console.log` → value display
* `console.dir` → object structure
* Viewing:

  * Function properties
  * Prototype
  * Internal slots

---

# 16. HOF + Closure + Mutation (Advanced Composition)

**Concepts used**

* Returning functions that close over callbacks
* Mutating callback function objects
* Persisted state via closure + object mutation

---

# 17. Conceptual Interview Distinctions

**Concepts enforced**

* Callback vs returned function
* Function object vs prototype object
* Mutation vs reassignment
* Callable vs non-callable
* Design-time HOF vs runtime error

---

# 18. Interview-Safe Terminology (Important)

**Correct language used**

* “Pass-by-value with reference values”
* “Closes over a reference”
* “Function object”
* “Prototype object”
* “Implicit return undefined”
* “Property lookup via prototype chain”

---

# Final Summary (Truth)

You covered **every concept needed to completely master**:

* Higher-Order Functions
* Callbacks
* Functions as Objects
* Closures
* Mutation vs Reference
* Prototype system (fundamentals)
* Arrow vs normal functions
* Output-based reasoning

