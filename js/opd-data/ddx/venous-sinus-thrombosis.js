OPD_DATA.add("ddx", {
 "venous-sinus-thrombosis": {
  "name": "Cerebral venous sinus thrombosis",
  "page": "cerebral-venous-thrombosis",
  "ask": [
   "Headache that grew over days, then a seizure?",
   "Pregnant, just delivered, or on the pill?",
   "Ear, sinus or face infection? VTE before? Dehydrated?"
  ],
  "exam": ["general", "cns", "fundi", "ears", "calves"],
  "tests": [
   {"test": "ct-head", "supports": "Ask for a venogram", "against": "A plain CT can be normal"},
   {"test": "mri-brain", "supports": "With a venogram", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Needs a CT or MR venogram and an anticoagulant in hospital, even with some bleeding on the scan. Refer now.",
  "sources": ["guide"],
  "short": "Venous sinus thrombosis",
  "weights": {"fits": 0.4},
  "signs": ["sinus thrombosis", "cerebral venous thrombosis", "cvst"],
  "look": [
   {"sys": "eyes", "text": "Swollen discs, or an eye that does not turn out"},
   {"sys": "cns", "text": "Weakness that changes side"}
  ],
  "first": [
   {"test": "ct-head", "when": "with a venogram"}
  ],
  "avoid": "Calling it only eclampsia when headache and weakness stay",
  "act": {
   "text": "Headache for days, then a seizure, on the pill or after a birth: a clot in the veins of the brain until a venogram. RBS, BP, look at the discs, refer now",
   "only": {
    "complaints": ["fits"]
   },
   "all": [
    [
     "seizure",
     "seizures",
     "siezure",
     "siezures",
     "convultion",
     "convultions",
     "fiting",
     "ceizure",
     "ceizures",
     "convulsive episode",
     "convulsive episodes",
     "convulsion",
     "convulsions",
     "convulsed",
     "convulsing",
     "fit",
     "fits",
     "a fit",
     "had fit",
     "had a fit",
     "had fits",
     "fitting",
     "gtcs",
     "epileptic fit",
     "epileptic attack",
     "status epilepticus",
     "jerking of limbs",
     "jerking of all limbs",
     "jerking of all four limbs",
     "jerking of arms and legs",
     "jerking of hands and legs",
     "jerking of body",
     "jerking of whole body",
     "jerky movements",
     "jerking movements",
     "body was jerking",
     "jerking all over",
     "tonic clonic",
     "uprolling of eyes",
     "up rolling of eyes",
     "uprolled eyes",
     "eyes rolled up",
     "rolling up of eyes",
     "abnormal body movements",
     "abnormal body movement",
     "frothing from mouth",
     "frothing from the mouth",
     "froth from mouth",
     "shaking of whole body",
     "whole body shaking"
    ],
    ["headache", "headaches"],
    ["on the pill", "on pill", "contraceptive pill", "oral contraceptive", "ocp", "recentbirth"]
   ]
  },
  "finds": [
   ["papilloedema", 3],
   ["hemiparesis", 1]
  ],
  "often": "look at the discs"
 }
});
