console.log("LocalStorage Profle pic");

const Name = document.querySelector('.name');
const age = document.querySelector('.age');
const bio = document.querySelector('.bio');
// const file = document.querySelector('.file');

// profile part
const pic = document.querySelector('.pic')
const title = document.querySelector('.title');
const picAge = document.querySelector('.picAge');
const picBio = document.querySelector('.picBio');

// files
const fileElement = document.getElementById("file");
fileElement.addEventListener("change", handleFiles);

function handleFiles() {
  const fileList = this.files; /* now you can work with the file list */
  console.log(fileList);
}





const data = JSON.parse(localStorage.getItem('profile')) || {};

// if(data.name) title.innerText = data.name;
// if(data.age) picAge.innerText = data.age;
// if(data.bio) picBio.innerText = data.bio;

Name.addEventListener('input',(e) => {
    data.name = e.target.value;
    localStorage.setItem('profile',JSON.stringify(data))
    const res = JSON.parse(localStorage.getItem('profile'))
    title.innerText = res.name;
})

age.addEventListener('input',(e) => {
    data.age = e.target.value;
    localStorage.setItem('profile',JSON.stringify(data))
    const res = JSON.parse(localStorage.getItem('profile'))
    picAge.innerText = res.age;
})

bio.addEventListener('input',(e) => {
    data.bio = e.target.value;
    localStorage.setItem('profile',JSON.stringify(data))
    const res = JSON.parse(localStorage.getItem('profile'))
    picBio.innerText = res.bio;
})

file.addEventListener('input',(e) => {
//    data.file = e.target 
    console.dir(e.target.files);
    // handleFiles(e.target)
     new FileUpload(pic, e.target.files);
})

