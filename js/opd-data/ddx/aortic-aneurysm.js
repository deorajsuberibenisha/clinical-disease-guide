OPD_DATA.add("ddx", {
 "aortic-aneurysm": {
  "name": "Abdominal aortic aneurysm (leaking or ruptured)",
  "page": "aortic-aneurysm-dissection",
  "ask": [
   "Over 60, a man, a smoker, or hypertension?",
   "Sudden pain in the abdomen, back or loin, with syncope or collapse?",
   "A first 'renal calculus' after 60? Look at the aorta first."
  ],
  "exam": ["general", "heart", "abdomen", "jvp-legs"],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Aorta 3 cm wide or more; do it at the bedside",
    "against": "A normal width aorta excludes an aneurysm, not a tear in the wall"
   },
   {"test": "ct-abdomen", "supports": "Shows a leak, if the patient is stable", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Small amounts only: enough to keep them awake and talking", "calc": null},
    "note": "Do not chase a normal BP before surgery. Two large IV lines, blood cross-matched, and transfer now to a surgical hospital (this guide's aortic aneurysm chapter).",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Small doses: watch the BP.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No diclofenac for a first 'renal calculus' after 60, until the aorta has been seen", "calc": null},
    "note": "It treats the wrong illness and harms the kidneys.",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate renal impairment."
     },
     {"belowCrcl": 30, "action": "hide", "text": "NEMF: diclofenac is not recommended in severe renal impairment."}
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch24"],
  "short": "Abdominal aortic aneurysm",
  "weights": {"abdominal-pain": 0.5, "back-pain": 0.5},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Pulsating mass above the umbilicus"},
   {"sys": "cvs", "text": "Femoral pulses"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible leaking aneurysm: two IV lines, blood group and cross-match, keep the systolic BP near 90, surgeon now",
   "words": ["pulsatile mass", "pulsating mass", "pulsatile abdominal mass", "known aneurysm"],
   "only": {
    "complaints": ["back-pain"]
   }
  },
  "fromAge": 50,
  "ageUp": {"from": 60, "add": 0.6},
  "finds": [
   ["pulsatile", 3],
   ["bruit", 2],
   ["weak-femorals", 2],
   ["clammy", 1]
  ],
  "often": "it is missed in a large abdomen; do an ultrasound"
 }
});
