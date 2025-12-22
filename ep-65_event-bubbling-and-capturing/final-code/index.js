console.log("welcome....");

const button = document.getElementById("click");

function customEventListener(type, listener) {
    if(type != ''){
       listener = () => {
        
       }
    }
}

// button.addEventListener('click',()=>{
//     console.log("clicked...");

// })

button.onclick = () => {
    return  customEventListener("click", () => {
    console.log("clicked");
  });
}

