OPD_DATA.add("ddx", {
 "airway-block": {
  "name": "Upper airway obstruction (foreign body, oedema or tumour)",
  "page": "arrest-adult",
  "ask": [
   "Choked on meat, doma or false teeth? Can they speak or cough?",
   "Noisy on breathing in? Worse lying down?",
   "A swollen tongue or lips without urticaria, on enalapril or another -pril?",
   "Hoarse for weeks, a smoker, a neck lump or a goitre? A breathing tube or neck operation before?",
   "Fever, drooling, a muffled voice: that is epiglottitis. Do not look in."
  ],
  "exam": ["general", "neck", "mouth-ears", "chest", "nodes"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Something breathed in; the trachea pushed over by a goitre or lymph nodes",
    "against": "Food and plastic do not show"
   }
  ],
  "treatment": [
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "If it could be an allergy: 0.5 mg (0.5 mL) into the outer thigh now, again every 5 minutes",
     "calc": null
    },
    "note": "It does not work for swelling from an ACE inhibitor, but give it when in doubt.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg (5 ampoules, 5 mL) by nebuliser, with oxygen", "calc": null},
    "note": "For a swollen throat with noisy breathing in. It wears off within 2 hours: use the time to transfer.",
    "link": "#/drug/adrenaline_neb",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "15 L a minute by mask, sitting up", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No diazepam or other sedative", "calc": null},
    "note": "The airway closes when they sleep.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Choking but coughing: let them cough. Cannot cough or speak: 5 blows between the shoulder blades, then 5 thrusts under the ribs (on the chest if pregnant), in turns. Unconscious: CPR. Noisy breathing in: sitting up, and to someone who can open the airway, now. An ACE inhibitor that caused it is stopped for life.",
  "sources": ["stg2024", "guide", "murtagh-ch38"],
  "short": "Upper airway obstruction",
  "weights": {"breathlessness": 0.3, "poison": 0.2},
  "signs": [
   "stridor",
   "choking on",
   "choked on",
   "swollen tongue",
   "tongue swelling",
   "swelling of tongue",
   "swelling of the tongue"
  ],
  "look": [
   {"sys": "general", "text": "Stridor, drawn-in neck, cannot speak"},
   {"sys": "nodes", "text": "Goitre, cervical nodes, scar"},
   {"sys": "ent", "text": "Swollen tongue or lips"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Airway at risk. Choking and cannot cough: back blows and thrusts now. Stridor, or a swollen tongue: sitting up, oxygen, do not look in the throat, transfer now",
   "words": [
    "stridor",
    "choking on",
    "choked on",
    "swollen tongue",
    "tongue swelling",
    "swelling of tongue",
    "swelling of the tongue",
    "stridor",
    "noise on breathing in",
    "noisy on breathing in",
    "cannot cough",
    "choking on",
    "choked on",
    "choked"
   ],
   "only": {
    "complaints": ["breathlessness"]
   }
  },
  "finds": [
   ["stridor", 3],
   ["drools", 2],
   ["no-sentences", 1],
   ["goitre", 2],
   ["airway-lump", 3],
   ["tongue-swollen", 3],
   ["swollen-lips", 2]
  ]
 }
});
