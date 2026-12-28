OPD_DATA.add("ddx", {
 "opioid-overdose": {
  "name": "Opioid overdose",
  "page": "opioid-overdose",
  "ask": [
   "Tramadol, codeine syrup, SP capsules, morphine, heroin? Injected?",
   "With alcohol or sleeping tablets?",
   "Patch, or slow-release tablets? They last long."
  ],
  "exam": ["general", "resp-look", "eyes", "cns", "skin"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "Methadone, tramadol", "against": ""},
   {"test": "cxr", "supports": "Vomit in the lungs", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Bag and mask first, before the antidote", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "NALOXONE",
    "formulation": "Naloxone 0.4mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "0.4 mg (1 ampoule) IV, or IM; after 1 minute 0.8 mg, once more 0.8 mg, then 2 mg; at most 10 mg",
     "calc": null
    },
    "note": "The aim is good breathing, not full waking. It wears off first: watch 4 hours after the last dose, 6 hours after the opioid. Tramadol can cause seizures.",
    "link": "#/drug/naloxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Miosis, slow breathing, drowsy: bag and mask, then refer with someone who can ventilate.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Opioid overdose",
  "weights": {"poison": 1.6},
  "signs": ["pinpoint pupils", "pin point pupils"],
  "look": [
   {"sys": "resp", "text": "Breathing rate"},
   {"sys": "eyes", "text": "Miosis"},
   {"sys": "skin", "text": "Needle marks"}
  ],
  "first": [
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Opioid overdose: breathing first. Slow or shallow: bag and mask, then the antidote (see Treatment). It wears off before the opioid does: watch 6 hours, refer",
   "words": [
    "tramadol",
    "codeine",
    "morphine",
    "heroin",
    "opioid",
    "opium",
    "methadone",
    "pethidine",
    "fentanyl",
    "sp capsule",
    "sp capsules",
    "spasmoproxyvon",
    "relipen",
    "corex",
    "brown sugar"
   ],
   "only": {
    "complaints": ["poison"]
   },
   "more": [
    {
     "text": "Opioid overdose: breathing first. Slow or shallow: bag and mask, then the antidote (see Treatment). It wears off before the opioid does: watch 6 hours, refer",
     "only": {
      "complaints": ["poison"]
     },
     "words": ["pinpoint pupils", "pin point pupils"],
     "unless": [
      "tramadol",
      "codeine",
      "morphine",
      "heroin",
      "opioid",
      "opium",
      "methadone",
      "pethidine",
      "fentanyl",
      "sp capsule",
      "sp capsules",
      "spasmoproxyvon",
      "relipen",
      "cough syrup",
      "corex",
      "brown sugar",
      "drooling",
      "salivation",
      "excess salivation",
      "excessive salivation",
      "salivating",
      "frothing",
      "froth",
      "froth from mouth",
      "frothing from mouth",
      "sweating",
      "sweaty",
      "profuse sweating",
      "twitching",
      "muscle twitching",
      "fasciculations",
      "fasciculation",
      "slow pulse",
      "bradycardia",
      "low pulse",
      "wet chest",
      "bronchorrhoea",
      "secretions",
      "sprayed",
      "spraying",
      "after spray",
      "field spray",
      "orchard spray",
      "red eye",
      "eye pain",
      "painful eye",
      "photophobia",
      "uveitis",
      "iritis",
      "eye drops",
      "pilocarpine"
     ]
    }
   ]
  },
  "finds": [
   ["pupils-pin", 3],
   ["shallow", 3],
   ["drowsy", 2]
  ]
 }
});
