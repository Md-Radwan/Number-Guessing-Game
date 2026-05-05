let firstUi = document.querySelector(".firstUi")
let firstHeading = document.querySelector(".firstHeading")
let firstInput = document.querySelector(".firstInput")
let firstError = document.querySelector(".firstError")
let firstBtn = document.querySelector(".firstBtn")

let secondUi = document.querySelector(".secondUi")
let secondHeading = document.querySelector(".secondHeading")
let secondInput = document.querySelector(".secondInput")
let secondError = document.querySelector(".secondError")
let secondBtn = document.querySelector(".secondBtn")

let thirdUi = document.querySelector(".thirdUi")
let thirdHeading = document.querySelector(".thirdHeading")
let thirdInput = document.querySelector(".thirdInput")
let thirdError = document.querySelector(".thirdError")
let thirdBtn = document.querySelector(".thirdBtn")
let chances = document.querySelector(".chances")

let fourUi = document.querySelector(".fourUi")

let fiveUi = document.querySelector(".fiveUi")

firstBtn.addEventListener("click", ()=>{

    let value = Number(firstInput.value)

    if (value){
        firstError.innerHTML = "Sorry Enter Your Name"
    } else if (value == ""){
        firstError.innerHTML = "Please Enter Your Name"
    }else {
        firstUi.style.display = "none"
        secondUi.style.display = "block"
    }
})


secondBtn.addEventListener("click", ()=>{
    let value = Number(secondInput.value)

    if(!value){
        secondError.innerHTML =  "Please enter a number"
    }else if (value > 10 || value < 1){
        secondError.innerHTML = "Please enter a number 1 to 10"
    } else {
        secondUi.style.display = "none"
        thirdUi.style.display = "block"
    }
})

let chance = 5;

thirdBtn.addEventListener("click", ()=> {

    let value = Number(thirdInput.value);

    if(value == ""){
        thirdError.innerHTML = "Please Fill Up The Box"
    } else if (!value){
        thirdError.innerHTML = "Please Enter A Number"
    } else if (value < 1 || value > 10){
        thirdError.innerHTML = "Please Enter A Number Between 1 to 10"
    } else {
        if(secondInput.value !== thirdInput.value){
            chance--
            chances.innerHTML = "Your Chance: " + chance
            if (chance == 0) {
                thirdUi.style.display = "none"
                fourUi.style.display = "block"
            }
        }else{
            if (secondInput.value == thirdInput.value) {
                thirdUi.style.display = "none"
                fiveUi.style.display = "block"
            }
        }
    }
})



