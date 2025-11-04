
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-IN', { 
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

console.log(getCurrentTime()); // Output example: "01:37:48 PM"


/* 
 indian format like en-IN

 // step time generation is hh:mm:ss AM/PM

*/