const navButton = document.getElementById("ham-btn");
const navBar = document.getElementById("nav-bar");

navButton.addEventListener("click", () =>{
    navButton.classList.toggle('open');
    navBar.classList.toggle('open');
});

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
