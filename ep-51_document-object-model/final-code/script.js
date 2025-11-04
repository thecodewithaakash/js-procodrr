function sayHi() {
  document.body.children[4].src =
    'https://cdn.pixabay.com/photo/2014/02/27/16/10/flowers-276014__340.jpg'
}

// sayHi()

// console.dir(sayHi)

// console.log(typeof document);
// console.dir(document);
// console.dir(document.body.children)
// console.log(document.children[0]);
// console.log(document.children[0].children);
// console.log(document.children[0].children[0].children); // all children inside head 
// console.log(document.children[0].children[1].children); // all children inside body

// console.log(document.firstChild);
// console.log(document.lastChild);
// console.log(document.body.firstChild);
// console.log(document.body.lastChild);
// console.log(document.body.childNodes);
// console.log(document.documentElement);

// parentElement -> html,head,body

// document.documentElement.style.backgroundColor = 'lightblue'
// document.documentElement.style.fontFamily = 'Arial, sans-serif'
// document.body.children[0].style.textAlign = 'center'

// console.dir(document.body)

// Quick, readable DOM inspector that logs head, body, attributes, styles and walks all children

// console.log('document:', document);
// console.log('documentElement (html):', document.documentElement);
// console.log('head:', document.head);
// console.log('body:', document.body);
// console.log('head children:', [...document.head.children]);
// console.log('body children:', [...document.body.children]);

// console.log('links:', [...document.querySelectorAll('a')].map(a => ({ href: a.href, text: a.textContent.trim(), title: a.title })));
// console.log('images:', [...document.images].map(i => ({ src: i.src, alt: i.alt, title: i.title })));
// console.log('forms count:', document.forms.length);

// // Recursive inspector: prints tag, id, classes, attributes, inline style and a small computed-style summary
// function inspectElement(el, depth = 0) {
//   const indent = '  '.repeat(depth);
//   const attrs = Array.from(el.attributes || []).map(a => `${a.name}="${a.value}"`);
//   console.groupCollapsed(`${indent}<${el.tagName.toLowerCase()}> ${attrs.join(' ')}`);
//   console.log('id:', el.id || null);
//   console.log('class:', el.className || null);
//   console.log('attributes:', attrs);
//   console.log('inline style:', el.getAttribute('style'));
//   try {
//     const cs = getComputedStyle(el);
//     console.log('computed (display, color, font-family, width, height):', {
//       display: cs.display,
//       color: cs.color,
//       'font-family': cs.fontFamily,
//       width: cs.width,
//       height: cs.height
//     });
//   } catch (e) {
//     console.log('computed style not available for this node');
//   }
//   // useful specific info for anchors and images
//   if (el.tagName === 'A') console.log('anchor href:', el.href, 'target:', el.target, 'title:', el.title);
//   if (el.tagName === 'IMG') console.log('img src:', el.src, 'alt:', el.alt, 'naturalSize:', el.naturalWidth, 'x', el.naturalHeight);

//   Array.from(el.children).forEach(child => inspectElement(child, depth + 1));
//   console.groupEnd();
// }

// // Run inspector starting at the root html element
// inspectElement(document.documentElement);


// document.children 
// document.chidren.children


// console.log(document.children[0].children[1]);

// console.log(typeof document.body.children[0]);
// document.body.children[0].innerHTML = "<i> Aakash saha</i>"  // innerHTML takes value with tags,attributes
// document.body.children[0].innerText = "Aakash saha" // but innerText takes only value of children

// console.log(typeof document.body.children[0]); // object
// console.dir(document.body.children[0])

// console.log(document.body.children[0].innerHTML); 
// console.log(document.body.childElementCount)
// console.log(document.body.children[0].innerText);
//  console.log(document.body.children[0].textContent);
//  console.log(document.body.children[0].textContent = "Hello mom");

// console.log(document.body.children[1].innerText = "Hello,mom");

// console.dir(document.body.children[4])
// console.dir(document.body.children[4].attributes[0])

// const myPara = document.body.children[6]
// console.log(myPara.innerHTML="Aakash saha");

// console.log(document.body.children[0].outerHTML = "Aakash");
// console.log(document.body.children[0].innerHTML = "Javascript");

// console.log(document.body.children[5].children[0]);

// console.log(document.body.children[5].children[2].children[4]);

// console.log(document.body.children[5].children[2].children[4].src="link!");

// const image =document.body.children[5].children[2].children[4];

/* document(document.children)
    - html (html.children)
      - head,body
        - head 
          -[head.children] head things like link,script,meta
        - body
          -[body.children] body things like h1,li,ul,p,div

*/







/* 

### Notes
- in dom for parent(html,body) have multiple children's but for children's they have only one parent like(body)
- html parentElement is null because html is the root element
- document is the object of the browser
- in document, each & everything of html present in the document in form of object,attributes,childrens etc.
- return value of console.log is undefined because console.log() function return nothing
- view page source -> here dom manipulation is not possible because here we see the original html file
- window is the global object in the browser but document is the property of window object
- window -> document -> html -> head,body -> h1,div,p,img etc
- window covers the entire browser and document covers the entire html page
- viewPort(UI -> Document)
- in element when we right click on any element & inspect -> then right click then click on store as global variable -> then it store in the form of temp1,temp2 etc
  - but is temporary

### Questions
- is html response by default by Nature ? 
- explore this -> console.dir(document); ? 
- difference between web api's & javaScript ? 
- in dom everything is object even for every element have like h1(class,id),img(src,alt-text),div have their own object ?
- html parser ?
- how browser read the html file ?
- how html is converted into dom ?
- each & everything in html exist in dom ?
- if in dom each & everthing of html present in the document then convert html file into JS or JS DOM ? 
- html Collection in JS/DOM ? 
- is document is array or object becuase when we use document.children it return htmlCollection ?
- is document is array or object becuase we can access the children by index like array ?
- children vs childNodes in Dom ? 
- use "typeof" for deeper understanding ?
- why undefined coming in browser when we console.log(something) ?  
- innerText vs innerHTMl ? 
- why innerText is not same as innerHTML ?
- why innerText is not showing the tags but innerHTML showing the tags ?
- why view page source is not showing the dom manipulation but inspect is showing the dom manipulation ?
- innerText vs textContent in JS ? 
- in javascript everything is object or not ? 
- explain me rendering/re-rendering process in react.js becuase their are lot of most tough interview questions asked but
 to solve that question's we need to understand re-rendering process ? think as a first principle of thinking
- window vs document ? main difference
- Html parser in javascript ? 
- in javascript everything is object then how primitive data type is possible in javascript ?
- in javascript everything is object then how function is possible in javascript ?
- in javascript everything is object then how array is possible in javascript ?
- in javascript everything is object then how string/null/undefined/symbol is possible in javascript ?
- in javascript everything is object then how number/boolean is possible in javascript ?
- in javascript everything is object then how we can use typeof operator to find the data type ?
- is javascript using tree data structure to store the html file in the form of object ? deep dive
- in javascript everything is object then how primitive data type is possible in javascript ?
- how javascript engine is working in the browser ?
- how javascript engine is converting the javascript code into machine code ?
- in javascript everything is object than it is working like programming language ? first explain "in Javascript everyting is object" ? 
- 

*/