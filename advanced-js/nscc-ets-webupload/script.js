// console.log("Hii,mom");


// const response = [
//     {
//         orderType:'nscc',
//         title:"learn DSA"
//     },
//       {
//         orderType:'nscc',
//         title:"learn JavaScript"
//     },
//       {
//         orderType:'ets',
//         title:"learn python"
//     },
//       {
//         orderType:'webupload',
//         title:"learn DSA"
//     }
// ]


// const select = ['nscc','nscc'];
// let error;
// let channel;

// for (let i = 0; i < response.length; i++) {
//    if(select[i] !== 'nscc'){
//     error = console.error("we should keep one only either nscc or ets or webupload")
//     return;
//    }else{
//     channel = console.error(channel)
//     return
//    }
// }

// console.log(channel);


let channel = ['nscc', 'nscc','ets','webupload'];
let channelSet = [];

for (let i = 0; i < channel.length; i++) {
    if(channel[i] !== 'nscc'){
        console.error("we should keep one only either nscc or ets or webupload")
        return;
    }else{
      // console.log("channel is valid:", channel[i])
     channelSet = [...channelSet,channel[i]];
      // channel = channel[i];
      // console.log(channel);
      console.log(channelSet);
      
        
    }
}

console.log(channelSet);
