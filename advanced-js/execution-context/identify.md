

# ✅ 1. **Synchronous (executes immediately)**

If the code **does not involve any async API**, it is synchronous.

### Identify by:

* Plain functions (`function`, arrow functions)
* Variable assignments
* Loops (`for`, `while`)
* If/else, switch
* Regular try/catch
* console.log
* Math, string ops
* Most DOM operations

👉 **If it is normal JS code without async wrapper — it is synchronous.**

---

# ✅ 2. **Microtask (highest-priority async)**

If the async task comes from **Promises** or **queueMicrotask**, it is a microtask.

### Identify by:

* `Promise.then()`
* `Promise.catch()`
* `Promise.finally()`
* `queueMicrotask()`
* `async/await` (the code *after* `await` goes into **microtask**)
* `MutationObserver`

👉 **If Promises are involved → always microtask.**

---

# ✅ 3. **Macrotask (low-priority async)**

Any callback scheduled by browser/node async APIs (except Promises) is a macrotask.

### Identify by:

* `setTimeout`
* `setInterval`
* `setImmediate` (Node)
* `requestAnimationFrame`
* `I/O events`
* `DOM events` (click, scroll, etc.)
* `MessageChannel`
* `setTimeout(fn, 0)` (still macrotask)

👉 **If it uses timer, event listener, or browser task → macrotask.**

---

# 🔥 SUPER SHORT IDENTIFICATION TABLE

| Category        | How to identify                        | Examples                                    |
| --------------- | -------------------------------------- | ------------------------------------------- |
| **Synchronous** | Runs immediately, no async API         | functions, variables, loops, if/else        |
| **Microtask**   | Anything with Promise or microtask API | Promise.then, async/await, queueMicrotask   |
| **Macrotask**   | Any browser timer/event API            | setTimeout, DOM events, fetch callback, rAF |

---

# 🎯 One-line rule

**If it's Promise → microtask.
If it's timer/event → macrotask.
Everything else → synchronous.**




# ✅ “Asynchronous” is NOT a separate bucket

In JavaScript, **asynchronous** is a *broad category*.
Inside that category, async work is divided into only **two** real execution buckets:

1. **Microtasks**
2. **Macrotasks**

There is **no third bucket called “async”** in the event loop model.

---

# 🔥 So the full classification is:

### **1️⃣ Synchronous**

Runs immediately, top-to-bottom.

### **2️⃣ Asynchronous**

Anything not run immediately → goes to async queues.
But async always falls into **one of these two**:

#### **2A. Microtasks (async but highest priority)**

* Promise.then / catch / finally
* async/await (after await)
* queueMicrotask
* MutationObserver

#### **2B. Macrotasks (async but lowest priority)**

* setTimeout
* setInterval
* requestAnimationFrame
* DOM events (click, scroll, input)
* MessageChannel
* fetch → (callback eventually queued as microtask, but fetch itself is async)

---

# 🔎 So how to think?

**Synchronous** = runs immediately
**Asynchronous** = does NOT run immediately → it becomes either:

* a **microtask**, or
* a **macrotask**

There is no “async” queue by itself.

---

# 🧠 Short Rule (easy to memorize)

```
Synchronous  → immediate
Asynchronous → goes to microtask or macrotask
```

Or even shorter:

```
Async = Microtask + Macrotask
```
