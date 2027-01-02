OPD_DATA.add("ddx", {
 "acute-mountain-sickness": {
  "name": "Acute mountain sickness (altitude)",
  "page": "altitude-adult",
  "ask": [
   "Gone up to 2,400 m or higher in the last few days (STG 2024)? From where, how fast, and how high are they sleeping?",
   "Headache with poor appetite, nausea, poor sleep, dizziness or tiredness?",
   "Unsteady walking, confusion or drowsiness (cerebral oedema), or breathless at rest with a cough (pulmonary oedema)? Descend now.",
   "Mountain sickness on an earlier trip?"
  ],
  "exam": ["general", "cns", "chest"],
  "tests": [],
  "treatment": [
   {
    "formulary": "ACETAZOLAMIDE",
    "formulation": "Acetazolamide 250mg tablet",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {"text": "250 mg (1 tablet) twice daily, for about 3 days", "calc": null},
    "note": "With no further ascent, rest and fluids; no alcohol or sleeping tablets. Go down if it is getting worse or no better in 24 hours (this guide's altitude chapter). Stocked from DH only: people trekking or posted to high places can take 125 to 250 mg twice daily from 1 to 2 days before the climb (NEMF). Not with a sulfonamide allergy.",
    "link": "#/drug/acetazolamide",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Acetazolamide: the NEMF lists pregnancy as a caution (category C)."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 50, "action": "warn", "text": "NEMF: CrCl 10 to 50, give acetazolamide every 12 hours."},
     {"belowCrcl": 10, "action": "hide", "text": "NEMF: avoid acetazolamide under CrCl 10 (it does not work)."}
    ],
    "sources": ["stg2024", "neml2025", "guide"]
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
    "note": "For the headache (or ibuprofen).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe mountain sickness: 4 mg (1 mL) IM or IV every 6 hours. Cerebral oedema: 8 mg (2 mL) once, then 4 mg every 6 hours",
     "calc": null
    },
    "note": "With descent and oxygen (STG 2024; this guide's altitude chapter). Tablets are stocked only at NRH and RRH.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Dexamethasone: the NEMF advises avoiding it in breastfeeding; this guide's card calls it compatible."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Oxygen to keep the SpO₂ above 90% while arranging descent", "calc": null},
    "note": "Can save a life on its own in a health centre (this guide's altitude chapter).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "NIFEDIPINE",
    "formulation": "Nifedipine 20mg sustained release tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "20 mg (1 sustained-release tablet) every 8 hours, for pulmonary oedema", "calc": null},
    "note": "With descent and oxygen (STG 2024). Swallow whole; never under the tongue.",
    "link": "#/drug/nifedipine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Acetazolamide is stocked from DH up. Stop the ascent, rest, and give paracetamol; go down if it is getting worse. With confusion, unsteadiness or breathlessness at rest, descend now and give dexamethasone and oxygen.",
  "sources": ["stg2024", "guide"],
  "short": "Acute mountain sickness",
  "weights": {"headache": 2, "diarrhoea-vomiting": 0.3, "dizziness": 0.4, "fits": 0.3},
  "signs": [],
  "look": [
   {"sys": "cns", "text": "Unsteady walking, confusion"},
   {"sys": "resp", "text": "Breathless at rest, crackles"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "No further ascent; descend now if unsteady, confused or breathless at rest",
   "words": ["altitude", "trek", "trekking", "laya", "lunana", "high camp"],
   "settled": ["lives at", "lives in", "living at", "living in", "resident of", "highlander", "yak herder"],
   "notIn": ["fits"],
   "more": [
    {
     "text": "A seizure at altitude: swelling of the brain until excluded. Oxygen, RBS, descend now, refer now",
     "only": {
      "complaints": ["fits"]
     },
     "words": [
      "altitude",
      "high altitude",
      "trek",
      "trekking",
      "laya",
      "lunana",
      "lingshi",
      "high camp",
      "base camp",
      "4000 m",
      "4500 m",
      "5000 m",
      "snowman",
      "cordyceps"
     ],
     "settled": ["lives at", "lives in", "living at", "living in", "resident of", "highlander", "yak herder"],
     "unless": ["lives at", "lives in", "living at", "living in", "resident of"]
    }
   ]
  },
  "finds": [
   ["heel-toe", 3],
   ["unsteady", 2],
   ["confused", 2],
   ["crackles-bases", 1],
   ["rest-breathless", 1]
  ]
 }
});
