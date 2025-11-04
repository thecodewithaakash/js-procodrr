
// Build the page structure with DOM APIs
document.body.innerHTML = '';
document.title = 'Frontend Roadmap';
document.body.style.fontFamily = 'sans-serif';

// Helper
const el = (tag, props = {}, children = []) => {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'style') Object.assign(node.style, v);
    else if (k === 'attrs') Object.entries(v).forEach(([a, val]) => node.setAttribute(a, val));
    else if (k === 'classList') v.forEach(c => node.classList.add(c));
    else node[k] = v;
  });
  (Array.isArray(children) ? children : [children]).forEach(child => {
    if (child == null) return;
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else node.appendChild(child);
  });
  return node;
};

// Header
const h1 = el('h1', {}, [
  el('i', {}, 'Frondend Development')
]);
const h2 = el('h2', {}, 'Heading 2');
const hr = el('hr');

// Intro paragraph with links and formatting
const p1 = el('p');
p1.appendChild(el('b', {}, 'Frontend development'));
p1.appendChild(document.createTextNode(' is the development of the '));

const aGui = el('a', { attrs: { href: 'https://en.wikipedia.org/wiki/Graphical_user_interface', target: '_blank', title: 'Graphical user interface' } }, 'graphical user interface');
p1.appendChild(aGui);
p1.appendChild(document.createTextNode(' of a website, through the use of '));

const aHtml = el('a', { attrs: { href: 'https://en.wikipedia.org/wiki/HTML', target: '_blank' } }, 'HTML');
p1.appendChild(aHtml);
p1.appendChild(document.createTextNode(', '));

const aCss = el('a', { attrs: { href: 'https://en.wikipedia.org/wiki/CSS', target: '_blank' } }, 'CSS');
p1.appendChild(aCss);
p1.appendChild(document.createTextNode(', and '));

const aJs = el('a', { attrs: { href: 'https://en.wikipedia.org/wiki/JavaScript', target: '_blank' } }, 'JavaScript');
p1.appendChild(aJs);
p1.appendChild(document.createTextNode(', so that users can view and interact with that website.'));

// Main image
const mainImg = el('img', {
  attrs: { src: 'images/html-css-javascript.png', alt: 'html-css-javascript', title: 'Frontend Roadmap' },
  style: { width: '100%', maxWidth: '600px' }
});

// List structure
const ul = el('ul');

// First LI: HTML
const liHtml = el('li', {}, [
  el('b', {}, 'HTML'),
  document.createTextNode(': The HyperText Markup Language or '),
  el('i', {}, 'HTML'),
  document.createTextNode(' is the standard markup language for documents designed to be displayed in a web browser.')
]);

// Spacer as BR element
const brNode = el('br');

// Second LI: CSS with nested image and ordered list
const cssImg = el('img', {
  attrs: { src: 'images/css.png', alt: 'css roadmap' },
  style: { width: '100%', maxWidth: '600px' }
});

const olCss = el('ol', {}, [
  el('li', { style: { backgroundColor: 'green' } }, el('p', {}, 'Pure CSS')),
  el('li', {}, el('p', {}, 'Bootstrap '), el('i', {}, '(Framework)')),
  el('li', {}, el('p', {}, 'Tailwind '), el('i', {}, '(Framework)')),
  el('li', {}, el('p', {}, 'Sass '), el('i', {}, '(Preprocessor)'))
]);

const liCss = el('li', {}, [
  el('b', {}, 'CSS'),
  document.createTextNode(': Cascading Style Sheets '),
  el('i', {}, '(CSS)'),
  document.createTextNode(' is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML'),
  el('br'),
  el('br'),
  cssImg,
  olCss
]);

// Third LI: JavaScript section with image and ordered list (type a)
const jsImg = el('img', {
  attrs: { src: 'images/javascript.png', alt: 'javascript roadmap' },
  style: { width: '100%', maxWidth: '600px' }
});

const olJs = el('ol', { attrs: { type: 'a' } }, [
  el('li', {}, el('p', {}, 'Vanilla JS')),
  el('li', {}, el('p', {}, 'jQuery '), el('i', {}, '(Library)')),
  el('li', {}, el('p', {}, 'React '), el('i', {}, '(Framework)')),
  el('li', {}, el('p', {}, 'Angular '), el('i', {}, '(Framework)')),
  el('li', {}, el('p', {}, 'Vue '), el('i', {}, '(Framework)')),
  el('li', {}, el('p', {}, 'Typescript '), el('i', {}, '(Preprocessor)'))
]);

const liJs = el('li', {}, [
  el('p', {}, [
    el('b', {}, 'JavaScript'),
    document.createTextNode(': JavaScript often abbreviated JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS. It is use to add functionality in the website.')
  ]),
  jsImg,
  olJs
]);

// Assemble list
ul.appendChild(liHtml);
ul.appendChild(brNode);
ul.appendChild(liCss);
ul.appendChild(liJs);

// Footer paragraph
const footer = el('p', { style: { textAlign: 'center' } }, 'All copyrights © reserved');

// Append everything to body
[
  h1, h2, hr, p1, mainImg, ul, footer
].forEach(n => document.body.appendChild(n));






// get full HTML as string
function getFullHTML() {
  return document.documentElement.outerHTML;
}

// log full HTML to console
console.log(getFullHTML());

// copy full HTML to clipboard (user gesture may be required in some browsers)
async function copyHTMLToClipboard() {
  try {
    await navigator.clipboard.writeText(getFullHTML());
    console.log('HTML copied to clipboard');
  } catch (err) {
    console.warn('Could not copy to clipboard:', err);
  }
}

// download the current page HTML as a file
function downloadHTML(filename = 'page.html') {
  const blob = new Blob([getFullHTML()], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// expose helpers on window for quick console use
window.getFullHTML = getFullHTML;
window.copyHTMLToClipboard = copyHTMLToClipboard;
window.downloadHTML = downloadHTML;
