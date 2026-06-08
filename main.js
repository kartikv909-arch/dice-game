 const button = document.querySelector('button')
const diceOne = document.getElementById('dice-One')
 const diceTwo = document.getElementById('dice-Two')
 const diceThree = document.getElementById('dice-Three')
 const diceFour = document.getElementById('dice-Four')
const h1 = document.querySelector('h1')
 const container = document.getElementById('container')

const diceIcons = ["", "fa-solid fa-dice-one", "fa-solid fa-dice-two", "fa-solid fa-dice-three", "fa-solid fa-dice-four", "fa-solid fa-dice-five", "fa-solid fa-dice-six"]


 const generateNumber = () => {
     return Math.floor(Math.random() * 6 + 1)
 }


const rollDice = () => {
 
    const numberOne = generateNumber()

    const numberTwo = generateNumber()

    const numberThree = generateNumber()   

    const numberFour = generateNumber()    

    const total = numberOne + numberTwo + numberThree + numberFour

 
    diceOne.style.transform = "rotate(360deg)"
    diceTwo.style.transform = "rotate(360deg)"
    diceThree.style.transform = "rotate(360deg)"
    diceFour.style.transform = "rotate(360deg)"

    // Change Dice Icons
    diceOne.className = diceIcons[numberOne]
    diceTwo.className = diceIcons[numberTwo]
    diceThree.className = diceIcons[numberThree]
    diceFour.className = diceIcons[numberFour]
    
    setTimeout(() => {
        diceOne.style.transform = "rotate(0deg)"
        diceTwo.style.transform = "rotate(0deg)"
        diceThree.style.transform = "rotate(0deg)"
        diceFour.style.transform = "rotate(0deg)"
    }, 360)



   if (total === 2 || total === 6 || total === 12) {
      h1.innerText = " 🏆 You Won!"
         container.className = "p-8 bg-emerald-600 min-h-screen flex flex-col items-center justify-center"
    } else if (total === 3 || total === 7 || total === 9) {
      h1.innerText = "💀 You Lost!"
     container.className = "p-8 bg-red-600 min-h-screen flex flex-col items-center justify-center"
   } else {
      h1.innerText = "🎲 Roll Again!"
       container.className = "p-8 bg-blue-600 min-h-screen flex flex-col items-center justify-center"
   }



 }

 button.addEventListener("click", rollDice)

 


 
   