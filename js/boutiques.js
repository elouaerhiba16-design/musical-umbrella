let categorieActive = "Toutes";

const CAT_MAP = {
  "Mode": "Mode",
  "Beauté": "Beauté",
  "Artisanat": "Artisanat",
  "Food": "Food",
  "Cadeaux": "Cadeaux",
  "Décoration": "Maison",
  "Technologie": "Maison",
  "Chaussures": "Mode"
};

const ICONES = {
  "Mode": "👗", "Beauté": "💄", "Artisanat": "🎨", "Food": "🍰",
  "Cadeaux": "🎁", "Décoration": "🏠", "Technologie": "📱", "Chaussures": "👟"
};

// Kol "Voir la boutique" yeftah el stand fi MyStand (mouch TAMSS)
function corrigerLiens() {
  document.querySelectorAll(".shop-card").forEach(card => {
    const lien = card.querySelector(".shop-link");
    if (!lien) return;
    lien.href = "boutique-details.html?boutique=" + encodeURIComponent(card.dataset.name);
    lien.removeAttribute("target");
    lien.removeAttribute("rel");
  });
}

function ajouterStandVendeur() {
  let stand = null;
  try { stand = JSON.parse(localStorage.getItem("mystand_stand")); } catch (e) {}
  if (!stand || !stand.name) return;

  const grid = document.getElementById("boutiquesGrid");
  const ville = stand.city || "Tunisie";

  const card = document.createElement("article");
  card.className = "shop-card";
  card.dataset.category = CAT_MAP[stand.category] || "Toutes";
  card.dataset.name = stand.name;
  card.dataset.city = ville;

  const image = document.createElement("div");
  image.className = "shop-image";
  image.textContent = ICONES[stand.category] || "🛍️";

  const info = document.createElement("div");
  info.className = "shop-info";

  const cat = document.createElement("span");
  cat.className = "shop-category";
  cat.textContent = (stand.category || "Boutique") + " · Mon stand";

  const h3 = document.createElement("h3");
  h3.textContent = stand.name;

  const desc = document.createElement("p");
  desc.textContent = stand.description || "Boutique créée depuis l'Espace vendeur.";

  const loc = document.createElement("span");
  loc.className = "shop-city";
  loc.textContent = "📍 " + ville + (stand.contact ? " · " + stand.contact : "");

  const lien = document.createElement("a");
  lien.className = "btn btn-primary shop-link";
  lien.href = "boutique-details.html?boutique=" + encodeURIComponent(stand.name);
  lien.textContent = "Voir la boutique";

  info.append(cat, h3, desc, loc, lien);
  card.append(image, info);
  grid.insertBefore(card, grid.firstChild);
}

function choisirCategorie(categorie, bouton) {
  categorieActive = categorie;
  document.querySelectorAll(".category-filters button")
    .forEach(btn => btn.classList.remove("active"));
  bouton.classList.add("active");
  filtrerBoutiques();
}

function filtrerBoutiques() {
  const recherche = document.getElementById("searchBoutique").value.toLowerCase().trim();
  let compteur = 0;

  document.querySelectorAll(".shop-card").forEach(b => {
    const nom = (b.dataset.name || "").toLowerCase();
    const ville = (b.dataset.city || "").toLowerCase();
    const categories = b.dataset.category || "";

    const okRecherche = nom.includes(recherche) || ville.includes(recherche);
    const okCategorie = categorieActive === "Toutes" || categories.includes(categorieActive);

    if (okRecherche && okCategorie) {
      b.style.display = "block";
      compteur++;
    } else {
      b.style.display = "none";
    }
  });

  document.getElementById("aucunResultat").style.display = compteur === 0 ? "block" : "none";
}

document.addEventListener("DOMContentLoaded", () => {
  ajouterStandVendeur();
  corrigerLiens();

  const champ = document.getElementById("searchBoutique");
  champ.addEventListener("input", filtrerBoutiques);

  const s = new URLSearchParams(location.search).get("search");
  if (s) champ.value = s;

  filtrerBoutiques();
});