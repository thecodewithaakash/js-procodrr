class CreateUser {
  constructor(firstName, lastName, age) {
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
  }

  getBirthYear() {
    return new Date().getFullYear() - this.age
  }

  // getter
  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  // setter
  set fullName(value) {
    const [firstName, lastName] = value.split(' ')
    this.firstName = firstName
    this.lastName = lastName
  }
}

const user1 = new CreateUser('Aman', 'Mishra', 32)
const user2 = new CreateUser('Anurag', 'Singh', 72)

// console.log(user1.fullName); // getter
// user1.fullName = "Aakash saha"; // setter
// console.log(user1.fullName);



// const user = {
//   firstName: 'Anurag',
//   lastName: 'Singh',
//   // fullName: function(){
//   //   return `${this.firstName} ${this.lastName}`
//   // },

//   fullName(){
//     return `${this.firstName} ${this.lastName}`
//   },
// }

// console.log(user.firstName + " " + user.lastName);
// console.log(`${user.firstName} ${user.lastName}`);
// console.log(user.fullName());
// user.fullName = "Aakash saha"
// console.log(user);
// console.log(user.fullName()); //  Uncaught TypeError: user.fullName is not a function because just above we changed it - user.fullName = "Aakash saha"


// gettters & setters
const user = {
  firstName:"Aakash",
  lastName:"saha",
  get fullName() {
    console.log("getting...");
    return `${this.firstName} ${this.lastName}`
  },
  set fullName(value) {
    // if(value !== String(value)) throw new Error('By throwing an error if the property value does not meet specific criteria')

    console.log('setting...');
    console.log(value);
    // const splittedValue = value.split(' ');
    // console.log(splittedValue);

    // this.firstName = splittedValue[0];
    // this.lastName = splittedValue[1]; 
    
    // Array destructuring
    // const [firstName, lastName] = value.split(' ')
    // this.firstName = firstName
    // this.lastName = lastName

  }
}

// console.log(user); // when we clicked on getter function it will be called automatically in browser console(When we click on a **getter property**, it is **automatically invoked** and executed in the browser console)
// console.log(user.fullName); // A getter function is called without parentheses because the get keyword makes it behave like a property -> user.fullName
// console.log(user.fullName);

// A setter function is called using assignment, not parentheses. Because of the "set" keyword, it behaves like a property assignment, for example:
// user.fullName = "Kalpna Singh";
// console.log(user.fullName);


// How can setters be used to add validation to object properties in JavaScript? ->  By throwing an error if the property value does not meet specific criteria
// user.fullName = 123;
// console.log(user.fullName);


/* 

1.What are getters and setters commonly used for in JavaScript?
ans: To access and modify private properties

2.What is the primary purpose of using getters in JavaScript objects?
ans: To read values of properties

3.How can setters be used to add validation to object properties in JavaScript?
ans:  By throwing an error if the property value does not meet specific criteria

4.What benefit do getters and setters provide in JavaScript programming?
ans: They encapsulate the implementation details of object properties
*/