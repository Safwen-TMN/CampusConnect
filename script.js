const evenements = document.querySelectorAll(".evenement");

let inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];

evenements.forEach(function (evenement) {
    const titre = evenement.querySelector("h3").textContent;

    const bouton = document.createElement("button");
    const message = document.createElement("p");
    message.className = "message";

    evenement.appendChild(bouton);
    evenement.appendChild(message);

    function afficher() {
        if (inscriptions.includes(titre)) {
            bouton.textContent = "Annuler mon inscription";
            message.textContent = "Tu es inscrit à cet événement.";
        } else {
            bouton.textContent = "S'inscrire";
            message.textContent = "";
        }
    }

    bouton.addEventListener("click", function () {
        if (inscriptions.includes(titre)) {
            inscriptions = inscriptions.filter(function (e) {
                return e !== titre;
            });
        } else {
            inscriptions.push(titre);
        }
        localStorage.setItem("inscriptions", JSON.stringify(inscriptions));
        afficher();
    });

    afficher();
});