OPD_DATA.add("ddx", {
 "peritonsillar-abscess": {
  "name": "Peritonsillar abscess (quinsy)",
  "page": "peritonsillar-abscess",
  "ask": [
   "A sore throat that seemed to be settling, then became much worse on one side?",
   "Cannot open the mouth fully (trismus), or cannot swallow saliva (drooling)?",
   "A muffled 'hot potato' voice, and pain going to the ear on that side?",
   "Diabetes or a weak immune system? These make it more likely and more serious."
  ],
  "exam": ["general", "mouth-ears", "neck", "nodes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "BENZYLPENICILLIN (Penicillin G)",
    "formulation": "Benzylpenicillin 3g (5 million IU) powder for injection vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {
     "text": "4 million units (2.4 g) IV every 4 to 6 hours, with metronidazole; give the first dose and refer for drainage",
     "calc": null
    },
    "note": "This guide's peritonsillar abscess chapter dose (the NEMF gives 2 million units 4-hourly for throat infections). Antibiotics alone usually fail: the pus has to be drained (Murtagh; STG 2024: refer).",
    "link": "#/drug/benzylpenicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, a full first dose, then half that dose every 4 to 5 hours."
     },
     {
      "belowCrcl": 10,
      "action": "warn",
      "text": "NEMF: CrCl under 10, a full first dose, then half that dose every 8 to 10 hours."
     }
    ],
    "sources": ["guide", "neml2025", "murtagh-ch61"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 mg (100 mL) IV 8-hourly, with benzylpenicillin", "calc": null},
    "note": "Covers the anaerobes in the abscess. No alcohol during the course and for 3 days after (NEMF).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025", "murtagh-ch61"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 400mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "400 mg (1 tablet) 8-hourly orally once swallowing is possible, to complete 10 to 14 days of antibiotics",
     "calc": null
    },
    "note": "With oral penicillin V after drainage (this guide's quinsy chapter).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "1 to 2 g (4 to 8 vials of 250 mg) IV once daily, with metronidazole", "calc": null},
    "note": "In place of benzylpenicillin, for example with a penicillin allergy that was not anaphylaxis. Use 1 g vials where stocked (NRH, RRH).",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Peritonsillar abscess needs the pus drained: give the first antibiotic dose you have and refer to a hospital with an ENT surgeon.",
  "sources": ["stg2024", "guide", "murtagh-ch61"],
  "short": "Peritonsillar abscess",
  "weights": {"sore-throat": 2, "fever": 1, "mouth": 0.3},
  "signs": ["trismus", "cannot open", "can t open", "unable to open"],
  "look": [
   {"sys": "ent", "text": "Cannot open the mouth fully; bulge beside one tonsil, uvula pushed across"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Peritonsillar abscess: first dose of IV antibiotics (see Treatment), and refer for drainage",
   "words": ["trismus", "cannot open", "can t open", "unable to open"],
   "more": [
    {
     "text": "Peritonsillar abscess: first dose of IV antibiotics (see Treatment), and refer for drainage",
     "only": {
      "complaints": ["mouth"]
     },
     "all": [
      [
       "cannot open mouth",
       "cannot open the mouth",
       "can not open mouth",
       "unable to open mouth",
       "unable to open the mouth",
       "not able to open mouth",
       "difficulty opening mouth",
       "difficulty in opening mouth",
       "difficulty opening the mouth",
       "difficulty in opening the mouth",
       "trouble opening mouth",
       "trouble opening the mouth",
       "reduced mouth opening",
       "decreased mouth opening",
       "limited mouth opening",
       "restricted mouth opening",
       "mouth opening reduced",
       "mouth opening limited",
       "mouth not opening",
       "mouth does not open",
       "mouth opens less",
       "cannot open jaw",
       "unable to open jaw",
       "cannot open mouth fully",
       "unable to open mouth fully",
       "cannot open his mouth",
       "cannot open her mouth",
       "lockjaw",
       "lock jaw",
       "trismus",
       "pain on opening mouth",
       "pain on opening the mouth",
       "tight mouth",
       "osmf",
       "submucous fibrosis",
       "oral submucous fibrosis",
       "one finger opening",
       "two finger opening",
       "trismus"
      ],
      ["sore throat", "throat pain", "muffled voice", "hot potato voice", "pain on swallowing"]
     ]
    }
   ],
   "notIn": ["mouth"]
  },
  "finds": [
   ["bulge", 3],
   ["trismus", 3]
  ]
 }
});
