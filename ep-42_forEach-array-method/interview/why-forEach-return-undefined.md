### What does “side effect” mean?

A **side effect** means:
👉 *The result happens somewhere else, not in the return value.*

---

### Simple real-life analogy

* **map** → “Give me a new list”
* **forEach** → “Just do this work”

---

### Very simple code example

```js
const fruits = ['banana', 'apple', 'mango']

fruits.forEach(fruit => {
  console.log(fruit)   // printing is the result
})
```

**Question:** Where is the result?
👉 On the **console**, not in a variable.

So JavaScript says:

> “Since you’re not asking for a value, I’ll return `undefined`.”

---

### Why `return` is ignored in `forEach`

```js
fruits.forEach(fruit => {
  return fruit.toUpperCase()
})
```

That `return`:

* **does not go anywhere**
* is **not collected**
* is **thrown away**

Because `forEach` was designed **only to run code**, not to build data.

---

### One-line mental model 

> **forEach = do work
> map = create data**

That’s why `forEach` always returns `undefined`.


**Real-world use cases of `forEach` (concise):**

Use `forEach` when you want to **perform actions**, not create new data.

Typical production examples:

* Logging values (`console.log`, analytics)
* Updating UI or DOM elements
* Dispatching events or API calls per item
* Mutating existing objects or state safely
* Triggering side effects (notifications, tracking)

**Rule of thumb:**

> If the goal is *doing something*, use `forEach`.
> If the goal is *getting something*, use `map / filter / reduce`.

