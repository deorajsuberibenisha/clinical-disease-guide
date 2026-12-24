OPD_DATA.add("ddx", {
 "prostate-cancer": {
  "name": "Prostate cancer",
  "page": "prostate-cancer-adult",
  "ask": [
   "Poor stream that came on over months, or blood in the urine or semen?",
   "Back or bone pain, weight loss?",
   "Weak legs, or numb between the legs? Spinal cord: refer today.",
   "Father or brother with it?"
  ],
  "exam": ["general", "abdomen", "rectal", "cns", "nodes"],
  "tests": [
   {
    "test": "psa",
    "supports": "Over 3.5 at 50 to 59, 4.5 at 60 to 69, 6.5 at 70 to 79",
    "against": "Raised by infection and retention too"
   },
   {"test": "rft", "supports": "Blocked ureters", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Urine left in the bladder, wide kidneys", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "A hard, lumpy or uneven prostate goes to urology, whatever the PSA. No medicine to start here.",
  "sources": ["guide", "murtagh-ch105"],
  "short": "Prostate cancer",
  "weights": {"urine-symptoms": 0.6, "fever": -1},
  "signs": ["hard prostate", "nodular prostate", "hard nodular prostate", "prostate hard", "prostatic nodule"],
  "look": [
   {"sys": "abdomen", "text": "Prostate hard, lumpy or uneven"},
   {"sys": "cns", "text": "Leg power"}
  ],
  "first": [],
  "avoid": null,
  "fromAge": 50,
  "ageUp": {"from": 65, "add": 0.4},
  "who": "m",
  "finds": [
   ["prostate-hard", 3],
   ["legs-weak", 2],
   ["one-vertebra", 1]
  ]
 }
});
