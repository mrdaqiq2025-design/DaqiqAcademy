const menuBtn = document.getElementById("menuBtn")
const navLinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active")

})

function scrollAdmissions(){

document.getElementById("admissions").scrollIntoView({
behavior:"smooth"
})

}

const form = document.getElementById("form")

form.addEventListener("submit",(e)=>{

e.preventDefault()

alert("Thank you! Your inquiry has been received.")

form.reset()

})