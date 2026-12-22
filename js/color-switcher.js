// Open Switcher Container

const colorChangerIcon = document.querySelector(".color-changer") 
const switcherContainer = document.querySelector(".switcher-container")

colorChangerIcon.addEventListener("click",()=>{
switcherContainer.classList.toggle("open")
})

// Hide color switcher on scroll and body touch
window.addEventListener("scroll",()=>{
    switcherContainer.classList.remove("open")
})

document.querySelector(".section").addEventListener("click",()=>{
    switcherContainer.classList.remove("open")
})

// Change color

const body = document.querySelector("body")
let lastColor = localStorage.getItem("atualColor");

const activeColor = (color)=>{
    if(color!== lastColor){
        localStorage.setItem("atualColor",color)
    }
    if(lastColor!==""){
        body.classList.remove(lastColor)
    }
    const atualColor = localStorage.getItem("atualColor")
    body.classList.add(atualColor)
    lastColor = atualColor
}


// Day-Night color switcher

const dayNight = document.querySelector(".daynight")
let lastDayNight = localStorage.getItem("daynightmood")

dayNight.addEventListener("click", ()=>{
    dayNight.querySelector("i").classList.toggle("fa-sun")
    dayNight.querySelector("i").classList.toggle("fa-moon")
    body.classList.toggle("white")
    if(body.classList.contains("white")){
        localStorage.setItem("daynightmood","white")
    }else{
        localStorage.removeItem("daynightmood")
    }
    switcherContainer.classList.remove("open")
})

window.addEventListener("load",()=>{
    if(body.classList.contains("white")){
        dayNight.querySelector("i").classList.add("fa-moon")
    }
    else{dayNight.querySelector("i").classList.add("fa-sun")}
    body.classList.add(lastColor)
    body.classList.add(lastDayNight)
})