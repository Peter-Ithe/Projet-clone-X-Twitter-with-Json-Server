const users_API_URL = "http://localhost:3000/users";
const tweets_API_URL = "http://localhost:3000/tweets";

// Champs du formulaire d'inscription
const regUsermail = document.getElementById("regUsermail");
const regUsername = document.getElementById("regUsername");
const regPassword = document.getElementById("regPassword");
const imageFiles = document.getElementById("fileInput");
const regPasswordConfirm = document.getElementById("regPasswordConfirm");

//Champs du formulaire de connexion
const loginUsermail = document.getElementById("loginUsermail");
const loginUserPassword = document.getElementById("loginUserPassword");


// Bouton : ouvrir le formulaire d'inscription
document.getElementById("btn-signup")
    .addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("signup-step").style.display = "flex";
    });

// Bouton : ouvrir le formulaire de connexion
document.getElementById("btn-login")
    .addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("login-first-step").style.display = "flex";
    });

// Bouton : fermer le formulaire d'inscription
document.querySelector("#signup-step > .signup-form > .btn-close")
    .addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("signup-step").style.display = "none";
    });

// Étape 1 : Vérifie si l'email existe déjà
document.getElementById("btn-next-signStep")
    .addEventListener("click", async (e) => {
        e.preventDefault();
        const usermail = regUsermail.value;

        if (regUsermail.checkValidity()) {
            const res = await fetch(`${users_API_URL}?email=${usermail}`);
            const existingUsers = await res.json();

            if (existingUsers.length > 0) {
                console.log("L'email existe déjà");
                alert("Cet email est déjà utilisé.");
                return;
            }

            // Affiche la deuxième étape
            document.getElementById("signup-step").style.display = "none";
            document.getElementById("signup-second-step").style.display = "flex";
        }
    });

// Fonction pour enregistrer l'utilisateur
async function registerUser(username, email, password, userImage) {
    const response = await fetch(users_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, userImage })
    });

    if (!response.ok) {
        throw new Error(`Erreur ${response.status} : ${response.statusText}`);
    }

    const data = await response.json();
    return data;
}

// Étape finale : créer le compte
document.getElementById("btn-addAccount")
    .addEventListener("click", async (e) => {
        e.preventDefault();

        const username = regUsername.value;
        const usermail = regUsermail.value;
        const password = regPassword.value;
        const confirmPassword = regPasswordConfirm.value;
        const file = imageFiles.files[0];

        function toBase64(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result); // string base64
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }
        let userImage = "";
        if (file) {
            userImage = await toBase64(file); // ✅ conversion base64
        }

        if (password !== confirmPassword) {
            alert("Les mots de passe ne correspondent pas.");
            return;
        }

        try {
            await registerUser(username, usermail, password, userImage);
            // Tu peux ici cacher le formulaire ou rediriger
            document.getElementById("signup-second-step").style.display = "none";

            alert("Vous etes inscrit !")
        } catch (error) {
            console.error("Erreur d'inscription :", error.message);
        }
    });

// Étape 1 : Vérifie si l'email existe déjà
document.getElementById("btn-login-nextStep")
    .addEventListener("click", async (e) => {
        e.preventDefault();
        const usermail = loginUsermail.value;
        try {
            const res = await fetch(`${users_API_URL}?email=${usermail}`);
            const existingUsers = await res.json();
            console.log(existingUsers)
            if (existingUsers.length > 0) {
                // Email trouvé → on passe à l'étape 2
                document.getElementById("login-first-step").style.display = "none";
                document.getElementById("login-second-step").style.display = "flex";
            } else {
                // Email non trouvé
                alert("Cet email n'existe pas.");
            }

        } catch (error) {
            console.error("Erreur lors de la vérification de l'email :", error);
            alert("Une erreur est survenue.");
        }
    })

const btn_gallery = document.getElementById("btn_gallery");

btn_gallery.addEventListener("click", () => {
    imageFiles.click();
})

// Gestion de la connexion
document.getElementById("btn-connectedAccount")
    .addEventListener("click", async (e) => {
        e.preventDefault();

        const usermail = loginUsermail.value;
        const password = loginUserPassword.value;

        try {
            const res = await fetch(`${users_API_URL}?usermail=${usermail}&password=${password}`);
            const users = await res.json();

            if (users.length > 0) {
                const user = users[0];

                // Enregistrement dans le localStorage
                localStorage.setItem("currentUser", JSON.stringify(user));
                // Rediriger vers home.html
                window.location.href = "../src/home.html";
            } else {
                alert("Email ou mot de passe incorrect.");
            }
        } catch (error) {
            console.error("Erreur de connexion :", error.message);
        }
    });
