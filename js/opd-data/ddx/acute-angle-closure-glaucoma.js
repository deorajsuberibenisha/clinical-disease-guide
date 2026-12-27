OPD_DATA.add("ddx", {
 "acute-angle-closure-glaucoma": {
  "name": "Acute angle-closure glaucoma",
  "page": "glaucoma",
  "ask": [
   "A painful red eye with blurred vision and rainbow haloes around lights?",
   "Headache over the eye or brow, with nausea or vomiting?",
   "Came on in dim light, or after drops to widen the pupil? Over 50 or long-sighted?",
   "Earlier brief spells of blurring and haloes that cleared on their own?"
  ],
  "exam": ["eyes", "general"],
  "tests": [
   {
    "test": "iop",
    "supports": "A very high pressure, often over 40 mmHg; the eye feels stony hard (STG 2024)",
    "against": "A normal pressure"
   }
  ],
  "treatment": [
   {
    "formulary": "ACETAZOLAMIDE",
    "formulation": "Acetazolamide 250mg tablet",
    "classes": ["sulfonamide"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 tablets) at once, then 250 mg (1 tablet) every 6 hours", "calc": null},
    "note": "Give it before the journey (this guide's glaucoma chapter). Not with a sulfonamide allergy, low potassium or sodium, liver disease or severe airway obstruction (NEMF). Stocked from DH.",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TIMOLOL MALEATE",
    "formulation": "Timolol maleate 0.5% eye drop (5mL)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 drop in the affected eye, repeated once after 30 minutes", "calc": null},
    "note": "Not with asthma, COPD, bradycardia or heart block: the drops are absorbed (NEMF). Stocked from DH.",
    "link": "#/drug/timolol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PILOCARPINE",
    "formulation": "Pilocarpine 2% eye drops (5ml)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 drop every 15 minutes for 2 doses, once the pressure has started to fall", "calc": null},
    "note": "Usually given by the eye team. Stocked at NRH and RRH.",
    "link": "#/drug/pilocarpine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg (2 mL) IM or slowly IV for vomiting", "calc": null},
    "note": "With pain relief (this guide's glaucoma chapter).",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Acetazolamide and timolol are stocked from DH. Give pain relief and an anti-emetic, and send the patient to the eye team today (STG 2024: refer). Vision can be lost within hours.",
  "sources": ["stg2024", "guide"],
  "short": "Acute angle-closure glaucoma",
  "weights": {"headache": 2, "diarrhoea-vomiting": 0.2},
  "signs": ["haloes", "halos"],
  "look": [
   {"sys": "eyes", "text": "Red eye, hazy cornea, mid-sized pupil that reacts poorly"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Acute glaucoma: lower the pressure now (see Treatment), eye team today",
   "words": ["haloes", "halos"]
  },
  "finds": [
   ["hazy", 3],
   ["red-one", 2],
   ["acuity", 2]
  ]
 }
});
