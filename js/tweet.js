// Récupération du user connecté
const currentUser = JSON.parse(localStorage
    .getItem("currentUser"));


if (!currentUser) {
    window.location.href = "../src/index.html";
} else {
    const ui_username = document.getElementsByClassName("userName")
    const ui_usermail = document.getElementsByClassName("userMail")
    for (let i = 0; i < ui_username.length; i++) {
        ui_username[i].textContent = currentUser.username;
    }
    for (let i = 0; i < ui_usermail.length; i++) {
        ui_usermail[i].textContent = currentUser.email;
    }
}

const users_API_URL = "http://localhost:3000/users";
const tweets_API_URL = "http://localhost:3000/tweets";

