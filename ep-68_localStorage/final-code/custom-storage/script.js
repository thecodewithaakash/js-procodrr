const nameElement = document.querySelector('.name-tag')
const nameInput = document.querySelector('.name')
const ageElement = document.querySelector('.age-tag')
const ageInput = document.querySelector('.age')

const IndexedStorage = {
    length:0,
}


nameElement.innerText = IndexedStorage.myName
console.log(nameElement.innerText = IndexedStorage.getItem('myName'));
nameElement.innerText = IndexedStorage.getItem('myName')
nameInput.addEventListener('input', (e) => {
    IndexedStorage.setItem('myName', e.target.value);
    nameElement.innerText = IndexedStorage.getItem('myName')
})

// ageElement.innerText = IndexedStorage.getItem('myAge')
// ageInput.addEventListener('input', (e) => {
//     IndexedStorage.setItem('myAge', e.target.value);
//     ageElement.innerText = IndexedStorage.getItem('myAge')
// })

// getting and setting both name and age together using an object
// const myData = JSON.parse(IndexedStorage.getItem('myData')) || {}

// if (myData.name) {
//   nameElement.innerText = myData.name
// }

// if (myData.age) {
//   ageElement.innerText = myData.age
// }

// nameInput.addEventListener('input', (e) => {
//   myData.name = e.target.value
//   IndexedStorage.setItem('myData', JSON.stringify(myData))
//   nameElement.innerText = e.target.value
// })

// ageInput.addEventListener('input', (e) => {
//   myData.age = e.target.value
//   IndexedStorage.setItem('myData', JSON.stringify(myData))
//   ageElement.innerText = e.target.value
// })


/* 
### Notes:
- IndexedStorage is window Object.



*/