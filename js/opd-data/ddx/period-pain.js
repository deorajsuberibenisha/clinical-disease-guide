OPD_DATA.add("ddx", {
 "period-pain": {
  "name": "Dysmenorrhoea or endometriosis",
  "page": "endometriosis-dysmenorrhoea",
  "ask": [
   "Cramps that start with the period and last 1 to 3 days?",
   "Starting days before the period, or getting worse each year (endometriosis)?",
   "Dyspareunia, or pain on passing stool during the period? Trying to conceive?",
   "Heavy bleeding? Late period?"
  ],
  "exam": ["general", "abdomen", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "If the period is late or unusual", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "Fibroids, an ovarian cyst",
    "against": "A normal scan does not exclude endometriosis"
   }
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "400 mg every 8 hours with food; start 1 to 2 days before the period, and stop when the pain does",
     "calc": null
    },
    "note": "With a warm pad and exercise. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "MEFENAMIC ACID",
    "formulation": "Mefenamic acid 500mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "500 mg every 8 hours with food, during the period", "calc": null},
    "note": "NEMF dose. Not together with ibuprofen. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Mefenamic acid: NEMF pregnancy category C, and NSAIDs are avoided in pregnancy, especially from 20 weeks. Dysmenorrhoea with a missed period needs a pregnancy test."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: use the lowest dose for the shortest time in renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: avoid mefenamic acid in severe renal impairment."}
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "When an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch94"],
  "short": "Dysmenorrhoea or endometriosis",
  "weights": {"abdominal-pain": 1, "back-pain": 0.9, "heavy-irregular-periods": 0.5},
  "signs": [],
  "look": [],
  "first": [],
  "avoid": null,
  "who": "fertile",
  "finds": [
   ["suprapubic", 1]
  ],
  "often": "a tender mass or pain on moving the cervix means something else"
 }
});
