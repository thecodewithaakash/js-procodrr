// - Each level adds capabilities
// - Inheritance is done via Object.create(parent.prototype)
// - Method lookup walks upward through __proto__
// - Chain ends at Object.prototype → null
// DOM elements are layered objects where each prototype adds responsibilities, forming a vertical capability stack.

// Root level
function EventTarget() {}
EventTarget.prototype.addEventListener = function () {
  console.log("Event listener added");
};

// Node
function Node() {}
Node.prototype = Object.create(EventTarget.prototype);
Node.prototype.constructor = Node;
Node.prototype.appendChild = function () {
  console.log("Child appended");
};

// Element
function Element() {}
Element.prototype = Object.create(Node.prototype);
Element.prototype.constructor = Element;
Element.prototype.querySelector = function () {
  console.log("Query selector called");
};

// HTMLElement
function HTMLElement() {}
HTMLElement.prototype = Object.create(Element.prototype);
HTMLElement.prototype.constructor = HTMLElement;
HTMLElement.prototype.style = function () {
  console.log("Style applied");
};

// HTMLHeadingElement (h1, h2, h3...)
function HTMLHeadingElement() {}
HTMLHeadingElement.prototype = Object.create(HTMLElement.prototype);
HTMLHeadingElement.prototype.constructor = HTMLHeadingElement;
HTMLHeadingElement.prototype.setText = function (text) {
  this.text = text;
};
HTMLHeadingElement.prototype.type = 'h1';



const h1 = new HTMLHeadingElement();

h1.addEventListener(); // EventTarget
h1.appendChild();      // Node
h1.querySelector();    // Element
h1.style();            // HTMLElement
h1.setText("Hello");   // HTMLHeadingElement

console.log(h1.text);

const heading = document.createElement(h1.type);
heading.textContent = h1.text;
document.body.append(heading)


