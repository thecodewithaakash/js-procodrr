const addCardBtn = document.querySelector('.add-card')
const container = document.querySelector('.container')



let count = 1

addCardBtn.addEventListener('click', () => {
    const newCard = document.createElement('div')
    newCard.classList.add('card')
    newCard.innerText = count++
    
    // this below is work but not good practice because it's adding Listener in all new Cards that is not good.

    // newCard.addEventListener('click',()=>{
    //     newCard.remove()
    // })

    container.append(newCard)
})

//  this below code will not work because we are triggerring querySelectorAll early that time no cards available.

// const cardsList = document.querySelectorAll('.card')

// cardsList.forEach((card) => {
//     card.addEventListener('click',() => {
//         card.remove();
//     })
//     console.log(card);
// })


// this will work

container.addEventListener('click', (e) => {
    if(e.target !== container) {
        e.target.remove()
    }
})


/* 
### Notes:
- Event delegation in JavaScript is a technique for handling events efficiently by attaching a single event listener to a parent element, 
    rather than attaching separate listeners to each of its child elements. This approach leverages the concept of event bubbling,
    where an event triggered on a child element propagates up the Document Object Model (DOM) tree to its ancestors. 


1.What is the primary benefit of event delegation in JavaScript?
ans: Optimizing memory usage and page load

2.How does event delegation help in reducing the number of event listeners on the page ?
ans: By applying event listeners on parent elements

3.How does event delegation optimize code for better performance?
ans: By applying event listeners to parent elements
*/