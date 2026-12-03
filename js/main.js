// ===== STOCKAGE DES DOSSIERS =====

// Restaurer les données avant le calcul des statistiques
try {
    const sauvegardeDossiers = localStorage.getItem("bat-expertise-dossiers");

    if (sauvegardeDossiers !== null) {
        const dossiersSauvegardes = JSON.parse(sauvegardeDossiers);

        if (Array.isArray(dossiersSauvegardes)) {
            dossiers = dossiersSauvegardes;
        }
    }
} catch (erreur) {
    console.warn("Lecture des dossiers impossible : données initiales conservées.", erreur);
}

function sauvegarderDossiers() {
    try {
        localStorage.setItem("bat-expertise-dossiers", JSON.stringify(dossiers));
    } catch (erreur) {
        console.warn("Sauvegarde des dossiers impossible.", erreur);
        alert(
            "Le changement est appliqué pour cette session, " +
            "mais la sauvegarde des dossiers a échoué."
        );
    }
}


 // ===== TABLEAU DE BORD =====

// Vérifier si nous sommes sur le tableau de bord
if (document.getElementById("total-dossiers")) {

    const total = dossiers.length;

    const enCours = dossiers.filter(function(dossier) {
        return dossier.statut === "En cours";
    }).length;

    const termines = dossiers.filter(function(dossier) {
        return dossier.statut === "Terminé";
    }).length;

    document.getElementById("total-dossiers").textContent = total;
    document.getElementById("dossiers-en-cours").textContent = enCours;
    document.getElementById("dossiers-termines").textContent = termines;
}


// ===== GESTION DES CLIENTS =====

// Récupérer le tableau HTML des clients
const listeClients = document.getElementById("liste-clients");

// Vérifier si nous sommes sur la page Clients
if (listeClients) {
    // Charger les clients sauvegardés dans le navigateur
    try {
        const sauvegarde = localStorage.getItem("bat-expertise-clients");

        if (sauvegarde !== null) {
            const clientsSauvegardes = JSON.parse(sauvegarde);

            if (Array.isArray(clientsSauvegardes)) {
                clients = clientsSauvegardes;
            }
        }
    } catch (erreur) {
        console.warn(
            "Lecture de la sauvegarde impossible : clients initiaux conservés.",
            erreur
        );
    }

        // Sauvegarder le tableau complet des clients
    function sauvegarderClients() {
        try {
            const sauvegarde = JSON.stringify(clients);
            localStorage.setItem("bat-expertise-clients", sauvegarde);
        } catch (erreur) {
            console.warn("Sauvegarde des clients impossible.", erreur);

            alert(
                "La modification est appliquée pour cette session, " +
                "mais sa sauvegarde dans le navigateur a échoué."
            );
        }
    }
        // Construire et afficher la ligne d'un client
    function afficherClient(client) {
        const ligne = document.createElement("tr");

        const valeurs = [
            client.id,
            client.nom,
            client.email,
            client.telephone
        ];

        valeurs.forEach(function(valeur) {
            const cellule = document.createElement("td");
            cellule.textContent = valeur;
            ligne.appendChild(cellule);
        });

        // Créer la cellule des actions
        const celluleActions = document.createElement("td");

        // Ouvrir le formulaire avec les valeurs du client
        const boutonModifier = document.createElement("button");
        boutonModifier.type = "button";
        boutonModifier.textContent = "Modifier";

        boutonModifier.addEventListener("click", function() {
            idClientEnModification = client.id;

            document.getElementById("nom-client").value = client.nom;
            document.getElementById("email-client").value = client.email;
            document.getElementById("telephone-client").value =
                client.telephone;

            titreFormulaireClient.textContent = "Modifier un client";
            formulaireClient.hidden = false;
            document.getElementById("nom-client").focus();
        });

        celluleActions.appendChild(boutonModifier);

        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.textContent = "Supprimer";

        // Demander confirmation avant la suppression
        boutonSupprimer.addEventListener("click", function() {
            const confirmation = confirm(
                "Supprimer le client « " + client.nom + " » ?"
            );

            if (!confirmation) {
                return;
            }

            // Conserver tous les clients sauf celui sélectionné
            clients = clients.filter(function(clientExistant) {
                return clientExistant.id !== client.id;
            });

            sauvegarderClients();
            actualiserListeClients();
        });

        celluleActions.appendChild(boutonSupprimer);
        ligne.appendChild(celluleActions);

        listeClients.appendChild(ligne);
    }

        // Récupérer le champ de recherche
    const rechercheClient =
        document.getElementById("recherche-client");

    const resultatRechercheClients =
        document.getElementById("resultat-recherche-clients");

    // Actualiser le tableau selon le nom recherché
    function actualiserListeClients() {
        const recherche = rechercheClient.value.trim().toLowerCase();

        const clientsFiltres = clients.filter(function(client) {
            return client.nom.toLowerCase().includes(recherche);
        });

        // Décrire le résultat de la recherche
        if (clients.length === 0) {
            resultatRechercheClients.textContent =
                "Aucun client enregistré. Utilisez « Ajouter un client ».";
        } else if (clientsFiltres.length === 0) {
            resultatRechercheClients.textContent =
                "Aucun client ne correspond à cette recherche.";
        } else {
            resultatRechercheClients.textContent =
                "Clients affichés : " + clientsFiltres.length +
                " / " + clients.length;
        }

        // Vider les anciennes lignes avant de reconstruire l'affichage
        listeClients.textContent = "";

        clientsFiltres.forEach(function(client) {
            afficherClient(client);
        });
    }

    // Afficher les clients au chargement
    actualiserListeClients();

        // Actualiser les résultats quand la saisie change
    rechercheClient.addEventListener("input", function() {
        actualiserListeClients();
    });

        // Récupérer le bouton et le formulaire
    const boutonAjouterClient =
        document.getElementById("bouton-ajouter-client");

    const formulaireClient =
        document.getElementById("formulaire-client");

    const titreFormulaireClient =
        document.getElementById("titre-formulaire-client");

    const boutonAnnulerClient =
        document.getElementById("annuler-client");

    // null signifie qu'aucun client n'est en cours de modification
    let idClientEnModification = null;

    // Fermer le formulaire et revenir au mode ajout
    function fermerFormulaireClient() {
        formulaireClient.reset();
        formulaireClient.hidden = true;
        idClientEnModification = null;
        titreFormulaireClient.textContent = "Nouveau client";
        boutonAjouterClient.focus();
    }

    boutonAnnulerClient.addEventListener("click", function() {
        fermerFormulaireClient();
    });

    // Afficher le formulaire au clic
    boutonAjouterClient.addEventListener("click", function() {
        idClientEnModification = null;
        formulaireClient.reset();
        titreFormulaireClient.textContent = "Nouveau client";
        formulaireClient.hidden = false;
        document.getElementById("nom-client").focus();
    });

        // Réagir à la validation du formulaire
    formulaireClient.addEventListener("submit", function(evenement) {
        // Empêcher le rechargement de la page
        evenement.preventDefault();

        // Lire les valeurs saisies
        const nom =
            document.getElementById("nom-client").value.trim();

        const email =
            document.getElementById("email-client").value.trim();

        const telephone =
            document.getElementById("telephone-client").value.trim();

        // Refuser les champs contenant uniquement des espaces
        if (nom === "" || email === "" || telephone === "") {
            alert("Merci de remplir tous les champs.");
            return;
        }

        if (idClientEnModification !== null) {
            // Retrouver le client à modifier grâce à son identifiant
            const clientAModifier = clients.find(function(client) {
                return client.id === idClientEnModification;
            });

            // Le client peut avoir été supprimé pendant l'édition
            if (!clientAModifier) {
                alert("Ce client n'existe plus.");
                fermerFormulaireClient();
                return;
            }

            clientAModifier.nom = nom;
            clientAModifier.email = email;
            clientAModifier.telephone = telephone;
        } else {
            // Préparer l'identifiant du nouveau client
            let dernierId = 0;

            clients.forEach(function(client) {
                if (client.id > dernierId) {
                    dernierId = client.id;
                }
            });

            const nouveauClient = {
                id: dernierId + 1,
                nom: nom,
                email: email,
                telephone: telephone
            };

            clients.push(nouveauClient);
        }

        // Sauvegarder l'ajout ou la modification
        sauvegarderClients();
        actualiserListeClients();
        fermerFormulaireClient();
    });

}

// ===== CONSULTATION DES DEVIS ET FACTURES =====

// Construire un tableau de documents commerciaux fictifs
function afficherDocuments(documents, corpsTableau) {
    corpsTableau.textContent = "";

    documents.forEach(function(documentCommercial) {
        const ligne = document.createElement("tr");

        const montantFormate = documentCommercial.montant.toLocaleString(
            "fr-FR",
            {
                style: "currency",
                currency: "EUR"
            }
        );

        const valeurs = [
            documentCommercial.reference,
            documentCommercial.client,
            documentCommercial.date,
            montantFormate,
            documentCommercial.statut
        ];

        valeurs.forEach(function(valeur) {
            const cellule = document.createElement("td");
            cellule.textContent = valeur;
            ligne.appendChild(cellule);
        });

        corpsTableau.appendChild(ligne);
    });
}

// Afficher les devis uniquement sur la page Devis
const listeDevis = document.getElementById("liste-devis");

if (listeDevis) {
    afficherDocuments(devis, listeDevis);
}

// Afficher les factures uniquement sur la page Factures
const listeFactures = document.getElementById("liste-factures");

if (listeFactures) {
    afficherDocuments(factures, listeFactures);
}


// ===== SUIVI DES DOSSIERS =====

const listeDossiers = document.getElementById("liste-dossiers");

if (listeDossiers) {
    function afficherDossier(dossier) {
        const ligne = document.createElement("tr");
        const valeurs = [dossier.reference, dossier.client, dossier.typeExpertise];

        valeurs.forEach(function(valeur) {
            const cellule = document.createElement("td");
            cellule.textContent = valeur;
            ligne.appendChild(cellule);
        });

        const celluleStatut = document.createElement("td");
        const selectStatut = document.createElement("select");
        selectStatut.setAttribute("aria-label", "Statut du dossier " + dossier.reference);

        const statuts = ["En attente", "En cours", "Terminé"];
        statuts.forEach(function(statut) {
            const option = document.createElement("option");
            option.value = statut;
            option.textContent = statut;
            selectStatut.appendChild(option);
        });

        selectStatut.value = dossier.statut;
        selectStatut.addEventListener("change", function() {
            dossier.statut = selectStatut.value;
            sauvegarderDossiers();
        });

        celluleStatut.appendChild(selectStatut);
        ligne.appendChild(celluleStatut);
        listeDossiers.appendChild(ligne);
    }

    dossiers.forEach(function(dossier) {
        afficherDossier(dossier);
    });

    const boutonNouveauDossier = document.getElementById("bouton-nouveau-dossier");
    const formulaireDossier = document.getElementById("formulaire-dossier");
    const boutonAnnulerDossier = document.getElementById("annuler-dossier");
    const champClientDossier = document.getElementById("client-dossier");
    const champTypeDossier = document.getElementById("type-dossier");

    function fermerFormulaireDossier() {
        formulaireDossier.reset();
        formulaireDossier.hidden = true;
        boutonNouveauDossier.focus();
    }

    boutonNouveauDossier.addEventListener("click", function() {
        formulaireDossier.reset();
        formulaireDossier.hidden = false;
        champClientDossier.focus();
    });

    boutonAnnulerDossier.addEventListener("click", function() {
        fermerFormulaireDossier();
    });

    formulaireDossier.addEventListener("submit", function(evenement) {
        evenement.preventDefault();

        const nomClient = champClientDossier.value.trim();
        const typeExpertise = champTypeDossier.value.trim();

        if (nomClient === "" || typeExpertise === "") {
            alert("Merci de remplir tous les champs.");
            return;
        }

        // Trouver le plus grand numéro pour éviter une référence en double
        let dernierNumero = 0;
        dossiers.forEach(function(dossier) {
            const numero = Number(dossier.reference.replace("EXP-", ""));
            if (numero > dernierNumero) {
                dernierNumero = numero;
            }
        });

        const reference = "EXP-" + String(dernierNumero + 1).padStart(3, "0");
        const nouveauDossier = {
            reference: reference,
            client: nomClient,
            typeExpertise: typeExpertise,
            statut: "En attente"
        };

        dossiers.push(nouveauDossier);
        sauvegarderDossiers();
        afficherDossier(nouveauDossier);
        fermerFormulaireDossier();
    });
}

// Utiliser les mêmes données pour l'aperçu du tableau de bord
const apercuDossiers = document.getElementById("apercu-dossiers");

if (apercuDossiers) {
    dossiers.forEach(function(dossier) {
        const ligne = document.createElement("tr");
        const valeurs = [dossier.reference, dossier.client, dossier.statut];

        valeurs.forEach(function(valeur) {
            const cellule = document.createElement("td");
            cellule.textContent = valeur;
            ligne.appendChild(cellule);
        });

        apercuDossiers.appendChild(ligne);
    });
}


// ===== INVENTAIRE DU MATÉRIEL =====

const listeMateriel = document.getElementById("liste-materiel");

if (listeMateriel) {
    // Stocker l'inventaire et son historique ensemble
    let mouvements = [];
    try {
        const sauvegarde = localStorage.getItem("bat-expertise-materiel");
        if (sauvegarde !== null) {
            const donnees = JSON.parse(sauvegarde);
            if (donnees && Array.isArray(donnees.materiel) && Array.isArray(donnees.mouvements)) {
                materiel = donnees.materiel;
                mouvements = donnees.mouvements;
            }
        }
    } catch (erreur) {
        console.warn("Lecture du matériel impossible : inventaire initial conservé.", erreur);
    }

    const rechercheMateriel = document.getElementById("recherche-materiel");
    const resultatRechercheMateriel = document.getElementById("resultat-recherche-materiel");

    function afficherMateriel() {
        const recherche = rechercheMateriel.value.trim().toLowerCase();
        const materielFiltre = materiel.filter(function(equipement) {
            return equipement.nom.toLowerCase().includes(recherche);
        });

        listeMateriel.textContent = "";
        if (materiel.length === 0) {
            resultatRechercheMateriel.textContent = "Aucun matériel enregistré.";
        } else if (materielFiltre.length === 0) {
            resultatRechercheMateriel.textContent = "Aucun matériel ne correspond à cette recherche.";
        } else {
            // Compter les références, pas la somme des quantités
            resultatRechercheMateriel.textContent =
                "Références affichées : " + materielFiltre.length + " / " + materiel.length;
        }

        materielFiltre.forEach(function(equipement) {
            const ligne = document.createElement("tr");
            const valeurs = [
                equipement.reference,
                equipement.nom,
                equipement.quantite,
                equipement.statut,
                equipement.emplacement
            ];

            valeurs.forEach(function(valeur) {
                const cellule = document.createElement("td");
                cellule.textContent = valeur;
                ligne.appendChild(cellule);
            });

            listeMateriel.appendChild(ligne);
        });
    }

    rechercheMateriel.addEventListener("input", function() {
        afficherMateriel();
    });

    const formulaireMouvement = document.getElementById("formulaire-mouvement");
    const boutonNouveauMouvement = document.getElementById("nouveau-mouvement");
    const choixMateriel = document.getElementById("materiel-mouvement");
    const choixMouvement = document.getElementById("type-mouvement");
    const champChantier = document.getElementById("chantier-mouvement");
    const destinationMouvement = document.getElementById("destination-mouvement");
    const listeMouvements = document.getElementById("liste-mouvements");
    const messageMouvements = document.getElementById("message-mouvements");

    materiel.forEach(function(equipement) {
        const option = document.createElement("option");
        option.value = equipement.reference;
        option.textContent = equipement.reference + " — " + equipement.nom +
            " (quantité : " + equipement.quantite + ")";
        choixMateriel.appendChild(option);
    });

    function afficherHistoriqueMouvements() {
        listeMouvements.textContent = "";
        messageMouvements.textContent = mouvements.length === 0
            ? "Aucun mouvement enregistré dans cette application."
            : "Mouvements enregistrés : " + mouvements.length;

        mouvements.forEach(function(mouvement) {
            const ligne = document.createElement("tr");
            const valeurs = [
                new Date(mouvement.date).toLocaleString("fr-FR"),
                mouvement.reference, mouvement.nom, mouvement.type,
                mouvement.quantite, mouvement.depart, mouvement.destination
            ];
            valeurs.forEach(function(valeur) {
                const cellule = document.createElement("td");
                cellule.textContent = valeur;
                ligne.appendChild(cellule);
            });
            listeMouvements.appendChild(ligne);
        });
    }

    function adapterDestinationMouvement() {
        const sortie = choixMouvement.value === "Sortie";
        destinationMouvement.hidden = !sortie;
        champChantier.required = sortie;
    }

    function fermerFormulaireMouvement() {
        formulaireMouvement.reset();
        adapterDestinationMouvement();
        formulaireMouvement.hidden = true;
        boutonNouveauMouvement.focus();
    }

    boutonNouveauMouvement.addEventListener("click", function() {
        formulaireMouvement.reset();
        adapterDestinationMouvement();
        formulaireMouvement.hidden = false;
        choixMateriel.focus();
    });

    document.getElementById("annuler-mouvement").addEventListener("click", function() {
        fermerFormulaireMouvement();
    });
    choixMouvement.addEventListener("change", adapterDestinationMouvement);

    formulaireMouvement.addEventListener("submit", function(evenement) {
        evenement.preventDefault();
        const equipement = materiel.find(function(element) {
            return element.reference === choixMateriel.value;
        });
        const type = choixMouvement.value;
        if (!equipement || (type !== "Sortie" && type !== "Retour")) {
            alert("Sélectionnez un matériel et un mouvement valides.");
            return;
        }
        if (type === "Sortie" && equipement.statut !== "Disponible") {
            alert("Ce matériel est déjà sorti. Enregistrez son retour avant une nouvelle sortie.");
            return;
        }
        if (type === "Retour" && equipement.statut !== "Sorti") {
            alert("Ce matériel est déjà disponible à l'atelier.");
            return;
        }

        const destination = type === "Retour" ? "Atelier" : champChantier.value.trim();
        if (destination === "") {
            alert("Indiquez le nom du chantier fictif.");
            return;
        }

        // Conserver l'état précédent si l'enregistrement échoue
        const ancienStatut = equipement.statut;
        const ancienEmplacement = equipement.emplacement;
        mouvements.push({
            date: new Date().toISOString(),
            reference: equipement.reference,
            nom: equipement.nom,
            type: type,
            quantite: equipement.quantite,
            depart: ancienEmplacement,
            destination: destination
        });
        equipement.statut = type === "Sortie" ? "Sorti" : "Disponible";
        equipement.emplacement = destination;

        try {
            localStorage.setItem("bat-expertise-materiel", JSON.stringify({
                materiel: materiel,
                mouvements: mouvements
            }));
        } catch (erreur) {
            mouvements.pop();
            equipement.statut = ancienStatut;
            equipement.emplacement = ancienEmplacement;
            console.warn("Enregistrement du mouvement impossible.", erreur);
            alert("Le mouvement n'a pas été enregistré. Réessayez après avoir vérifié le stockage du navigateur.");
            return;
        }

        afficherMateriel();
        afficherHistoriqueMouvements();
        fermerFormulaireMouvement();
    });

    afficherMateriel();
    afficherHistoriqueMouvements();
}
