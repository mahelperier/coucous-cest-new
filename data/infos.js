/* ===================================================================
   INFOS GÉNÉRALES DU SITE
   -------------------------------------------------------------------
   C'est ici qu'on règle les infos qui reviennent partout :
   l'adresse mail de contact, le texte de présentation, les réseaux.

   Pour modifier quelque chose : change juste le texte entre les
   guillemets « ... », sans toucher au reste. Garde bien les guillemets
   et la virgule en fin de ligne.
   =================================================================== */

/* -- ADRESSE MAIL DE CONTACT ------------------------------------------
   Mets ici l'adresse mail de Michel, entre les guillemets.
   Tant qu'elle est vide (""), le site affiche « [Adresse mail à
   compléter] » bien en évidence pour ne pas l'oublier.                 */
const EMAIL = "m.bordenet@live.fr";   // exemple : "michel.bordenet@exemple.fr"

/* -- OBJET PRÉ-REMPLI DU MAIL -----------------------------------------
   Le texte qui apparaît automatiquement dans l'objet du mail quand on
   clique sur « Nous contacter ».                                       */
const OBJET_MAIL = "Demande d'animation – Les Coucous c'est New";

/* -- TEXTE DE PRÉSENTATION DU GROUPE ----------------------------------
   Chaque élément entre « ` » (accent grave) est un paragraphe.
   Pour changer le texte, remplace simplement le contenu.
   Pour ajouter un paragraphe, ajoute un nouveau bloc `...`, avec une
   virgule entre chaque.                                                */
const PRESENTATION = [
  `Le groupe Coucou c'est New (New comme New Orleans, le style jazz populaire des rues de la Nouvelle-Orléans) s'est constitué autour de 2010 au conservatoire de Voiron. Quelques musiciens amateurs avaient envie de répondre à l'invitation du Voiron Jazz Festival d'animer la ville en tout lieu et toute heure, du quai de la gare dès potron-minet aux marchés matinaux jusqu'aux bars du soir en passant par les fêtes diverses.`,
  `Pas de musique pour les puristes ici : le groupe peaufine au fil du temps, et avec plusieurs nouveaux musiciens fidèles à cet esprit, la qualité de son potentiel d'animation (très) joyeuse et chaleureuse à la portée de toutes les générations.`
];

/* -- RÉSEAUX SOCIAUX --------------------------------------------------
   Le groupe n'en a pas encore. Laisse "" pour masquer l'icône.
   Dès que tu mets un lien, l'icône apparaît automatiquement dans le
   pied de page.                                                        */
const RESEAUX = {
  facebook:  "",   // exemple : "https://facebook.com/lescoucouscestnew"
  instagram: ""    // exemple : "https://instagram.com/lescoucouscestnew"
};
