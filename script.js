const photo = document.querySelector(".apropos img");

photo.addEventListener("mouseover", function () {
    photo.style.transform = "scale(1.1)";
    photo.style.transition = "transform 0.3s ease";
});

photo.addEventListener("mouseout", function () {
    photo.style.transform = "scale(1)";
});


const form = document.querySelector(".contact-form");

const prenomInput = document.getElementById("prenom");
const nomInput = document.getElementById("nom");

const message = document.createElement("p");
form.appendChild(message);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const prenom = prenomInput.value.trim();
    const nom = nomInput.value.trim();

    if (prenom === "" || nom === "") {
        message.textContent = "Veuillez remplir les champs prénom et nom.";
        message.style.color = "red";
    } else {
        message.textContent = "Message envoyé avec succès !!!";
        message.style.color = "green";
        form.reset();
    }
});
