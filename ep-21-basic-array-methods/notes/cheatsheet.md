
# **JavaScript Array Methods **

---

## **1. push()**

* **Purpose:** Add element(s) at the **end**
* **Mutates:** Yes (in-place)
* **Time Complexity:** O(1) amortized
* **Space Complexity:** O(1)

```js
const arr = [1, 2];
arr.push(3, 4);
console.log(arr); // [1, 2, 3, 4]
```

**Use case:** Adding items dynamically at the end.

---

## **2. pop()**

* **Purpose:** Remove the **last element**
* **Mutates:** Yes (in-place)
* **Time Complexity:** O(1)
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3];
const last = arr.pop();
console.log(last); // 3
console.log(arr);  // [1, 2]
```

**Use case:** Stack behavior, undo operations.

---

## **3. unshift()**

* **Purpose:** Add element(s) at the **start**
* **Mutates:** Yes (in-place)
* **Time Complexity:** O(n) → shifts all elements
* **Space Complexity:** O(1)

```js
const arr = [2, 3];
arr.unshift(0, 1);
console.log(arr); // [0, 1, 2, 3]
```

**Trade-off:** Slow for large arrays.

---

## **4. shift()**

* **Purpose:** Remove the **first element**
* **Mutates:** Yes (in-place)
* **Time Complexity:** O(n) → reindexes all elements
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3];
const first = arr.shift();
console.log(first); // 1
console.log(arr);   // [2, 3]
```

---

## **5. forEach()**

* **Purpose:** Execute a function for **each element**
* **Mutates:** No (but callback can mutate)
* **Time Complexity:** O(n)
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3];
arr.forEach(x => console.log(x));
```

**Note:** Always returns `undefined` → side-effect method.

---

## **6. map()**

* **Purpose:** Transform array elements → **new array**
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(n)

```js
const arr = [1, 2, 3];
const doubled = arr.map(x => x * 2);
console.log(doubled); // [2, 4, 6]
```

---

## **7. filter()**

* **Purpose:** Filter elements based on a condition → **new array**
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(n)

```js
const arr = [1, 2, 3, 4];
const even = arr.filter(x => x % 2 === 0);
console.log(even); // [2, 4]
```

---

## **8. reduce()**

* **Purpose:** Aggregate array → single value
* **Mutates:** No (but callback can mutate)
* **Time Complexity:** O(n)
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3, 4];
const sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum); // 10
```

---

## **9. concat()**

* **Purpose:** Merge arrays → **new array**
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(n)

```js
const a = [1, 2];
const b = [3, 4];
const c = a.concat(b);
console.log(c); // [1, 2, 3, 4]
```

---

## **10. slice()**

* **Purpose:** Extract portion → **new array**
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(n)

```js
const arr = [0, 1, 2, 3, 4];
const part = arr.slice(2, 4);
console.log(part); // [2, 3]
console.log(arr);  // [0, 1, 2, 3, 4]
```

---

## **11. splice()**

* **Purpose:** Remove, replace, or insert elements **in-place**
* **Mutates:** Yes
* **Time Complexity:** O(n) → elements shifted
* **Space Complexity:** O(k) → removed elements returned

```js
const arr = [0, 1, 2, 3, 4];
const removed = arr.splice(2, 2, 8, 9);
console.log(arr);     // [0, 1, 8, 9, 4]
console.log(removed); // [2, 3]
```

---

## **12. reverse()**

* **Purpose:** Reverse array **in-place**
* **Mutates:** Yes
* **Time Complexity:** O(n)
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3];
arr.reverse();
console.log(arr); // [3, 2, 1]
```

---

## **13. sort()**

* **Purpose:** Sort array **in-place**
* **Mutates:** Yes
* **Time Complexity:** O(n log n)
* **Space Complexity:** O(1)–O(n) (engine dependent)
* **Default:** lexicographic (strings)
* **Numeric sort:** `(a, b) => a - b`

```js
const arr = [0, 10, 2];
arr.sort(); // [0, 10, 2] (string-based)
arr.sort((a,b) => a-b); // [0, 2, 10]
```

---

## **14. indexOf()**

* **Purpose:** Find first index of value
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(1)

```js
const arr = [1, 2, 3];
arr.indexOf(2); // 1
```

---

## **15. includes()**

* **Purpose:** Check if array contains value → boolean
* **Mutates:** No
* **Time Complexity:** O(n)
* **Space Complexity:** O(1)
* **Note:** Handles `NaN`

```js
const arr = [1, 2, NaN];
arr.includes(NaN); // true
```

---

## ✅ **Mental Models / Key Principles**

| Method   | Mutates? | Returns        | TC         | SC        | Use case              |
| -------- | -------- | -------------- | ---------- | --------- | --------------------- |
| push     | Yes      | new length     | O(1)       | O(1)      | append                |
| pop      | Yes      | removed        | O(1)       | O(1)      | remove last           |
| shift    | Yes      | removed        | O(n)       | O(1)      | remove first          |
| unshift  | Yes      | new length     | O(n)       | O(1)      | add first             |
| forEach  | No       | undefined      | O(n)       | O(1)      | side effects          |
| map      | No       | new array      | O(n)       | O(n)      | transform             |
| filter   | No       | new array      | O(n)       | O(n)      | filter                |
| reduce   | No       | single value   | O(n)       | O(1)      | aggregate             |
| concat   | No       | new array      | O(n)       | O(n)      | merge                 |
| slice    | No       | new array      | O(n)       | O(n)      | extract               |
| splice   | Yes      | removed array  | O(n)       | O(k)      | insert/delete/replace |
| reverse  | Yes      | reversed array | O(n)       | O(1)      | in-place reverse      |
| sort     | Yes      | sorted array   | O(n log n) | O(1)-O(n) | in-place sort         |
| indexOf  | No       | index          | O(n)       | O(1)      | search                |
| includes | No       | boolean        | O(n)       | O(1)      | check existence       |

---


