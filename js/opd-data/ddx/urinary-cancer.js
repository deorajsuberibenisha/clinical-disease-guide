OPD_DATA.add("ddx", {
 "urinary-cancer": {
  "name": "Bladder or kidney cancer",
  "page": "bladder-kidney-cancer",
  "ask": [
   "Blood in the urine without pain, even once?",
   "Smoker, or work with dyes, rubber, paint or textiles?",
   "Burning and frequency that antibiotics do not clear?",
   "Weight loss, a lump or dull ache in the loin?",
   "On a blood thinner? Still look for a cause."
  ],
  "exam": ["general", "abdomen", "loin", "rectal"],
  "tests": [
   {"test": "urine-re", "supports": "Red cells that stay after an infection is treated", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A mass in the bladder or kidney",
    "against": "A clean scan does not exclude it"
   },
   {"test": "cystoscopy", "supports": "Finds bladder cancer", "against": ""},
   {"test": "cbc", "supports": "Anaemia", "against": ""},
   {"test": "rft", "supports": "Before a CT scan", "against": ""},
   {"test": "ct-abdomen", "supports": "Kidneys and ureters", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "No medicine to start: ultrasound, then refer for cystoscopy, even if the bleeding has stopped.",
  "sources": ["guide", "murtagh-ch64"],
  "short": "Bladder or kidney cancer",
  "weights": {"urine-symptoms": 0.5, "fever": -0.5, "abdominal-pain": 0.3},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "A mass in the loin or above the pubis"},
   {"sys": "general", "text": "Pallor, weight"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": "a mass"}
  ],
  "avoid": null,
  "fromAge": 40,
  "ageUp": {"from": 45, "add": 1},
  "finds": [
   ["loin-mass", 3],
   ["low-mass", 2],
   ["pallor", 1]
  ]
 }
});
