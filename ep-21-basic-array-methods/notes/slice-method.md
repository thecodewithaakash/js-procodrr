
`.slice()` **does not mutate the original array** — it **creates a shallow copy** of a portion of the array, based on start and end indices.

---

### **Example**

```js
const arr = [0, 1, 2, 3, 4, 5];
const part = arr.slice(2, 5);
console.log(part); // [2, 3, 4]
console.log(arr);  // [0, 1, 2, 3, 4, 5] (original unchanged)
```

---

### **How it works (step by step)**

```text
arr.slice(2, 5)
```

1. **Start index = 2** → first element to copy is `arr[2]` → 2
2. **End index = 5 (exclusive)** → copy stops before index 5 → 4 is last copied
3. **New array created** → [2, 3, 4]
4. Original array remains unchanged

---

### **Notes**

* Negative indices count from the **end of the array**:

```js
arr.slice(-3, -1) // [3, 4]
```

* If `end` is omitted, it copies **till the end of the array**:

```js
arr.slice(3) // [3, 4, 5]
```

* `.slice()` is **shallow** — for arrays of objects, it copies references, not deep objects.

---

### **Key Points / Trade-offs**

* **Time Complexity:** O(n) (copies elements)
* **Space Complexity:** O(n) (new array)
* **Safe for immutability** — original array is preserved
* **Use case:** getting a subset without modifying original

---

### **Mental Model (like `.sort()` string explanation)**

```text
arr.slice(2, 5)
```

* Start at index 2 → 2
* End before index 5 → 4
* Copy elements → [2, 3, 4]
* Original array untouched → immutable extraction


