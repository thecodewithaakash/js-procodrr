
### what is Programming ? 
- computer don't understand our language like hindi, english but it understand binary(0,1) languge.
- but human can't undertand binary language, if human try to understand binary then it become very difficult to tell the computer what to do.
- so that's a reason programming language created.
- programming is set of instructions to getting task done.
- it involves logic, reasoning,set of instructions,maths etc.. to tell the computer what to do.
- and compiler/ interpreter act as a interface between programming language(which is written  & understand by Human's) & binary(which is understand by computer's) language.
- compiler/interpreter translate programming code into binary code.
- ctrl + l : clear the browser console except where cursor is pointing currently.
- in browser console : up arrow(previous code), down arrow(backward of previous code).
- clear() : clear browser console

### Is JavaScript a Programming Language?
- 

### questions ? 
- what is programming exactly ? think as a first principle thinker
- how v8 makes javascript faster ? may due combination of compiler + interpreter ? as a first principle thinker.
- is AI replave Engineer/Developer ? think as a first principle thinker
    - Watch TedX talk "is AI replace developers" ?
- is browser javascript is interpreted language but v8/node.js javascript is compiled as well as interpreted language ? 
- vsCode emmet ? can i implement my own emmet ?
- REPL in javascript ? 
- how browser console do  REPL ? 
- how browser console is REPL ? 
- why undefined is coming after console.log in browser ? how can i remove it ?  
- but when i write in browser console tab without console.log then it is not throwing "undefined" ?
- in html,we are able call css & script(javascript) in head tag as well as bottom(after body) but is more efficient ? 
- can we use derfer attribute in script to solve this above problem ?
- when we enter url like localhost:3000/index.html so how browser request html then html request scripts, css then response in Browser screen ? as a FPT
- when we enter url like localhost:3000/index.html so how browser request html then html request scripts, css then response in Browser screen ? i think due to ws(web socket) right ?

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="script.js"></script>

</head>
<body>
    <h1>Hello World!</h1>
<!-- Code injected by live-server -->
<script>
	// <![CDATA[  <-- For SVG support
	if ('WebSocket' in window) {
		(function () {
			function refreshCSS() {
				var sheets = [].slice.call(document.getElementsByTagName("link"));
				var head = document.getElementsByTagName("head")[0];
				for (var i = 0; i < sheets.length; ++i) {
					var elem = sheets[i];
					var parent = elem.parentElement || head;
					parent.removeChild(elem);
					var rel = elem.rel;
					if (elem.href && typeof rel != "string" || rel.length == 0 || rel.toLowerCase() == "stylesheet") {
						var url = elem.href.replace(/(&|\?)_cacheOverride=\d+/, '');
						elem.href = url + (url.indexOf('?') >= 0 ? '&' : '?') + '_cacheOverride=' + (new Date().valueOf());
					}
					parent.appendChild(elem);
				}
			}
			var protocol = window.location.protocol === 'http:' ? 'ws://' : 'wss://';
			var address = protocol + window.location.host + window.location.pathname + '/ws';
			var socket = new WebSocket(address);
			socket.onmessage = function (msg) {
				if (msg.data == 'reload') window.location.reload();
				else if (msg.data == 'refreshcss') refreshCSS();
			};
			if (sessionStorage && !sessionStorage.getItem('IsThisFirstTime_Log_From_LiveServer')) {
				console.log('Live reload enabled.');
				sessionStorage.setItem('IsThisFirstTime_Log_From_LiveServer', true);
			}
		})();
	}
	else {
		console.error('Upgrade your browser. This Browser is NOT supported WebSocket for Live-Reloading.');
	}
	// ]]>
</script>
</body>

</html>
```

- explain me defer attribute in script --> <script src="script.js" defer></script> ? 
- javascript has access of complete html,css ? 
- in browser everything is html,css javascript ? think as First principle thinking
- explain this code ? think as a FPT ? 
```js
function greet(){
    console.log("Hello World");
    greet = function(){
        console.log("hii");
    }
}

greet()
greet()
```
- implement console.log() functionality from scratch ? think as a FPT ? 