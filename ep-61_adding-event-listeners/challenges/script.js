console.log("Counter app");

const counter = document.querySelector('.counter')
const increment = document.querySelector('.increment')
const decrement = document.querySelector('.decrement')
const incrementBY  = document.querySelector('#incrementBy')

let count = 1;
let countIncrementBy = 0;
increment.addEventListener('click', () => {
      if(countIncrementBy > 0){
        counter.innerText += Number(countIncrementBy);
      }1
     counter.innerText = count++;
});

decrement.addEventListener('click', () => {
    counter.innerText = count -= countIncrementBy;
});

// incrementBY
incrementBY.addEventListener('click',(e)=>{
    countIncrementBy = e.target.value;
})

