/* Aujourd'hui : besoin calorique, journal du jour, ajustement du repas du soir.
   Module pur (sans DOM), testable en node. Tout est calculé sur l'appareil.
   Les calories sont des estimations : elles ne remplacent pas un avis médical. */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.AUJOURDHUI = factory();
})(typeof self !== "undefined" ? self : globalThis, function () {
  const ACTIVITES = { sedentaire: 1.2, leger: 1.375, modere: 1.55, intense: 1.725 };
  const KCAL_MIN = 1200, KCAL_MAX = 4000;   // bornes de la cible affichée
  const FACTEUR_FECULENTS_MIN = 0.4;        // jamais moins de 40 % des féculents prévus
  const BUDGET_REPAS_MIN = 250;             // en dessous, on n'ajuste pas : repas léger conseillé

  // Mifflin-St Jeor x niveau d'activité, arrondi à 10 kcal. null si une donnée est invalide.
  function besoinKcal(p) {
    if (!p || !ACTIVITES[p.activite]) return null;
    const age = +p.age, poids = +p.poids, taille = +p.taille;
    if (!(age >= 15 && age <= 100) || !(poids >= 30 && poids <= 250) || !(taille >= 120 && taille <= 230)) return null;
    if (p.sexe !== "homme" && p.sexe !== "femme") return null;
    const base = 10 * poids + 6.25 * taille - 5 * age + (p.sexe === "homme" ? 5 : -161);
    const v = Math.round(base * ACTIVITES[p.activite] / 10) * 10;
    return Math.max(KCAL_MIN, Math.min(KCAL_MAX, v));
  }

  // Journal : entrées {nom, kcal} ; somme ignorant les valeurs invalides
  function totalMange(entrees) {
    return (Array.isArray(entrees) ? entrees : []).reduce((a, e) => {
      const k = e && Number.isFinite(+e.kcal) ? Math.max(0, Math.min(5000, +e.kcal)) : 0;
      return a + k;
    }, 0);
  }

  // kcal par portion, total et part des féculents. ING fournit kcal/100 g et rayon. null si une valeur manque.
  function kcalRecette(ing, ING, portions) {
    let tot = 0, fec = 0;
    for (const [k, g] of ing) {
      const i = ING[k];
      if (!i || i.kcal == null) return null;
      const c = i.kcal * g / 100;
      tot += c;
      if (i.rayon === "feculents") fec += c;
    }
    return { portion: tot / portions, feculents: fec / portions };
  }

  /* Ajuste le repas du soir. Entrées : kcal du plat (portion, féculents), cible du jour, kcal déjà mangées.
     Sortie : { facteurFeculents, kcalApres, etat, message }
     etat : "inchange" | "ajuste" | "juste" (réduction maximale insuffisante) | "budget" (budget presque épuisé) | "info" */
  function ajusterRepas(plat, cible, dejaMange, options) {
    const opt = options || {};
    if (!plat || !Number.isFinite(plat.portion) || !Number.isFinite(cible) || cible <= 0)
      return { facteurFeculents: 1, kcalApres: plat ? plat.portion : null, etat: "info", message: "Calories non calculables pour ce plat : aucun ajustement." };
    const reste = cible - Math.max(0, dejaMange || 0);
    if (opt.sante && opt.sante.includes("dt1"))
      return { facteurFeculents: 1, kcalApres: plat.portion, etat: "info", message: "Avec un diabète de type 1, ne change pas tes quantités de glucides sans l'avis de ton équipe soignante. Il te reste environ " + Math.max(0, Math.round(reste)) + " kcal aujourd'hui." };
    if (plat.portion <= reste)
      return { facteurFeculents: 1, kcalApres: plat.portion, etat: "inchange", message: "Le repas rentre dans ta cible du jour (il te reste environ " + Math.round(reste) + " kcal)." };
    if (reste < BUDGET_REPAS_MIN)
      return { facteurFeculents: 1, kcalApres: plat.portion, etat: "budget", message: "Ta cible du jour est presque atteinte. Je ne réduis pas le repas en dessous d'un minimum : prends une portion légère, ou garde-le tel quel si tu as faim." };
    const besoin = plat.portion - reste;
    const reductible = plat.feculents * (1 - FACTEUR_FECULENTS_MIN);
    if (plat.feculents > 0 && reductible >= besoin) {
      const f = Math.round((1 - besoin / plat.feculents) * 100) / 100;
      return { facteurFeculents: f, kcalApres: Math.round(plat.portion - plat.feculents * (1 - f)), etat: "ajuste", message: "Féculents réduits à " + Math.round(f * 100) + " % de la portion prévue pour rester dans ta cible du jour. Les autres ingrédients ne changent pas." };
    }
    const apres = plat.portion - reductible;
    return { facteurFeculents: FACTEUR_FECULENTS_MIN, kcalApres: Math.round(apres), etat: "juste", message: "Même avec des féculents réduits au minimum (" + Math.round(FACTEUR_FECULENTS_MIN * 100) + " %), ce repas dépasse ta cible du jour d'environ " + Math.round(apres - reste) + " kcal. Choisis un autre plat plus léger si tu veux rester dans ta cible." };
  }

  return { ACTIVITES, KCAL_MIN, KCAL_MAX, FACTEUR_FECULENTS_MIN, BUDGET_REPAS_MIN, besoinKcal, totalMange, kcalRecette, ajusterRepas };
});
