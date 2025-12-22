
# JavaScript Execution Context

### ✅ The Only Rule You Need

JavaScript execution order is **100% predictable** if you know **Event Loop Priority**.

Everything in JS falls into **3 buckets**, and they run in strict order:

---

# 🔥 **Execution Order (Always)**

### **1️⃣ Synchronous Code (Top priority)**

Runs immediately, line by line, before anything else.

Examples:
* Normal functions
* Variable assignments
* Loops
* console.log
* DOM operations

👉 **If it is not async, it runs first.**
- All fundamental programming constructs—datatypes, variables, if/else, loops, switches, functions (normal functions)—are **synchronous code** in JavaScript.


---

### **2️⃣ Microtasks (2nd priority — highest async priority)**

Executed **right after current synchronous code**, before any other async tasks.

Includes:

* **Promise callbacks** (`.then`, `.catch`, `.finally`)
* `queueMicrotask()`
* `MutationObserver` callbacks

👉 **Microtasks run BEFORE timeouts, intervals, DOM events, fetch, etc.**

---

### **3️⃣ Macrotasks (lowest priority async tasks)**

Executed **after all microtasks are cleared**.

Includes:

* `setTimeout`
* `setInterval`
* `setImmediate` (Node)
* `fetch()` → callback lands in microtask
* DOM events
* I/O callbacks
* MessageChannel

👉 **Runs last, after sync + microtasks finish.**

---

# 📌 Final Order (Guaranteed)

```
SYNCHRONOUS  →  MICROTASKS  →  MACROTASKS
```

---

# 🔥 MASTER EXAMPLE (Uber Interview Level)

Try this:

```js
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

console.log("4");
```

### Execution reasoning:

1. **Sync runs first** → prints `1`
2. `setTimeout()` scheduled (macrotask)
3. `Promise.then()` scheduled (microtask)
4. **Sync continues** → prints `4`
5. **Microtasks run next** → prints `3`
6. **Macrotasks run last** → prints `2`

### Output:

```
1
4
3
2
```

---

# 🤯 Real Interview Example (Uber/Google Style)

Predict output:

```js
console.log("start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve().then(() => {
  console.log("microtask1");
  Promise.resolve().then(() => console.log("microtask2"));
});

console.log("end");
```

### Order:

* Sync: `start`, `end`
* Microtask1
* Microtask2 (created inside microtask)
* Macrotask: `timeout`

### Output:

```
start
end
microtask1
microtask2
timeout
```

---

# 🎯 Summary: How to Know What Runs First?

| Type            | Examples                            | Priority  |
| --------------- | ----------------------------------- | --------- |
| **Synchronous** | function calls, loops, console      | ⭐ Highest |
| **Microtasks**  | Promise.then, queueMicrotask        | ⭐⭐ Middle |
| **Macrotasks**  | setTimeout, setInterval, DOM events | ⭐⭐ Lowest |

👉 **If you see a Promise — it beats setTimeout.**
👉 **If you see a sync log — it beats everything.**

---

