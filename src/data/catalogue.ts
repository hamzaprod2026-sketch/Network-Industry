import boulonnerie from "@/assets/cat-boulonnerie.jpg";
import outillage from "@/assets/cat-outillage.jpg";
import electroportatif from "@/assets/cat-electroportatif.jpg";
import soudage from "@/assets/cat-soudage.jpg";
import roues from "@/assets/cat-roues.jpg";

export type CategoryId =
  | "boulonnerie"
  | "outillage"
  | "electroportatif"
  | "soudage"
  | "roues";

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  reference: string;
  summary: string;
  specs: { label: string; value: string }[];
}

export const categories: Category[] = [
  {
    id: "boulonnerie",
    name: "Boulonnerie & Visserie",
    short: "Fixation industrielle",
    description:
      "Vis, boulons, écrous, rondelles, goujons et tiges filetées en acier zingué, inox A2/A4 et haute résistance, du M3 au M36.",
    image: boulonnerie,
  },
  {
    id: "outillage",
    name: "Outillage Professionnel",
    short: "Outillage à main",
    description:
      "Clés, douilles, pinces, tournevis, serrage et mesure : de l'outil unitaire au servante d'atelier complète.",
    image: outillage,
  },
  {
    id: "electroportatif",
    name: "Outillage Électroportatif",
    short: "Machines portatives",
    description:
      "Perceuses, visseuses, meuleuses, perforateurs et scies filaires ou sur batterie pour usage intensif.",
    image: electroportatif,
  },
  {
    id: "soudage",
    name: "Soudage & Oxycoupage",
    short: "Assemblage & découpe",
    description:
      "Postes à souder MMA/MIG/TIG, chalumeaux, détendeurs, électrodes, fils fourrés et équipements de protection.",
    image: soudage,
  },
  {
    id: "roues",
    name: "Roues & Roulettes",
    short: "Manutention",
    description:
      "Roues et roulettes pivotantes, fixes, à frein, caoutchouc, polyuréthane ou fonte, de 50 à 1 500 kg par roue.",
    image: roues,
  },
];

export const products: Product[] = [
  {
    id: "vis-thc-inox",
    name: "Vis tête hexagonale INOX A2",
    category: "boulonnerie",
    reference: "NI-BV-1201",
    summary:
      "Vis DIN 933 en inox A2, filetage total, idéale en environnement humide ou agroalimentaire.",
    specs: [
      { label: "Norme", value: "DIN 933 / ISO 4017" },
      { label: "Matière", value: "Inox A2 (304)" },
      { label: "Diamètres", value: "M4 à M20" },
      { label: "Longueurs", value: "10 à 200 mm" },
      { label: "Conditionnement", value: "Boîte de 100 ou vrac" },
    ],
  },
  {
    id: "boulon-hr-88",
    name: "Boulonnerie haute résistance 8.8",
    category: "boulonnerie",
    reference: "NI-BV-2304",
    summary:
      "Ensemble vis + écrou + rondelles classe 8.8 zingué blanc pour assemblages structurels.",
    specs: [
      { label: "Classe", value: "8.8 — 800 N/mm²" },
      { label: "Traitement", value: "Zingué blanc / bichromaté" },
      { label: "Diamètres", value: "M8 à M36" },
      { label: "Application", value: "Charpente, structure, châssis" },
      { label: "Certificat", value: "Sur demande (3.1)" },
    ],
  },
  {
    id: "cheville-metal",
    name: "Chevilles métalliques à expansion",
    category: "boulonnerie",
    reference: "NI-BV-3110",
    summary:
      "Ancrage mécanique pour béton fissuré et non fissuré, pose traversante rapide.",
    specs: [
      { label: "Support", value: "Béton, pierre naturelle" },
      { label: "Diamètres", value: "M6 à M20" },
      { label: "Matière", value: "Acier zingué / inox A4" },
      { label: "Charge", value: "Jusqu'à 25 kN" },
    ],
  },
  {
    id: "coffret-douilles",
    name: "Coffret de douilles 108 pièces",
    category: "outillage",
    reference: "NI-OP-4021",
    summary:
      "Jeu de douilles 1/4\" et 1/2\" avec cliquets, rallonges et embouts en acier chrome-vanadium.",
    specs: [
      { label: "Matière", value: "Chrome-vanadium poli miroir" },
      { label: "Carrés", value: '1/4" et 1/2"' },
      { label: "Douilles", value: "4 à 32 mm, 6 et 12 pans" },
      { label: "Cliquet", value: "72 dents, réversible" },
      { label: "Coffret", value: "Malette ABS renforcée" },
    ],
  },
  {
    id: "cle-dynamometrique",
    name: "Clé dynamométrique 40-210 Nm",
    category: "outillage",
    reference: "NI-OP-4502",
    summary:
      "Clé à déclenchement réglable pour couples de serrage contrôlés, livrée avec certificat d'étalonnage.",
    specs: [
      { label: "Plage", value: "40 à 210 Nm" },
      { label: "Précision", value: "± 3 %" },
      { label: "Carré", value: '1/2"' },
      { label: "Livrée avec", value: "Certificat d'étalonnage" },
    ],
  },
  {
    id: "servante-atelier",
    name: "Servante d'atelier 7 tiroirs",
    category: "outillage",
    reference: "NI-OP-5008",
    summary:
      "Servante mobile en tôle d'acier avec plateau de travail, tiroirs sur roulements à billes et verrouillage central.",
    specs: [
      { label: "Tiroirs", value: "7, coulissage à billes" },
      { label: "Charge", value: "35 kg par tiroir" },
      { label: "Roues", value: "2 fixes + 2 pivotantes à frein" },
      { label: "Option", value: "Équipée de 180 outils" },
    ],
  },
  {
    id: "perceuse-percussion",
    name: "Perceuse à percussion 1 100 W",
    category: "electroportatif",
    reference: "NI-EP-6011",
    summary:
      "Perceuse filaire à variateur électronique, mandrin auto-serrant, pour perçage béton, métal et bois.",
    specs: [
      { label: "Puissance", value: "1 100 W" },
      { label: "Mandrin", value: "13 mm auto-serrant" },
      { label: "Vitesse", value: "0-1 000 / 0-3 000 tr/min" },
      { label: "Perçage béton", value: "20 mm" },
      { label: "Garantie", value: "24 mois" },
    ],
  },
  {
    id: "meuleuse-230",
    name: "Meuleuse d'angle 230 mm 2 400 W",
    category: "electroportatif",
    reference: "NI-EP-6402",
    summary:
      "Meuleuse grand diamètre pour tronçonnage intensif, démarrage progressif et protection anti-redémarrage.",
    specs: [
      { label: "Puissance", value: "2 400 W" },
      { label: "Disque", value: "230 mm" },
      { label: "Vitesse", value: "6 500 tr/min" },
      { label: "Sécurité", value: "Frein moteur, anti-redémarrage" },
    ],
  },
  {
    id: "visseuse-18v",
    name: "Perforateur burineur SDS-Plus 18 V",
    category: "electroportatif",
    reference: "NI-EP-6820",
    summary:
      "Perforateur sans fil brushless SDS-Plus, 2 batteries Li-Ion 5 Ah et chargeur rapide.",
    specs: [
      { label: "Tension", value: "18 V brushless" },
      { label: "Énergie de frappe", value: "2,6 J" },
      { label: "Batteries", value: "2 × 5,0 Ah Li-Ion" },
      { label: "Modes", value: "Perçage, percussion, burinage" },
    ],
  },
  {
    id: "poste-mma",
    name: "Poste à souder inverter MMA 200 A",
    category: "soudage",
    reference: "NI-SO-7105",
    summary:
      "Onduleur compact IGBT pour électrodes rutiles et basiques, fonctions Hot Start et Anti-Stick.",
    specs: [
      { label: "Courant", value: "20 à 200 A" },
      { label: "Alimentation", value: "230 V monophasé" },
      { label: "Facteur de marche", value: "60 % à 160 A" },
      { label: "Électrodes", value: "1,6 à 4 mm" },
      { label: "Livré avec", value: "Câbles, porte-électrode, masse" },
    ],
  },
  {
    id: "chalumeau-oxy",
    name: "Poste d'oxycoupage complet",
    category: "soudage",
    reference: "NI-SO-7402",
    summary:
      "Ensemble chalumeau coupeur, détendeurs oxygène/acétylène, tuyaux et clapets anti-retour.",
    specs: [
      { label: "Épaisseur de coupe", value: "3 à 100 mm" },
      { label: "Détendeurs", value: "Oxygène 200 bar + acétylène" },
      { label: "Sécurité", value: "Clapets anti-retour de flamme" },
      { label: "Tuyaux", value: "2 × 5 m certifiés" },
    ],
  },
  {
    id: "electrodes-rutile",
    name: "Électrodes rutiles E6013",
    category: "soudage",
    reference: "NI-SO-7610",
    summary:
      "Électrodes enrobées polyvalentes, amorçage facile, aspect de cordon soigné sur acier doux.",
    specs: [
      { label: "Norme", value: "E6013 / EN ISO 2560-A" },
      { label: "Diamètres", value: "2,0 / 2,5 / 3,2 / 4,0 mm" },
      { label: "Conditionnement", value: "Étuis de 5 kg" },
      { label: "Positions", value: "Toutes positions" },
    ],
  },
  {
    id: "roulette-pivotante",
    name: "Roulette pivotante à frein Ø 200 mm",
    category: "roues",
    reference: "NI-RR-8203",
    summary:
      "Roulette caoutchouc élastique sur jante fonte, platine acier et blocage total roue + pivot.",
    specs: [
      { label: "Diamètre", value: "200 mm" },
      { label: "Charge", value: "350 kg" },
      { label: "Bandage", value: "Caoutchouc élastique gris non tachant" },
      { label: "Frein", value: "Blocage total" },
      { label: "Fixation", value: "Platine 135 × 110 mm" },
    ],
  },
  {
    id: "roue-pu",
    name: "Roue polyuréthane charge lourde",
    category: "roues",
    reference: "NI-RR-8510",
    summary:
      "Roue PU sur corps aluminium pour chariots industriels : faible résistance au roulement, sols durs.",
    specs: [
      { label: "Diamètres", value: "100 à 250 mm" },
      { label: "Charge", value: "Jusqu'à 900 kg" },
      { label: "Dureté", value: "92 Shore A" },
      { label: "Roulement", value: "À billes de précision" },
    ],
  },
  {
    id: "roue-fonte",
    name: "Roue fonte haute température",
    category: "roues",
    reference: "NI-RR-8804",
    summary:
      "Roue tout fonte pour fours, chariots de cuisson et environnements jusqu'à 300 °C.",
    specs: [
      { label: "Température", value: "-40 °C à +300 °C" },
      { label: "Diamètres", value: "80 à 200 mm" },
      { label: "Charge", value: "Jusqu'à 1 200 kg" },
      { label: "Matière", value: "Fonte grise usinée" },
    ],
  },
];

export const companyInfo = {
  name: "Network Industry",
  founded: 1983,
  city: "Casablanca",
  address: "Zone industrielle, Casablanca, Maroc",
  phoneDisplay: "+212 5 22 00 00 00",
  phoneHref: "+212522000000",
  whatsappNumber: "212600000000",
  email: "contact@network-industry.ma",
  hours: "Lundi – Vendredi : 8h30 – 18h00 · Samedi : 8h30 – 13h00",
};
