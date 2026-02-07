const fruitsCollection = ['Apple', 'Banana', 'Grapes', 'Dates']

// ### performing operations/methods on Arrays

// 1. Arrays are  mutable
// fruitsCollection[4] = 'almonds';

// fruitsCollection[fruitsCollection.length] = 'almonds' // this is same as just last one.
// fruitsCollection[fruitsCollection.length] = 'mango' 
// fruitsCollection[fruitsCollection.length] = 'Guava' 

// const length = fruitsCollection.push('pineApple') // it adds -> last in the Array...
// console.log(length);  // .push() returns length of Array

// const res = fruitsCollection.pop(); // it removes last element of the Array.
// console.log(res); // .pop() returns removed element from Array,if not found or Array is blank -> [] then it's return "undefined"

// const res = fruitsCollection.unshift('pineapple'); // it adds element from start in the Array -> reverse of push method
// console.log(res); // .unshift() returns length of the Array.

// const res = fruitsCollection.shift() // it removes - start element of Array, -> reverse of pop mmethod
// console.log(res); // .shift returns removed element from the Array,if not found or Array is blank -> [] then it's return "undefined"

// const res = fruitsCollection.splice(0,2); // splice(start,deleteCount) -> remove elements from the Array
// console.log(res); // it returns Array of removed elements if not found or Array is [] then it's return -> blank Array -> []

// console.log(fruitsCollection);



const evenNumbers = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]
const animals = ['Dog', 'Cat', 'Rat', 'Lion', 'Elephant', 'cow', 'Tiger']
const oddNumber = [1, 3, 5]

// shhift & unshift modify/mutate original Array

// evenNumbers.shift() // remove element at the start
// evenNumbers.unshift(0)
// evenNumbers.unshift(-2) // add element at the start
// console.log(evenNumbers);


// ### .concat() method
// - yes `.concat()` returns a **new modified array**; 
// **Time Complexity: O(n)**, **Space Complexity: O(n)** — trade-off is immutability and safety vs extra memory allocation.

// const addedArray1 = evenNumbers.concat(animals)

// // but .concat method never mutates the original array. It creates and returns a new array containing elements from the original array(s).
// console.log(addedArray1);
// console.log(evenNumbers); // immutability, it not changed original Array.
// console.log(animals); // immutability, it not changed original Array.

// const addedArray2 = animals.concat(evenNumbers, oddNumber) // it will concatenated in Sequence : animals -> evenNumbers -> oddNumber.
// console.log(addedArray2);

// ### indexof() method
    // - Time Complexity: O(n) (linear search)
    // - Space Complexity: O(1) (no extra memory)
    // - it's return index of  first matching element in the Array

// const elementIndex = evenNumbers.indexOf(106) // start with index 0, it returns "Index"  of given number if not found then it will return -1.
// const elementIndex = animals.indexOf('Dog') //  it returns index if found else -1 but case sensitive means 'Cat' and 'cat' are different.
// console.log(elementIndex);


// ### .includes() method 
    // - TC : O(n) linear search
    // - SC : O(1) constant space

// const isIncluded = animals.includes('dog') // it returns true if found else false but case sensitive means 'Dog' and 'dog' are different.
// console.log(isIncluded);

// - .includes() returns a boolean and correctly handles NaN, while indexOf() returns an index and does not find NaN.
// const arr = [1, 2, NaN];

// console.log(arr.includes(NaN)); // true
// console.log(arr.indexOf(NaN)); // -1

// ### .reverse() method 
    // - TC : O(n) linear Scan
    // - SC : O(1) constant space(in-pace/in-order) because .reverse uses same Array not any extra space that's a reason .reverse mutates the original Array
    // Faster and memory-efficient, but unsafe for immutable patterns (React/Redux).

// const reversedArray = evenNumbers.reverse(); // it returns reversed Array if Array is Blank then it's return -> []
// console.log(reversedArray);
// console.log(evenNumbers); // .reverse() mutates the original array.

// const reversedAnimals = animals.reverse();
// console.log(reversedAnimals);
// console.log(animals);



// ### .sort() method 
    // - Time Complexity: O(n log n)
    // - Space Complexity: O(1) (in-place, engine dependent)

// read more about this --> notes/sort-method.md

// const animals = ['dog', 'cat', 'rat', 'lion', 'elephant', 'cow', 'tiger']
// const sortedAnimals = animals.sort();  // we can sort alphabetically if first letter is capital or small letter then it will consider ASCII values.
// console.log(sortedAnimals); 
// console.log(animals); // it mutates original Array


// const sortedArray = evenNumbers.sort();
// console.log(sortedArray);
// console.log(evenNumbers); // .sort() mutates the original array

// const sortedArray = evenNumbers.sort((a,b) => a-b);
// console.log(sortedArray);
// console.log('10' - '2');

// - Efficient and memory-friendly, but unsafe for immutable patterns (React/Redux).
/* - `.sort()` is **O(n log n)** because JavaScript engines use **comparison-based sorting algorithms** (like QuickSort, MergeSort, or Timsort), and 
      comparison sorts have a theoretical lower bound of **n log n** comparisons in the average/worst case. */

// ### .slice() method 
    // - TC : O(n) linear Scan
    // - SC : O(n)
    // in slicing : it include start value but exclude end value -> [0:5],slice(2,4) -> so it will include 0 or 2 but exlude last value like 5(4),4(3). 

// const res = animals.slice(start,end) // syntax

// const res = animals.slice(5) // it returns new Array from given(in arguments like slice(5)) start index to end of the Array.if no elements found then it returns -> []
// // const res = animals.slice() // if nothing pass then it will return new Array from 0 to the end.-> same as "animals" array

// const res = animals.slice(2,5)
// console.log(res);
// console.log(animals); // .slice() does not mutate the original Array means it creates a shallow copy of a portion of the array.



// ### splice method 
// splice(start, deleteCount, item1, item2, ...)

/*
 splice(2,5) // start with index 2 then remove 5 elements but here it will start with
  1 -> "cat" then 2 -> "rat",3 -> "lion",4 -> "elephant",5 -> "cow" total 5 elements removed. 
  or like this splice(startIndex,endIndex - 1)
  */

//   const res = animals.splice(2,1) // if i want to remove "Rat" from the animals Array
// const res = animals.splice(2,5); // it mutates the original Array and returns removed elements as new Array.if no elements found then it returns -> []
// const res = animals.splice(2); // it will start with 2 & remove all to them at the end.

// const res = animals.splice(2,1,"Aakash")
const res = animals.splice(3,2,"Aakash","saha",9599)
console.log(res);
console.log(animals); // it mutates the original Array.




/*
### Notes:
- .pop() is more efficient because it removes the last element (O(1)), while .shift() removes the first element
     and must reindex all remaining elements (O(n)), making it slower for large arrays and vice versa for .unshift() and .push().
- 
    
### Questions:
- .pop() vs .shift() ? time complexity,trade offs, production level use cases ? when to use pop method ? when to use shift method ? 
- is indexof same of Array & strings ? -> Both Array.prototype.indexOf() and String.prototype.indexOf()
- slice vs splice ? 

### resources:
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
*/