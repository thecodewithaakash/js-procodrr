
## Does `.concat()` return a new array?

**Yes.**
`.concat()` **never mutates** the original array. It creates and returns a **new array** containing elements from the original array(s).

```js
const a = [1, 2]
const b = [3, 4]

const c = a.concat(b)

a // [1, 2]
c // [1, 2, 3, 4]
```

---

## Time Complexity (TC): **O(n)**

* `n` = total number of elements being copied
* JavaScript must **iterate and copy** every element into a new array

Why not O(1)?
Because arrays are **contiguous memory structures** — copying is required.

---

## Space Complexity (SC): **O(n)**

* A new array is allocated in memory
* Original array remains untouched

---

## Trade-offs (Engineering View)

### Pros

* Immutability (safe for React, Redux, functional patterns)
* No side effects
* Predictable behavior

### Cons

* Extra memory usage
* Slower than in-place mutation for very large arrays

---

## When to Use `.concat()`

* React state updates
* Redux reducers
* Functional programming
* When data integrity matters

## When NOT to Use `.concat()`

* Tight loops
* Performance-critical paths
* When mutation is acceptable

---

## One-line Mental Model

> `.concat()` trades performance and memory for safety and immutability.
