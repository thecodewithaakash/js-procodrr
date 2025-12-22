// const xhr = new XMLHttpRequest();
// xhr.responseType = 'json';
// xhr.addEventListener('load',()=>{
//   console.log(xhr);
//   // console.log(xhr.response);
//   // console.log(xhr.response.users);
//   // console.log(xhr.response.users[0].id);
// })

// xhr.open('GET','https://dummyjson.com/users');
// xhr.send();

// function

// function makeHttpRequest(method,url){
//   const xhr = new XMLHttpRequest();
//   xhr.responseType ='json';
//   xhr.addEventListener('load',()=>{
//     console.log(xhr.response)
//   })
//   xhr.open(method,url);
//   xhr.send();
// }

// makeHttpRequest('GET','https://dummyjson.com/users')
// makeHttpRequest('GET','https://dummyjson.com/users/1')

// practice - making function due to reusibility

function makeHttpRequest(method, url, callback) {
  // debugger;
  const xhr = new XMLHttpRequest();
  xhr.responseType = "json";
  xhr.addEventListener("load", () => {
    callback(xhr.response);
  });
  xhr.open(method, url);
  xhr.send();
}

// makeHttpRequest("GET", "https://dummyjson.com/users", (users) => {
//   console.log("Hii",users);
// });

// callback hell

makeHttpRequest('GET', 'https://dummyjson.com/users', (usersData) => {
  // console.log(usersData.users[0].id);
  makeHttpRequest('GET', `https://dummyjson.com/posts/user/${usersData.users[0].id}`, (postsData) => {
    // console.log(postsData.posts[0].id);
    // console.log(postsData);
    
   makeHttpRequest('GET',`https://dummyjson.com/comments/post/${postsData.posts[0].id}`,(commentsData)=>{
    // console.log(commentsData.comments[0].user.id);
      makeHttpRequest('GET',`https://dummyjson.com/users/${commentsData.comments[0].user.id}`,(userData)=>{
        console.log(userData);
      })
   })
});
})

// procodrr

// function makeHttpRequest(method, url, callback) {
//   const xhr = new XMLHttpRequest()
//   xhr.responseType = 'json'
//   xhr.addEventListener('load', () => {
//     callback(xhr.response)
//   })

//   xhr.open(method, url)
//   xhr.send()
// }

// makeHttpRequest('GET', 'https://dummyjson.com/users', (usersData) => {
//   makeHttpRequest('GET', `https://dummyjson.com/posts/user/${usersData.users[0].id}`, (postsData) => {
//     makeHttpRequest('GET', `https://dummyjson.com/comments/post/${postsData.posts[0].id}`, (commentsData) => {
//       makeHttpRequest('GET', `https://dummyjson.com/users/${commentsData.comments[0].user.id}`, (userData) => {
//         console.log(userData);
//       });
//     });
//   });
// })

/* 
### Notes:

Q. is callback hell is the main problem to introduce promises & fetch api ?
- Yes — callback hell was one of the main problems that led to the introduction of Promises and later the Fetch API. 
  Promises were designed to make asynchronous code more readable and manageable, avoiding deeply nested callbacks(during xhr xmlHTTPRequest), 
  while Fetch builds on Promises to simplify HTTP requests.

- callback hell means deeply nested callbacks like during xmlHttpRequest,if we fetching multiple api's that time this callback hell issue arise
- promises introduce in 2015(ES6)

- https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks
- https://chatgpt.com/g/g-p-691ecb80cb008191bd622f45424b66cd-frontend-project/c/69302ab3-4984-8324-85d0-5afc8d943898


1.How to access the first object in the given array?
ans: Using the 0 index

2.What is the primary issue associated with callback hell in JavaScript?
ans: It makes the code difficult to read and maintain due to nested callback functions

3.How can callback hell be mitigated in JavaScript?
ans:  By refactoring code to use promises, async/await, or other asynchronous patterns
*/


