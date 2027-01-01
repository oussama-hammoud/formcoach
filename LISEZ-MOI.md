# FormCoach 13.0

Coach sportif à la caméra. Tout tourne sur ton appareil : pas de compte, pas d'IA en ligne, pas d'Internet une fois l'app copiée.

## Sur PC, sans Internet
Double-clique sur `index.html`. Garde tous les fichiers `moteur-…` dans le même dossier.

## Sur iPhone (iOS 16.4 ou plus récent)
1. En Wi-Fi, ouvre l'adresse de l'app dans Safari.
2. Partager > Sur l'écran d'accueil, puis ouvre l'app depuis l'icône.
3. Attends « Prêt hors ligne » en haut à droite (environ 25 Mo, une seule fois).
4. Tu peux couper Internet.

## Ce qui reste limité
- Le micro mains libres dépend du navigateur et peut passer par Internet. Sur l'app installée sur iPhone, utilise « Question » puis le micro du clavier.
- Si tu effaces les données du navigateur, tes séances sont effacées aussi.

## Fichiers
- `index.html` : l'app. `sw.js` : le mode hors ligne.
- `moteur-*.js` : suivi du corps MediaPipe (Google), licence Apache 2.0, texte dans `moteur-LICENCE.txt`.

## Nouveau dans la version 5.1

- 131 exercices de salle en plus (156 au total) : pecs, dos, épaules, biceps, triceps, avant-bras, jambes, mollets, abdos, cardio.
- Recherche par nom français ou anglais, filtres par muscle et par matériel.
- « Technique jugée » : note et conseils. « Je compte seulement » : pas de note. « Comptage en test » : le nombre peut être faux.

## Nouveau dans la version 6.0

- Séances : programme selon ton objectif, ton niveau, ton matériel et tes jours ; séances prêtes ; séances à composer.
- Séance guidée : séries, repos minuté, relance automatique de la caméra entre deux séries du même exercice, remplacement d'un exercice.
- Charges : poids par série, conseil de progression, records, courbes, séries par muscle.
- Apprendre mon mouvement : 3 répétitions devant la caméra pour les exercices mal comptés.
- Régularité des répétitions, correction du nombre, sauvegarde et récupération dans un fichier (Réglages).

## Nouveau dans la version 7.0

- Accueil : séance du jour, objectif de la semaine, semaines réussies d'affilée, point à travailler.
- Point à travailler : le défaut mesuré qui revient le plus, rappelé à voix haute avant ta série.
- Jauge d'amplitude en direct : passe le trait blanc pour que la répétition compte. Le trait indique le comptage, pas une technique parfaite.
- Routines guidées sans caméra : échauffement, étirements, cardio par intervalles.
- Bips, alerte quand la technique baisse, disques à mettre sur la barre, séries légères conseillées.
- Progrès : calendrier, technique point par point, poids, badges. Image à partager en fin de séance.
- Caméra avant ou arrière : choix avant de démarrer, et bouton pour basculer pendant la série. Le choix est retenu.

## Nouveau dans la version 8.0

- Repas : calculs repris de « Plateau » (calories, macros, 7 jours de repas pesés, liste de courses). Repas cochés, autre idée par repas, ajustement proposé selon ton poids réel. Le protocole de perte d'eau avant pesée n'est pas repris.
- Comptage adaptatif : une répétition assez profonde compte aussi quand le retour est incomplet ; le retour incomplet est signalé dans la technique.
- Nouveau style sombre, une couleur par groupe musculaire.
- Corrigé : la fenêtre « Pourquoi ? » ne s'affichait pas.

## Nouveau dans la version 9.0

- Espace coach (Réglages, « Je suis coach ») : clients, six modèles de programme avec leurs sources, notes privées, suivi, six alertes, messages.
- Côté client (Réglages, « J'ai un coach ») : un code suffit, sans e-mail. Séances du coach, effort de 1 à 10, douleur, commentaire. Le client peut partir et tout effacer.
- Synchro automatique par une base Supabase, déjà branchée (réglages expliqués dans ACTIVER_LA_SYNCHRO.md). Sans réseau, tout est gardé puis envoyé au retour. Jamais de vidéo ni d'image.
- Limite : 66 exercices sur 156 ont une note de technique. Les alertes arrivent quand l'app du coach est ouverte.

## Nouveau dans la version 9.1

- Cadrage adaptatif : zoom automatique jusqu'à 2,5× quand tu es loin, 0,5× quand tu es trop près (seulement si le téléphone donne cet objectif au navigateur), choix manuel 1× / 2× pendant la série.
- Angle : le trois quarts est accepté pour les exercices de profil, avec correction de l'angle. Du mauvais côté, l'app demande une fois de tourner, puis compte sans noter.
- Progrès : courbe hebdomadaire (volume, séries, technique, jours), aussi pour chaque client du coach, et export vers un tableur (CSV).
- Écran de la série : consigne plus petite, compteur et zoom séparés.
- Limite : testé avec une caméra simulée, pas encore sur un vrai iPhone.

## Nouveau dans la version 10.0

- Trois langues : français, anglais, arabe (de droite à gauche). Choix dans Réglages ; au premier lancement, l'app prend la langue du téléphone.
- La voix, les consignes en direct, les commandes parlées et les réponses suivent la langue choisie.
- Un coach et son client peuvent utiliser chacun leur langue. Les noms et les messages que tu écris ne sont pas traduits.
- Nouveau style : bleu encre et laiton, titres à empattements, thème clair, sombre ou automatique.
- Les traductions n'ont pas été relues par une personne dont l'arabe ou l'anglais est la langue maternelle.

## Nouveau dans la version 10.1

- Vidéo de la séance : la courbe du mouvement et le score de chaque répétition sont enregistrés sous l’image. Choix « Brute » pour une vidéo sans rien dessus.

## Nouveautés de la version 11.0

- **Revoir ma série** : vidéo ou squelette redessiné (même sans avoir filmé), ralenti 0,5× et 0,25×, image par image, courbe à faire glisser, un bouton par répétition avec sa note, son conseil et ses temps.
- **Comparer** : meilleure et moins bonne répétition côte à côte, calées au même moment du geste. « Avant et maintenant » compare avec un autre jour.
- **Extrait** : une seule répétition, fabriquée sur le téléphone, partagée seulement si tu le demandes.
- **Bilan** : « Réussi », « À corriger », « La prochaine fois ». L'app signale la répétition où le mouvement raccourcit et compare gauche et droite pour les exercices vus de face.
- **Fantôme** : ta meilleure répétition (85 ou plus) s'affiche derrière toi. Bouton pour la cacher.
- **Tester mon téléphone** (Réglages) : caméras, vitesse, vidéo, voix, micro, puis 10 squats pour comparer les comptes. Le rapport ne contient ni image ni nom.
- **Corrigé** : la vidéo avec conseils commençait après l'horloge de la série, donc les repères tombaient à côté. Les anciennes vidéos sont recalées à la lecture.
- L'app se met en pause si tu la quittes, prévient quand le téléphone est presque plein, et peut effacer les vidéos de plus de 30 jours en gardant les notes.

Les positions gardées avec chaque série sont des chiffres, pas des images. Elles restent sur le téléphone et ne sont pas dans la sauvegarde.

## Nouveautés de la version 12.0

- **La bonne personne** : s'il y a du monde, l'app encadre la personne suivie. Touche-toi sur l'écran si elle se trompe. Elle utilise l'endroit, la taille et la couleur du haut, jamais le visage, et ne garde rien.
- **Trois voyants avant de commencer** : corps entier, bon côté, lumière.
- **Vidéo** : choix de la qualité (légère, nette, très nette), squelette plus fin et posé sur la bonne image.
- **Petit film** : titre, meilleure répétition, répétition à corriger au ralenti. Option pour cacher le visage. Fabriqué sur le téléphone.
- **C'est faux** : corrige une répétition ou un conseil. Après trois refus, tu peux couper ce conseil (Réglages pour le remettre).
- Si le suivi du corps tombe en panne, il redémarre tout seul.

## Nouveautés de la version 13.0

- **Nouvel écran de série** : grand compteur, squelette lumineux, angles dessinés sur le corps, jauge avec la zone à atteindre, conseil en grand, une barre par répétition.
- **Nouveau bilan** : ta meilleure répétition rejouée en 3D (fais-la tourner avec le doigt), les muscles que l'exercice travaille, la répétition à revoir, et ton rythme.
- **Grand écran** : sur ordinateur ou tablette à l'horizontale, la caméra, le corps en 3D, le compteur et le conseil sont côte à côte.
- **Vidéos** : même style sur les vidéos enregistrées et le petit film.

Le corps en 3D est un corps type, pas un scan. La profondeur est estimée avec une seule caméra : c'est une aide visuelle, pas une mesure exacte. Les muscles viennent de la fiche de l'exercice, ils ne sont pas mesurés.
