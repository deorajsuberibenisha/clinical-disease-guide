OPD_DATA.add("ddx", {
 "abrasion": {
  "name": "Abrasion",
  "page": "wounds",
  "ask": ["Road grit in it? It must come out today, or it tattoos the skin.", "How large, and over which joint?"],
  "exam": ["wound"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Scrub out every grain with saline and gauze, under lignocaine if needed. Paraffin gauze and a dry dressing; keep the joint moving.",
  "sources": ["murtagh-ch122", "guide"],
  "short": "Abrasion",
  "weights": {"injury": 1.2},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Grit left in it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["wound-graze", 3]
  ]
 }
});
