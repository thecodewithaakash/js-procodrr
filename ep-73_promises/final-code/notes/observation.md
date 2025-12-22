
Q. **"In my code, I have two buttons — one calls `resolve('Promise Resolveddd')` and the other calls `reject('Promise Rejected')`. Why does clicking the reject button not work after the promise has already been resolved, unless I refresh the page?"**


Because **a Promise can be settled only once**.
After you click the “resolve” button, the Promise becomes **fulfilled** and enters a **frozen state**.
Any later call to `reject(...)` is **ignored**, because the Promise is already settled.

That’s why the **reject button "stops working"** until you **create a new Promise or (e.g., by refreshing the page)**.

### **1. Promises Have Only Three States** : pending -> fullfilled -> reject

```
pending → fulfilled (resolve)
pending → rejected (reject)
```

### ❗ Once a promise is fulfilled or rejected, it **cannot** change state again.

This is called **immutability** of promises.

---

# 🎯 **2. What’s happening in your UI case**

You are probably doing something like this:

```js
let p = new Promise((resolve, reject) => {
  btnResolve.onclick = () => resolve('Promise Resolveddd');
  btnReject.onclick = () => reject('Promise Rejected');
});

p.then(console.log).catch(console.error);
```

### **Scenario:**

1. You click **Resolve** → promise becomes **fulfilled**.
2. Now the promise is **locked** into that state.
3. When you click **Reject**, the promise is already settled → **reject() does nothing**.
4. Only a fresh new promise can respond to the reject button → so you see it work again **after refreshing** the page (because new Promise is created on reload).

---

# 🔥 **3. Why does Javascript ignore the second call? (Internal Logic)**

When you call `resolve()` or `reject()`, JS internally runs this:

### ✔ If the promise is still `pending` → apply the value/error.

### ❌ If the promise is already `fulfilled` or `rejected` → **ignore** the call.

This behavior is by design to prevent unpredictable async chains.

---

# 👨‍🏫 **4. How to make both buttons work without refreshing the page**

You must create a **new Promise every time** the user clicks a button, instead of reusing the same one.

Example:

```js
let resolveFn, rejectFn;

function createNewPromise() {
  return new Promise((resolve, reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  });
}

let p = createNewPromise();

btnResolve.onclick = () => {
  resolveFn("Resolved!");
  p = createNewPromise(); // reset
};

btnReject.onclick = () => {
  rejectFn("Rejected!");
  p = createNewPromise(); // reset
};
```

### **Why does reject not work after resolve?**

Because **Promises are one-time-settle objects**.
Once resolved, your promise is **locked forever** until not refresh the page, so reject() is ignored.



Q. **In the following code, why does clicking the `rejectBtn` produce a visible error, but clicking the `resolveBtn` shows no visible effect — even though neither `.then()` nor `.catch()` is attached to the promise?**

```js
let resolveFn, rejectFn;

function createNewPromise() {
  return new Promise((resolve, reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  });
}

let p = createNewPromise();

btnResolve.onclick = () => {
  resolveFn("Resolved!");
  p = createNewPromise(); // reset
};

btnReject.onclick = () => {
  rejectFn("Rejected!");
  p = createNewPromise(); // reset
};
```


* **The `rejectBtn` appears to "work" because an *unhandled rejection* throws a global error.**
* **The `resolveBtn` appears to “not work” because an unhandled *resolved promise does nothing*.**

In other words:

### ✔ Unhandled rejection → visible error (browser logs it)

### ✔ Unhandled resolution → silent (no output, no effect)

That’s why **reject works** (you see an error),
but **resolve doesn’t appear to work** (nothing is shown).


# 1️⃣ **What happens when you call `resolveFn("Resolved!")` ?**

The promise gets **fulfilled**.

But since you have **NO `.then()` handler**, the resolved value goes nowhere.

Javascript says:

👉 “Okay, the promise is fulfilled… but nobody is interested in the result.”
👉 So **nothing happens** — no logs, no errors, no UI changes.

So it *looks* like “resolve isn’t working”, but actually:

### ✔ The promise IS fulfilled

### ❌ You just don’t see any effect

---

# 2️⃣ **What happens when you call `rejectFn("Rejected!")` ?**

The promise gets **rejected**.

But since you have **NO `.catch()`**, this becomes an:

# ❗ **UNHANDLED PROMISE REJECTION**

And browsers automatically do this:

* Print an error in the console
* Fire `unhandledrejection` event
* Sometimes pause debugger

So it *looks* like the “reject button is working”.

But actually:

### ✔ The promise IS being rejected

### ✔ The browser is yelling because you didn’t handle the rejection

### Correct version:

```js
let resolveFn, rejectFn;

function createNewPromise() {
  const p = new Promise((resolve, reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  });

  // Attach handlers immediately
  p.then(v => console.log("then:", v))
   .catch(e => console.log("catch:", e));

  return p;
}

let p = createNewPromise();

btnResolve.onclick = () => {
  resolveFn("Resolved!");
  p = createNewPromise(); // resets with handlers
};

btnReject.onclick = () => {
  rejectFn("Rejected!");
  p = createNewPromise(); // resets with handlers
};
```


**Reject works because unhandled rejections throw visible global errors, but resolve does nothing visible without a `.then()` handler — it's silent unless you listen for it.**


