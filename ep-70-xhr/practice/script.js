const image = document.querySelector('.randomPic');
const button = document.getElementById('btn');

button.addEventListener('click',()=>{
    console.log('Clicked');
    
    const xhr = new XMLHttpRequest();
    xhr.responseType = 'json';
    xhr.addEventListener('load',()=>{
        image.src = xhr.response.message
        // console.log(xhr.response);
    })

    xhr.open('GET','https://dog.ceo/api/breeds/image/random');
    xhr.send();
})