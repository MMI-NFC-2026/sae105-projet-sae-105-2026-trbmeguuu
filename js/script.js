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
