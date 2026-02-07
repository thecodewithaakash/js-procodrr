

### **Concept**

`.splice()` **mutates the original array** by **removing, replacing, or adding elements** at a specific index.

---

### **Example**

```js
const arr = [0, 1, 2, 3, 4, 5];

// remove 2 elements starting at index 2
const removed = arr.splice(2, 2);

console.log(removed); // [2, 3]
console.log(arr);     // [0, 1, 4, 5]
```

---

### **How it works (step by step)**

```text
arr.splice(2, 2)
```

1. **Start index = 2** → begin removing/replacing at `arr[2]` → 2
2. **Delete count = 2** → remove 2 elements → 2, 3
3. **Optional insert elements** → not used here
4. **Original array is updated** → [0, 1, 4, 5]
5. **Removed elements returned** → [2, 3]

---

### **Add / Replace Example**

```js
arr.splice(2, 2, 8, 9);
// Start at index 2, remove 2 elements, insert 8 & 9
```

Result:

```text
arr = [0, 1, 8, 9, 4, 5]
removed = [2, 3]
```

---

### **Key Points / Trade-offs**

* **Mutates the original array** → unsafe for immutable patterns
* **Time Complexity:** O(n) → may need to shift elements
* **Space Complexity:** O(k) → returned array of removed elements
* **Use case:** dynamic modifications of arrays (insert, delete, replace)

---

### **Mental Model**

```text
arr.splice(startIndex, deleteCount, ...newElements)

- Start at startIndex
- Remove deleteCount elements
- Insert newElements at startIndex
- Original array updated
- Removed elements returned
```

