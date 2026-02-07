// * `map`, `filter`, `reduce` usage & implementation



const months = ["January", "February", "March", "April", "May", "December"];

// const capitalMonths = months.forEach((month, index,arr) => {
//     // console.log(index + 1, month,arr)
//     return month.toUpperCase() // undefined
//   })

// console.log(capitalMonths); // .forEach() always return "undefined" -> intentionally

// ### .map()
// - it does not change the original Array : Non-Destructive method
// - it returns a new Array

// const capitalMonths = months.map((month, index, array) => { // all paramters are optional but it will run arr.length times
//     // console.log(index + 1, month)
//     // console.log(array);

//     // // .map() returns a new Transformed Array if we not return anything then it return Array of Undefined like this -> [undefined,undefined,undefined * no.of items]
//     return month.toUpperCase()

//     // return index + 1 // so it will return Array of index -->  [1, 2, 3, 4, 5, 6]
//   })

// console.log(capitalMonths);
// console.log(months); // it does not mutate original Array

// ### .filter()
// - it reduce items & retuns new Array
// - it does not change/mutate original Array

// const filteredMonths = months.filter((month, index, array) => { // we can give any parameters name like res,i,arrList etc..
//     // console.log(month.length);
//     // console.log(month.length <= 5);

//     // console.log(month.toLocaleLowerCase().includes('m'))
//     // console.log(array);

//     // return true // print all items of array
//     // return false // it returns -> "empty" array

//     // return month.length <=
//     // return month.length >= 5

//     // below code does make change in Array items like "March" not become "march" it's just check condition and return new Array
//     return month.toLocaleLowerCase().includes('m')
//   })

//   console.log(filteredMonths);
//   console.log(months); // it does not change/mutate original Array

// const filteredMonths = months.filter((month, index, array) => {
//   // console.log(month.toLocaleLowerCase().includes('m'))
//   // console.log(array);
// //   return false; // if "false" then it's return blank Array -> [] otherwise if "true"  then it's returh Array -> ['January', 'February', 'March', 'April', 'May', 'December']
//     return index >= 3
// });

// console.log(filteredMonths);

// **`map`, `filter`, and `reduce` work only on iterable array-like data (Arrays), not directly on plain Objects.**


const students = [
  {
    name: "Akash",
    age: 21,
  },
  {
    name: "Adarsh",
    age: 17,
  },
  {
    name: "Amir",
    age: 18,
  },
  {
    name: "Raman",
    age: 23,
  },
  {
    name: "Nidhi",
    age: 16,
  },
];




// const filteredStudents = students.filter((student) => {
//     // console.log(student);
//     // console.log(student.age);
//     // console.log(student.name);
       
    
//     return student.age >= 18
// })

// console.log(filteredStudents);
// console.log(students); // .filter() method does not modify/mutate original Array



// ########### detailed version
// const filteredStudents = students.filter((student) => {
//     return student.age >= 18
// })

// console.log(filteredStudents);

// const mappedNamedStudents = filteredStudents.map((student) => {
//     //  [undefined, undefined, undefined] if we can't return anything.
//     // return "Aakash" // ['Aakash', 'Aakash', 'Aakash']

//     return student.name 
// })
// console.log(mappedNamedStudents);

// const includedNamed = mappedNamedStudents.filter((student) => {
//     return student.includes('A') // .includes is a case sensitive means "a" & capital "A" are different.
// })

// console.log(includedNamed);


// ########## Shorter version
// const filteredStudents = students.filter((student) => student.age >= 18)
// console.log(filteredStudents);

// const filteredStudents = students.filter((student) => student.age >= 18).map((student) => student.age >= 21)
// console.log(filteredStudents); //  [true, false, true]

// const filteredStudents = students.filter((student) => student.age >= 18).map((student) => student.name)
// console.log(filteredStudents);
// console.log(students); // .map() method also does not modify/mutate original Array

// this is chaining of Array Methods
// const filteredStudents = students.filter((student) => student.age >= 18).map((student) => student.name).filter((student) => student.includes('A'))
// console.log(filteredStudents);


// filter → reduces items
// map → transforms items

// const adultStudents = students.filter((student) => student.age >= 18) // it's returning an array of objects
/* 
- The code below returns an array of objects for students whose age is >= 18.
- Then, from that returned array of objects, we map it and return an array of student names.
*/

// const adultStudents2 = students
//   .filter((student) => student.age >= 18)
//   .map((student) => student.name)

/* 
- The code below returns an array of objects for students whose age is >= 18.
- Then, from that returned array of objects, we map it and return an array of student names.
- Then we apply another filter to return student names that start with the letter "A".
*/

// const adultStudents3 = students
//   .filter((student) => student.age >= 18)
//   .map((student) => student.name)
//   .filter((student) => student.includes("A"));

// console.log(adultStudents3);

// const adultStudents = students.filter((student) => {
//     return student.age >= 18
// }).map((student) => {
//     return student.name
// }).filter((student) => {
//     return student.includes('A')
// })

// console.log(adultStudents);

/* 
### Notes:

### questions:
- .map() vs .filter() ? time & space compelxity ? trade offs ? when to use or when not to use ? 
- .Mpa vs .filter() ? real use case differences ? 
- How does 'this' keyword work in map()  and filter() ?
- tolowercase vs tolocalelowercase javascript ? 

### resources
- https://www.geeksforgeeks.org/javascript/destructive-vs-non-destructive-approach-in-javascript-arrays/

*/
