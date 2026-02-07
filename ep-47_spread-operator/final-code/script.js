const nums1 = [1, 2, 3, 4]
const nums2 = [5, 6, 7, 8, 9]

const myName = 'Anurag'

// without spread operator
// const res = nums1.concat(nums2,10,11,12);
// console.log(res);

// with spread operator
// const joinedArray = [...nums1, ...nums2, 10, 11, 12,...myName]
// console.log(joinedArray);

// Objects in JavaScript are mutable by default.
const user = {
    name: 'Anurag',
    age: 25,
}

let prevUser = user;

// let res = user.age = 21; // mutable way
// let res = {...user,age:21}; // non-mutable way
// console.log(res);
// console.log(user);
// console.log(prevUser);
// console.log(prevUser === user); 



const updatedUser = {...user, city: 'Bangalore'}
// console.log(updatedUser);


const joinedArray = [...nums1, ...nums2, 10, 11, 12]
function add() {
    console.log(arguments);
    // let sum = 0
    let sum; // undefined
    for(let i = 0; i < arguments.length; i++) {
        sum = sum + arguments[i]
    }

    return sum // we got "NaN" because we are adding with undefined -> let sum;
}

// console.log(add(...joinedArray)); // spread operator passing as an 
// console.log(add(...user)); // Uncaught TypeError: Spread syntax requires ...iterable[Symbol.iterator] to be a function like array,strings not Object.
// console.log(add(myName)); // 0Anurag becuase -> let sum = 0;
// console.log(add(...myName)); // if let sum; then we got --> undefinedAnurag





// sum of Joined Array
// const joinedArray = [...nums1, ...nums2, 10, 11, 12]

// function add(nums){
//     let sum = 0;
//   for (let i = 0; i < nums.length; i++) {
//     sum += nums[i]
//   }
//   return sum;
// }

// console.log(add(joinedArray));


/* 
### Questions: 
- What things mutable non-mutable in JavaScript ? 
- is Objects  mutable in JavaScript ? 

1.What does the spread operator allow in JavaScript?
ans: - Creating new objects from existing ones
    -   Merging arrays and objects

2.How is the spread operator used for object copying in JavaScript?
ans: By creating shallow copies

3.In JavaScript, where can the spread operator be used while calling a function?
ans: For passing arguments to the function

4.What is one common use of the spread operator in JavaScript functions?
ans: For passing large argument lists


*/

// 5.What will be the output of this function when using the spread operator to pass arguments?

// function sum(x, y, z) {

// return x + y + z;

// }

// const numbers = [1, 2, 3];

// console.log(sum(...numbers));  // 6


// 6.What will be the output when using the spread operator with strings?

const str = "hello";

const chars = [...str];

console.log(chars);  // ["h", "e", "l", "l", "o"]