OPD_DATA.add("ddx", {
 "chronic-otitis": {
  "name": "Chronic suppurative otitis media",
  "page": "chronic-suppurative-otitis-media",
  "ask": [
   "Runs for over 2 weeks, on and off for years, no pain?",
   "Hears less?",
   "Foul, scanty, crusts high in the drum? Cholesteatoma.",
   "Pain, headache, vertigo, fever or facial palsy now? A complication: refer today."
  ],
  "exam": ["ears", "hearing", "nodes", "cranial"],
  "tests": [
   {"test": "audiogram", "supports": "Every one", "against": ""},
   {"test": "pus-swab", "supports": "Still wet after 2 to 4 weeks", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "sputum-afb", "supports": "Many holes, pale granulation, cough: TB", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 0.3% eye drop (5mL)",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "4 drops in the ear twice a day until it is dry, about 2 weeks, 4 weeks at most", "calc": null},
    "note": "Safe with a perforated tympanic membrane. The NEML has no ear drops: these are the 0.3% eye drops, put into the ear; the strength is that of the ear drops. Wick the ear dry first; pull the ear back, keep the head on the other side for a few minutes. An opened bottle keeps 4 weeks.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["msf-csom", "msf-ear-drops", "neml2025", "guide"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "avoid",
    "dose": {"text": "No gentamicin in the ear, by injection or as drops", "calc": null},
    "note": "It can deafen for good, above all through a perforated tympanic membrane. The same for neomycin and polymyxin drops.",
    "link": "#/drug/gentamicin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch39"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No repeated courses orally", "calc": null},
    "note": "They do not dry a chronic ear. Only for a new acute infection.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["who-pocket2013", "guide"]
   }
  ],
  "noFirstLineVerdict": "Wick the ear dry 3 to 4 times a day, then the drops. Keep water out: cotton wool with Vaseline when washing, no swimming; never syringe. ENT: at the regional referral hospitals and JDWNRH. Refer for audiometry and closing the hole; sooner when foul or still wet after 4 weeks.",
  "sources": ["stg2024", "guide", "msf-csom", "who-pocket2013", "murtagh-ch39"],
  "short": "Chronic suppurative otitis media",
  "weights": {"ear": 2.4},
  "signs": ["central perforation", "csom", "chronic suppurative otitis media"],
  "look": [
   {"sys": "ent", "text": "Where the hole is: central, or at the edge and top"},
   {"sys": "nodes", "text": "Neck"}
  ],
  "first": [
   {"test": "audiogram", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["pus-ear", 3],
   ["hole-dry", 3],
   ["fork-conductive", 2],
   ["hear-less", 2]
  ]
 }
});
