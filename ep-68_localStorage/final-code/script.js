const nameElement = document.querySelector('.name-tag')
const nameInput = document.querySelector('.name')
const ageElement = document.querySelector('.age-tag')
const ageInput = document.querySelector('.age')





// nameElement.innerText = localStorage.myName // not Recommended

// Recommended way
/* 
- JavaScript is by default blocking and single threaded so keep it mind every code execute line by line.
   - so catch is when we calling like - localStorage.getItem('myName') outside from addEventListener it will execute only once when the script is loaded.
   - so to make it dynamic we have to call inside from addEventListener callback function.
   - but we also need to call localStorage.getItem('myName') when the page is loaded to show the previous saved data.
*/

// console.log(nameElement.innerText = localStorage.getItem('myName'));

// setting the initial value when the page is loaded because it shows previously saved data.
// nameElement.innerText = localStorage.getItem('myName')

// nameInput.addEventListener('input', (e) => {

//   // localStorage.myName = e.target.value;

//   // criteria: - Every time the user types, the value is saved to localStorage and displayed instantly.
//     localStorage.setItem('myName', e.target.value);
//     nameElement.innerText = localStorage.getItem('myName')
// })

// setting the initial value when the page is loaded because it shows previously saved data.
// ageElement.innerText = localStorage.getItem('myAge')

// ageInput.addEventListener('input', (e) => {
//     localStorage.setItem('myAge', e.target.value);
//     ageElement.innerText = localStorage.getItem('myAge')
// })

// getting and setting both name and age together using an object

// const myData = {
//   name:"",
//   age:''
// }

// Working with JSON
// 1. JSON.stringify

// let res = JSON.stringify(myData); // converted into string
// localStorage.setItem('myData',res);

// 2. JSON.parse

// let result = JSON.parse(localStorage.getItem('myData')) // converted into original form(object,Array)
// console.log(result);

// setting the initial value when the page is loaded because it shows previously saved data.
const myData = JSON.parse(localStorage.getItem('myData')) || {}

//this below if situation trigger when myData have some values, this for shows previously saved data.
if (myData.name) {
  nameElement.innerText = myData.name
}

if (myData.age) {
  ageElement.innerText = myData.age
}

nameInput.addEventListener('input', (e) => {
  myData.name = e.target.value
  localStorage.setItem('myData', JSON.stringify(myData))
  nameElement.innerText = e.target.value
})

ageInput.addEventListener('input', (e) => {
  myData.age = e.target.value
  localStorage.setItem('myData', JSON.stringify(myData))
  ageElement.innerText = e.target.value
})


// localStorage stores everything in String Format
// typeof localStorage.myName // 'string'
// typeof localStorage.num // 'string'

// in localStorage

// myName	"Aakash" 
// test = 'Aakash'
// output : Storage {myName: '"Aakash"', test: "'Aakash'", num: '10', length: 3}


// localStorage.getItem('age') // null if not found.
// localStorage.age; // undefined if not found.


// localStorage.clear() // remove all data from localStorage
// localStorage.removeItem('user') // remove particular keys like Name,age,myData


/* 
### Notes:
- localStorage is window Object.
- In memory ---> Main memory(RAM)

- localStorage only stores String data.
- but iCognito mode, after closing the tab all the data will be lost from localStorage.


- No, localStorage data is not accessible in other ports, or even different domains or protocols, due to the same-origin policy.
    localStorage data is tied to a specific origin, which is a combination of the protocol, domain, and port.
    For example, http://localhost:8080 and http://localhost:3000 would have separate localStorage stores because they use different ports. 


1.What is the primary purpose of local storage in JavaScript?
ans: To store data persistently

2.What is the difference between local storage and session storage in JavaScript?
ans: Local storage stores data persistently, while session storage stores data temporarily in a specific tab

3.How do you access and update values in local storage in JavaScript?
ans:Using the localStorage.getItem() method to retrieve values and the localStorage.setItem() method to update values.


### Questions:
- Build your own simple version of localStorage using JS Object.



*/