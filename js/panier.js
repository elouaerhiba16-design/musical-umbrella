let panier = MS.getPanier();

function sauvegarderPanier() {
  MS.savePanier(panier);
}

function afficherPanier() {
  const cartItems = document.getElementById("cartItems");
  const emptyCart = document.getElementById("emptyCart");
  const cartLayout = document.getElementById("cartLayout");
  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (panier.length === 0) {
    emptyCart.style.display = "block";
    cartLayout.style.display = "none";
    return;
  }

  emptyCart.style.display = "none";
  cartLayout.style.display = "grid";

  let total = 0;
  let nombreArticles = 0;

  panier.forEach((produit, index) => {
    const sousTotal = produit.prix * produit.quantite;
    total += sousTotal;
    nombreArticles += produit.quantite;

    const article = document.createElement("div");
    article.className = "cart-item";

    // Image
    const image = document.createElement("div");
    image.className = "cart-item-image";
    if (produit.image) {
      const img = document.createElement("img");
      img.src = produit.image;
      img.alt = produit.nom;
      image.appendChild(img);
    } else {
      image.textContent = produit.icon;
    }

    // Infos
    const info = document.createElement("div");
    info.className = "cart-item-info";

    const nom = document.createElement("h3");
    nom.textContent = produit.nom;

    const pu = document.createElement("p");
    pu.textContent = MS.formatPrix(produit.prix) + " / unité";

    info.append(nom, pu);

    if (produit.boutique) {
      const b = document.createElement("p");
      b.className = "shop-name";
      b.textContent = "Boutique : " + produit.boutique;
      info.appendChild(b);
    }

    // Quantité
    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const moins = document.createElement("button");
    moins.textContent = "−";
    moins.onclick = () => changerQuantite(index, -1);

    const q = document.createElement("span");
    q.textContent = produit.quantite;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.onclick = () => changerQuantite(index, 1);

    controls.append(moins, q, plus);
    info.appendChild(controls);

    // Actions
    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const montant = document.createElement("div");
    montant.className = "item-total";
    montant.textContent = MS.formatPrix(sousTotal);

    const supprimer = document.createElement("button");
    supprimer.className = "remove-btn";
    supprimer.textContent = "Supprimer";
    supprimer.onclick = () => supprimerProduit(index);

    actions.append(montant, supprimer);

    article.append(image, info, actions);
    cartItems.appendChild(article);
  });

  document.getElementById("itemCount").textContent = nombreArticles;
  document.getElementById("subtotal").textContent = MS.formatPrix(total);
  document.getElementById("total").textContent = MS.formatPrix(total);
}

function changerQuantite(index, changement) {
  panier[index].quantite += changement;
  if (panier[index].quantite <= 0) panier.splice(index, 1);
  sauvegarderPanier();
  afficherPanier();
}

function supprimerProduit(index) {
  panier.splice(index, 1);
  sauvegarderPanier();
  afficherPanier();
}

function passerCommande() {
  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return;
  }
  window.location.href = "validation-commande.html";
}

afficherPanier();