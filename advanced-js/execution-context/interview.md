
- Q. When JavaScript starts running a script, what is the first execution context created, and what are the main components inside that context?”
ans: 

# Global Execution Context (GEC)

The **GEC** is created in two phases:

## 1. Creation Phase (a.k.a. Memory Allocation / Hoisting Phase)

JavaScript sets up the environment before any line of code executes.

### Components Initialized

1. **Global Object**

   * In browsers: `window`
   * In Node.js: `global`
   * All global variables and functions become properties of this object.

2. **`this` binding**

   * In global scope:

     * Browser: `this === window`
     * Node: `this === global` (module scoped behavior differs, but conceptually global context binds to `global`)

3. **Memory Heap for Variables (Variable Environment)**

   * All `var` declarations are hoisted and initialized to `undefined`.
   * All functions are hoisted with their full function definitions.
   * `let` and `const` declarations are hoisted but placed in the **Temporal Dead Zone (TDZ)** — not accessible until execution reaches them.


- Hoisted means: JavaScript moves declarations to memory before execution, allowing them to be referenced earlier than their actual code position.

4. **Lexical Environment**

   * Tracks identifiers (variables, functions) and their scopes.
   * Contains:

     * **Environment Record** – actual storage.
     * **Outer Environment Reference** – pointer to parent scopes.

---

## 2. Execution Phase

JavaScript executes code line-by-line.

### What happens:

* Variable assignments occur.
* Functions are invoked.
* New function execution contexts get pushed onto the **Call Stack**.

---

# Summary (Interview-ready)

**When JS starts a script, it creates the Global Execution Context.
Inside it you have:**

1. **Global Object**
2. **`this` binding**
3. **Outer Environment Reference**
4. **Lexical Environment (for `let` / `const`)**
5. **Variable Environment (for `var`)**

This GEC is pushed to the **bottom of the Call Stack** and stays there until the program finishes.
