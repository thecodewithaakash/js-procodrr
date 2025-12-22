const image = document.querySelector("img");
const button = document.querySelector("button");

button.addEventListener("click", () => {

  // fetch("https://dog.ceo/api/breeds/image/random")
  //   .then((response) => response.json())
  //   .then((json) => {
  //     console.log(json); 
  //   });


  /* 
  JavaScript doesn’t receive objects from APIs. It receives strings in JSON format.
  response.json() uses JSON.parse() to convert that string into a real JavaScript object.
  */

  fetch("https://dog.ceo/api/breeds/image/random")
    .then((response) => response.json())
    .then((json) => {
      console.log(json); // parsed data -> BTS,JSON.Parse(response.json())
      image.src = json.message;

      // we are getting parsed data internally but if we want raw json data then we can like this:
      const rawData = JSON.stringify(json);
      console.log(rawData);
      
    });
});

const user = {
  userId: 1,
  id: 1,
  title: 'delectus aut autem',
  completed: false,
  "test": () =>{
    console.log("Aakash Saha");
  }
};

console.log(user.test());


/* 

- JSON : JavaScript Object Notation.
- javascript treated JSON as a Object.
-   title: "delectus aut autem",  //   error in json -> double quotes must be present -> "title" but not in JS Object
- in json, single quote throw error - property must be doubleQuoted // but not in JS Object
- in json, last comma not allowed.
- When client make request to server then we get JSON response if content-type:"application/json".
- in browser network tab, we can see initiator -> when we can see who make request for which.
- status codes -> 200,201,403,404 etc...
*/


// post api 
// 201 - created, means POST api succesfull...

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})


  .then((response) => response.json())
  .then((json) => console.log(json));


/*
1.What is an API?
ans: Application Programming Interface

2.What are HTTP response status codes?
ans: Codes used to indicate the success or failure of an HTTP request

3.How can we access data using JavaScript?
ans: By making HTTP requests

4.What is JSON?
ans: JavaScript Object Notation

5.Is JSON similar to a JavaScript object in terms of syntax?
ans: Yes, but JSON cannot contain functions


- An API is a Programming interface that helps  two system communicate with each other without knowing each other's internal details.
  - ex: like frontend communicate with Backend, applications communicate with OS
  - API provide Abstraction & Encapsulation
  - Request & Response Cycle.
*/

