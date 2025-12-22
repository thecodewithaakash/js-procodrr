const image = document.querySelector("img");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  const xhr = new XMLHttpRequest();

  console.log(xhr);
  // console.log(xhr.response); // by default -> ""

  // xhr.responseType = 'json'

  xhr.addEventListener("load", () => {
    // image.src = xhr.response.message;

    image.src = JSON.parse(xhr.response).message; // parsing string to json object because by default response type is string due to async "false" in xhr.open method.
    console.log(xhr);
  });

  // xhr.open('GET', 'https://dog.ceo/api/breeds/image/random')
  
  // Uncaught InvalidAccessError: Failed to execute 'open' on 'XMLHttpRequest': Synchronous requests from a document must not set a response type.
  // due false in xhr.open -> it will throws warning - "deprecated featued used", by default xhr.open is true(async).
  
  //  xhr.open('GET', 'https://dog.ceo/api/breeds/image/random',false) // making code synchronous by writing "false".
  
  xhr.open('GET', 'https://procodrr.vercel.app/?sleep=4000',false)

  xhr.send()

  // making post call

  // xhr.open("POST", "https://dummyjson.com/auth/login", true);
  // xhr.setRequestHeader("Content-Type", "application/json");

  // xhr.send(
  //   JSON.stringify({
  //     username: "emilys",
  //     password: "emilyspass",
  //   })
  // );

});

/* 
- Yes, XMLHttpRequest (XHR) is a core web API that allows web browsers to interact with servers and exchange data asynchronously using JavaScript. 
It is the foundation of the technique known as AJAX (Asynchronous JavaScript and XML). 

*/

/*

- **`setTimeout` is non‑blocking/asynchronous ✅**  
- It schedules the callback to run later (after the timer expires) and immediately returns control to the main thread. 
- The function doesn’t pause execution; instead, the callback is placed in the **callback queue**, and the **event loop** runs it when the call stack is clear.  
👉 In short: `setTimeout` does **not block** code execution — it’s asynchronous.

- JavaScript is single threaded but browser is multi threaded.so JavaScript assign setTimeout & their time to the browser web API's.

*/
setTimeout(() => {
  console.log("hiii");
}, 4000);

// Blocking Main thread

/*  
`alert()` in JavaScript is **blocking** — it pauses code execution until the user clicks **OK**.  
👉 That’s why no further code runs until the alert dialog is dismissed.
*/

// alert('Hii')  // this will block "main thread" until user clicks "OK"

// - The Date.now() static method returns the number of milliseconds elapsed since the epoch, which is defined as the midnight at the beginning of January 1, 1970, UTC.

// let startTime = Date.now();
// let currentTime = startTime;

// while(startTime + 4000 > currentTime){
//   currentTime = Date.now();
// }

/* 
- The above code explaination:

1. `startTime = Date.now();` → record the current time in milliseconds.  
2. `currentTime = startTime;` → initialize `currentTime` with the same value.  
3. `while (startTime + 4000 > currentTime)` → loop until 4000 ms (4 seconds) have passed.  
4. Inside the loop → repeatedly update `currentTime = Date.now();`.  
5. When 4 seconds are over → condition fails, loop exits.

### ⚡ Effect
- This creates a **busy-wait loop** that blocks the main thread for ~4 seconds.  
- During this time, **no other JavaScript, rendering, or events can run**.  

👉 In short: the code **freezes execution for 4 seconds** by continuously checking the clock.

*/

const blockingBtn = document.querySelector(".blocking-btn");

blockingBtn.addEventListener("click", () => {
  const startTime = Date.now();
  let currentTime = startTime;

  while (startTime + 4000 > currentTime) {
    currentTime = Date.now();
  }
});

/* 
Q. “Why does code inside an addEventListener run only after the event (like a click) happens?”
ans:
- The function is registered but not executed immediately.
- It waits until the user clicks the button.
- Only then does the callback run.
So it’s not “blocked” — it’s just event‑driven: the code executes only when the event occurs.

*/

/* 

### Notes:
- JavaScript is single threaded & blocking by default-> Synchronous execution/line by line execution.
- A thread is the smallest unit of execution in a program, allowing tasks to run concurrently within a process.
- A thread is a child of process.
- JavaScript runs on a single thread — it executes one piece of code at a time in the main thread.
- 👉 However, it can handle asynchronous tasks (like timers, events, or API calls) using the event loop and callback queue,
 which makes it appear concurrent, but the actual execution is still single‑threaded.

- synchronous code runs on main thread. 


### Ajax Summary
- AJAX is not a programming language.
- AJAX is a technique for accessing web servers from a web page.
- AJAX stands for Asynchronous JavaScript And XML.
- AJAX just uses a combination of:
  - A browser built-in XMLHttpRequest object (to request data from a web server)
  - JavaScript and HTML DOM (to display or use the data)

- AJAX is a misleading name. AJAX applications might use XML to transport data, but it is equally common to transport data as plain text or JSON text.
- AJAX allows web pages to be updated asynchronously by exchanging data with a web server behind the scenes. 
This means that it is possible to update parts/data of a web page, without reloading the whole page.

### steps : how Ajax works behind the Scene:
  1. An event occurs in a web page (the page is loaded, a button is clicked)
  2. An XMLHttpRequest object is created by JavaScript
  3. The XMLHttpRequest object sends a request to a web server
  4. The server processes the request
  5. The server sends a response back to the web page
  6. The response is read by JavaScript
  7. Proper action (like page update) is performed by JavaScript


- but Modern Browsers can use Fetch API instead of the XMLHttpRequest Object.
- The Fetch API interface allows web browser to make HTTP requests to web servers.
- If you use the XMLHttpRequest Object, Fetch can do the same in a simpler way.

### resources:
- https://xhr.spec.whatwg.org/
- https://fetch.spec.whatwg.org/

### Questions:
- “When learning JavaScript, how can I clearly distinguish between core JavaScript features provided by the language itself and Web APIs provided by the browser, and how do they interact during code execution?”
- “Who actually executes asynchronous code in the browser — the JavaScript engine itself, the browser’s Web APIs, or the event loop?”


1.What is a thread exactly?
ans: A lightweight process that can run concurrently with other threads

2.How is JavaScript single-threaded? With examples.
ans: JavaScript can only execute one operation at a time

3.What is the purpose of the Event Loop in JavaScript?
ans: To handle asynchronous code execution and manage the callback queue.

4.How can we block the main thread in JavaScript?
ans: By using synchronous functions with long-running tasks

5.What is AJAX?
ans: A technique for making asynchronous HTTP requests

6.What is the primary advantage of asynchronous programming in JavaScript?
ans:  It allows multiple tasks to be executed simultaneously, improving performance and responsiveness

7.How does JavaScript handle asynchronous operations?
ans: By using event loop and callback functions to manage asynchronous tasks asynchronously
*/


