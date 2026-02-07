const colors = ['red', 'green', 'yellow', 'pink', 'black', 'white']

// const color1 = colors[0]
// const color2 = colors[1]
// const color3 = colors[2]

// in case of Array de-structuring u can give any name like we gave color1,color2,color3 but not same.

// const [color1, color2, color3] = colors
// console.log(color1,color2,color3);

// const [color1, color2, color3,color3] = colors  // Uncaught SyntaxError: Identifier 'color3' has already been declared

//  const [color1, color2, color3,,o,i,u] = colors;
//  console.log(u); // undefined --- as there is no 7th element in the array

// it starts with 1
// const [,,,color4] = colors
// console.log(color4); // "pink"

// accessing via array index
// const { 3: color4, 5: color5 } = colors
// console.log(color4); // pink
// console.log(color5); // white


const user = {
  name: 'Anurag',
  age: 25,
  address: {
    city: 'Bangalore',
    state: 'Karnataka',
  },
}

// const name = user.name
// const age = user.age

// in case of Object de-structuring u have to give same name as in object like we gave name, age but not username,userAge
// in case of object de-structuring order doesn't matter
// const { age, name,job } = user

const { name, age,job } = user
// console.log(name,age);
// console.log(job); // "undefined" because it doesn't exist in the Objects.


// to give different name
// const { name: username, age: userAge } = user
// console.log(username,userAge);

// multi level de-structuring
// const { address: {city} } = user
// console.log(city);

// const { address } = user
// console.log(address);

// const { city } = address
// console.log(city);


// function intro({age, name,address:{city}}) {
//   console.log(age, name,city);
// }
// intro(user)

// function printColor([a, b,,g]) {
//   console.log(a, b, g);
// }

function printColor({4:color5}) {
  console.log(color5);
}

// printColor(colors)


/* 

### Questions:
- "name" is a reserved keyword ? can u explain in detail


1.What is the purpose of object destructuring in JavaScript?
ans: To efficiently extract values from objects and arrays.

2.How do you use object destructuring in JavaScript?
ans: None of the above

3.When using object destructuring in JavaScript, what does it allow selective extraction of?
ans: All values in the object


*/


// 4.
const userProfile = {

    username: 'adarsh',

    email: 'adarsh@example.com',

    age: 17,

    country: 'India'

};

//Use object destructuring to extract the username and email properties from the userProfile object.

// const {username,email} = userProfile

// console.log(`Username: ${username}, Email: ${email}`);


// 5.What will be the output of the following code snippet using object destructuring?

// const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };

// console.log(a, b, rest);


// 6.Write the code to destructure 'user name' property of the below object.

// Note: There is a space between user and name and that is not a mistake.

const obj = {'user name': 'ProCodrr'}


const {"user name":userName} = obj
// console.log(userName);


// 7.Write the code to destructure 5th element of the fruits array directly without putting multiple commas and without destructuring other elements.

const fruits = ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape'];
const {5:fruit5} = fruits; 
console.log(fruit5);
