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
globalThis.IMAGES_ETAPES = {"a01":[3,7],"h01":[4],"h32":[3],"a12":[4,5],"h10":[3],"h46":[3],"h11":[6],"h47":[3],"a15":[3,4],"h12":[3],"h48":[4],"h13":[3],"h49":[5],"a17":[5],"h14":[3],"h50":[3],"a18":[4,5],"h15":[3],"h51":[4],"h16":[3],"h52":[5],"a20":[4],"h17":[5],"h53":[3],"a23":[2,4,5],"h18":[3],"h54":[3],"h19":[3],"h56":[4],"h02":[3],"h35":[3],"h20":[4],"h57":[3],"a24":[1,2,5,6],"h21":[5],"h58":[3],"h22":[5],"h59":[3],"h23":[3],"h60":[3],"h24":[4],"p02":[3],"a25":[3,4],"h25":[5],"p03":[4],"h26":[3],"p04":[4],"a26":[1,2,3,5,6],"h27":[3],"h36":[2],"h28":[2],"h42":[6],"h29":[4],"h44":[4],"a04":[4,6],"h03":[3],"h37":[3],"h30":[3],"h55":[5],"h31":[3],"p01":[3],"a27":[2,4],"h33":[3],"p05":[4],"h34":[3],"p06":[4],"a28":[6],"p07":[3],"a29":[5],"p08":[3],"a30":[4,6],"p09":[4],"p10":[3],"a32":[4,5,6],"p11":[3],"p12":[3],"h04":[3],"h38":[3],"p13":[3],"a33":[3],"p14":[4],"a35":[6],"p15":[5],"a36":[2,4],"p16":[3],"p17":[4],"a37":[2],"p18":[3],"a40":[4,5],"p19":[3],"p20":[2],"a41":[3,6],"p21":[4],"p22":[4],"a06":[5],"h05":[3],"h39":[3],"a42":[4,5],"p23":[5],"p24":[4],"a46":[4,5],"p25":[3],"p26":[3],"a49":[2,3,4],"p27":[2],"p28":[4],"p29":[3],"a50":[4],"p30":[4],"a52":[2,4,5],"p31":[3],"p32":[4],"a07":[4,5],"h06":[3],"h40":[4],"p33":[3],"a53":[4],"p34":[3],"a55":[4,6],"p35":[3],"p36":[5],"p37":[4],"p38":[4],"p39":[2],"p40":[6],"p41":[4],"p43":[3],"h07":[3],"h41":[3],"a09":[4],"h08":[3],"h43":[6],"a10":[5],"h09":[2],"h45":[3]};
/* Noms réels des fichiers d'images d'étapes (GitHub préfixe un numéro à l'envoi). */
globalThis.FICHIERS_ETAPES = {"a01-3":"1-a01-3.webp","h01-4":"1-h01-4.webp","h32-3":"1-h32-3.webp","a12-4":"10-a12-4.webp","h10-3":"10-h10-3.webp","h46-3":"10-h46-3.webp","a12-5":"11-a12-5.webp","h11-6":"11-h11-6.webp","h47-3":"11-h47-3.webp","a15-3":"12-a15-3.webp","h12-3":"12-h12-3.webp","h48-4":"12-h48-4.webp","a15-4":"13-a15-4.webp","h13-3":"13-h13-3.webp","h49-5":"13-h49-5.webp","a17-5":"14-a17-5.webp","h14-3":"14-h14-3.webp","h50-3":"14-h50-3.webp","a18-4":"15-a18-4.webp","h15-3":"15-h15-3.webp","h51-4":"15-h51-4.webp","a18-5":"16-a18-5.webp","h16-3":"16-h16-3.webp","h52-5":"16-h52-5.webp","a20-4":"17-a20-4.webp","h17-5":"17-h17-5.webp","h53-3":"17-h53-3.webp","a23-2":"18-a23-2.webp","h18-3":"18-h18-3.webp","h54-3":"18-h54-3.webp","a23-4":"19-a23-4.webp","h19-3":"19-h19-3.webp","h56-4":"19-h56-4.webp","a01-7":"2-a01-7.webp","h02-3":"2-h02-3.webp","h35-3":"2-h35-3.webp","a23-5":"20-a23-5.webp","h20-4":"20-h20-4.webp","h57-3":"20-h57-3.webp","a24-1":"21-a24-1.webp","h21-5":"21-h21-5.webp","h58-3":"21-h58-3.webp","a24-2":"22-a24-2.webp","h22-5":"22-h22-5.webp","h59-3":"22-h59-3.webp","a24-5":"23-a24-5.webp","h23-3":"23-h23-3.webp","h60-3":"23-h60-3.webp","a24-6":"24-a24-6.webp","h24-4":"24-h24-4.webp","p02-3":"24-p02-3.webp","a25-3":"25-a25-3.webp","h25-5":"25-h25-5.webp","p03-4":"25-p03-4.webp","a25-4":"26-a25-4.webp","h26-3":"26-h26-3.webp","p04-4":"26-p04-4.webp","a26-1":"27-a26-1.webp","h27-3":"27-h27-3.webp","h36-2":"27-h36-2.webp","a26-2":"28-a26-2.webp","h28-2":"28-h28-2.webp","h42-6":"28-h42-6.webp","a26-3":"29-a26-3.webp","h29-4":"29-h29-4.webp","h44-4":"29-h44-4.webp","a04-4":"3-a04-4.webp","h03-3":"3-h03-3.webp","h37-3":"3-h37-3.webp","a26-5":"30-a26-5.webp","h30-3":"30-h30-3.webp","h55-5":"30-h55-5.webp","a26-6":"31-a26-6.webp","h31-3":"31-h31-3.webp","p01-3":"31-p01-3.webp","a27-2":"32-a27-2.webp","h33-3":"32-h33-3.webp","p05-4":"32-p05-4.webp","a27-4":"33-a27-4.webp","h34-3":"33-h34-3.webp","p06-4":"33-p06-4.webp","a28-6":"34-a28-6.webp","p07-3":"34-p07-3.webp","a29-5":"35-a29-5.webp","p08-3":"35-p08-3.webp","a30-4":"36-a30-4.webp","p09-4":"36-p09-4.webp","a30-6":"37-a30-6.webp","p10-3":"37-p10-3.webp","a32-4":"38-a32-4.webp","p11-3":"38-p11-3.webp","a32-5":"39-a32-5.webp","p12-3":"39-p12-3.webp","a04-6":"4-a04-6.webp","h04-3":"4-h04-3.webp","h38-3":"4-h38-3.webp","a32-6":"40-a32-6.webp","p13-3":"40-p13-3.webp","a33-3":"41-a33-3.webp","p14-4":"41-p14-4.webp","a35-6":"42-a35-6.webp","p15-5":"42-p15-5.webp","a36-2":"43-a36-2.webp","p16-3":"43-p16-3.webp","a36-4":"44-a36-4.webp","p17-4":"44-p17-4.webp","a37-2":"45-a37-2.webp","p18-3":"45-p18-3.webp","a40-4":"46-a40-4.webp","p19-3":"46-p19-3.webp","a40-5":"47-a40-5.webp","p20-2":"47-p20-2.webp","a41-3":"48-a41-3.webp","p21-4":"48-p21-4.webp","a41-6":"49-a41-6.webp","p22-4":"49-p22-4.webp","a06-5":"5-a06-5.webp","h05-3":"5-h05-3.webp","h39-3":"5-h39-3.webp","a42-4":"50-a42-4.webp","p23-5":"50-p23-5.webp","a42-5":"51-a42-5.webp","p24-4":"51-p24-4.webp","a46-4":"52-a46-4.webp","p25-3":"52-p25-3.webp","a46-5":"53-a46-5.webp","p26-3":"53-p26-3.webp","a49-2":"54-a49-2.webp","p27-2":"54-p27-2.webp","a49-3":"55-a49-3.webp","p28-4":"55-p28-4.webp","a49-4":"56-a49-4.webp","p29-3":"56-p29-3.webp","a50-4":"57-a50-4.webp","p30-4":"57-p30-4.webp","a52-2":"58-a52-2.webp","p31-3":"58-p31-3.webp","a52-4":"59-a52-4.webp","p32-4":"59-p32-4.webp","a07-4":"6-a07-4.webp","h06-3":"6-h06-3.webp","h40-4":"6-h40-4.webp","a52-5":"60-a52-5.webp","p33-3":"60-p33-3.webp","a53-4":"61-a53-4.webp","p34-3":"61-p34-3.webp","a55-4":"62-a55-4.webp","p35-3":"62-p35-3.webp","a55-6":"63-a55-6.webp","p36-5":"63-p36-5.webp","p37-4":"64-p37-4.webp","p38-4":"65-p38-4.webp","p39-2":"66-p39-2.webp","p40-6":"67-p40-6.webp","p41-4":"68-p41-4.webp","p43-3":"69-p43-3.webp","a07-5":"7-a07-5.webp","h07-3":"7-h07-3.webp","h41-3":"7-h41-3.webp","a09-4":"8-a09-4.webp","h08-3":"8-h08-3.webp","h43-6":"8-h43-6.webp","a10-5":"9-a10-5.webp","h09-2":"9-h09-2.webp","h45-3":"9-h45-3.webp"};
