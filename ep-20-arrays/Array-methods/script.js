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


/*
### Notes:
- .pop() is more efficient because it removes the last element (O(1)), while .shift() removes the first element
     and must reindex all remaining elements (O(n)), making it slower for large arrays.
- 
    
### Questions:
- .pop() vs .shift() ? time complexity,trade offs, production level use cases ? when to use pop method ? when to use shift method ? 
*/