## Real DOM example (recommended)

```js
const h1 = document.createElement("h1");
```

Now inspect its prototype chain 👇

```js
Object.getPrototypeOf(h1); 
// HTMLHeadingElement.prototype
```

Keep going up:

```js
Object.getPrototypeOf(Object.getPrototypeOf(h1));
// HTMLElement.prototype

Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(h1)));
// Element.prototype

Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(h1))));
// Node.prototype

Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(h1)))));
// EventTarget.prototype

Object.getPrototypeOf(
  Object.getPrototypeOf(
    Object.getPrototypeOf(
      Object.getPrototypeOf(
        Object.getPrototypeOf(
          Object.getPrototypeOf(h1)
        )
      )
    )
  )
);
// Object.prototype

Object.getPrototypeOf(Object.prototype);
// null
```

---

## Same works for other elements

```js
const p = document.createElement("p");     // HTMLParagraphElement
const span = document.createElement("span"); // HTMLSpanElement
```

They all eventually share this chain:

```
HTML*Element
 → HTMLElement
 → Element
 → Node
 → EventTarget
 → Object
 → null
```

---

## First-principle intuition (very important)

* Browser **constructs these objects internally**
* Each prototype layer **adds responsibility**

  * `EventTarget` → events
  * `Node` → DOM tree
  * `Element` → attributes, selectors
  * `HTMLElement` → styles, layout
  * `HTMLHeadingElement` → tag-specific behavior
* JS method lookup walks **up this chain**

---

## One-liner takeaway

> Real DOM elements like `h1`, `p`, `span` are live JavaScript objects whose behavior comes from a layered prototype chain defined by the browser.
