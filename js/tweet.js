//Gestion des boutons de navigation
const btnHome = document.getElementById("btnHome");
const btnProfil = document.getElementById("btnProfil");
const showHome = document.getElementById("home");
const showProfil = document.getElementById("profil");

btnHome.addEventListener("click", (e) => {
    e.preventDefault();
    showHome.style.display = "block";
    showProfil.style.display = "none";
});

btnProfil.addEventListener("click", (e) => {
    e.preventDefault();
    showHome.style.display = "none";
    showProfil.style.display = "block";
});

//Bouton de déconnexion
const btnLogout = document.getElementById("btnLogout");

btnLogout.addEventListener("click", (e) => {
    e.preventDefault();

    // Supprimer l'utilisateur du localStorage
    localStorage.removeItem("currentUser");

    // Rediriger vers la page de connexion
    window.location.href = "../src/index.html";
});

// Récupération du user connecté
const currentUser = JSON.parse(localStorage
    .getItem("currentUser"));


if (!currentUser) {
    window.location.href = "../src/index.html";
} else {
    const ui_username = document.getElementsByClassName("userName")
    const ui_usermail = document.getElementsByClassName("userMail")
    const ui_userpicture = document.getElementsByClassName("img-profile")
    for (let i = 0; i < ui_username.length; i++) {
        ui_username[i].textContent = currentUser.username;
    }
    for (let i = 0; i < ui_usermail.length; i++) {
        ui_usermail[i].textContent = currentUser.email;
    }
    for (let i = 0; i < ui_userpicture.length; i++) {
        ui_userpicture[i].src = currentUser.userImage;
    }
}

const users_API_URL = "http://localhost:3000/users";
const tweets_API_URL = "http://localhost:3000/tweets";

//Fonction pour récupérer tous les tweets de l'utilisateur connecté
async function chargerUserTweets() {
    const res = await fetch(`${tweets_API_URL}?userId=${currentUser.id}&_sort=createdAt&_order=desc`);
    const tweets = await res.json();


    const tweetList = document.getElementById("userTweet-container");
    tweetList.innerHTML = "";

    tweets.reverse().forEach(tweet => {
        const tweet_boite = document.createElement("div");
        const img_profile = document.createElement("img");
        const tweet_content = document.createElement("div")
        const userName = document.createElement("span");
        const tweet_text_content = document.createElement("p");
        const tweet_image = document.createElement("img");
        const likes_Container = document.createElement("div");
        const likes_images = document.createElement("img");
        const cptLikes = document.createElement("span");
        //Lier les différentes classes à leurs éléments html respectifs
        tweet_boite.className = "tweet";
        img_profile.className = "img-profile";
        img_profile.alt = "Photo de profil";
        tweet_content.className = "tweet-content";
        userName.className = "userName";
        tweet_text_content.className = "tweet-text-content";
        tweet_image.className = "tweet-image";
        tweet_image.alt = "Image du tweet";
        likes_Container.className = "likes-container";
        likes_images.className = "likes_images";
        likes_images.alt = "Icone du like";
        cptLikes.className = "cpt-Likes";
        likes_images.src = "../images/like_logo.png"
        //Attacher chaque éléments à son parent dans le DOM
        tweetList.appendChild(tweet_boite);
        tweet_boite.appendChild(img_profile);
        tweet_boite.appendChild(tweet_content);
        tweet_content.appendChild(userName);
        tweet_content.appendChild(tweet_text_content);
        if (tweet.media) tweet_content.appendChild(tweet_image);
        tweet_content.appendChild(likes_Container);
        likes_Container.appendChild(likes_images);
        likes_Container.appendChild(cptLikes);
        // Données du tweet
        userName.textContent = currentUser.username;
        tweet_text_content.textContent = tweet.content;
        img_profile.src = currentUser.userImage;
        tweet_image.src = tweet.media;
        cptLikes.textContent = tweet.likes || "0";
    });
}
async function chargerAllTweets() {

    // Récupérer tous les utilisateurs
    const resUsers = await fetch(users_API_URL);
    const users = await resUsers.json();

    // Récupérer tous les tweets, du plus récent au plus ancien
    const resTweets = await fetch(`${tweets_API_URL}?_sort=createdAt&_order=desc`);
    const tweets = await resTweets.json();


    const tweetList = document.getElementById("tweet-container");
    tweetList.innerHTML = "";

    tweets.reverse().forEach(tweet => {

        // Pour chaque tweet
        const user = users.find(u => u.id === tweet.userId);
        if (!user) return; // si l'utilisateur n'existe plus

        const tweet_boite = document.createElement("div");
        const img_profile = document.createElement("img");
        const tweet_content = document.createElement("div")
        const userName = document.createElement("span");
        const tweet_text_content = document.createElement("p");
        const tweet_image = document.createElement("img");
        const likes_Container = document.createElement("div");
        const likes_images = document.createElement("img");
        const cptLikes = document.createElement("span");
        //Lier les différentes classes à leurs éléments html respectifs
        tweet_boite.className = "tweet";
        img_profile.className = "img-profile";
        img_profile.alt = "Photo de profil";
        tweet_content.className = "tweet-content";
        userName.className = "userName";
        tweet_text_content.className = "tweet-text-content";
        tweet_image.className = "tweet-image";
        tweet_image.alt = "Image du tweet";
        likes_Container.className = "likes-container";
        likes_images.className = "likes_images";
        likes_images.alt = "Icone du like";
        cptLikes.className = "cpt-Likes";
        likes_images.src = "../images/like_logo.png"
        //Attacher chaque éléments à son parent dans le DOM
        tweetList.appendChild(tweet_boite);
        tweet_boite.appendChild(img_profile);
        tweet_boite.appendChild(tweet_content);
        tweet_content.appendChild(userName);
        tweet_content.appendChild(tweet_text_content);
        if (tweet.media) tweet_content.appendChild(tweet_image);
        tweet_content.appendChild(likes_Container);
        likes_Container.appendChild(likes_images);
        likes_Container.appendChild(cptLikes);
        // Données du tweet
        userName.textContent = user.username;
        tweet_text_content.textContent = tweet.content;
        img_profile.src = user.userImage;
        tweet_image.src = tweet.media;
        cptLikes.textContent = tweet.likes || "0";
    });
}

const send_tweet = document.getElementById("send-tweet");
const imageFiles = document.getElementById("fileInput");
const btn_gallery = document.getElementById("btn_gallery");

btn_gallery.addEventListener("click", () => {
    imageFiles.click();
});

send_tweet.addEventListener("click", async (e) => {
    e.preventDefault();

    const tweet_content = document.getElementById("input-tweet-content").value.trim();
    const file = imageFiles.files[0];

    // Bloquer si pas de texte ET pas d'image
    if (tweet_content === "" && !file) {
        alert("Veuillez écrire un tweet ou ajouter une image.");
        return;
    }

    function toBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result); // string base64
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    let tweetImage = "";
    if (file) {
        tweetImage = await toBase64(file); // ✅ conversion base64
    }

    //Création de l'object qui contiendra le corps de notre tweet
    const tweet = {
        userId: currentUser.id,
        content: tweet_content,
        media: tweetImage,
        profilePicture: currentUser.profilePicture,
        likes: 0,
        createdAt: new Date().toISOString()
    };

    //Fetch du tweet dans la base des données
    await fetch(tweets_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tweet)
    });

    tweet_content.value = "";
    imageFiles.value = "";
    chargerAllTweets();
});

chargerUserTweets();
chargerAllTweets();
