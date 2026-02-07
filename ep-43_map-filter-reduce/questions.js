/*

1.How can you access the index of each element inside the "forEach" and "map" methods in JavaScript?
ans: By using the second argument of the callback function.

2.What is the primary purpose of the "filter" method in JavaScript?
ans: To create a new array with only elements that pass a certain condition

3.How does chaining of array methods work in JavaScript?
ans: It allows you to combine multiple array methods together to perform complex operations

4.What does the "reduce" method do in JavaScript?
ans: It applies a function against an accumulator and each element in the array to reduce it to a single value
*/

// Q5.Given an array of numbers, create a new array that contains the squares of each number.

// const numbers = [1, 2, 3, 4, 5];
// Your code here
// Expected Output: [1, 4, 9, 16, 25]

// ans:

// const sortedQuares = numbers.map((num) => num * num);
// console.log(sortedQuares);

// 6.Given an array of numbers, filter out the even numbers and return a new array with only odd numbers.

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Your code here
// Expected Output: [1, 3, 5, 7, 9]
// ans:

// const oddNumbers = numbers.filter((num) => num % 2 !== 0);
// console.log(oddNumbers);

// 7.Given an array of numbers, find the product of all the elements in the array.

// const numbers = [1, 2, 3, 4, 5];

// Your code here
// Expected Output: 120
// ans:

// const product = numbers.reduce((acc,current) => acc * current)
// console.log(product);

// 8.Given an array of numbers, create a new array that contains the squares of only the odd numbers.

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Your code here
// Expected Output: [1, 9, 25, 49, 81]
// ans:

// const squareOfOddNumbers = numbers.filter((num) => num % 2 !== 0).map((num) => num * num);
// console.log(squareOfOddNumbers);

// 9.Given an array of strings, count the number of times each string appears and return an object with the string as the key and the count as the value.

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// Your code here
// Expected Output: { apple: 3, banana: 2, orange: 1 }
// ans:

function CountFruits(fruit){
  let sortedFruit = fruit.sort();
  console.log(sortedFruit);
  
  let response = {}
  let count = 0;
  for (let i = 0; i < sortedFruit.length; i++) {
   if(sortedFruit[i] === sortedFruit[i + 1]){
    response = {...response,[sortedFruit[i]]:i}
   }
  }
  return response
}

console.log(CountFruits(fruits));


// let response = {};
// // let appleCount = 1;
// // let bananaCount = 1
// fruits.forEach((fruit,index,array)=> {
//   let count = 0;
//   // if(fruit === 'apple'){
//   //     response = {...response,[fruit]:appleCount++}
//   // }else if(fruit === 'banana'){
//   //   response = {...response,[fruit]:bananaCount++}
//   // }else{
//   //   response = {...response,[fruit]:count++}
//   // }
  
  
//   response = {...response,[fruit]:10}

// })
// console.log(response);





// 10.Given an array of objects representing products with a price property, calculate the total cost of all products after applying a 10% discount.

// const products = [
//   { name: "Product 1", price: 100 },

//   { name: "Product 2", price: 200 },

//   { name: "Product 3", price: 300 },
// ];

// Your code here
//Expected Output: 540
// ans:

// let total = 0;
// products
//   .map((product) => {
//     const discountAmt = product.price / 10;
//     return product.price - discountAmt;
//   })
//   .forEach((price) => (total += price));
// console.log(total);

// 11.Given three arrays, names, ages, and cities, write a program to combine them into one array of objects where each object contains a name, age, and city property.

// const names = ["Alice", "Bob", "Charlie"];

// const ages = [25, 30, 35];

// const cities = ["New York", "Los Angeles", "Chicago"];

// Your code here

// Expected Output: [

// { name: 'Alice', age: 25, city: 'New York' },

// { name: 'Bob', age: 30, city: 'Los Angeles' },

// { name: 'Charlie', age: 35, city: 'Chicago' }

// ]

// ans:

// const output = []
// const result = names.reduce((acc, name, index) => {
//   output.push({
//     name,
//     age: ages[index],
//     city: cities[index],
//   });
//   return output;
// },0);

// console.log(result);
