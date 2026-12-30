/* ===================================================================
   LES MUSICIENS
   -------------------------------------------------------------------
   POUR AJOUTER UN MUSICIEN : copie un bloc { ... }, colle-le dans la
   liste et change les infos. Virgule entre chaque bloc.

   - prenom     : uniquement le prénom (pas de nom de famille).
   - instrument : l'instrument ou les instruments.
   - photo      : le nom du fichier image, rangé dans
                  assets/images/musiciens/ .
                  Si le fichier n'existe pas encore, pas de souci :
                  une vignette colorée avec l'initiale s'affiche à la
                  place, le site ne casse pas.
   - phrase     : une petite phrase perso (optionnelle).
                  Laisse "" si le musicien n'en a pas encore : la carte
                  s'affiche très bien sans.
   - cadrage    : optionnel. Règle quelle partie de la photo est visible
                  dans la vignette carrée (utile si le visage est coupé).
                  Ex. "center 20%" = montre plutôt le haut de la photo,
                  "60% 15%" = un peu à droite et vers le haut.
                  Supprime la ligne pour laisser le cadrage par défaut.

   POUR REMPLACER UNE PHOTO : mets simplement ta nouvelle image dans
   assets/images/musiciens/ avec EXACTEMENT le même nom de fichier
   (ex. michel.jpg) ; elle écrase l'ancienne, rien d'autre à faire.
   =================================================================== */

const MUSICIENS = [
  {
    prenom: "Michel",
    instrument: "Trompette, trombone, soubassophone",
    photo: "michel.jpg",
    phrase: "Ce groupe est devenu une véritable famille pour moi, tant de moments musicaux incroyables déjà vécus qui enrichissent chaque nouveau concert d'une ambiance tellement unique et magique ! ",
    cadrage: "45% 20%"
  },
  {
    prenom: "Pierre",
    instrument: "Clarinette",
    photo: "pierre.jpg",
    phrase: "",
    cadrage: "78% 15%"
  },
  {
    prenom: "Fred",
    instrument: "Trompette",
    photo: "fred.jpg",
    phrase: "",
    cadrage: "center 32%"
  },
  {
    prenom: "Gilles, dit « Zizou »",
    instrument: "Banjo",
    photo: "gilles.jpg",
    phrase: "",
    cadrage: "65% 20%"
  },
  {
    prenom: "Jean",
    instrument: "Washboard",
    photo: "jean.jpg",
    phrase: "",
    cadrage: "center 12%"
  },
  {
    prenom: "Bernard",
    instrument: "Saxophone",
    photo: "bernard.jpg",
    phrase: "",
    cadrage: "88% 45%"
  },
  {
    prenom: "Bruno",
    instrument: "Soubassophone",
    photo: "bruno.jpg",
    cadrage: "35% 88%",
    phrase: "Je ne savais pas jouer de cuivre en novembre 2025, jusqu'à ce que j'écoute une répétition de l'orchestre Coucous c'est New et que Michel me prête un soubassophone en m'expliquant comment ça marchait. Le 21 mars suivant, je jouais avec eux au café Martel."
  }
];
