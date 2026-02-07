// ### forEach,map,filter,reduc implementation & usage

const months = ["January", "February", "March", "April", "May", "December"];

// ### Implementation of forEach
// syntax : forEach(callbackfn: (value: string, index: number, array: string[]) => void, thisArg?: any): void
// callbackfn — A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.
// - it will console -> "n times : arr.length - 1 times"

// const response = months.forEach((month,index,array) => {
//     // debugger;
//     // console.log(index,array);
//     // console.log(month); // it will console -> "n times : arr.length - 1 times"
//     // console.log(this);

//     return month
// })
// console.log(response);
// console.log(months); //it's not mutable

// ### Usage & why we need this ?
// forEach always return "undefined" intentionally because sometimes we don't want return value,
// we just need to show console/print values like Logging for showing info/Error Status.

/* ### Tradeoffs
  - time complexity : O(n) becuase Loops runs "n times -> arr.length - 1 times "
  - Space complexity : (1) becuase forEach does not return any Array.
  - is mutable : no,it is not mutable
  - return value : undefined
  - this keyword : point to the Window Object
  - overall tradeoffs : 
*/

// ### Implementation of Map method
// syntax: (callbackfn: (value: string, index: number, array: string[]) => string, thisArg?: any)
// callbackfn — A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.
// - it will console -> "n times : arr.length - 1 times"

// const resposne = months.map((month, index, array) => {
//   debugger;
//   // console.log(month); // print the iterable values one by one
//   // console.log(this);

//   return month.toUpperCase();
// });

// console.log(resposne);
// console.log(months); // it is not mutable

/* ### Usage & why we need this ? 
 .map() returns newly modified Array because sometimes we need/want return value
 to perform further operations like filter,reduce etc...
 - it is used for Transforms items
*/

/* ### Tradeoffs
  - time complexity : O(n) becuase Loops runs "n times -> arr.length - 1 times "
  - Space complexity : O(n) because it's return newly modified Array
  - is mutable : no,it is not mutable
  - return value : it is return New modified Array.
  - this keyword : point to the Window Object
  - overall tradeoffs: 
*/


// ### implementation of filter method
const resposne = months.filter((month) => {
    return month.includes("A");
})

console.log(resposne);


/* 
### Notes:


### Questions:
- why forEach "this" keyword pointing "window" Object ? 
- forEach Ecma specification ? 
-  why .map() "this" keyword pointing "window" Object ? 
- .map() Ecma specification ? 

- Observe & understand call stack behavior for forEach,map,filter,reduce Methods ? 

### Resources:


*/
