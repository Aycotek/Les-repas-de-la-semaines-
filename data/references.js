// Références nutritionnelles - sources officielles ANSES / PNNS (voir SOURCES.md)
globalThis.REFERENCES = {
  // RNP / AS adulte par jour (ANSES, actualisation 2016-2021)
  rnp: {
    homme: { proteines_g_par_kg: 0.83, fibres_g: 30, calcium_mg: 950, fer_mg: 11, magnesium_mg: 420,
      potassium_mg: 3500, zinc_mg: 11.7, selenium_ug: 70, vitamineC_mg: 110, vitamineD_ug: 15,
      vitamineB9_ug: 330, vitamineB12_ug: 4, vitamineE_mg: 10, vitamineB1_mg: 1.2, vitamineB6_mg: 1.7 },
    femme: { proteines_g_par_kg: 0.83, fibres_g: 30, calcium_mg: 950, fer_mg: 16, magnesium_mg: 360,
      potassium_mg: 3500, zinc_mg: 9.3, selenium_ug: 70, vitamineC_mg: 110, vitamineD_ug: 15,
      vitamineB9_ug: 330, vitamineB12_ug: 4, vitamineE_mg: 9, vitamineB1_mg: 1.1, vitamineB6_mg: 1.6 }
  },
  poidsReference: { homme: 70, femme: 60 },
  limites: { sel_g: 5, ags_pct_energie: 12, sucres_libres_g: 50 },
  // Repères de consommation PNNS 2019 (confirmés PNNS 5, 2026-2030) - par personne
  reperes: {
    fruitsLegumes_par_jour: 5,          // portions, ex. 3 légumes + 2 fruits
    legumineuses_fois_par_semaine: 2,
    feculentComplet_par_jour: 1,
    poisson_fois_par_semaine: 2,        // dont 1 gras
    produitsLaitiers_par_jour: 2,
    fruitsACoque_g_par_jour: 30,
    viandeRouge_g_max_par_semaine: 500, // hors volaille
    charcuterie_g_max_par_semaine: 150
  },
  mois: ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],
  saisons: { hiver: [12,1,2], printemps: [3,4,5], ete: [6,7,8], automne: [9,10,11] },
  // Fruits et légumes de saison en France métropolitaine (mangerbouger.fr, listes mensuelles)
  calendrier: {
    legumes: {
      1:["betterave","carotte","céleri","chou","chou de Bruxelles","chou-fleur","endive","épinard","fenouil","oignon","poireau","pomme de terre","potiron","topinambour"],
      2:["betterave","carotte","céleri","chou","chou de Bruxelles","chou-fleur","endive","épinard","fenouil","oignon","poireau","pomme de terre","potiron"],
      3:["artichaut","asperge","betterave","carotte","chou","chou-fleur","endive","épinard","fenouil","navet","oignon","poireau","pomme de terre","radis"],
      4:["artichaut","asperge","carotte","chou-fleur","épinard","fenouil","laitue","navet","petit pois","oignon nouveau","poireau","pomme de terre nouvelle","radis"],
      5:["artichaut","asperge","aubergine","carotte","courgette","épinard","fenouil","fève","laitue","navet","petit pois","oignon nouveau","pomme de terre nouvelle","radis","tomate"],
      6:["artichaut","aubergine","betterave","carotte","concombre","courgette","épinard","fenouil","fève","haricot vert","laitue","petit pois","poivron","pomme de terre nouvelle","radis","tomate"],
      7:["aubergine","betterave","carotte","concombre","courgette","fenouil","haricot vert","laitue","maïs","melon","poivron","pomme de terre","tomate"],
      8:["aubergine","betterave","carotte","concombre","courgette","fenouil","haricot vert","laitue","maïs","melon","poivron","pomme de terre","tomate"],
      9:["aubergine","betterave","carotte","céleri","chou","concombre","courgette","épinard","fenouil","haricot vert","maïs","poivron","pomme de terre","potiron","tomate"],
      10:["betterave","carotte","céleri","champignon","chou","chou-fleur","courge","épinard","fenouil","oignon","poireau","pomme de terre","potiron"],
      11:["betterave","carotte","céleri","champignon","chou","chou de Bruxelles","chou-fleur","courge","endive","épinard","fenouil","oignon","poireau","pomme de terre","potiron"],
      12:["betterave","carotte","céleri","chou","chou de Bruxelles","chou-fleur","endive","épinard","fenouil","oignon","poireau","pomme de terre","potiron","topinambour"]
    },
    fruits: {
      1:["citron","clémentine","kiwi","orange","poire","pomme"],2:["citron","clémentine","kiwi","orange","poire","pomme"],
      3:["citron","kiwi","orange","poire","pomme"],4:["fraise","pamplemousse","pomme","rhubarbe"],
      5:["cerise","fraise","pamplemousse","rhubarbe"],6:["abricot","cerise","fraise","framboise","melon","pêche","rhubarbe"],
      7:["abricot","brugnon","figue","framboise","melon","mûre","nectarine","pastèque","pêche","prune"],
      8:["abricot","brugnon","figue","framboise","melon","mûre","nectarine","pastèque","pêche","poire","prune"],
      9:["figue","mûre","poire","pomme","prune","raisin"],10:["châtaigne","coing","kiwi","poire","pomme","raisin"],
      11:["châtaigne","clémentine","coing","kiwi","poire","pomme"],12:["châtaigne","citron","clémentine","kiwi","orange","poire","pomme"]
    }
  }
};

/* Images d'étapes : id de recette -> nombre d'images disponibles (fichiers assets/etapes/<id>-<n>.webp, n à partir de 1). Vide tant qu'aucune image n'est publiée. */
globalThis.IMAGES_ETAPES = {"a01":[3,7],"a04":[4,6],"a06":[5],"a07":[4,5],"a09":[4],"a10":[5],"a12":[4,5],"a15":[3,4],"a17":[5],"a18":[4,5],"a20":[4],"a23":[2,4,5],"a24":[1,2,5,6],"a25":[3,4],"a26":[1,2,3,5,6],"a27":[2,4],"a28":[6],"a29":[5],"a30":[4,6],"a32":[4,5,6],"a33":[3],"a35":[6],"a36":[2,4],"a37":[2],"a40":[4,5],"a41":[3,6],"a42":[4,5],"a46":[4,5],"a49":[2,3,4],"a50":[4],"a52":[2,4,5],"a53":[4],"a55":[4,6]};

/* Noms réels des fichiers d'images d'étapes (GitHub préfixe un numéro à l'envoi). */
globalThis.FICHIERS_ETAPES = {"a01-3":"1-a01-3.webp","a12-4":"10-a12-4.webp","a12-5":"11-a12-5.webp","a15-3":"12-a15-3.webp","a15-4":"13-a15-4.webp","a17-5":"14-a17-5.webp","a18-4":"15-a18-4.webp","a18-5":"16-a18-5.webp","a20-4":"17-a20-4.webp","a23-2":"18-a23-2.webp","a23-4":"19-a23-4.webp","a01-7":"2-a01-7.webp","a23-5":"20-a23-5.webp","a24-1":"21-a24-1.webp","a24-2":"22-a24-2.webp","a24-5":"23-a24-5.webp","a24-6":"24-a24-6.webp","a25-3":"25-a25-3.webp","a25-4":"26-a25-4.webp","a26-1":"27-a26-1.webp","a26-2":"28-a26-2.webp","a26-3":"29-a26-3.webp","a04-4":"3-a04-4.webp","a26-5":"30-a26-5.webp","a26-6":"31-a26-6.webp","a27-2":"32-a27-2.webp","a27-4":"33-a27-4.webp","a28-6":"34-a28-6.webp","a29-5":"35-a29-5.webp","a30-4":"36-a30-4.webp","a30-6":"37-a30-6.webp","a32-4":"38-a32-4.webp","a32-5":"39-a32-5.webp","a04-6":"4-a04-6.webp","a32-6":"40-a32-6.webp","a33-3":"41-a33-3.webp","a35-6":"42-a35-6.webp","a36-2":"43-a36-2.webp","a36-4":"44-a36-4.webp","a37-2":"45-a37-2.webp","a40-4":"46-a40-4.webp","a40-5":"47-a40-5.webp","a41-3":"48-a41-3.webp","a41-6":"49-a41-6.webp","a06-5":"5-a06-5.webp","a42-4":"50-a42-4.webp","a42-5":"51-a42-5.webp","a46-4":"52-a46-4.webp","a46-5":"53-a46-5.webp","a49-2":"54-a49-2.webp","a49-3":"55-a49-3.webp","a49-4":"56-a49-4.webp","a50-4":"57-a50-4.webp","a52-2":"58-a52-2.webp","a52-4":"59-a52-4.webp","a07-4":"6-a07-4.webp","a52-5":"60-a52-5.webp","a53-4":"61-a53-4.webp","a55-4":"62-a55-4.webp","a55-6":"63-a55-6.webp","a07-5":"7-a07-5.webp","a09-4":"8-a09-4.webp","a10-5":"9-a10-5.webp"};
