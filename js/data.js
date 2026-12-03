
let dossiers = [
    {"reference": "EXP-001", "client": "Jean Martin", "typeExpertise": "Expertise bâtiment", "statut": "En cours"},
    {"reference": "EXP-002", "client": "Sophie Bernard", "typeExpertise": "Diagnostic humidité", "statut": "Terminé"},
    {"reference": "EXP-003", "client": "Karim Dupont", "typeExpertise": "Expertise toiture", "statut": "En attente"},
    {"reference": "EXP-004", "client": "Marie Laurent", "typeExpertise": "Expertise fissures", "statut": "En cours"},
    {"reference": "EXP-005", "client": "Paul Robert", "typeExpertise": "Diagnostic bâtiment", "statut": "Terminé"},
    {"reference": "EXP-006", "client": "Nadia Morel", "typeExpertise": "Expertise structure", "statut": "En cours"}
];


 // Liste des clients fictifs
let clients = [
    { id: 1, nom: "Jean Martin", email: "jean.martin@example.com", telephone: "0600000001" },
    { id: 2, nom: "Sophie Bernard", email: "sophie.bernard@example.com", telephone: "0600000002" },
    { id: 3, nom: "Karim Dupont", email: "karim.dupont@example.com", telephone: "0600000003" },
    { id: 4, nom: "Marie Laurent", email: "marie.laurent@example.com", telephone: "0600000004" },
    { id: 5, nom: "Paul Robert", email: "paul.robert@example.com", telephone: "0600000005" },
    { id: 6, nom: "Nadia Morel", email: "nadia.morel@example.com", telephone: "0600000006" }
];

// Devis fictifs
const devis = [
    {
        reference: "DEV-001",
        client: "Jean Martin",
        date: "02/11/2026",
        montant: 850,
        statut: "Accepté"
    },
    {
        reference: "DEV-002",
        client: "Sophie Bernard",
        date: "03/11/2026",
        montant: 450,
        statut: "Accepté"
    },
    {
        reference: "DEV-003",
        client: "Karim Dupont",
        date: "04/11/2026",
        montant: 1200,
        statut: "En attente"
    },
    {
        reference: "DEV-004",
        client: "Marie Laurent",
        date: "05/11/2026",
        montant: 700,
        statut: "En attente"
    },
    {
        reference: "DEV-005",
        client: "Paul Robert",
        date: "06/11/2026",
        montant: 950,
        statut: "Refusé"
    },
    {
        reference: "DEV-006",
        client: "Nadia Morel",
        date: "09/11/2026",
        montant: 1500,
        statut: "Accepté"
    }
];

// Factures fictives
const factures = [
    {
        reference: "FAC-001",
        client: "Jean Martin",
        date: "04/11/2026",
        montant: 850,
        statut: "Payée"
    },
    {
        reference: "FAC-002",
        client: "Sophie Bernard",
        date: "05/11/2026",
        montant: 450,
        statut: "Payée"
    },
    {
        reference: "FAC-003",
        client: "Karim Dupont",
        date: "06/11/2026",
        montant: 1200,
        statut: "En attente"
    },
    {
        reference: "FAC-004",
        client: "Marie Laurent",
        date: "07/11/2026",
        montant: 700,
        statut: "En attente"
    },
    {
        reference: "FAC-005",
        client: "Paul Robert",
        date: "09/11/2026",
        montant: 950,
        statut: "En retard"
    },
    {
        reference: "FAC-006",
        client: "Nadia Morel",
        date: "10/11/2026",
        montant: 1500,
        statut: "Payée"
    }
];

// Inventaire fictif du matériel
let materiel = [
    {"reference": "MAT-001", "nom": "Perceuse", "quantite": 2, "statut": "Disponible", "emplacement": "Atelier"},
    {"reference": "MAT-002", "nom": "Échelle", "quantite": 1, "statut": "Sorti", "emplacement": "Chantier A"},
    {"reference": "MAT-003", "nom": "Humidimètre", "quantite": 2, "statut": "Disponible", "emplacement": "Atelier"},
    {"reference": "MAT-004", "nom": "Caméra thermique", "quantite": 1, "statut": "Sorti", "emplacement": "Chantier B"},
    {"reference": "MAT-005", "nom": "Mètre laser", "quantite": 3, "statut": "Disponible", "emplacement": "Atelier"},
    {"reference": "MAT-006", "nom": "Casque de sécurité", "quantite": 5, "statut": "Disponible", "emplacement": "Atelier"}
];
