OPD_DATA.add("ddx", {
 "near-hanging": {
  "name": "Near-hanging",
  "page": "near-hanging",
  "ask": [
   "How long, how high the drop, passed out?",
   "Voice changed, pain on swallowing, breathless?",
   "Weak arm or leg, seizures, odd behaviour?",
   "Tablets, alcohol or poison as well?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["neck", "general", "resp-look", "chest", "cns", "eyes"],
  "tests": [
   {"test": "cxr", "supports": "Lung oedema, also hours later", "against": ""},
   {"test": "ct-head", "supports": "GCS under 15; with the neck and its vessels", "against": ""},
   {"test": "rbs", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, 10 to 15 L a minute; bag and mask when the breathing is slow or shallow", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Collar, oxygen. Hoarse, stridor or GCS 8 or less: intubate early, the throat swells. Everyone, also the well: admit 24 hours, refer for CT of the head, neck and vessels. Then the talk about suicide; never alone.",
  "sources": ["guide"],
  "short": "Near-hanging",
  "weights": {"injury": 0.1},
  "signs": ["ligature mark"],
  "look": [
   {"sys": "head", "text": "Mark on the neck, crackling skin, voice"},
   {"sys": "resp", "text": "Stridor, crackles"},
   {"sys": "cns", "text": "GCS, hemiparesis"}
  ],
  "first": [
   {"test": "cxr", "when": null},
   {"test": "ct-head", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "After hanging: airway, voice and neck first. Collar on, oxygen; the throat can swell shut and the lungs can fill within hours, also when well now. Admit 24 hours, refer for CT of the head and neck",
   "words": [
    "attempted hanging",
    "hanging attempt",
    "attempt to hang",
    "attempted to hang",
    "tried to hang",
    "tried hanging",
    "found hanging",
    "was hanging",
    "hanged himself",
    "hanged herself",
    "hung himself",
    "hung herself",
    "hanging himself",
    "hanging herself",
    "hang himself",
    "hang herself",
    "near hanging",
    "partial hanging",
    "hanging by rope",
    "hanging with rope",
    "hanging from",
    "suicidal hanging",
    "hanging today",
    "case of hanging",
    "alleged hanging",
    "h o hanging",
    "after hanging",
    "post hanging",
    "complete hanging",
    "suicide by hanging",
    "hanging by neck",
    "hanging by the neck"
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": ["years ago", "last year", "months ago", "in childhood"]
  },
  "finds": [
   ["marks-neck", 3],
   ["no-voice", 3],
   ["stridor", 2],
   ["petechiae", 2],
   ["crackling", 2],
   ["confused", 2],
   ["hemiparesis", 1]
  ]
 }
});
