OPD_DATA.add("ddx", {
 "impetigo": {
  "name": "Impetigo, infected skin sores",
  "page": "ssti-adult",
  "ask": [
   "Honey-coloured crusts, face, hands or legs?",
   "Deep crusted sores on the shins?",
   "On top of scabies, eczema, bites or lice? Treat that too.",
   "Puffy face or dark urine in the weeks after? Kidneys."
  ],
  "exam": ["general", "rash", "nodes", "scabies-places"],
  "tests": [
   {"test": "pus-swab", "supports": "Comes back, or no better after 5 days", "against": ""},
   {"test": "urine-re", "supports": "Puffy face or dark urine", "against": ""},
   {"test": "rbs", "supports": "Many sores, or they keep coming back", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MUPIROCIN",
    "formulation": "Mupirocin 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "A few crusts: 3 times a day for 5 days (10 days at most)", "calc": null},
    "note": "Soak the crusts off with warm salt water first. Own towel, short nails.",
    "link": "#/drug/mupirocin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "500 mg (2 capsules) every 6 hours on an empty stomach, for 5 to 7 days", "calc": null},
    "note": "Many or deep sores, or a fever.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in kidney impairment: use with care."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CEPHALEXIN",
    "formulation": "Cefalexin 250mg capsule",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 to 7 days", "calc": null},
    "note": "In place of cloxacillin. Stocked at RRH and NRH.",
    "link": "#/drug/cefalexin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "CrCl under 10: 250 to 500 mg every 12 to 24 hours (this guide's cefalexin card)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 tablets) every 6 hours for 5 to 7 days", "calc": null},
    "note": "For a penicillin allergy. Not with a statin or ergotamine (NEMF).",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe kidney impairment, maximum 1.5 g a day (risk to hearing)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "100 mg twice a day for 5 to 7 days", "calc": null},
    "note": "At a PHC, or for a penicillin allergy. It covers the staphylococcus better than the streptococcus: look again after 2 days.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Wash with soap and water, soak the crusts off, cover, own towel, short nails. Where no suitable antibiotic is stocked, send those with many sores, deep sores or a fever.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch113"],
  "short": "Impetigo",
  "weights": {"rash-itch": 1.2, "fever": 0.3},
  "signs": ["impetigo", "ecthyma", "honey coloured", "honey colored", "honey crusts", "golden crusts", "yellow crusts"],
  "look": [
   {"sys": "skin", "text": "Yellow crusts; scabies or eczema underneath"}
  ],
  "first": [
   {
    "test": "pus-swab",
    "when": "comes back",
    "needs": ["comes back", "recurrent", "not better", "no better", "again and again"]
   }
  ],
  "avoid": null,
  "finds": [
   ["golden", 3]
  ]
 }
});
