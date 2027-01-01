# Gestion Site Amicale SP

Outil de suivi des dossiers de l'Amicale à partir des exports du site.

Ouvrir `index.html` dans un navigateur (ou via GitHub Pages), puis dans l'onglet **Import de données** déposer :

- l'**Export général des dossiers** (une ligne par dossier) ;
- l'**Export général par participant** (une ligne par participant).

Les données importées restent dans le navigateur (aucune donnée n'est envoyée ni stockée dans ce dépôt).

Onglets : Tableau de bord · Tableau des prestations · Import de données · Paramétrage (colonnes attendues, alias, types, colonnes obligatoires, seuils de relance).

## Fiches individuelles (PDF)

Dans **Import de données**, dépose un ou plusieurs PDF « Export fiches individuelles dossiers » : les réponses aux questions (activités, goûter, repas…) sont rattachées à chaque participant.

Dans **Tableau des prestations**, chaque prestation affiche une répartition réglable : regrouper par tranche d'âge, adultes/enfants, lien, tarif ou réponse, et filtrer sur les enfants ou les adultes. Le choix est mémorisé par prestation. Les tranches d'âge se règlent dans **Paramétrage**.

## Connexion et sauvegarde en ligne

Chaque personne a son identifiant (ex. `loubet.j`, `ollivier.a`). À la première connexion, elle choisit son mot de passe (6 caractères minimum), modifiable ensuite avec « Changer le mot de passe ».

Chaque import et chaque paramétrage est sauvegardé dans une base Supabase protégée : les données ne sont lisibles qu'après connexion, et toutes les personnes connectées voient la même version.

## Historique et suppression

- Onglet **Historique** : personnes connectées en temps réel (onglet consulté, activité) et journal de toutes les actions (connexions, imports, consultations, paramétrage, suppressions).
- **Paramétrage → Supprimer toutes les données** : efface les imports pour tout le monde (confirmation en tapant SUPPRIMER). Comptes, paramétrage et historique sont conservés.

## Jeu du coffre de janvier

Onglet **Jeu du coffre** : résultats, suivi par jour, agents et codes, réglages (numéro gagnant, dates, lots), texte du flash. Les agents jouent sur `jeu.html` avec leur code personnel, une fois par jour ; dans l'appli, le jeu s'affiche après la connexion tant que la partie du jour n'est pas jouée. Le tirage et le numéro gagnant restent dans la base Supabase (tables `jeu_*`).

## Jeux test pour le site de l'Amicale

Après la connexion, une fenêtre propose deux jeux à tester : le code à trouver (`jeu.html`) et la roue de la fortune (`roue.html`). La roue marche sans base de données : lots et historique sont gardés dans le navigateur de chacun (clé `am.roue`) et se règlent dans l'onglet **Roue de la fortune**.

## Mini-jeux du site

Onglet **Mini-jeux du site** : toutes les parties jouées par les agents sur la page « Mini-jeux » du site de l'Amicale, avec tri et détail par agent, résultats par jeu, filtres (agents, jeu, gagnants, période), statistiques et export Excel. Les parties sont dans la table Supabase `site_amicale.parties`, lue uniquement par la fonction `site_amicale_lire` après connexion.

## Prêt d'objets

Onglet **Prêt d'objets** : qui a réservé ou emprunté quoi, quand et combien de temps, avec une vue par objet, une vue par personne et un export Excel. Pour mettre à jour : **📥 Mettre à jour**, puis coller la page « Liste des emprunts et des réservations » du site de l'Amicale. Les lignes sont gardées dans la base en ligne, jamais dans ce dépôt.

## Habillement Caserne

Onglet **Habillement Caserne** : atelier pour créer à deux les vêtements de l'Amicale (T-shirt, short, sweat, jogging). Coupe, matière, couleurs, logos, textes, remarques, double validation, prix et quantités, fiche de production en PDF. Les modèles sont dans la table Supabase `habillement`, lue et écrite uniquement par la fonction `amicale_habits` après connexion.

## Nouveau site remasterisé

Onglet **Nouveau site remasterisé** : affiche `nouveau-site.html`, maquette du site de l'Amicale avec le bilan du site actuel. Le contenu se modifie dans les listes en tête du script. Les pages et photos copiées sont chiffrées (AES-256) dans le dossier `m/` ; la clé est dans la base et n'est donnée qu'après connexion. Ne jamais écrire cette clé dans le dépôt. Fichier public : les photos et le bilan n'y sont pas en clair, ils sont dans la table Supabase `site_amicale.maquette`, lue uniquement par la fonction `site_maquette_lire` après connexion.

Boutique et location : le panier et la réservation sont des listes gardées sur l'appareil, à valider sur le vrai site. L'appli envoie à la maquette les disponibilités de Prêt d'objets (objet, exemplaire, dates), jamais le nom de l'emprunteur.

Accueil : le décor suit la date et l'heure de l'appareil. Saisons et dates particulières (réveillon, Sainte-Barbe, Octobre Rose…) se règlent dans les listes `SAI` et `MOM` de `nouveau-site.html`.

Ouverture du Nouvel An : bloc `#ouv`. Elle se joue à chaque visite le 1er janvier, puis une fois par jour jusqu'au 15, et revient chaque année avec le bon millésime.

Bureau et commissions : les noms, rôles et rangs sont dans les pages chiffrées (page 1447, champ `org`), jamais en clair ici. Missions, couleurs et liens dans `CMI`.

Raccourcis de toutes les pages : groupes dans `GRP` ; une page qui n'y est pas apparaît d'elle-même dans « Pages passées ». Photothèque : animations dans `trans()`, photos écartées du diaporama dans `HORS`.

Arborescence : cinq univers décrits dans `UNI` (image, phrase, page d'entrée), pages dans `GRP`. Le grand menu, l'explorateur de l'accueil, le fil d'Ariane, le pied de page et l'arbre se construisent à partir de ces deux listes. Police : Archivo (licence OFL, `assets/archivo-licence.txt`).

Souvenir du jour : la liste `SDJ` de `nouveau-site.html` contient les photos choisies (album:photo), une par jour, en boucle. Le jour anniversaire d'un album passe avant.

Tableau de bord de l'accueil : les raccourcis possibles sont dans `RAC`, ceux d'origine dans `RDEF`. Le choix de chacun reste sur son appareil. « À ne pas manquer » est calculé d'après `EVTS`, le prochain samedi et le panier.

Boutique : articles et prix dans `ART`, vitrine dans `VTR`. Location : objets et exemplaires dans `CATA` ; le dessin de la fête (`fete()`) et les jauges suivent la liste choisie.

## Étiquette « Nouveau »

Tout nouvel onglet porte l'étiquette **NOUVEAU** pendant deux semaines. La case **Nouveau** de **Paramétrage → Onglets** l'ajoute ou l'enlève pour tout le monde.
