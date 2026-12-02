(function () {
  "use strict";

  var copy = {
    fr: {
      "meta.title": "LeyLeyMtl @ Elna — Bistro casher",
      "meta.description":
        "Bistro casher MK au Carré Décarie, Côte Saint-Luc. Petit-déjeuner, salades, poke, sandwichs et pâtes. Lundi au jeudi 9 h à 15 h 15, vendredi 9 h à 13 h.",
      skip: "Aller à la carte",
      langLabel: "Langue",
      navLabel: "Sections",
      phoneAria: "Appeler LeyLeyMtl",
      orderCta: "Uber Eats",
      orderCtaAria: "Commander sur Uber Eats, ouvre un nouvel onglet",
      eyebrow: "Bistro casher · Carré Décarie",
      navMenu: "La carte",
      navHours: "Heures",
      navVisit: "Visite",
      navOrder: "Commander",
      kicker: "Certifié casher MK — produits laitiers, parve et poisson",
      lede: "Leyley's Bistro, au Carré Décarie chez Elna Medical. Le petit-déjeuner se sert jusqu'à 11 h, et la salle reste ouverte l'après-midi.",
      cert: "Voir le certificat MK",
      certAria: "Certificat casher MK, ouvre un nouvel onglet",
      factBreakfast: "Petit-déjeuner 9 h – 11 h",
      factKosher: "MK · laitier, parve et poisson",
      factRoom: "40 places · foyer",
      factUber: "Uber Eats 4.8★",
      liked: "Le plus aimé",
      menuTitle: "La carte",
      menuIntro: "Les plats en vedette, et leur prix.",
      catBreakfast: "Petit-déjeuner",
      breakfastNote: "Servi de 9 h à 11 h",
      "dish.thai": "Thon thaï",
      "dish.sabih": "Pita sabih",
      "dish.mushroom": "Melt aux champignons",
      "dish.penne": "Penne à la vodka",
      "dish.salmon": "Fettuccini Alfredo au saumon",
      "dish.rolls": "Rouleaux asiatiques",
      "dish.acai": "Bol açaí",
      "badge.liked": "Le plus aimé",
      "badge.popular": "Populaire",
      catSalads: "Salades signatures",
      catPoke: "Ley's Poke",
      catSand: "Sandwichs et focaccia",
      catPasta: "Pâtes et tapas",
      catBowls: "Smoothies, açaí et muffins",
      hoursTitle: "Heures",
      hoursMh: "Lundi – jeudi",
      hoursMhTime: "9 h – 15 h 15",
      hoursFri: "Vendredi",
      hoursFriTime: "9 h – 13 h",
      hoursSs: "Samedi – dimanche",
      hoursSsTime: "Fermé",
      hoursBk: "Petit-déjeuner",
      hoursBkTime: "9 h – 11 h",
      visitTitle: "Visite",
      visitPlace: "Carré Décarie · Elna Medical",
      visitAddress: "6900 Bd Décarie, bureau M240, Côte Saint-Luc, QC H3X 2T5",
      amenityPark: "Stationnement gratuit",
      amenityAccess: "Accessible en fauteuil roulant",
      amenityFire: "Sièges près du foyer",
      amenityWifi: "Wi-Fi gratuit",
      directions: "Itinéraire",
      directionsAria: "Itinéraire vers le bistro, ouvre un nouvel onglet",
      orderTitle: "Commander",
      orderLead: "La salle compte 40 places, et la maison prend aussi les événements et le traiteur. Pour emporter, Uber Eats est à 4.8★ sur plus de 230 évaluations.",
      orderBtn: "Commander sur Uber Eats",
      uberStat: "Uber Eats 4.8★ · plus de 230 évaluations",
      googleStat: "Google 4.2★ · 80 avis",
      roomStat: "40 places · événements et traiteur",
      footerKosher: "Certifié casher MK — produits laitiers, parve et poisson.",
      footerHours: "Lun–jeu 9 h – 15 h 15 · Ven 9 h – 13 h · Sam–dim fermé"
    },
    en: {
      "meta.title": "LeyLeyMtl @ Elna — Kosher bistro",
      "meta.description":
        "MK kosher bistro in Decarie Square, Côte Saint-Luc. Breakfast, salads, poke, sandwiches, and pasta. Monday to Thursday 9:00 AM–3:15 PM, Friday 9:00 AM–1:00 PM.",
      skip: "Skip to the menu",
      langLabel: "Language",
      navLabel: "Sections",
      phoneAria: "Call LeyLeyMtl",
      orderCta: "Uber Eats",
      orderCtaAria: "Order on Uber Eats, opens a new tab",
      eyebrow: "Kosher bistro · Decarie Square",
      navMenu: "Menu",
      navHours: "Hours",
      navVisit: "Visit",
      navOrder: "Order",
      kicker: "MK Kosher certified — dairy, pareve and fish",
      lede: "Leyley's Bistro, inside Decarie Square at Elna Medical. Breakfast is served until 11:00 AM, and the dining room stays open through the afternoon.",
      cert: "View the MK certificate",
      certAria: "MK kosher certificate, opens a new tab",
      factBreakfast: "Breakfast 9:00 – 11:00 AM",
      factKosher: "MK · dairy, pareve and fish",
      factRoom: "40 seats · fireplace",
      factUber: "Uber Eats 4.8★",
      liked: "#1 Most liked",
      menuTitle: "Menu",
      menuIntro: "Featured dishes, with their prices.",
      catBreakfast: "Breakfast",
      breakfastNote: "Served 9:00 – 11:00 AM",
      "dish.thai": "Thaï Tuna",
      "dish.sabih": "Sabih Pita",
      "dish.mushroom": "Mushroom Melt",
      "dish.penne": "Penne with Vodka",
      "dish.salmon": "Salmon Fettuccini Alfredo",
      "dish.rolls": "Asian Rolls",
      "dish.acai": "Açaí Bowl",
      "badge.liked": "#1 Most liked",
      "badge.popular": "Popular",
      catSalads: "Signature salads",
      catPoke: "Ley's Poke",
      catSand: "Sandwiches and focaccia",
      catPasta: "Specialty pasta and tapas",
      catBowls: "Smoothies, açaí and muffins",
      hoursTitle: "Hours",
      hoursMh: "Monday – Thursday",
      hoursMhTime: "9:00 AM – 3:15 PM",
      hoursFri: "Friday",
      hoursFriTime: "9:00 AM – 1:00 PM",
      hoursSs: "Saturday – Sunday",
      hoursSsTime: "Closed",
      hoursBk: "Breakfast",
      hoursBkTime: "9:00 – 11:00 AM",
      visitTitle: "Visit",
      visitPlace: "Decarie Square · Elna Medical",
      visitAddress: "6900 Bd Décarie, Suite M240, Côte Saint-Luc, QC H3X 2T5",
      amenityPark: "Free parking",
      amenityAccess: "Wheelchair accessible",
      amenityFire: "Fireplace seating",
      amenityWifi: "Free Wi-Fi",
      directions: "Directions",
      directionsAria: "Directions to the bistro, opens a new tab",
      orderTitle: "Order",
      orderLead: "The dining room seats 40, and the house also takes events and catering. For takeout, Uber Eats sits at 4.8★ from 230+ ratings.",
      orderBtn: "Order on Uber Eats",
      uberStat: "Uber Eats 4.8★ · 230+ ratings",
      googleStat: "Google 4.2★ · 80 reviews",
      roomStat: "40 seats · events and catering",
      footerKosher: "MK Kosher certified — dairy, pareve and fish.",
      footerHours: "Mon–Thu 9:00 AM – 3:15 PM · Fri 9:00 AM – 1:00 PM · Sat–Sun closed"
    }
  };

  var buttons = document.querySelectorAll("[data-set-lang]");

  function apply(lang) {
    var pack = copy[lang] || copy.fr;
    var chosen = copy[lang] ? lang : "fr";
    document.documentElement.lang = chosen;
    document.title = pack["meta.title"];
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", pack["meta.description"]);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(pack, key)) el.textContent = pack[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(pack, key)) el.setAttribute("aria-label", pack[key]);
    });

    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-set-lang") === chosen;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try {
      localStorage.setItem("leyley-lang", chosen);
    } catch (err) {
      /* private mode */
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"));
    });
  });

  var stored = "fr";
  try {
    var saved = localStorage.getItem("leyley-lang");
    if (saved === "en" || saved === "fr") stored = saved;
  } catch (err) {
    stored = "fr";
  }
  apply(stored);
})();
