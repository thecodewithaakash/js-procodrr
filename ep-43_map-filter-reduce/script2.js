// console.log(months); // we can access other script.js variables & things if we inlcuded in index.html

const nums = [1, 2, 3, 4, 5];

// reduce is a iterative Array method.
/* 
array.reduce((accumulator, currentValue, index, array) => {
  return newAccumulator;
}, initialValue);  // Initial value -> the starting state of the accumulator

*/

// reduce() converts an array into one final result by applying an accumulator function.
// reduce multiple elements into final result.
// reduce() is an array method that iterates over elements and accumulates them into a single value (number, object, array, etc.).

// .reduce(initial/previousValue,currentValue,currentIndex,Array)
const sum = nums.reduce((accumulator, current, i, array) => {
  // debugger;

  // console.log("current", current); // currentValue starts at first arr[0].
  // console.log("indexes",i); // currentIndex start with zero
  // console.log("nums array",array);

  // // if accumulator not provided then current starts from index 1 because accumulator takes arr[0] value - check in debugger(chrome) : index: 1,current:arr[1],acc:arr[0]
  console.log(i,current);  // it will runs "n" times -> arr.length times : start with 0
  
  // console.log("previous value",accumulator); // intialValue or previous return value
  // return 8;
  // return 'Aakash'
  // return current;
  // return; // nothing return then's print  "undefined".

    // console.log(accumulator,current); // accumalator takes first value of Array if accumulator not provided
  return accumulator +  current;
  // return accumulator *  current; // right to left calculation
},10); // try with 0/2/xyz number/string/boolean

console.log(sum);



/* 
- what is "reduce" exactly ?
- How to use it  or implement it ? 
- what problems it solves ?
- what problems we face that's a reason it came into picture ?
- have any alternative instead of x ? dot connect principle
- what is the TC & SC of X ? trade offs -> System thinking
- how it works internally ? under the hood
- why it's works like this ? what is the purpose of this working design ?

note : think as a first principle like why only this solution came into picture for that problems ? should i use different solution/approach ? 
- why it is working like this internally ?
- cause & effect in real world products ? 


- suppose i want learn .reduce method in javaScript ? so what questions should i ask which covers all aspects like :
  - what are returns/response things ?
  - time & space complexity ?
  - Trade offs
  - Internal workings
  - mutable/Immutable ?
  - and much more questions which cover all aspects regarding given topics ?
  - what principle it is called for this type of Thinking ? 


*/
