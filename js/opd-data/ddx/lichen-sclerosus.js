OPD_DATA.add("ddx", {
 "lichen-sclerosus": {
  "name": "Lichen sclerosus (white, thin skin)",
  "page": "lichen-sclerosus",
  "ask": [
   "White, thin, crinkled skin that itches and splits, round the vulva and the anus?",
   "Pain on sex or on passing stool; is the opening narrower?",
   "Treated for thrush again and again?",
   "A lump, a thick patch or a sore that stays? Cancer of the vulva: biopsy."
  ],
  "exam": ["general", "vulva", "skin", "nodes"],
  "tests": [
   {
    "test": "cervix-biopsy",
    "supports": "A lump, sore or thick patch, or no better after 3 months",
    "against": ""
   },
   {"test": "rbs", "supports": "Itch that stays", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOBETASOL PROPIONATE",
    "formulation": "Clobetasol propionate 0.05% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "A thin layer (a fingertip) on the white skin: every night for 1 month, every second night for 1 month, then twice a week for 1 month",
     "calc": null
    },
    "note": "Then once or twice a week if it needs it. Started by a specialist: the NEML stocks it at JDWNRH, and at a regional hospital with a dermatologist. A tube of 30 g lasts about 3 months.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Clobetasol: NEMF pregnancy category C; the smallest area for the shortest time."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "In place of soap, and after every wash", "calc": null},
    "note": "At every level, while she waits for the referral.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer to dermatology or gynaecology for the strong cream it needs. Until then no soap, and grease the skin often. A lump or a sore on it needs a biopsy. See her every year: a few turn into cancer.",
  "sources": ["guide", "murtagh-ch97"],
  "short": "Lichen sclerosus",
  "weights": {"vaginal-discharge": 0.4},
  "signs": ["lichen sclerosus", "crinkled skin", "white thin crinkled skin", "thin white skin", "white thin skin"],
  "look": [
   {"sys": "abdomen", "text": "White, crinkled skin; splits; lips flattened; a lump or a sore"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["white-skin", 3],
   ["vulva-split", 1]
  ]
 }
});
