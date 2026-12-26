/* ===================================================================
   PROCHAINES DATES (CONCERTS À VENIR)
   -------------------------------------------------------------------
   POUR AJOUTER UN CONCERT : copie un bloc { ... } entier, colle-le
   dans la liste, et change les infos. N'oublie pas la virgule entre
   chaque bloc.

   - date      : au format "AAAA-MM-JJ" (année-mois-jour).
                 Exemple : le 3 avril 2027 s'écrit "2027-04-03".
                 C'est cette date qui fait disparaître automatiquement
                 le concert une fois qu'il est passé.
   - heure     : le texte affiché, ex. "18h00".
   - lieu      : nom du lieu, ex. "Place du Marché".
   - ville     : ex. "Sète".
   - adresse   : adresse complète pour le lien vers la carte
                 (laisse "" si tu ne l'as pas, le lien n'apparaîtra pas).
   - prix      : "Gratuit" ou par exemple "Entrée 5 €".
   - note      : petit texte en plus, optionnel (ex. "année à confirmer").
                 Laisse "" si tu n'en veux pas.
   =================================================================== */

const CONCERTS = [
  {
    date:    "2027-04-03",
    heure:   "18h00",
    lieu:    "Place du Marché",
    ville:   "Sète",
    adresse: "Place du Marché, 34200 Sète",
    prix:    "Gratuit",
    note:    ""
  },

    {
    date:    "2027-04-20",
    heure:   "17h00",
    lieu:    "Gamm Vert",
    ville:   "voiron",
    adresse: "Magasin Gamm vert ",
    prix:    "Gratuit",
    note:    ""
  }
  /* , {
    date:    "2027-07-14",
    heure:   "11h00",
    lieu:    "Marché central",
    ville:   "Voiron",
    adresse: "Place de la République, 38500 Voiron",
    prix:    "Gratuit",
    note:    ""
  } */
];
