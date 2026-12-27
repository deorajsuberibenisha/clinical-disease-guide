OPD_DATA.add("ddx", {
 "optic-neuritis": {
  "name": "Optic neuritis or ischaemic optic neuropathy",
  "page": "optic-neuritis",
  "ask": [
   "20 to 45, over days, pain on moving the eye? Neuritis.",
   "Over 50, on waking, no pain? Ischaemic: exclude giant cell arteritis.",
   "Colours, red above all, look washed out?",
   "Numbness, weak legs, unsteady before?"
  ],
  "exam": ["eyes", "fundi", "cns"],
  "tests": [
   {"test": "crp", "supports": "Over 50", "against": ""},
   {"test": "mri-brain", "supports": "Neuritis", "against": ""},
   {"test": "syphilis", "supports": "Both eyes, or no recovery", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "METHYLPREDNISOLONE SUCCINATE",
    "formulation": "Methylprednisolone succinate 500mg powder for injection vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "1 g (2 vials) IV once a day for 3 days, by the specialist", "calc": null},
    "note": "Neuritis: it speeds recovery, the final vision is the same. Stocked at RRH and NRH.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No prednisolone tablets alone for neuritis", "calc": null},
    "note": "It comes back more often. Giant cell arteritis is different: there the steroid starts at once.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Eye team or neurologist today.",
  "sources": ["guide", "murtagh-ch65"],
  "short": "Optic neuritis or AION",
  "weights": {"eye": 0.5},
  "signs": ["optic neuritis"],
  "look": [
   {"sys": "eyes", "text": "Swinging torch: that pupil dilates; red looks pale"},
   {"sys": "cns", "text": "Power, reflexes, walking"}
  ],
  "first": [
   {"test": "crp", "when": "over 50"},
   {"test": "mri-brain", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["swinging", 3],
   ["colour-lost", 3],
   ["acuity", 2],
   ["papilloedema", 1]
  ]
 }
});
