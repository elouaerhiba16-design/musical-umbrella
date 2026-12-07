// Produits de démonstration
const DEMO = [
  [1,"Sac en cuir artisanal","Mode","Cuir de Tunis",85,"👜"],
  [2,"Foulard en soie","Mode","Soie & Co",45,"🧣"],
  [3,"Bracelet fait main","Mode","Bijoux Nour",30,"📿"],
  [4,"Crème au karité","Beauté","Beauty Corner",28,"🧴"],
  [5,"Savon naturel à l'olive","Beauté","Savonnerie Sfax",12,"🧼"],
  [6,"Huile de figue de barbarie","Beauté","Bio Terroir",65,"✨"],
  [7,"Poterie de Nabeul","Artisanat","Atelier Nabeul",55,"🏺"],
  [8,"Panier en palmier","Artisanat","Tressage Djerba",38,"🧺"],
  [9,"Tapis berbère","Artisanat","Tapis Kairouan",220,"🪔"],
  [10,"Harissa maison","Food","Saveurs du Sud",9,"🌶️"],
  [11,"Dattes Deglet Nour","Food","Oasis Tozeur",18,"🌴"],
  [12,"Makroudh aux dattes","Food","Douceurs Kairouan",22,"🍯"],
  [13,"Coffret cadeau","Cadeaux","Gift Box TN",75,"🎁"],
  [14,"Bougie parfumée","Cadeaux","Lumière Douce",25,"🕯️"],
  [15,"Carnet personnalisé","Cadeaux","Papeterie Rose",15,"📓"],
  [16,"Vase décoratif","Décoration","Maison Déco TN",48,"🪴"],
  [17,"Miroir en rotin","Décoration","Atelier Rotin",95,"🪞"],
  [18,"Coussin brodé","Décoration","Broderie Mahdia",32,"🛋️"],
  [19,"Écouteurs sans fil","Technologie","Tech Store TN",120,"🎧"],
  [20,"Support téléphone","Technologie","Gadget Corner",18,"📱"],
  [21,"Chargeur rapide","Technologie","Tech Store TN",35,"🔌"],
  [22,"Sandales en cuir","Chaussures","Cuir de Tunis",78,"👡"],
  [23,"Baskets légères","Chaussures","Step Sfax",110,"👟"],
  [24,"Portefeuille en cuir","Chaussures","Maroquinerie Tunis",42,"👛"]
].map(a => ({
  id: a[0],
  name: a[1],
  category: a[2],
  shop: a[3],
  price: a[4],
  icon: a[5],
  seller: false
}));

// Produits ajoutés par les vendeurs
let SELLER = [];

try {
  SELLER = JSON.parse(localStorage.getItem("mystand_products")) || [];
} catch (e) {
  SELLER = [];
}

SELLER = SELLER.map(p => ({ ...p, seller: true })).reverse();

const ALL = SELLER.concat(DEMO);

// Éléments HTML
const grid = document.getElementById("productsGrid");
const q = document.getElementById("searchProduct");
const cat = document.getElementById("categoryFilter");
const sort = document.getElementById("sortProducts");

// Création d'une carte produit
function makeCard(p) {
  const card = document.createElement("div");
  card.className = "product-card";

  const img = document.createElement("div");
  img.className = "product-image";

  if (p.image) {
    const i = document.createElement("img");
    i.src = p.image;
    i.alt = p.name;
    img.appendChild(i);
  } else {
    img.textContent = p.icon || "🛍️";
  }

  const info = document.createElement("div");
  info.className = "product-info";

  const c = document.createElement("span");
  c.className = "product-category";
  c.textContent = p.category;

  info.appendChild(c);

  if (p.seller) {
    const t = document.createElement("span");
    t.className = "seller-tag";
    t.textContent = "Vendeur";
    info.appendChild(t);
  }

  const h3 = document.createElement("h3");
  h3.textContent = p.name;

  const shop = document.createElement("p");
  shop.className = "product-shop";
  shop.textContent = p.shop + (p.city ? " · " + p.city : "");

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = p.price + " DT";

  const btn = document.createElement("button");
  btn.className = "add-cart";
  btn.textContent = "Ajouter au panier";

  btn.addEventListener("click", () => {
    addToCart(p);
  });

  info.append(h3, shop, price, btn);
  card.append(img, info);

  return card;
}

// Afficher les produits
function render() {
  const s = q.value.trim().toLowerCase();
  const c = cat.value;

  let list = ALL.filter(p =>
    (p.name + " " + p.shop).toLowerCase().includes(s) &&
    (c === "Toutes" || p.category === c)
  );

  if (sort.value === "croissant") {
    list = list.slice().sort((a, b) => a.price - b.price);
  }

  if (sort.value === "decroissant") {
    list = list.slice().sort((a, b) => b.price - a.price);
  }

  grid.innerHTML = "";

  if (list.length === 0) {
    const n = document.createElement("p");
    n.className = "no-products";
    n.textContent = "Aucun produit trouvé.";
    grid.appendChild(n);
    return;
  }

  list.forEach(p => grid.appendChild(makeCard(p)));
}

// Ajouter au panier
function addToCart(p) {
  let panier = [];

  try {
    panier = JSON.parse(localStorage.getItem("panier")) || [];
  } catch (e) {
    panier = [];
  }

  const id = p.id;

  const existant = panier.find(item => item.id === id);

  if (existant) {
    existant.quantite++;
  } else {
    panier.push({
      id: id,
      nom: p.name,
      prix: Number(p.price),
      boutique: p.shop,
      quantite: 1,
      image: p.image || "",
      icon: p.icon || "🛍️"
    });
  }

  localStorage.setItem("panier", JSON.stringify(panier));

  alert(p.name + " a été ajouté au panier ✅");

  // Redirection vers la page panier
  window.location.href = "panier.html";
}

// Catégorie choisie depuis l'accueil
const wanted = new URLSearchParams(window.location.search).get("cat");

if (wanted && [...cat.options].some(o => o.value === wanted)) {
  cat.value = wanted;
}

// Événements
q.addEventListener("input", render);
cat.addEventListener("change", render);
sort.addEventListener("change", render);

render();
