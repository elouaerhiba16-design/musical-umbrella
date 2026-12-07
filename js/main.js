const MS = {
  getPanier() {
    try {
      const d = JSON.parse(localStorage.getItem("panier")) || [];
      return d.map(p => ({
        id: p.id || null,
        nom: p.nom || p.name || "Produit",
        prix: Number(p.prix ?? p.price) || 0,
        quantite: Number(p.quantite ?? p.quantity) || 1,
        boutique: p.boutique || p.shop || "",
        image: p.image || "",
        icon: p.icon || "🛍️"
      }));
    } catch (e) {
      return [];
    }
  },

  savePanier(p) {
    localStorage.setItem("panier", JSON.stringify(p));
    MS.majCompteur();
  },

  formatPrix(n) {
    return Number(n).toFixed(3) + " DT";
  },

  nbArticles() {
    return MS.getPanier().reduce((s, p) => s + p.quantite, 0);
  },

  // Badge avec le nombre d'articles sur le lien "Mon panier"
  majCompteur() {
    const n = MS.nbArticles();
    document.querySelectorAll('a[href="panier.html"]').forEach(a => {
      let b = a.querySelector(".cart-badge");
      if (!b) {
        b = document.createElement("span");
        b.className = "cart-badge";
        b.style.cssText =
          "display:inline-block;margin-left:6px;min-width:20px;padding:1px 6px;" +
          "border-radius:20px;background:#7651E8;color:#fff;font-size:12px;" +
          "font-weight:700;text-align:center";
        a.appendChild(b);
      }
      b.textContent = n;
      b.style.display = n > 0 ? "inline-block" : "none";
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MS.majCompteur();
});
window.addEventListener("storage", MS.majCompteur);