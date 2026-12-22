const menuBtn = document.querySelector(".menu-btn")
const closeBtn = document.querySelector(".close-btn")
const navLink = document.querySelectorAll("li")
console.log(navLink)
// Open sideBar Menu
menuBtn.addEventListener("click", ()=>{
    document.querySelector(".sidebar-menu").classList.toggle("show-sidebar")
    document.querySelector(".close-btn").classList.add("show-close-btn")
})

// Close SideBar Menu
closeBtn.addEventListener("click",()=>{
    document.querySelector(".sidebar-menu").classList.toggle("show-sidebar")
    document.querySelector(".close-btn").classList.remove("show-close-btn")
})

// Close sidebar by clicking on a link

navLink.forEach((link)=>{
    link.addEventListener("click",()=>{
        document.querySelector(".sidebar-menu").classList.remove("show-sidebar")
        document.querySelector(".close-btn").classList.remove("show-close-btn")
    })
})