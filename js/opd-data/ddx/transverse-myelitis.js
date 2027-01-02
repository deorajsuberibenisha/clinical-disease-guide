OPD_DATA.add("ddx", {
 "transverse-myelitis": {
  "name": "Transverse myelitis",
  "page": "transverse-myelitis",
  "ask": [
   "Both legs weak and numb up to a line on the trunk, over hours to days?",
   "Cannot pass urine?",
   "Fever, viral illness or vaccine in the last weeks? HIV, TB, syphilis?",
   "Cancer, TB, an injury? Then it is compression until the MRI."
  ],
  "exam": ["general", "motor", "sensory", "leg-nerves", "back", "rectal"],
  "tests": [
   {"test": "mri-spine", "supports": "Every one, today", "against": "Something presses: surgeon"},
   {"test": "csf", "supports": "Cells", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METHYLPREDNISOLONE SUCCINATE",
    "formulation": "Methylprednisolone succinate 500mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "1 g (2 vials) IV once a day for 3 to 7 days, by the specialist, once compression and infection are excluded",
     "calc": null
    },
    "note": "Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Refer now for an MRI at JDWNRH: nobody can tell it from cord compression by examination. Catheter for a distended bladder, turn every 2 hours.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Transverse myelitis",
  "weights": {"limb-weakness": 0.6},
  "signs": ["transverse myelitis", "sensory level"],
  "look": [
   {"sys": "cns", "text": "Pin from the feet up: a line on the trunk? Plantars"},
   {"sys": "abdomen", "text": "Bladder above the pubis; anal tone"}
  ],
  "first": [
   {"test": "mri-spine", "when": "now"}
  ],
  "avoid": null,
  "finds": [
   ["numb-level", 3],
   ["legs-weak", 3],
   ["plantar-up", 2],
   ["reflex-brisk", 2],
   ["bladder", 2],
   ["anal-tone", 2],
   ["both-weak", 2],
   ["no-stand", 1]
  ]
 }
});
