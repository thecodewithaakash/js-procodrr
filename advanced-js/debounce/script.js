const inputElement = document.querySelector('input');

// const debounce = (func,wait) => {
//     return (e) => {
//         console.log(e);
//         func(e)
//     }
// }

// const debounce = (func,wait) => {
//     let timerId;
//     return (e) => {
//         console.log("calling");
//         clearTimeout(timerId) // this will clear previous timer & only return last one

//         // we delayed setTimeout but not actual function call -> return (e) => {
//         timerId = setTimeout(() => func(e),wait)
//     }
// }


const debounce = (func,wait) => {
    let timerId;
    return (...args) => {  // using ...rest params for handling multiple parameters
        clearTimeout(timerId) 
        timerId = setTimeout(() => func(...args),wait)
    }
}


const callApi = (e) => {
    console.log("calling API :",e.target.value);
}

// inputElement.addEventListener('input',callApi)

const debouncedCallApi = debounce(callApi,400);
// console.log(debouncedCallApi);

inputElement.addEventListener('input',debouncedCallApi)






