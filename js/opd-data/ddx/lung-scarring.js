OPD_DATA.add("ddx", {
 "lung-scarring": {
  "name": "Interstitial lung disease (pulmonary fibrosis)",
  "page": "ild-adult",
  "ask": [
   "Over 45, a dry cough, and breathless on effort, worse over months?",
   "Birds in the house, mouldy hay, damp wood, dust at work?",
   "Nitrofurantoin, methotrexate, amiodarone, or radiotherapy to the chest?",
   "Arthralgia, tight skin, white fingers, dry eyes?",
   "Was TB looked for first?"
  ],
  "exam": ["general", "chest", "hands", "jvp-legs", "joint"],
  "tests": [
   {"test": "cxr", "supports": "Fine net-like shadows, mostly at the bases", "against": "Can be normal early"},
   {"test": "ct-chest", "supports": "Shows it, and which kind", "against": ""},
   {"test": "xpert", "supports": "TB looks alike", "against": ""},
   {"test": "ana", "supports": "A joint or skin disease behind it", "against": ""},
   {"test": "echo", "supports": "High pressure in the lungs", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "By mask, to keep the SpO₂ at 92% or more", "calc": null},
    "note": "Ask the chest physician about oxygen at home.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid before a CT and a specialist", "calc": null},
    "note": "It harms the commonest kind, and TB looks alike.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Stop the cause: the birds, the hay, the dust, the medicine, tobacco. Walk them along the corridor: the SpO₂ falls early. Refer for a CT and a chest physician; within days if it got worse in weeks.",
  "sources": ["guide", "murtagh-ch38"],
  "short": "Interstitial lung disease",
  "weights": {"breathlessness": 0.3},
  "signs": [
   "clubbing",
   "finger clubbing",
   "clubbed fingers",
   "velcro crackles",
   "honeycombing",
   "reticular shadows",
   "pulmonary fibrosis",
   "interstitial lung disease"
  ],
  "look": [
   {"sys": "resp", "text": "Fine crackles at both bases"},
   {"sys": "general", "text": "Clubbed fingers; SpO₂ after walking"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "ct-chest", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["crackles-late", 3],
   ["clubbing", 3]
  ]
 }
});
