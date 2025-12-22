const resolveBtn = document.querySelector('#resolve-btn')
const rejectBtn = document.querySelector('#reject-btn')

// const p = new Promise((resolve, reject) => {

  // if promise resolved/Fullfilled then this is print in .then((data) => console.log(data))

  // resolve("Promise Resolved...")

  //if promise rejected then it will show in .catch((err) => console.log(err));
  // reject({err:"Promise Rejected..."});


//   resolveBtn.addEventListener('click', () => {
//     resolve('Promise Resolveddd')
//   })

//   rejectBtn.addEventListener('click', () => {
//     reject('Promise Rejected')
//   })
// })

// p.then((data) => {
//   console.log(data);
//   return 155
// }).then((data) => {
//   console.log(data);
//   return 'Anurag'
// }).then((data) => {
//   console.log(data);
// }).catch(err => {
//   console.log(err);
// })

//shorter way
// p.then(console.log).catch(console.error);


// better approach to reset promise after resolve/reject call.
let resolveFn,rejectFn;

function createNewPromise(){
  return new Promise((resolve,reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  })
}

let p = createNewPromise();

resolveBtn.addEventListener('click',()=>{
  resolveFn('Resolved')
  p = createNewPromise() // reset;
})

rejectBtn.addEventListener('click',()=>{
  rejectFn("Rejected...")
  p = createNewPromise();
})


p.then(console.log).catch(console.error);


