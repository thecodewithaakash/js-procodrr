
### **Interview – JavaScript Iteration, Scope, and Engine Semantics**

#### **Question 1 (Foundational – Scope & Strict Mode)**

In your notes, you showed that this works without `"use strict"` but fails with it:

```js
for (fruit of fruits) {
  console.log(fruit);
}
```

**Explain precisely:**

1. Where is `fruit` stored in non-strict mode?
2. Why does `"use strict"` reject this behavior at runtime?
3. Why is this considered a *latent production bug*?

---

#### **Question 2 (Const vs for-loop – Spec-Level)**

Why does this fail:

```js
for (const i = 0; i < fruits.length; i++) {}
```

But this succeeds:

```js
for (const fruit of fruits) {}
```

**You must answer using:**

* Variable rebinding vs value mutation
* Per-iteration lexical environment
* ECMAScript execution model (not “because const cannot change”)

---

#### **Question 3 (Iterable Contract – First Principles)**

You wrote:

> *“for…of works only on iterable objects”*

Answer **without examples first**:

1. What *formal capability* makes something iterable?
2. Where does the engine look to verify that capability?
3. Why is a plain object **intentionally not iterable by default**?

---

#### **Question 4 (Object Iteration Strategy – Design Choice)**

Given:

```js
const person = { name: "John", age: 50 };
```

Why did JavaScript **not** design `for...of` to iterate objects directly?

Answer in terms of:

* Enumeration order guarantees
* Backward compatibility
* Semantic ambiguity (keys vs values vs entries)

---

#### **Question 5 (for...in – Hidden Cost)**

You noted:

> *“for…in loop is not performant”*

Explain **from engine and spec perspective**:

1. What extra work does `for...in` perform compared to `for...of`?
2. Why does prototype traversal matter here?
3. Why does this make `for...in` unsafe for arrays in production?

---

#### **Question 6 (Object.keys + for...of – Optimization)**

Why is this pattern preferred:

```js
for (const key of Object.keys(person)) {
  console.log(person[key]);
}
```

Over:

```js
for (const key in person) {
  console.log(person[key]);
}
```

Your answer **must include**:

* Snapshot vs live enumeration
* JIT optimization friendliness
* Predictability guarantees

---

#### **Question 7 (Closures & Iteration Semantics)**

If inside a loop you do:

```js
for (const fruit of fruits) {
  setTimeout(() => console.log(fruit), 0);
}
```

Why does this **always work correctly**, while older `var`-based loops did not?

Answer using:

* Binding vs value
* Environment records
* Why spec chose correctness over allocation cost

---

#### **Question 8 (Advanced – Spec Intent)**

Final question:

**Why did ECMAScript introduce `for...of` instead of “fixing” `for...in`?**

Answer in terms of:

* Language evolution constraints
* Web compatibility
* Clear separation of *property enumeration* vs *value consumption*

---

