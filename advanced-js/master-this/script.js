console.log("This Keyword in JavaScript");

// 1. 4 ways to call a function

function showMessage() {
    console.log("hey there");
}

showMessage() // hey there

new showMessage() // hey there

// const obj = new showMessage() // return object --> showMessage {}
// console.log(obj);

showMessage.call()  // hey there

const obj1 = {
    showMessage
}

obj1.showMessage() // hey there



// ### 2. Execution context
/* 
- 2 phases of execution context
    i. memory allocation phase, in this phase scope setting happens and variables and functions are stored in memory
        - this keyword is created during memory allocation phase
    ii. code execution/Run phase, in this phase code is executed line by line
*/

var age = 20;

function xyz() {
    var test  = 1;
    let x = 2;

    console.log(age);
}

xyz(); // code execution phase

/*


---

### ⚙️ Execution Context: 2 Phases

1. **Memory Allocation Phase** - Scope setting & variable initialization 
   - Variables (`var`, `function`) are hoisted and initialized (`undefined` for `var`).  
   - `this` keyword is set.  
   - Scope is established.

2. **Code Execution Phase**  
   - Code runs line by line.  
   - Values are assigned (`age = 20`, `test = 1`, `x = 2`).  
   - `console.log(age)` accesses `age` from the global scope.

---

### 🧠 Contexts Created

- **Global Context**:  
  - `age` and `xyz` are stored.

- **Function Context (`xyz`)**:  
  - `test` and `x` are local.  
  - `age` is accessed via scope chain.


- area in memory where our code executes is called execution context

function executionContext(function) {
    // 1. memory allocation phase
    // 2. code execution phase
}

executionContext(xyz);

*/
    