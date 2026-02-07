console.log('promise execution in JavaScript');

//  pending promise
// const res = new Promise((resovle,reject)=> {

// })

// resolved
// const res = new Promise((resovle,reject)=> {
//    resovle('Done!')
// })

// rejected
// const res = new Promise((resovle,reject)=> {
//   reject('promise rejected!')
// })

// console.log(res);


// const res = new Promise((resolve,reject) => {
//     // resolve('Done!')
// }).then((result) => console.log(result))

// console.log(res);


// use cases of promises
new Promise((resolve,reject)=>{
    setTimeout(() => resolve('Done'),5000)
}).then(result => console.log(result))




/* 
### Notes:
- whenever callStack empty then event loop check microTask if something found then move to call stack in order.
    then event loop goes to task queue then pushes into call stack(if call stack empty).so microtask queue has priority than task queue.
### Questions:
- macroTask & microtask in Js ? 
- How to identify which is macroTask or MicroTask or web API's in Js ? 


*/