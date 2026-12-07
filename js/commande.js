(function () {
  // Remplit une liste de lignes produits (nom × qté ... montant)
  function remplirProduits(containerId, lineClass, produits) {
    const box = document.getElementById(containerId);
    let total = 0;
    let quantiteTotale = 0;
    box.innerHTML = "";

    produits.forEach(p => {
      const prix = Number(p.prix) || 0;
      const qte = Number(p.quantite) || 1;
      const st = prix * qte;
      total += st;
      quantiteTotale += qte;

      const ligne = document.createElement("div");
      ligne.className = lineClass;

      const nom = document.createElement("span");
      nom.textContent = p.nom + " × " + qte;

      const montant = document.createElement("strong");
      montant.textContent = MS.formatPrix(st);

      ligne.append(nom, montant);
      box.appendChild(ligne);
    });

    return { total, quantiteTotale };
  }

  function lireCommande() {
    try {
      return JSON.parse(localStorage.getItem("derniereCommande"));
    } catch (e) {
      return null;
    }
  }

  // ---------- PAGE 1 : validation-commande.html ----------
  function pageValidation() {
    const form = document.getElementById("checkoutForm");
    if (!form) return;

    const panier = MS.getPanier();
    const layout = document.getElementById("checkoutLayout");
    const empty = document.getElementById("emptyMessage");

    if (panier.length === 0) {
      layout.style.display = "none";
      empty.style.display = "block";
      return;
    }

    const r = remplirProduits("orderProducts", "order-product", panier);
    document.getElementById("quantityTotal").textContent = r.quantiteTotale;
    document.getElementById("subtotal").textContent = MS.formatPrix(r.total);
    document.getElementById("total").textContent = MS.formatPrix(r.total);

    form.addEventListener("submit", e => {
      e.preventDefault();

      const commande = {
        numero: "MS-" + Date.now(),
        client: document.getElementById("nom").value.trim(),
        telephone: document.getElementById("telephone").value.trim(),
        email: document.getElementById("email").value.trim(),
        gouvernorat: document.getElementById("gouvernorat").value,
        ville: document.getElementById("ville").value.trim(),
        adresse: document.getElementById("adresse").value.trim(),
        notes: document.getElementById("notes").value.trim(),
        paiement: document.querySelector('input[name="paiement"]:checked').value,
        produits: panier,
        total: r.total,
        statut: "En attente",
        date: new Date().toLocaleString("fr-FR")
      };

      localStorage.setItem("derniereCommande", JSON.stringify(commande));
      window.location.href = "paiement.html";
    });
  }

  // ---------- PAGE 2 : paiement.html ----------
  function pagePaiement() {
    const layout = document.getElementById("paymentLayout");
    if (!layout) return;

    const commande = lireCommande();
    const empty = document.getElementById("emptyMessage");

    if (!commande || !commande.produits || commande.produits.length === 0) {
      layout.style.display = "none";
      empty.style.display = "block";
      return;
    }

    const r = remplirProduits("orderProducts", "order-line", commande.produits);
    document.getElementById("total").textContent = MS.formatPrix(r.total);

    // appelée par le bouton onclick="confirmerPaiement()"
    window.confirmerPaiement = function () {
      const c = lireCommande();
      if (!c) {
        alert("Aucune commande à confirmer.");
        return;
      }
      c.statut = "Confirmée";
      c.paiement = "Paiement à la livraison";
      localStorage.setItem("derniereCommande", JSON.stringify(c));

      // Historique des commandes (sans doublon)
      let hist = [];
      try { hist = JSON.parse(localStorage.getItem("mystand_commandes")) || []; } catch (e) {}
      if (!hist.some(h => h.numero === c.numero)) {
        hist.push(c);
        localStorage.setItem("mystand_commandes", JSON.stringify(hist));
      }

      window.location.href = "confirmation.html";
    };
  }

  // ---------- PAGE 3 : confirmation.html ----------
  function pageConfirmation() {
    const content = document.getElementById("orderContent");
    if (!content) return;

    const commande = lireCommande();

    if (!commande || !commande.produits || commande.produits.length === 0) {
      document.getElementById("noOrder").style.display = "block";
      return;
    }

    content.style.display = "block";

    const set = (id, v) => (document.getElementById(id).textContent = v || "");
    set("orderNumber", commande.numero || "MyStand");
    set("clientName", commande.client);
    set("clientPhone", commande.telephone);
    set("clientAddress",
      [commande.adresse, commande.ville, commande.gouvernorat].filter(Boolean).join(", "));
    set("orderDate", commande.date);
    set("orderStatus", commande.statut || "Confirmée");

    const r = remplirProduits("orderProducts", "product-row", commande.produits);
    set("orderTotal", MS.formatPrix(r.total));

    // Commande terminée : on vide le panier
    localStorage.removeItem("panier");
    MS.majCompteur();
  }

  document.addEventListener("DOMContentLoaded", () => {
    pageValidation();
    pagePaiement();
    pageConfirmation();
  });
})();