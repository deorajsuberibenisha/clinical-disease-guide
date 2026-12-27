OPD_DATA.add("ddx", {
 "worms": {
  "name": "Intestinal helminthiasis",
  "page": "worms-child",
  "ask": [
   "Vague periumbilical cramps, on and off; worms seen in the stool or vomit?",
   "Walks barefoot in fields; night soil used; raw vegetables?",
   "Tired or pale (hookworm)?",
   "Undercooked pork or beef; white moving segments in the stool (tapeworm)?",
   "Vomiting, distension, no stool or flatus? A ball of worms can block the bowel."
  ],
  "exam": ["general", "abdomen"],
  "tests": [
   {"test": "stool-re", "supports": "Eggs or worms", "against": "One negative stool does not exclude it"},
   {"test": "cbc", "supports": "High eosinophils; anaemia in hookworm", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg once; chew the tablet", "calc": null},
    "note": "STG 2024 for roundworm and hookworm. Strongyloides: 400 mg once daily for 3 days (NEMF). Tapeworm: refer (STG 2024), and first ask about seizures and headache (cysts in the brain). Never while the bowel may be obstructed: vomiting with distension, or no stool or flatus.",
    "link": "#/drug/albendazole",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Albendazole: not in the first 12 weeks of pregnancy (NEMF)."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "If anaemic: 1 tablet twice daily for 3 months", "calc": null},
    "note": "STG 2024 gives iron and folic acid for anaemia with hookworm; the dose is the NEMF's.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Intestinal helminthiasis",
  "weights": {"abdominal-pain": 1.8, "diarrhoea-vomiting": 0.6, "rash-itch": 0.3, "vaginal-discharge": 0.15},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Pallor"},
   {"sys": "abdomen", "text": "Mass or distension"}
  ],
  "first": [
   {"test": "stool-re", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["worm-mass", 3],
   ["threadworm", 3],
   ["pallor", 1],
   ["distended", 1],
   ["rif-tender", 1]
  ]
 }
});
