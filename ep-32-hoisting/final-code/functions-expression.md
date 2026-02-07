Q. Function expressions are treated like variable declarations; they are hoisted but initialized with `undefined`, so calling them before their definition will result in an error. ? how ? 

In JavaScript, **function expressions follow variable hoisting rules**, not function hoisting.

* During the **memory creation phase**:

  * The variable name is hoisted
  * Its value is set to `undefined`
* The function body is assigned **only during execution**

So calling it before assignment fails.

---

## Example (Function Expression)

```js
sayHello(); // ❌ TypeError: sayHello is not a function

var sayHello = function () {
  console.log("Hello");
};
```

### What JavaScript Does Internally

**Memory creation phase**

```js
sayHello = undefined
```

**Execution phase**

```js
sayHello = function () { ... }
```

When `sayHello()` runs, it is still `undefined`.

---

## Compare with Function Declaration (Important)

```js
sayHello(); // ✅ Works

function sayHello() {
  console.log("Hello");
}
```

Why?
Function declarations are **fully hoisted with their definition**.

---

## `let` / `const` Case (Extra Clarity)

```js
sayHi(); // ❌ ReferenceError (TDZ)

const sayHi = function () {
  console.log("Hi");
};
```

* `let` / `const` are hoisted
* But remain in **Temporal Dead Zone**
* Access before initialization throws `ReferenceError`

---

