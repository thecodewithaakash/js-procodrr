
console.log("Element vs Node");

// document.body.children
// document.body.childNodes
// document.body.childNodes[3]
// console.dir(document.body.childNodes[3])
// console.dir(typeof document.body.childNodes[3])
// console.dir(document.body.attributes.style)

// document.body.childNodes[2]
// document.body.childNodes[2].nodeValue;
// document.body.childNodes[2].nodeValue = "Aakash saha"


// childrens contains only elements(h1,h2,p,div) but childNodes contains text,spaces,elements etc...

// console.dir(document.querySelector("body > h1"))

/* 

- In the DOM, everything is a Node, but not every Node is an Element. see the below NodeType

 Name                          Value
 ELEMENT_NODE                  1
 ATTRIBUTE_NODE                2
 TEXT_NODE                     3
 CDATA_SECTION_NODE            4
 PROCESSING_INSTRUCTION_NODE   7
 COMMENT_NODE                  8
 DOCUMENT_NODE                 9
 DOCUMENT_TYPE_NODE           10
 DOCUMENT_FRAGMENT_NODE       11 

- every element inherit Node property in DOM.
*/ 

/* 
### Questions:

- Node vs Element in js ?
- how In the DOM, everything is a Node, but not every Node is an Element ? 

### References:
- https://developer.mozilla.org/en-US/docs/Web/API/Node

*/

/* 

1. What is the primary difference between an element and a node in the JavaScript DOM?
ans: An element is a specific type of node that corresponds to an HTML tag, 
while a node represents any object in the DOM tree, including elements, text, and comments.

2.What is the relationship between node type and node name in JavaScript DOM?
ans: Node type represents the type of node (e.g., element, text, comment), 
while node name represents the specific HTML tag associated with an element node.

3.
<div id="parent">

    <p>This is a paragraph</p>

    <span>This is a span</span>

    <!-- This is a comment -->

</div>

How can you programmatically determine the node type of the second child of the <div> element with the ID "parent" using JavaScript?

*/