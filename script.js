// --- Sélection des éléments du DOM ---
const champTexte = document.getElementById("textInput");
const nbCaracteres = document.getElementById("charCount");
const nbMots = document.getElementById("wordCount");
const nbPhrases = document.getElementById("sentenceCount");
const listeLettres = document.getElementById("letterList");
const exclureEspaces = document.getElementById("excludeSpaces");

// --- Écoute des événements ---
champTexte.addEventListener("input", analyserTexte);
exclureEspaces.addEventListener("change", analyserTexte);

// --- Fonction principale ---
function analyserTexte() {
  let texte = champTexte.value;
  const sansEspaces = exclureEspaces.checked;

  // --- Compter les caractères ---
  const texteSansEspaces = sansEspaces ? texte.replace(/\s/g, "") : texte;
  nbCaracteres.textContent = texteSansEspaces.length;

  // --- Compter les mots ---
  const tableauMots = texte.trim().split(/\s+/).filter(Boolean);
  nbMots.textContent = tableauMots.length;

  // --- Compter les phrases ---
  const tableauPhrases = texte.split(/[.!?]+/).filter(Boolean);
  nbPhrases.textContent = tableauPhrases.length;

  // --- Fréquence des lettres ---
  const frequence = {};
  for (let caractere of texte.toUpperCase()) {
    if (/[A-Z]/.test(caractere)) {
      frequence[caractere] = (frequence[caractere] || 0) + 1;
    }
  }

  // --- Trier les lettres par fréquence décroissante ---
  const lettresTriees = Object.entries(frequence).sort((a, b) => b[1] - a[1]);

  // --- Afficher les 5 lettres les plus fréquentes ---
  listeLettres.innerHTML = lettresTriees
    .slice(0, 5)
    .map(([lettre, nombre]) => `<li>${lettre}<span>${nombre}</span></li>`)
    .join("");
}