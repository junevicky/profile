// Welcome Message
let username = localStorage.getItem("username");

if (username === null) {
    username = prompt("What is your name?");
    localStorage.setItem("username", username);
}

alert("Welcome, " + username + "!");


// Scroll to Top Button
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 100) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

};

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});