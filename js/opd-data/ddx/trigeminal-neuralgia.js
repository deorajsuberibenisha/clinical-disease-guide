OPD_DATA.add("ddx", {
 "trigeminal-neuralgia": {
  "name": "Trigeminal neuralgia",
  "page": "trigeminal-neuralgia",
  "ask": [
   "Electric shocks for seconds, one side, set off by touch, washing, chewing?",
   "Nothing between the attacks?",
   "Teeth taken out for it already?",
   "Numb face, both sides, under 40? MRI.",
   "Blisters? Herpes zoster."
  ],
  "exam": ["cranial", "teeth", "face"],
  "tests": [
   {"test": "mri-brain", "supports": "Numb, both sides, or under 40", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CARBAMAZEPINE",
    "formulation": "Carbamazepine 200mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "100 mg (half a tablet) once or twice a day, up by 100 to 200 mg every 3 to 7 days until the pain stops; usually 200 mg 3 to 4 times a day",
     "calc": null
    },
    "note": "A rash, fever or oral ulcers: stop at once (SJS, commoner in Asians; test HLA-B*15:02 where it can be done). Not with AV block, bone marrow disease or porphyria. It weakens the pill, warfarin and HIV medicines. CBC, LFT and sodium. Stocked from the district hospital up.",
    "link": "#/drug/carbamazepine",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Carbamazepine: malformations in about 3 to 5% (this guide's card). Ask a specialist first."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["neml2025", "guide", "murtagh-ch41"],
  "short": "Trigeminal neuralgia",
  "weights": {"mouth": 0.4, "headache": 0.1, "limb-weakness": 0.2},
  "signs": ["trigeminal neuralgia", "tic douloureux"],
  "look": [
   {"sys": "cns", "text": "Light touch sets it off; no numbness"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["jaw-sore", 1]
  ],
  "often": "the face is normal between attacks; numbness means another cause"
 }
});
