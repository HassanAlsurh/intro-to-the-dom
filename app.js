// // /*-------------------------------- Constants --------------------------------*/
// // const colors = ['red','white','blue','oeange','yellow','lightgreen','lightblue','plum','gold']
// // let currentColorIndex = 0

// const pEl = document.createElement('p')
// console.log(pEl)

// // /*-------------------------------- Variables --------------------------------*/




// // /*------------------------ Cached Element References ------------------------*/

// // const btnEl = document.querySelector('button')
// // const colorbtn = document.querySelector('#color-btn')
// // //console.log(btnEl)

// const toDoEls = document.querySelectorAll('.todo')
// // console.log(toDoEls[1])

// // toDoEl.style.backgroundColor = 'lime'
// // toDoEl.textContent += '...'

// const bodyEl = document.querySelector('body')


// // /*----------------------------- Event Listeners -----------------------------*/
// // btnEl.addEventListener('click', function () {
// //     console.log('Button has been clicked')
// // })
// // colorbtn.addEventListener('click', function () {
// //     // if (colorbtn.style.backgroundColor === 'red') {
// //         //     colorbtn.style.backgroundColor = ''
// //         // } else
// //             //     colorbtn.style.backgroundColor = 'red'

// //         //----------

// //         let randomNumber = Math.floor(Math.random()*(colors.length))
// //         console.log(randomNumber)

// //         colorbtn.style.backgroundColor =  colors[randomNumber]
// // })








// // /*-------------------------------- Functions --------------------------------*/

// pEl.textContent = 'This is my other Element'

// pEl.classList = 'todo'
// // pEl.classList.remove('todo')

// // bodyEl.append(pEl)
// // pEl.remove()


// toDoEls.forEach((item, itemIndex) => {
//     item.classList.replace('todo', 'done')
// })



// ------------------------------------------------interactive todo list


const btnEl = document.querySelector('button')
let divEl = document.querySelector('#container')
let textInputEl = document.querySelector('input')
// console.log(textInputEl)

btnEl.addEventListener('click', function(event){
    // window.alert('message')
    //add to do items to the container
    event.preventDefault()

    let pEl = document.createElement('p')
    pEl.textContent = textInputEl.value

    divEl.append(pEl)

    textInputEl.value = ''
    // console.log(pEl)

})

divEl.addEventListener('dblclick', function(event) {
    // console.log(event.target)
    event.target.remove()
})
divEl.addEventListener('click', function(event) {
    // console.log(event.target)
    event.target.style.textDecoration = 'line-through'
    event.target.classList = 'done'
})