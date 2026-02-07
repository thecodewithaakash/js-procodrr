const evenNumbers = [10,2, 3,10, 4, 61, 8]  // in case of some() method it will return "true" but in case of every() method it will return "false" due zero(0)

// some() method will return "True" if at least one element satisfy the condition otherwise it will return "false" in array.
// means "Array(evenNumbers) mein se atleast ek element "truthy" nikal jaye."
// if "truthy" element found then it will stop the loop and return "true".it will not check further elements.
// means in some case only one element needs to be "truthy".

// const result = evenNumbers.some((num, i,array) => {
//     // debugger;

//     console.log(i,num);
//     // console.log(array);
    
//     // if(num % 2 === 1) {
//     //     console.log(i);
//     // }
    
//     // it return "True" if value is truthy otherwise it will return "false".
    
//     // return 0; // False but if 1 then it will - "True"
//     // return "Aakash"
//     // return num > 4; // True
//     return num % 2 === 1 // checking odd number, if we not return anything then it will return "false"
//     // return !(num % 2 === 1); // checking even number
    
// })

// console.log(result);
// console.log(evenNumbers); // it does not mutate/change original Array.



// every() method will return "True" if all elements satisfy the condition otherwise it will return "false" in array.
// means "Array(evenNumbers) mein se har ek element "truthy" hona chahiye." -> ek bhi element "falsy" hua toh pura return "false".
// if "falsy" element found then it will stop the loop and return "false".it will not check further elements.
// means in every case all elements need to be "truthy".

// const result = evenNumbers.every((num) => {
//     debugger;
//     return num % 2 === 0
// })

// console.log(result);
// console.log(evenNumbers); // it does not mutate/change original Array.


/* 
### Questions:
1.What is the primary purpose of the "some()" method in JavaScript?
ans: To check if at least one element in an array satisfies a condition.

2.Which method in JavaScript is used to check if all elements in an array satisfy a condition?
ans: every()

3.What is the main difference between the some() and every() methods in JavaScript?
ans:  some() checks if at least one element satisfies the condition, while every() checks if all elements satisfy the condition.

4. How do you use the some() method in JavaScript to check if an array contains at least one element that is greater than 5?
ans: arr.some(x => x > 5)

5.What is the return value of the every() method in JavaScript when all elements in the array satisfy the condition?
ans: true

*/

// 6.
// const searchResults = [

//     { name: 'Laptop', price: 1200, onSale: false },

//     { name: 'Smartphone', price: 800, onSale: true },

//     { name: 'Tablet', price: 500, onSale: false }

// ];

// Use the any method to check if any product in the search results is on sale.

// const isAnyProductOnSale = searchResults.every(product => product.onSale)
// const isAnyProductOnSale = searchResults.some((result) => result.onSale === true);
// const isAnyProductOnSale = searchResults.some(product => product.onSale);
// const isAnyProductOnSale = searchResults.filter(product => product.onSale).length > 0
// const isAnyProductOnSale = searchResults.reduce((acc,product) => acc || product.onSale,false);

// console.log(isAnyProductOnSale);



// 7.
// const examScores = [75, 80, 85, 90, 95];

// // Use the any method to check if all student passed the exam (scored 70 or higher).

// const didEveryStudentPass = examScores.every((score) => score > 70)
// // const didEveryStudentPass = examScores.every(score => score === 70);
// // const didEveryStudentPass = examScores.every(score => score < 70);
// // const didEveryStudentPass = examScores.every(score => score >= 90);

// console.log(didEveryStudentPass);