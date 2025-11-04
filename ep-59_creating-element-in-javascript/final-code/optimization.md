

### ⚙️ DOM Update Methods: Performance Comparison

| Method                  | How It Works                                                                 | Render Cost 💸 | Reflow Risk ⚠️ | Best Use Case |
|-------------------------|------------------------------------------------------------------------------|----------------|----------------|----------------|
| **`innerHTML`**         | Replaces all content inside an element by parsing a full HTML string         | 🔴 High        | 🔥 Very High   | One-time full overwrite of simple content |
| **`insertAdjacentHTML`** | Injects HTML at a specific position (e.g., `'beforeend'`) without full reparse | 🟡 Medium      | ⚠️ Moderate    | Appending small chunks dynamically |
| **`DocumentFragment`**  | Builds DOM nodes in memory, then appends once — no intermediate reflows      | 🟢 Low         | ✅ Minimal     | Large batch inserts or loops |

---

### 🧪 Timeline of What Happens

#### 1. `innerHTML` (100 iterations)
```
[Loop Start]
→ Parse HTML string
→ Replace entire DOM subtree
→ Recalculate layout
→ Repaint
[Repeat 100x]
```

#### 2. `insertAdjacentHTML('beforeend', ...)`
```
[Loop Start]
→ Parse HTML string
→ Append to DOM
→ Partial layout recalculation
→ Partial repaint
[Repeat 100x]
```

#### 3. `DocumentFragment`
```
[Loop Start]
→ Create DOM nodes in memory
→ Append to fragment
[Loop End]
→ Append fragment to DOM (1x)
→ Single layout + repaint
```

---

### 🧠 TL;DR

- **Use `innerHTML`** only when replacing everything once.
- **Use `insertAdjacentHTML`** for small, frequent additions.
- **Use `DocumentFragment`** when building large DOM trees — it's the most efficient.

