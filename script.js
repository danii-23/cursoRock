const button = document.getElementById("themeButton")
const body = document.body

body.classList.add("light")

button.addEventListener("click", () => {

if(body.classList.contains("light")){

body.classList.remove("light")
body.classList.add("dark")
button.innerHTML = '<i class="fa-solid fa-moon"></i>'

}else{

body.classList.remove("dark")
body.classList.add("light")
button.innerHTML = '<i class="fa-solid fa-sun"></i>'

}

})