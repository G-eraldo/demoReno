// ============================================================
//  CONFIG PAR DÉFAUT — utilisé si aucun paramètre URL fourni
// ============================================================
var DEFAULTS = {
  nom: "Rénov'Expert",
  annee: "2010",
  region: "Hauts-de-France",
  chantiers: "+320",
  annees: "14 ans",
  note: "4.9★",
  tel: "06 00 00 00 00",
  email: "contact@renovexpert.fr",
  horaires: "Lun–Ven 8h–18h",
  ville: "Amiens",
  zones: "Amiens,Lille,Arras,Valenciennes,Hauts-de-France",
};

// ============================================================
//  LECTURE DES PARAMÈTRES URL
//  Exemple d'URL à envoyer au prospect :
//
//  https://demo-renovation.lafabriqueducode.fr?
//    nom=Dubois+Rénovation
//    &tel=0612345678
//    &email=contact@dubois-reno.fr
//    &ville=Valenciennes
//    &region=Nord+%2859%29
//    &annee=2005
//    &chantiers=%2B280
//    &annees=19+ans
//    &note=4.8%E2%98%85
//    &horaires=Lun–Sam+7h–18h
//    &zones=Valenciennes,Lille,Douai,Lens,Cambrai
// ============================================================

function getParams() {
  var p = new URLSearchParams(window.location.search);
  var c = {};
  Object.keys(DEFAULTS).forEach(function (k) {
    c[k] = p.get(k) || DEFAULTS[k];
  });
  // Numéro propre pour le href tel:
  c.tel_href = "+33" + c.tel.replace(/\s/g, "").replace(/^0/, "");
  c.zones_arr = c.zones.split(",").map(function (z) {
    return z.trim();
  });
  return c;
}

function gid(id) {
  return document.getElementById(id);
}

document.addEventListener("DOMContentLoaded", function () {
  var C = getParams();

  // Titre onglet
  document.title = C.nom + " - Entreprise de Rénovation Générale";

  // Barre téléphone
  var pb = gid("pb-link");
  if (pb) {
    pb.href = "tel:" + C.tel_href;
    pb.textContent = C.tel;
  }

  // Logos
  var nomHtml = C.nom.replace("'", "<span>'</span>");
  var nomFtr = C.nom.replace(
    "'",
    "<span style='color:var(--accent)'>\'</span>",
  );
  if (gid("hdr-logo")) gid("hdr-logo").innerHTML = nomHtml;
  if (gid("ftr-logo")) gid("ftr-logo").innerHTML = nomFtr;

  // Hero
  if (gid("hero-badge"))
    gid("hero-badge").textContent = "📍 " + C.region + " · Depuis " + C.annee;
  if (gid("s0")) gid("s0").textContent = C.chantiers;
  if (gid("s1")) gid("s1").textContent = C.annees;
  if (gid("s2")) gid("s2").textContent = C.note;

  // Avis titre
  if (gid("avis-title"))
    gid("avis-title").innerHTML = "Ils ont fait confiance<br>à " + C.nom + ".";

  // Contact section
  if (gid("ct-tel")) {
    gid("ct-tel").href = "tel:" + C.tel_href;
    gid("ct-tel").textContent = C.tel;
  }
  if (gid("ct-mail")) {
    gid("ct-mail").href = "mailto:" + C.email;
    gid("ct-mail").textContent = C.email;
  }
  if (gid("ct-hrs")) gid("ct-hrs").textContent = C.horaires;
  if (gid("ct-zone"))
    gid("ct-zone").innerHTML =
      C.region +
      "<br><span style='font-size:12px;color:rgba(255,255,255,.4)'>" +
      C.zones_arr.slice(0, 3).join(" · ") +
      " et alentours</span>";

  // Formulaire ville placeholder
  var vp = gid("ville-placeholder");
  if (vp) vp.placeholder = C.ville;

  // CTA
  if (gid("cta-btn")) {
    gid("cta-btn").href = "tel:" + C.tel_href;
    gid("cta-btn").textContent = C.tel;
  }

  // Footer
  if (gid("ftr-tel")) gid("ftr-tel").textContent = "📞 " + C.tel;
  if (gid("ftr-mail")) gid("ftr-mail").textContent = "✉️ " + C.email;
  if (gid("ftr-hrs")) gid("ftr-hrs").textContent = "🕒 " + C.horaires;
  if (gid("ftr-desc"))
    gid("ftr-desc").textContent =
      "Entreprise de rénovation générale dans les " +
      C.region +
      " depuis " +
      C.annee +
      ". Artisans qualifiés, garantie décennale, devis gratuit.";
  if (gid("ftr-copy"))
    gid("ftr-copy").textContent = "© 2026 " + C.nom + ". Tous droits réservés.";

  var zLinks = document.querySelectorAll("#ftr-zones a");
  C.zones_arr.forEach(function (z, i) {
    if (zLinks[i]) zLinks[i].textContent = z;
  });

  // Burger
  var burger = document.querySelector(".burger"),
    nav = document.querySelector(".nav-links");
  if (burger) {
    burger.addEventListener("click", function () {
      var o = nav.style.display === "flex";
      nav.style.display = o ? "none" : "flex";
      if (!o) {
        nav.style.cssText +=
          "flex-direction:column;position:absolute;top:100%;left:0;right:0;background:#1c1917;padding:20px 40px;gap:16px;z-index:999;";
      }
    });
  }

  // Smooth scroll
  document.querySelectorAll("a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var t = document.querySelector(a.getAttribute("href"));
      if (t) t.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Animations
  var obs = new IntersectionObserver(
    function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".presta-card,.real-card,.avis-card,.confiance-list li")
    .forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      obs.observe(el);
    });
});
