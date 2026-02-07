
## **1. What `.sort()` Does**

`.sort()` is a **prototype method of arrays** that **reorders elements** of the array **in place** and returns the **same array** (mutated). It is **not guaranteed** to be stable in all engines by default (though modern engines like V8 use stable sorting for recent versions).

```js
const arr = [3, 1, 2];
arr.sort();
console.log(arr); // [1, 2, 3]
```

* The original array is **modified**
* No new array is created
* Side-effect method → not pure

---

## **2. Time & Space Complexity**

* **Time Complexity:** O(n log n) on average

  * Because `.sort()` is implemented with **comparison-based algorithms** like QuickSort, MergeSort, or Timsort
  * Comparison sorts cannot do better than O(n log n) for general cases

* **Space Complexity:** O(1)–O(n) depending on engine

  * Many engines perform **in-place sorting** to save memory
  * Some engines use small extra memory for recursive calls

---

## **3. Default Behavior: Lexicographic Sorting**

By default, `.sort()` **converts elements to strings** and compares them **character by character**:

```js
const arr = [0, 10, 2, 13, 12];
arr.sort();
console.log(arr); // [0, 10, 12, 13, 2]
```

**Why "10" comes before 2:**

* `"10"` vs `"2"` → compare first characters: `'1'` < `'2'` → `"10"` considered smaller
* This is **string-based sorting**, not numeric

---

## **4. Numeric Sorting**

To sort numbers properly, provide a **compare function**:

```js
arr.sort((a, b) => a - b);
console.log(arr); // [0, 2, 10, 12, 13]
```

* `a - b < 0` → `a` comes first
* `a - b > 0` → `b` comes first
* `a - b === 0` → order unchanged

---

## **5. Key Points / Trade-offs**

| Feature                       | Note                                        |
| ----------------------------- | ------------------------------------------- |
| **Mutates array**             | Not pure; watch out in React/Redux          |
| **Default string comparison** | Can give unexpected numeric order           |
| **Time Complexity**           | O(n log n)                                  |
| **Space Complexity**          | O(1)–O(n) depending on engine               |
| **Use Compare Function**      | Required for numeric or custom sorting      |
| **Stability**                 | Modern engines are stable, older may not be |

---

## **6. Production Considerations**

* For large arrays, always consider **numeric compare** if sorting numbers.
* Avoid mutating arrays if using **state-driven frameworks** (React) — use `[...arr].sort()` to keep immutability.
* Can sort **objects** using a custom compare function:

```js
const users = [{name: 'Alice', age: 25}, {name: 'Bob', age: 20}];
users.sort((a, b) => a.age - b.age);
```

---

## **7. Summary (Mental Model)**

> `.sort()` = in-place, comparison-based, mutable, default string-based.
> Use a compare function for numeric or custom logic. Memory-efficient but modifies the original array.
