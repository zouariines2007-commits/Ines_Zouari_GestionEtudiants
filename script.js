
/* --------------------------------
   Partie 1 - Tableau des étudiants
--------------------------------- */

// Tableau vide pour stocker les étudiants
let etudiants = [];

// Index de l'étudiant en cours de modification
let indexModification = null;


/* --------------------------------
   Partie 2 - Sélection des éléments DOM
--------------------------------- */

// Références des champs du formulaire
const inputNom = document.getElementById("nom");
const inputPrenom = document.getElementById("prenom");
const inputEmail = document.getElementById("email");
const inputFiliere = document.getElementById("filiere");

// Références des autres éléments
const btnAjouter = document.getElementById("btnAjouter");
const btnAnnuler = document.getElementById("btnAnnuler");
const zoneMessage = document.getElementById("message");

const listeEtudiants = document.getElementById("listeEtudiants");
const inputRecherche = document.getElementById("recherche");
const filtreFiliere = document.getElementById("filtreFiliere");
const triEtudiants = document.getElementById("triEtudiants");

const nbEtudiants = document.getElementById("nbEtudiants");
const aucunEtudiant = document.getElementById("aucunEtudiant");


/* --------------------------------
   Partie 3 - Affichage des messages
--------------------------------- */

function afficherMessage(texte, type) {
    zoneMessage.textContent = texte;
    zoneMessage.className = type;
}


/* --------------------------------
   Partie 4 - Validation du formulaire
--------------------------------- */

function validerFormulaire() {

    const nom = inputNom.value.trim();
    const prenom = inputPrenom.value.trim();
    const email = inputEmail.value.trim();
    const filiere = inputFiliere.value.trim();

    // Vérifier les champs obligatoires
    if (nom === "" || prenom === "" ||
        email === "" || filiere === "") {

        afficherMessage("Tous les champs sont obligatoires.", "erreur");
        return null;
    }

    // Vérifier le format de l'email
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatEmail.test(email)) {
        afficherMessage("Adresse email invalide.", "erreur");
        return null;
    }

    // Retourner les données validées
    return {
        nom: nom,
        prenom: prenom,
        email: email,
        filiere: filiere
    };
}


/* --------------------------------
   Partie 5 - Sauvegarder les étudiants
--------------------------------- */

function sauvegarderEtudiants() {

    localStorage.setItem(
        "etudiants",
        JSON.stringify(etudiants)
    );
}


/* --------------------------------
   Partie 6 - Charger les étudiants
--------------------------------- */

function chargerEtudiants() {

    const donnees = localStorage.getItem("etudiants");

    if (donnees !== null) {

        try {
            etudiants = JSON.parse(donnees);

            if (!Array.isArray(etudiants)) {
                etudiants = [];
            }

        } catch (erreur) {
            etudiants = [];
        }
    }
}


/* --------------------------------
   Partie 7 - Vider le formulaire
--------------------------------- */

function viderFormulaire() {

    inputNom.value = "";
    inputPrenom.value = "";
    inputEmail.value = "";
    inputFiliere.value = "";

    indexModification = null;

    btnAjouter.textContent = "Ajouter";
    btnAnnuler.hidden = true;
}


/* --------------------------------
   Partie 8 - Ajouter un étudiant
--------------------------------- */

function ajouterEtudiant() {

    const nouvelEtudiant = validerFormulaire();

    if (nouvelEtudiant === null) {
        return;
    }

    etudiants.push(nouvelEtudiant);

    sauvegarderEtudiants();
    viderFormulaire();
    actualiserFiltres();
    rendreTableau();

    afficherMessage(
        "Étudiant ajouté avec succès.",
        "succes"
    );
}


/* --------------------------------
   Partie 9 - Modifier un étudiant
--------------------------------- */

function modifierEtudiant(index) {

    // Récupérer les informations de l'étudiant
    inputNom.value = etudiants[index].nom;
    inputPrenom.value = etudiants[index].prenom;
    inputEmail.value = etudiants[index].email;
    inputFiliere.value = etudiants[index].filiere;

    // Enregistrer son index
    indexModification = index;

    btnAjouter.textContent = "Enregistrer";
    btnAnnuler.hidden = false;

    afficherMessage(
        "Modifiez les informations puis cliquez sur Enregistrer.",
        "succes"
    );
}


/* --------------------------------
   Partie 10 - Enregistrer la modification
--------------------------------- */

function enregistrerModification() {

    const etudiantModifie = validerFormulaire();

    if (etudiantModifie === null) {
        return;
    }

    etudiants[indexModification] = etudiantModifie;

    sauvegarderEtudiants();
    viderFormulaire();
    actualiserFiltres();
    rendreTableau();

    afficherMessage(
        "Étudiant modifié avec succès.",
        "succes"
    );
}


/* --------------------------------
   Partie 11 - Supprimer un étudiant
--------------------------------- */

function supprimerEtudiant(index) {

    const confirme = confirm(
        "Voulez-vous vraiment supprimer cet étudiant ?"
    );

    if (!confirme) {
        return;
    }

    etudiants.splice(index, 1);

    // Ajuster l'index si un autre étudiant est en modification
    if (indexModification === index) {
        viderFormulaire();

    } else if (indexModification !== null &&
               index < indexModification) {

        indexModification--;
    }

    sauvegarderEtudiants();
    actualiserFiltres();
    rendreTableau();

    afficherMessage(
        "Étudiant supprimé avec succès.",
        "succes"
    );
}


/* --------------------------------
   Partie 12 - Créer une ligne du tableau
--------------------------------- */

function creerLigneEtudiant(etudiant, index) {

    // Créer une nouvelle ligne
    const tr = document.createElement("tr");

    // Créer les cellules
    const tdNom = document.createElement("td");
    tdNom.textContent = etudiant.nom;

    const tdPrenom = document.createElement("td");
    tdPrenom.textContent = etudiant.prenom;

    const tdEmail = document.createElement("td");
    tdEmail.textContent = etudiant.email;

    const tdFiliere = document.createElement("td");
    tdFiliere.textContent = etudiant.filiere;

    const tdActions = document.createElement("td");

    // Bouton Modifier
    const btnModifier = document.createElement("button");

    btnModifier.type = "button";
    btnModifier.className = "btnModifier";
    btnModifier.textContent = "Modifier";

    btnModifier.addEventListener("click", function () {
        modifierEtudiant(index);
    });

    // Bouton Supprimer
    const btnSupprimer = document.createElement("button");

    btnSupprimer.type = "button";
    btnSupprimer.className = "btnSupprimer";
    btnSupprimer.textContent = "Supprimer";

    btnSupprimer.addEventListener("click", function () {
        supprimerEtudiant(index);
    });

    // Ajouter les boutons à la cellule
    tdActions.appendChild(btnModifier);
    tdActions.appendChild(btnSupprimer);

    // Ajouter les cellules à la ligne
    tr.appendChild(tdNom);
    tr.appendChild(tdPrenom);
    tr.appendChild(tdEmail);
    tr.appendChild(tdFiliere);
    tr.appendChild(tdActions);

    return tr;
}


/* --------------------------------
   Partie 13 - Actualiser les filtres
--------------------------------- */

function actualiserFiltres() {

    const ancienneValeur = filtreFiliere.value;

    // Récupérer les filières sans répétition
    const filieres = [];

    etudiants.forEach(function (etudiant) {

        if (!filieres.includes(etudiant.filiere)) {
            filieres.push(etudiant.filiere);
        }
    });

    // Trier les filières par ordre alphabétique
    filieres.sort(function (a, b) {
        return a.localeCompare(b);
    });

    // Vider la liste des options
    filtreFiliere.innerHTML = "";

    // Ajouter l'option Toutes les filières
    const optionTous = document.createElement("option");

    optionTous.value = "tous";
    optionTous.textContent = "Toutes les filières";

    filtreFiliere.appendChild(optionTous);

    // Ajouter chaque filière
    filieres.forEach(function (filiere) {

        const option = document.createElement("option");

        option.value = filiere;
        option.textContent = filiere;

        filtreFiliere.appendChild(option);
    });

    // Garder l'ancien filtre s'il existe encore
    if (filieres.includes(ancienneValeur)) {
        filtreFiliere.value = ancienneValeur;
    } else {
        filtreFiliere.value = "tous";
    }
}


/* --------------------------------
   Partie 14 - Afficher le tableau
--------------------------------- */

function rendreTableau() {

    // Vider le tableau
    listeEtudiants.innerHTML = "";

    // Récupérer la recherche et le filtre
    const recherche = inputRecherche.value.trim().toLowerCase();
    const filiereChoisie = filtreFiliere.value;
    const typeTri = triEtudiants.value;

    // Conserver l'index original de chaque étudiant
    let resultats = etudiants.map(function (etudiant, index) {

        return {
            etudiant: etudiant,
            index: index
        };
    });

    // Filtrer par filière
    if (filiereChoisie !== "tous") {

        resultats = resultats.filter(function (element) {
            return element.etudiant.filiere === filiereChoisie;
        });
    }

    // Rechercher un étudiant
    resultats = resultats.filter(function (element) {

        const etudiant = element.etudiant;

        const texte = (
            etudiant.nom + " " +
            etudiant.prenom + " " +
            etudiant.email + " " +
            etudiant.filiere
        ).toLowerCase();

        return texte.includes(recherche);
    });

    // Trier les résultats
    resultats.sort(function (a, b) {

        if (typeTri === "nomAsc") {
            return a.etudiant.nom.localeCompare(b.etudiant.nom);
        }

        if (typeTri === "nomDesc") {
            return b.etudiant.nom.localeCompare(a.etudiant.nom);
        }

        if (typeTri === "prenomAsc") {
            return a.etudiant.prenom.localeCompare(b.etudiant.prenom);
        }

        return 0;
    });

    // Créer et afficher les lignes
    resultats.forEach(function (element) {

        const ligne = creerLigneEtudiant(
            element.etudiant,
            element.index
        );

        listeEtudiants.appendChild(ligne);
    });

    // Actualiser le nombre total
    nbEtudiants.textContent = etudiants.length;

    // Afficher un message si aucun résultat
    if (resultats.length === 0) {
        aucunEtudiant.style.display = "block";
    } else {
        aucunEtudiant.style.display = "none";
    }
}


/* --------------------------------
   Partie 15 - Événement du bouton Ajouter
--------------------------------- */

btnAjouter.addEventListener("click", function () {

    if (indexModification === null) {

        ajouterEtudiant();

    } else {

        enregistrerModification();
    }
});


/* --------------------------------
   Partie 16 - Événement du bouton Annuler
--------------------------------- */

btnAnnuler.addEventListener("click", function () {

    viderFormulaire();

    afficherMessage(
        "Modification annulée.",
        "succes"
    );
});


/* --------------------------------
   Partie 17 - Événements de recherche et de tri
--------------------------------- */

inputRecherche.addEventListener("input", function () {
    rendreTableau();
});

filtreFiliere.addEventListener("change", function () {
    rendreTableau();
});

triEtudiants.addEventListener("change", function () {
    rendreTableau();
});


/* --------------------------------
   Partie 18 - Initialisation
--------------------------------- */

// Charger les étudiants sauvegardés
chargerEtudiants();

// Préparer les filtres
actualiserFiltres();

// Afficher le tableau
rendreTableau();
