OPD_DATA.add("ddx", {
 "scrub-typhus": {
  "name": "Scrub typhus",
  "page": "scrub-adult",
  "ask": [
   "Field, forest, grass or firewood work, or a picnic or trek, in the last 3 weeks?",
   "Fever for 5 days or more, with headache and body ache?",
   "Noticed a painless eschar?",
   "Cough or breathlessness?"
  ],
  "exam": ["skin", "nodes", "chest", "abdomen", "cns"],
  "tests": [
   {
    "test": "scrub-igm",
    "supports": "IgM positive (usually from about day 5 of illness)",
    "against": "Negative after day 7 makes it less likely; a negative early test does not exclude it"
   },
   {
    "test": "cbc",
    "supports": "Low or normal WBC, thrombocytopenia",
    "against": "High neutrophils point to a bacterial focus"
   },
   {"test": "lft", "supports": "Raised ALT and AST", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily for 7 days", "calc": null},
    "note": "Penicillins and cephalosporins do not work against scrub typhus.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["stg2024", "zoonoses2025"]
   },
   {
    "formulary": "AZITHROMYCIN",
    "formulation": "Azithromycin 500 mg injection IV",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "500 mg IV once daily for 7 days", "calc": null},
    "note": "For pregnancy, or when doxycycline cannot be used. Oral azithromycin is not on the NEML 2025.",
    "link": "#/drug/azithromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["zoonoses2025", "guide"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg injection IV",
    "classes": ["tetracycline"],
    "role": "severe",
    "dose": {
     "text": "100 mg IV 12-hourly, with IV azithromycin in severe disease; switch to oral when able",
     "calc": null
    },
    "note": "",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": 12
    },
    "renal": [],
    "sources": ["zoonoses2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "zoonoses2025", "murtagh-ch128"],
  "short": "Scrub typhus",
  "weights": {
   "fever": 2,
   "headache": 2,
   "cough": 1,
   "abdominal-pain": 0.5,
   "diarrhoea-vomiting": 0.3,
   "joint-pain": 0.5,
   "breathlessness": 0.3,
   "rash-itch": 0.6,
   "consciousness": 0.6
  },
  "signs": ["eschar", "black scab"],
  "look": [
   {"sys": "skin", "text": "Eschar: groin, axillae, waistline, under the breasts"},
   {"sys": "nodes", "text": "Tender nodes near an eschar"},
   {"sys": "resp", "text": "Crackles"},
   {"sys": "abdomen", "text": "Hepatosplenomegaly"},
   {"sys": "cns", "text": "Confusion"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "scrub-igm", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Fever with an eschar: scrub typhus. Treat today (see Treatment), do not wait for the test",
   "words": ["tsutsugamushi"],
   "all": [
    ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"],
    ["eschar", "black scab", "black crust"]
   ],
   "only": {
    "complaints": ["rash-itch"]
   },
   "unless": [
    "dead animal",
    "dead cow",
    "dead yak",
    "dead cattle",
    "dead ox",
    "dead horse",
    "dead sheep",
    "dead goat",
    "dead pig",
    "sick animal",
    "sick cow",
    "sick yak",
    "sick cattle",
    "sick ox",
    "sick horse",
    "sick sheep",
    "sick goat",
    "sick pig",
    "died animal",
    "died cow",
    "died yak",
    "died cattle",
    "died ox",
    "died horse",
    "died sheep",
    "died goat",
    "died pig",
    "animal died",
    "cow died",
    "yak died",
    "cattle died",
    "ox died",
    "horse died",
    "sheep died",
    "goat died",
    "pig died",
    "skinned a",
    "skinned the",
    "skinning",
    "slaughtered",
    "butchered",
    "carcass",
    "raw hide",
    "hides"
   ]
  },
  "finds": [
   ["tick", 2],
   ["eschar", 3],
   ["black-scab", 3],
   ["near-eschar", 3],
   ["spleen", 1],
   ["crackles-one", 1],
   ["suffusion", 1],
   ["maculopap", 2],
   ["confused", 1]
  ]
 }
});
