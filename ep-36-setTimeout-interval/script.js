console.log('setTimeout & setInterval in Js');

// debugger;

// the JavaScript debugger pauses only on executable statements, not on raw values.
// undefined
// null
// true
// false
// 20

// 'Aakash saha'


// setTimeout is not part of javaScript, it is part of web api's. 
// alert("Hi") // also part of browser api's.

// setTimeout() // Uncaught TypeError: Failed to execute 'setTimeout' on 'Window': 1 argument required, but only 0 present.

// setTimeout("hii") // Uncaught ReferenceError: hii is not defined because check below.

// - When you pass a string to setTimeout, JavaScript tries to execute it like code (similar to eval).
// - "hii" is not a valid statement or defined variable/function.

// setTimeout("var a = 10; console.log(a)") // 10

// setTimeout("code") behaves like eval and is discouraged in modern JavaScript.
// setTimeout("console.log('Hello World!');", 500); // Hello world!, 


// const hiii = 'hello'
// setTimeout('console.log(hiii)')

// setTimeout('console.log("true")')

// setTimeout(code,time(ms),params) -> syntax
// setTimeout('console.log("Anurag"); console.log("I am Aakash")',500) // vm : virtual script file

// without semicolon
// setTimeout('console.log("Anurag") console.log("I am Aakash")',500) // Uncaught SyntaxError: Unexpected identifier 'console'

// with new line
// setTimeout(`console.log("Anurag") 
//     console.log("I am Aakash")`,500)

//  with backtick(``) with can write strings in mutliple line in same console like below
// console.log(`Aakash 
//     Saha`);


// return value of setTimeout - u can check in browser console
// const res = setTimeout(`console.log("Anurag") 
//     console.log("I am Aakash")`,1000)

// console.log(res); // setTimeout returns a timer ID, which can be used with clearTimeout() to cancel the timer.


// check in browser console - it only returns last setTimeout id if u check in browser console.
// setTimeout('console.log("hii-1")',2000)
// setTimeout('console.log("hii-2")',4000)
// setTimeout('console.log("hii-3")',6000)

// with console.log
// const id1 = setTimeout('console.log("hii-1")',2000)
// const id2 = setTimeout('console.log("hii-2")',4000)
// const id3 = setTimeout('console.log("hii-3")',6000)  
// console.log(id1,id2,id3); 


// check in browser console
// setTimeout('console.log("hii-1")',2000)
// setTimeout('console.log("hii-2")',4000)
// setTimeout('console.log("hii-3")',10000)

// after just code - write this very fast before reach last timeout because just above setTimout returns last TimerID.
// clearTimeout(idxxx)


// with console.log
// const id1 = setTimeout('console.log("hii-1")',2000)
// const id2 = setTimeout('console.log("hii-2")',4000)
// const id3 = setTimeout('console.log("hii-3")',6000)  
// console.log(id1,id2,id3); 
// clearTimeout(id3) // it cancels a timeout previously established by calling Window.setTimeout()
// clearInterval(id3)


// setTimeout(a,1000) // now it is HOF 


// we are calling the function immediately not passing it & Its return value (usually undefined) is passed to setTimeout
// setTimeout expects a function reference, not a function result but setTimeout getting "undefined" that is function result/return value.
//  // it's called immediately & print - "Hello world!" but time schdule not happen/possible Because `a()` is **executed immediately**, and `setTimeout` receives **its return value (`undefined`) instead of a function**, so there is **nothing valid to schedule** after the delay.

// setTimeout(a(),10000) 


// setTimeout(undefined,2000); // no error, no output
// setTimeout(true,2000)
// setTimeout(null,2000)


// console.log('Aakash Saha!') is executed first, and its return value (undefined) is passed to setTimeout.
// setTimeout(console.log('Aakash Saha!'),3000)

// correct version
// setTimeout(() => console.log('Aakash Saha!'), 3000);
// setTimeout(`console.log("Aakash Saha")`,3000) // The string is treated as code (similar to eval)

function  a(){
    // console.log(arguments); // arguments keyword deprecated.
    //  console.log(arguments[3]);     
    console.log('Hello wolrd!');
}

// a() // check in browser console -> after console.log() it's return "undefined" because nothing return that's a reason it's undefined.

// setTimeout(code/callback function,timer,params1,params2) // syntax -> params value will comes inside arguments of function a().

// setTimeout(a,3000,"Aakash Saha",101,1000,[1,2],{a:10},"hello Mom!")
// setTimeout("console.log('Hello,Mom!')") // setTimeout default value is 0 but setTimeout(fn) requests 0 ms, but the browser may delay it to ~4 ms in practice.

// setTimeout is asynchronous code.
// setTimeout("console.log('Aakash Saha!')",0) 

// console.log('Hello,Mom'); // this print first because setTimeout 

// setTimeout(function () {
//     // debugger;
//     console.log('Hi-1');
// },0)

// setTimeout(() => {
//     console.log('Hi-1'); // asynchronous code
// })

console.log('Hi-2'); // sychronous code


setTimeout(function () {
    // debugger;
    console.log('Hi-1');
},-100000) // 0 



// ### setInterval 
//setInterval executes a function repeatedly at fixed time intervals.

// const id = setInterval(a,1000)
// clearTimeout(id)
// clearInterval(id)


// ### interview
let counter = 0;

const intervalId = setInterval(() => {

    console.log(counter);

    counter++;

    if (counter === 5) clearInterval(intervalId);

}, 1000);

/* 
### Notes:
- we call setTimeout & setInterval is a Higher order function when we pass a callback funtion to it.
- VM : virtual script file
- Each setTimeout call returns a new (usually increasing) timer ID assigned by the browser or runtime 
    Because the runtime assigns a unique identifier to each timer so it can track, manage, and cancel them independently.

- setTimeout execute code like eval function in JavaScript.
- setTimeout accepts code/callback function & set timer after timer finish then it execute the given code only one time.
    - setTimeout executes a function once after a specified delay.

### Questions:
- what is native code in Js ? 
- how to identify that is  part of JavaScript or browser api's ? i think if anything part of window object then it is browser api ? right
- what eval function in JS ?
- what is arguments ? can we utilize with setTimeout function in Js ?
    - is arguments keyword deprecated ?


1.What is the purpose of the setTimeout function in JavaScript?
ans:  It is used to delay the execution of a function by a specified amount of time.

2.How does setInterval differ from setTimeout in JavaScript?
ans: setInterval executes a function repeatedly at specified intervals, while setTimeout executes a function once after a delay

3.What does the second parameter of setTimeout represent?
ans: The delay time before executing the function.

4.In setInterval, how can you stop the repeated execution of a function?
ans: By using the clearInterval method 

5.Which of the following is a correct usage of setInterval in JavaScript?
ans: setInterval(myFunction, 1000)

6.What happens if the delay time specified in setTimeout is negative?
ans: The function is executed same as the delay is 0.

7.What will be the output of the following code?

setTimeout(() => console.log("World"), 0);

console.log("Hello");


8.What will be the output of the following code?

let counter = 0;

const intervalId = setInterval(() => {

    console.log(counter);

    counter++;

    if (counter === 5) clearInterval(intervalId);

}, 1000);
*/
