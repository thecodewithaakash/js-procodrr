console.log('');
  
// location.href = 'https://developer.mozilla.org/en-US/'


// setTimeout(()=>{
//     location.reload()
// },5000)

/* 

ctrl + shift + b : open bookmark tab in chrome

### BOM(Browser Object Modal)

1. location

// window is a object which comes in browser

// window.location
// location.host
// location.hostname
// location.port
// location.protocol
// location.href // give current url
// location.href = "google.com" // it goes to given url but same host if don't give complete path/host 
// location.href = "https://docs.google.com/document/u/0/" // here it complete url path so it redirect to the given url 
// location.href = "index.html" or "script.js"
// location.reload();
// location.replace('/google.com') // it replace but same host

2. History

history.length // it's gives total url length including current url
history.back() // it go back to previous url
history.forward() // go to next url if url exists.

history.go()   // it works same as history.back/forward but we can back/forward to any url by giving  arguments.
history.go(-1) // same like history.back()
history.go(+1) // same like history.forward()

history.go(-length -1) // it go back to prevoius url of given index of url
// let's suppose history.length = 4 then history.go(-3) it go back to first url

innerheight // height of browser UI not Console & tabbar only blank UI part
innerWidth // width of browser UI

outerHeight // whole browser height(innerheight + top(tab + search + bookmark))
// seacrhbar + tabbar height = outerHeight - innerHeight
outerHeight - innerHeight 


open(path) -> open("/dom-js") // it's open the given path almost same as location.href but it's open in new Tab by default
  - open() returns window object
  - open('https://youtube.com/','procodrr')


- close()

// Scripts may close only the windows that were opened by them.

open('https://youtube.com/','procodrr')
then go to this url console then write "close()" 

// but we when open blank new tab that time "close()" works. it close the tab


### resizeTo()
- resizeTo(width,height) -> it resize the whole browser window but criteria is that browser window should be opened by script
    - open("https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/modal-dialogs","procodrr",'resizable') // actual code
    - resizeTo(500,500) // it resize the whole browser window to given width and height
    
    - open('','myWindow','width=200,height=200') // it open new blank tab with given width and height

- resizeBy(width,height) -> it resize the whole browser window by given width and height but criteria is that browser window should be opened by script
    - open("https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/modal-dialogs","procodrr",'resizable') // actual code
    - resizeBy(-100,-100) // actual code

    - open('','myWindow','width=200,height=200') // it open new blank tab with given width and height
    - resizeBy(100,100) // it increase the whole browser window by given width and height

- moveTo(x,y) -> it move the whole browser window to given x and y coordinates but criteria is that browser window should be opened by script
    - open("https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/modal-dialogs","procodrr",'resizable') // actual code
    - moveTo(100,100) // it move the whole browser window to given x and y coordinates

- moveBy(x,y) -> it move the whole browser window by given x and y coordinates but criteria is that browser window should be opened by script
    - open("https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/modal-dialogs","procodrr",'resizable') // actual code
    - moveBy(100,100) // it move the whole browser window by given x and y coordinates
    
- scrollTo(x,y) -> it scroll the whole browser window to given x and y coordinates
    - scrollTo(0,500) // it scroll the whole browser window to given x and y coordinates
    - scrollTo(0,document.body.scrollHeight) // it scroll the whole browser window to bottom

- scrollBy(x,y) -> it scroll the whole browser window by given x and y coordinates
    - scrollBy(0,500) // it scroll the whole browser window by given x and y coordinates
    - scrollBy(0,document.body.scrollHeight) // it scroll the whole browser window to bottom
  
- scroll(x,y) -> it scroll the whole browser window to given x and y coordinates 
    - scroll(0,500) // it scroll the whole browser window to given x and y coordinates
    - scroll(0,document.body.scrollHeight) // it scroll the whole browser window to bottom


*/

/*

// if run this code --> close() in browser then i got this error
// Scripts may close only the windows that were opened by them.

Understanding the problem
This warning indicates that your script is trying to close a browser window or tab that was not opened by that script. 
For security reasons, browsers restrict scripts from closing windows they did not create. 
This prevents malicious scripts from closing windows or tabs that the user did not intend to close [1, 2, 3].

Suggested fix
You can only reliably close windows that were opened using window.open() from your script [2].

If you opened the window using window.open(), ensure you have a reference to the opened window and call close() on that reference.

If the window was not opened by your script (e.g., opened by a user clicking a link with target="_blank" or via browser UI),
 you generally cannot close it programmatically.


let myWindows;

function openMyWindow() {
  myWindows = window.open("about:blank", "myWindow", "width=200,height=200");
}



function closeMyWindow() {
  if (myWindows) {
    myWindows.close();
  }
}

*/


// print()  // it open print modal just like when we do(ctrl + p)
// document // it gives you whole html
//



/* 

### Notes :
- window is a global object in browser which helps to interact with browser. this is not a part of JS but it is a part of web api.
- BOM & DOM is a not  part of JS but it is a part of web API which is provided by browser
- DOM is a library which is provided by browser which helps to interact with HTML.
- web api is a library which is provided by browser which helps to interact with browser.
- JS is a programming language which helps to interact with DOM & BOM.
- it is provided by vendor(browser)


### MDN read :
- open() vs location.href ? deep dive 
- explore window.location
- window.name ? deep dive in name keyword ? how it is used in real world
- resizeTo() vs resizeBy() ?
- moveTo() vs moveBy() ?
- scrollTo() vs scrollBy() vs scroll() ? 
- smooth scroll ?
- web api ? web api,android api,game api etc ? deep dive

*/

// Q. 1.Which of the following statements accurately describes the Browser Object Model (BOM) in JavaScript?
// ans: The BOM allows interaction with the browser and its functions, such as navigating through pages and manipulating browser history.

// Q. 2.What functionality does the Window object provide in JavaScript?
// ans: Manipulation of browser history and navigation.

// 3.How do you use the window object to determine the size of the browser window?
// ans: By using the 'window.innerHeight' property
//  By using the 'window.innerWidth' property

// 4.What is the significance of the history object in the Browser Object Model (BOM)?
// ans: It enables navigation control by keeping track of the user’s browsing history in the Browser Object Model (BOM)

