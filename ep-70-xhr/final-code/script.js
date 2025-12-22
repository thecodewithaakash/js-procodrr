const image = document.querySelector('img')
const button = document.querySelector('button')

button.addEventListener('click', () => {
  const xhr = new XMLHttpRequest()

  xhr.responseType = 'json' // json or xml

  // xhr.addEventListener('load', () => {
  //   image.src = xhr.response.message
  //   console.log(xhr);
  // })

  // xhr.onload = () => {
  //   image.src = xhr.response.message
  //   console.log(xhr)
  // }

  xhr.open('GET', 'https://dog.ceo/api/breeds/image/random')
  xhr.send()
})



/* 
- XMLHttpRequest()
-Uncaught TypeError: Failed to construct 'XMLHttpRequest': Please use the 'new' operator, this DOM object constructor cannot be called as a function. 
*/


//  function’s default return value is **`undefined`** if no `return` statement is given.
function sayHi(){
  console.log("Hii,mom!");
}

// sayHi() // run in browser console, it will return "hii,mom!" & also undefined in new line.

// console.log(new sayHi()); // it will return object --> sayHi{}.



/* 
1.What is the primary purpose of the new keyword in JavaScript?
ans:  To create a new object

2. What is XMLHttpRequest (XHR)?
ans: An object to handle HTTP requests

3.How can we send a request using XHR?
ans:  By calling the send() method

4.How would we know when we got the data from XHR?
ans: By checking the readyState property

5.How do we convert a JSON string to an object in JavaScript?
ans:   Using the JSON.parse() method

6.What is the purpose of the onload event handler property in XHR?
ans: To handle HTTP requests

7.What is the purpose of the readystatechange event in XHR?
ans: To handle HTTP responses
*/