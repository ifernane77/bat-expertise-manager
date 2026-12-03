# Suivi des tests — Bat Expertise Manager

## J13 — Ajout de clients par formulaire JavaScript

Date de consignation : 18 novembre 2026 (Indian/Mauritius).
Date d’exécution des tests : 18 novembre 2026 (Indian/Mauritius), selon la confirmation de l’utilisateur indiquant les avoir réalisés à l’instant.

Ce relevé repose sur la capture, la sortie du terminal et la confirmation
de réussite de tous les tests de l’étape 7 transmises par l’utilisateur. Les tests n’ont pas été exécutés par Codex.

### Résultats observés

| Vérification | Résultat constaté | Source |
|---|---|---|
| Affichage après ajout de deux clients fictifs | Huit lignes visibles : les six clients initiaux, Client Test (ID 7) et Client Exemple (ID 8), sans duplication visible des lignes initiales. | Capture fournie dans le chat. |
| Conservation du zéro initial des téléphones | Les deux nouveaux numéros affichés sont 0600000099 et 0600000088. | Capture fournie dans le chat. |
| État du formulaire après les ajouts | Aucun formulaire visible sur la capture finale. Le masquage automatique est également confirmé par l’utilisateur. | Capture fournie dans le chat. |
| Publication Git | Envoi de main vers origin/main réussi : 184af32 → 0b28e69. Aucun décalage signalé ensuite par git status -sb. | Sortie du terminal transmise par l’utilisateur. |
| État du fichier pédagogique | AGENTS.md reste non suivi (?? AGENTS.md). | Sortie du terminal transmise par l’utilisateur. |

### Tests confirmés réussis par l’utilisateur

Confirmation reçue le 18 novembre 2026 : tous les tests de l’étape 7
ont réussi. Les résultats suivants sont déclarés par l’utilisateur ;
ils n’ont pas été directement testés par Codex.

| Test | Résultat confirmé |
|---|---|
| Chargement de la page | Six clients et formulaire masqué. |
| Clic sur Ajouter un client | Formulaire visible et curseur dans le nom. |
| Champ vide | Validation bloquée par le navigateur. |
| Email invalide | Validation bloquée par le navigateur. |
| Nom contenant uniquement des espaces | Message d’erreur et aucune ligne ajoutée. |
| Premier ajout valide | ID 7, téléphone conservé, formulaire masqué et aucun rechargement. |
| Deuxième ajout avec Entrée | ID 8 et aucune duplication des clients initiaux. |
| Rechargement | Retour aux six clients initiaux, conformément au fonctionnement sans stockage. |
| Tableau de bord | Six dossiers, trois en cours et deux terminés. |
| Console sur les deux pages | Aucune erreur JavaScript. |
| Largeur mobile | Champs et boutons utilisables. |

### Preuves disponibles

Fichiers présents dans le dépôt au moment du relevé :
- docs/preuves/J13-formulaire-client.png
- docs/preuves/J13-client-ajoute.png

Leur présence a été vérifiée. La réussite des tests est confirmée par
l’utilisateur ; elle ne constitue pas à elle seule une validation de compétence E5.

### Corrections et validation

Aucune correction à la suite d’un échec de test n’a été signalée dans
le retour reçu. Ne pas en déduire qu’aucune correction n’a été nécessaire.
J13 est terminée sur la base des résultats visibles et de la confirmation
de réussite de l’ensemble des tests par l’utilisateur. Le stockage et la
suppression restent réservés à une prochaine journée.


## J24 — Vérification globale du prototype

Date d’exécution : 3 décembre 2026 (Indian/Mauritius).
Version testée : commit 163f774 (J23).

### Vérifications exécutées par Codex

Vérification de syntaxe avec Node.js et parcours exécutés dans un environnement
JavaScript avec DOM et localStorage simulés. Aucun stockage du navigateur de
l’utilisateur n’a été lu, effacé ou modifié par ces tests. Ces résultats ne
remplacent pas une vérification visuelle et interactive dans Chrome.

| Vérification | Résultat observé |
|---|---|
| Syntaxe de data.js et main.js | Aucune erreur signalée par node --check. |
| Six pages HTML | Chargement des scripts dans la simulation sans exception ; ordre data.js puis main.js vérifié. |
| Navigation et ressources locales | Toutes les cibles href et src existent ; aucun identifiant HTML dupliqué dans chaque page. |
| Clients | Ajout, restauration, recherche sans distinction de casse, modification avec ID conservé, annulation et suppression persistante réussis. Nom composé d’espaces refusé. |
| Dossiers | Création d’EXP-007, restauration et changement de statut réussis. |
| Tableau de bord | Après ajout d’un dossier en cours : total 7, en cours 4, terminés 2 ; sept lignes affichées. |
| Devis et factures | Six lignes par page ; format monétaire en euros contrôlé. |
| Matériel | Sortie puis retour de MAT-001 enregistrés ; doubles sorties et doubles retours bloqués ; historique restauré ; retour à Disponible / Atelier. |
| Recherche matériel | Recherche sans résultat puis effacement : retour aux six références. |
| Espacements Git | git diff --check ne signale pas d’erreur. |

### Corrections

Aucune correction de code nécessaire à la suite des vérifications ci-dessus.
Les résultats ne prouvent pas l’absence de tout défaut dans le prototype.

### Vérifications dans le navigateur

- Navigation entre les six pages, sans erreur JavaScript dans la console.
- Parcours client : ajout, modification, annulation et suppression après rechargement.
- Création d’un dossier, changement de statut et cohérence du tableau de bord.
- Consultation des six devis et des six factures.
- Sortie puis retour de matériel avec historique conservé après rechargement.
- À 375 pixels : formulaire, champs et boutons accessibles ; tableaux défilables horizontalement.
- Au clavier : focus visible, champs et boutons accessibles avec Tab, listes utilisables avec les flèches.

Confirmation utilisateur reçue le 3 décembre 2026 : navigation, dossier et
statistiques, sauvegarde du matériel et utilisation avec Tab réussies.
La capture fournie dans le chat montre le formulaire Matériel à 375 pixels,
les champs et boutons dans la largeur et une console sans erreur visible.
Le défilement horizontal des tableaux fait partie des vérifications confirmées
par l’utilisateur ; une capture fixe ne permet pas de le tester directement.
Le parcours complet Clients et la consultation des documents ont été vérifiés
par simulation ci-dessus ; aucun nouveau résultat manuel détaillé n’a été fourni
pour ces parcours lors de cette confirmation finale.

Preuve présente : docs/preuves/J24-verification-mobile.png.
La version de la capture fournie dans le chat a été examinée visuellement.

### Limites du prototype à expliquer

- Données fictives ; stockage local au navigateur et à l’adresse du site, sans base partagée ni authentification réelle.
- Devis et factures en consultation uniquement ; pas de création ou conversion de documents.
- Noms des clients dans les dossiers et documents indépendants du module Clients.
- Un mouvement déplace toute la quantité de la référence ; pas de sortie partielle.
- Tableau de bord actualisé au chargement ; pas de synchronisation automatique entre onglets.

Ces résultats contribuent à documenter la démarche de test ; ils ne constituent
pas, à eux seuls, une validation de compétence E5. J24 est terminée sur la
base des tests automatisés, de la capture et des vérifications confirmées
par l’utilisateur, dans les limites précisées ci-dessus.
