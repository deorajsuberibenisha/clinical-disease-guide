OPD_DATA.add("ddx", {
 "rat-poison": {
  "name": "Rodenticide poisoning",
  "page": "pesticide-poisoning",
  "ask": [
   "Bring the packet: phosphide (grain tablets, grey powder) or bait that thins the blood?",
   "Phosphide: vomiting, chest tightness, cold, within hours?",
   "Bait: gums, urine or skin bleed after 1 to 2 days?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "pulse", "chest", "skin", "bleeding-points"],
  "tests": [
   {"test": "inr", "supports": "Bait: normal on day 1; repeat at 24 and 48 hours", "against": ""},
   {"test": "ecg", "supports": "Phosphide: any rhythm", "against": ""},
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "cbc", "supports": "Bleeding", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PHYTOMENADIONE (Vit K)",
    "formulation": "Phytomenadione (Vit. K) 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Bait, with a high INR or bleeding: 10 mg (1 ampoule) by slow IV infusion", "calc": null},
    "note": "Fast IV can cause collapse (NEMF). Needed for weeks: the INR leads. Heavy bleeding: fresh frozen plasma (STG 2024).",
    "link": "#/drug/vitamin_k",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Phosphide in shock: 500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Phosphide: no antidote, death within a day. Open the windows, gloves, vomit in a closed bag; refer now. Bait: INR today and on day 2 before any discharge.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Rodenticide poisoning",
  "weights": {"poison": 1.5},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Cold, hypotension (phosphide)"},
   {"sys": "skin", "text": "Bruises, gums (bait)"}
  ],
  "first": [
   {"test": "inr", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Rat poison: grain tablets or powder (phosphide) can kill within a day: open the windows, gloves, ECG, refer now. Bait that thins the blood: INR today and again after 2 days",
   "words": [
    "rat poison",
    "rats poison",
    "rat killer",
    "rat kill",
    "ratkill",
    "rat bait",
    "rat cake",
    "rat medicine",
    "mouse poison",
    "mouse killer",
    "rodenticide",
    "bromadiolone",
    "brodifacoum",
    "zinc phosphide",
    "aluminium phosphide",
    "aluminum phosphide",
    "phosphide",
    "celphos"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["garlic", 2],
   ["clammy", 2],
   ["weak-fast", 2],
   ["irregular", 2],
   ["bruises", 2],
   ["gum-bleed", 2],
   ["needle", 2],
   ["petechiae", 1]
  ]
 }
});
