// Interactions du site Evo GamePlay
// Le site marche sans JavaScript : ce fichier ajoute seulement du confort.
// - Boutons du carrousel de la frise : article2.html (et en/article2.html)

// *** CARROUSEL de la frise (logique du devoir Carrousel : scrollBy + clientWidth) ***
const piste = document.querySelector(".carrousel ol");
const controles = document.querySelector(".carrousel-controles");

if (piste && controles) {
  const boutonPrecedent = controles.querySelector(".carrousel-bouton--precedent");
  const boutonSuivant = controles.querySelector(".carrousel-bouton--suivant");

  // Les boutons sont cachés dans le HTML (attribut hidden) :
  // on ne les montre que si le JavaScript tourne, sinon ils ne serviraient à rien.
  controles.hidden = false;

  // Si l'utilisateur a demandé moins d'animations, le défilement est immédiat
  const moinsAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comportement = moinsAnimations ? "auto" : "smooth";

  // Un pas de défilement = la largeur d'un repère + l'espace entre deux repères.
  // On la mesure à chaque clic : elle change si on tourne le téléphone.
  function pas() {
    const premierRepere = piste.querySelector("li");
    const espace = parseFloat(getComputedStyle(piste).columnGap) || 0;
    return premierRepere.clientWidth + espace;
  }

  boutonPrecedent.addEventListener("click", () => {
    piste.scrollBy({ left: -pas(), behavior: comportement });
  });

  boutonSuivant.addEventListener("click", () => {
    piste.scrollBy({ left: pas(), behavior: comportement });
  });
}

// *** VISIONNEUSE de la galerie de films (logique de la lightbox du TP 5) ***
// Pages : galerie.html (et en/galerie.html)
const visionneuse = document.querySelector(".visionneuse");

if (visionneuse) {
  const grandeImage = visionneuse.querySelector(".visionneuse-image");
  const legende = visionneuse.querySelector(".visionneuse-legende");
  const boutonAvant = visionneuse.querySelector(".visionneuse-bouton--precedent");
  const boutonApres = visionneuse.querySelector(".visionneuse-bouton--suivant");
  const boutonFermer = visionneuse.querySelector(".visionneuse-bouton--fermer");

  // Les liens autour des affiches, dans l'ordre de la page
  const liens = document.querySelectorAll(".film-lien");

  // Numéro du film affiché (0 = le premier)
  let numeroActuel = 0;

  // Met dans la visionneuse l'affiche numéro « numero »
  function afficher(numero) {
    // Le modulo % fait boucler : après le dernier film, on revient au premier (et inversement)
    numeroActuel = (numero + liens.length) % liens.length;

    const lien = liens[numeroActuel];
    const affiche = lien.querySelector("img");
    const film = lien.closest(".film");

    grandeImage.src = lien.href;
    grandeImage.alt = affiche.alt;
    // Légende : le titre du film et son année, repris de la carte
    legende.textContent = film.querySelector("h2").textContent + " — " + film.querySelector(".mono").textContent;
  }

  // Clic sur une affiche : on ouvre la visionneuse au lieu d'ouvrir l'image seule
  liens.forEach((lien, numero) => {
    lien.addEventListener("click", (evenement) => {
      evenement.preventDefault();
      afficher(numero);
      visionneuse.showModal();
    });
  });

  boutonAvant.addEventListener("click", () => afficher(numeroActuel - 1));
  boutonApres.addEventListener("click", () => afficher(numeroActuel + 1));
  boutonFermer.addEventListener("click", () => visionneuse.close());
  // La touche Échap ferme déjà un <dialog> toute seule.
}
