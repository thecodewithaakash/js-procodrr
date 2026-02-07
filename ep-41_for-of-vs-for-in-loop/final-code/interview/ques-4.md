# Why does for...of create a new binding per iteration, and how does that affect closures?

## 1️⃣ The core problem JavaScript had (historical context)

Before `let` / `const` (ES5 era), JavaScript had only `var`.

### Old behavior (problem)

```js
var arr = [1, 2, 3];

for (var i = 0; i < arr.length; i++) {
  setTimeout(() => console.log(i), 0);
}
```

**Output:**

```
3
3
3
```

### Why?

* `var i` is **one shared binding**
* Closures capture the **same variable**
* Loop finishes → `i === 3`
* All callbacks read the same value

This was a **fundamental design bug** for async code.

---

## 2️⃣ ES6 design goal (first principle)

ES6 introduced `let` and `const` with one clear goal:

> **Each loop iteration should have its own lexical environment.**

This was **not accidental**—it was a deliberate semantic fix.

---

## 3️⃣ Why `for...of` creates a new binding per iteration

### Language rule (spec-level)

For `for...of` (and `for...in`) with `let` or `const`:

> **A fresh lexical environment is created for each iteration.**

This means:

* New variable binding
* New memory slot
* Old binding becomes unreachable

---

### Example

```js
for (const x of [1, 2, 3]) {
  setTimeout(() => console.log(x), 0);
}
```

**Output:**

```
1
2
3
```

### Why this works

Each iteration:

```
Iteration 1 → x = 1
Iteration 2 → x = 2
Iteration 3 → x = 3
```

Closures capture **different bindings**, not updated values.

---

## 4️⃣ Why `const` works in `for...of` but not in traditional `for`

### Traditional `for`

```js
for (const i = 0; i < 3; i++) {}
```

❌ Error: `const` cannot be reassigned
Because:

* Same binding
* Reassignment required (`i++`)

---

### `for...of`

```js
for (const x of [1, 2, 3]) {}
```

✅ Works because:

* `x` is **never reassigned**
* New binding is created each iteration

---

## 5️⃣ Closures: the real impact

### Without new bindings (buggy world)

```js
let handlers = [];

for (var i = 0; i < 3; i++) {
  handlers.push(() => i);
}

handlers.map(fn => fn()); // [3, 3, 3]
```

---

### With per-iteration bindings (correct)

```js
let handlers = [];

for (let i = 0; i < 3; i++) {
  handlers.push(() => i);
}

handlers.map(fn => fn()); // [0, 1, 2]
```

---

## 6️⃣ First-principles mental model

### Think in terms of environments, not variables

```
Iteration 1 → LexicalEnv#1 → x = 1
Iteration 2 → LexicalEnv#2 → x = 2
Iteration 3 → LexicalEnv#3 → x = 3
```

Each closure points to a **different environment**, not a shared variable.

---

## 7️⃣ Why the language designers chose this model

Because JavaScript is:

* Event-driven
* Asynchronous by nature
* Closure-heavy

Without per-iteration bindings:

* Async loops would be broken by default
* Developers would need hacks (IIFEs)

ES6 made the **safe behavior the default**.

---

## 8️⃣ Performance note (important but secondary)

* Engines optimize per-iteration bindings efficiently
* Cost is negligible compared to correctness
* Predictable lexical scoping enables better optimizations

---

## 9️⃣ Interview-grade one-liner

> **`for...of` creates a new binding per iteration so closures capture values, not mutations, fixing the fundamental scoping problems of pre-ES6 loops.**

---


### Questions:
- How lexical environments are implemented internally ? 
- Why forEach behaves differently with closures ? 
- How TDZ interacts with loop bindings ? 



Next interview question (advanced JavaScript / engine-level):

**Question:**
**Why does `for...of` work with `const`, but a traditional `for` loop with `const` fails—and how does the ECMAScript spec model this difference internally?**

**Follow-up probes (to test depth):**

1. How does *per-iteration environment creation* differ between:

   * `for (const x of iterable)`
   * `for (let i = 0; i < n; i++)`
   * `for (const i = 0; i < n; i++)`
2. Where in the spec is this behavior defined (high level: *Lexical Environments* + *ForDeclarationEvaluation*)?
3. How does this design prevent common closure bugs in async callbacks?
4. What is the memory and GC trade-off of creating a new binding per iteration?

Answer this from first principles—start from *what a binding is*, then *how the engine executes a loop*, then *why the spec chose correctness over minimal allocation*.
