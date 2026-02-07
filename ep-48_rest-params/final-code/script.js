const nums1 = [1, 2, 3, 4]

//  ...spread operator : value ko spread krta hai.
// ...rest params: value ko collect krte through function parameters.
// Rest collects arguments; spread expands arrays

// ...rest param :we can say replacement of "arguments" keyword.
// function add(...nums,a,b,c){  // A rest parameter must be last in a parameter list.

// function add(a, b, c, ...nums) {
//   // console.log(arguments);
  
//     console.log(a, b, c);
//     console.log('nums:', nums);
//     // console.log(typeof nums);
    
//     let sum = 0
//     for(let i = 0; i < nums.length; i++) {
//         sum = sum + nums[i]
//     }
//     return sum
// }

// // console.log(add(...nums1,89,15,12));
// // console.log(add(12,21,45)); // ...rest(nums) -> blank Array -> []
// // console.log(add(12,21)); // c : undefined, nums: [] // blank Array
// console.log(add(12,21,45,56,72));




// console.log(add(4,4,4,1, 2, 3, 4));
// console.log(add(4,4,4,...nums1)); // with spread operator


// > **`nums1` is passed as an array, so `+` coerces it to a string; `...nums1` passes numbers, so no coercion happens.**
// console.log(add(4,4,4,nums1));


function add() {
  return [...arguments].reduce((acc, curr) => acc + curr)
}

// function add() {
//   return Array.from(arguments).reduce((acc, curr) => acc + curr)
// }

// function add(...nums) {
//   return nums.reduce((acc, curr) => acc + curr)
// }

// const result = add(...nums1)
const result = add(234,345,13,345,54)
console.log(result);


// Any datatype
// function test(...nums){
//   console.log(nums);
  
// }

// test('learn dsa','learn reaact',123,true,false,{name:"Aakash"},[1,2,3,4])





/* 
### Questions:
- Why ...rest params prefer over arguments keyword ? 
  - may be because "arguments -> callee function deprecated"?


1.What is the purpose of rest parameters in JavaScript functions?
ans: They convert arguments to an array.
    - They allow handling an infinite number of arguments.

2.Rest parameters must always be the last formal parameter in a function.
ans:  True

3.What can be passed to rest parameters in JavaScript?
ans: Any datatype

4.How do you define a rest parameter in JavaScript?
ans: By using the '...' operator


*/

// 5.What will be the output of the following code using rest parameters?

function concatenate(separator, ...strings) {

return strings.join(separator);

}

console.log(concatenate(", ", "apple", "banana", "cherry"));


// 6.What will be the output of this function when using rest parameters?

// function multiply(...nums, multiplier) {

// return nums.map(num => num * multiplier);

// }

// console.log(multiply(1, 2, 3, 2)); // Syntax Error