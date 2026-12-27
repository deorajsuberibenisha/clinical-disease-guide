/* lab tests 5, made by _work/learn/lab/build.js */
CDG_LEARN.add("lab", [
{
 "id": "lab-glucose",
 "grp": "Sugar and fats",
 "t": "Blood glucose and OGTT",
 "see": "Is the glucose dangerously low, normal, or high enough to diagnose diabetes?",
 "also": [
  "blood sugar",
  "FBS",
  "PPBS",
  "RBS",
  "fasting glucose",
  "random glucose",
  "OGTT",
  "glucose tolerance test",
  "glucometer",
  "hypoglycaemia",
  "hyperglycaemia",
  "GDM test"
 ],
 "ch": [
  [
   "hypo-adult",
   "Hypoglycaemia in adults"
  ],
  [
   "hypo-child",
   "Hypoglycaemia in children"
  ],
  [
   "neonatal-hypoglycaemia",
   "Low glucose in newborns"
  ],
  [
   "dka-adult",
   "Diabetic ketoacidosis in adults"
  ],
  [
   "dka-child",
   "Diabetic ketoacidosis in children"
  ],
  [
   "hyperosmolar-hyperglycaemic-state",
   "Hyperosmolar hyperglycaemic state"
  ],
  [
   "prediabetes",
   "Prediabetes"
  ],
  [
   "dm-pregnancy",
   "Diabetes in pregnancy"
  ],
  [
   "type-1-diabetes-adult",
   "Type 1 diabetes"
  ],
  [
   "steroid-induced-hyperglycaemia",
   "Steroid-induced hyperglycaemia"
  ],
  [
   "inpatient-hyperglycaemia",
   "High glucose in hospital"
  ]
 ],
 "rel": [
  "lab-a1c",
  "lab-ketone",
  "lab-insulin",
  "lab-lipids",
  "lab-tubes",
  "lab-csf",
  "lab-na",
  "lab-osm"
 ],
 "lt": [
  {
   "n": "Glucose, fasting",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.05551
    ]
   ],
   "v0": 112,
   "r": [
    {
     "w": "Newborns, first 28 days (treatment level, not a healthy range)",
     "a": [
      0,
      28
     ],
     "lo": 45,
     "hi": null,
     "src": "Bhutan IMNCI 2024; ICMR"
    },
    {
     "w": "Pregnant women, first trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 1,
     "lo": 70,
     "hi": 91,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Pregnant women, second trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 2,
     "lo": 70,
     "hi": 91,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Pregnant women, third trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 3,
     "lo": 70,
     "hi": 91,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Children and adults",
     "a": [
      28,
      null
     ],
     "lo": 70,
     "hi": 99,
     "src": "Bhutan diabetes protocol 2023; Brazilian Diabetes Society 2025"
    }
   ],
   "z": [
    {
     "a": [
      0,
      2
     ],
     "b": [
      [
       20,
       "Dangerously low for a newborn",
       "A newborn brain has little reserve.",
       "2 mL/kg of 10% dextrose IV now, then an infusion at 6 mg/kg/min. Recheck every 30 minutes.",
       "d"
      ],
      [
       45,
       "Low for a newborn",
       "Below the 45 mg/dL (2.5 mmol/L) treatment level used in Bhutan and India.",
       "With symptoms: IV dextrose as above. Without: supervised feed now, recheck in 1 hour, and start IV glucose if still under 45.",
       "b"
      ],
      [
       null,
       "Not low",
       "At or above 45 mg/dL. High values in a newborn need their own assessment.",
       "If at risk, keep the pre-feed checks.",
       "n"
      ]
     ]
    },
    {
     "a": [
      2,
      28
     ],
     "b": [
      [
       20,
       "Dangerously low for a newborn",
       "Seizures and brain injury can follow.",
       "2 mL/kg of 10% dextrose IV now, then an infusion at 6 mg/kg/min. Look for the cause.",
       "d"
      ],
      [
       45,
       "Low for a newborn",
       "Below the Bhutanese and Indian treatment level.",
       "Treat now: with symptoms 2 mL/kg of 10% dextrose IV and an infusion; without, a supervised feed and recheck in 1 hour. After 48 hours of age also find the cause: critical sample and refer.",
       "b"
      ],
      [
       60,
       "Under the target after 48 hours",
       "The Pediatric Endocrine Society aims above 60 mg/dL after 48 hours in high-risk babies without a suspected glucose disorder, and above 70 with one.",
       "If well, feeding and not at risk, no more is needed. If at risk or unwell, recheck before feeds and refer if it persists.",
       "w"
      ],
      [
       null,
       "Not low",
       "At or above 60 mg/dL.",
       "No action for hypoglycaemia. With a suspected glucose disorder aim above 70. A high value needs its own assessment.",
       "n"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       54,
       "Clinically important low",
       "Insulin, a sulfonylurea, or serious illness such as acute fatty liver.",
       "Treat first: glucose by mouth if awake and safe to swallow, IV dextrose if not. Recheck in 15 minutes and find the cause.",
       "d"
      ],
      [
       70,
       "Low",
       "Pregnancy lowers fasting glucose a little, but below 70 needs a look.",
       "Ask about vomiting, meals, medicines; check ketones and liver tests if unwell.",
       "w"
      ],
      [
       92,
       "Normal fasting in pregnancy",
       "Below the 92 mg/dL (5.1 mmol/L) cut-off.",
       "At 24 to 28 weeks a 75 g OGTT is still needed: fasting alone misses cases.",
       "n"
      ],
      [
       126,
       "Gestational diabetes range",
       "92 to 125 mg/dL fasting. Using this line in early pregnancy is disputed.",
       "Refer for diet advice, home glucose monitoring and follow-up; OGTT at 24 to 28 weeks if not yet confirmed.",
       "b"
      ],
      [
       250,
       "Diabetes in pregnancy",
       "126 mg/dL or more is diabetes, not just gestational.",
       "Check ketones today. Specialist care this week.",
       "d"
      ],
      [
       null,
       "Very high in pregnancy",
       "Ketoacidosis can follow quickly and threatens the fetus.",
       "Emergency: ketones, blood gas, potassium; admit and refer today.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       54,
       "Clinically important low",
       "Insulin, a sulfonylurea, or serious illness such as acute fatty liver.",
       "Treat first: glucose by mouth if awake and safe to swallow, IV dextrose if not. Recheck in 15 minutes and find the cause.",
       "d"
      ],
      [
       70,
       "Low",
       "Pregnancy lowers fasting glucose a little, but below 70 needs a look.",
       "Ask about vomiting, meals, medicines; check ketones and liver tests if unwell.",
       "w"
      ],
      [
       92,
       "Normal fasting in pregnancy",
       "Below the 92 mg/dL (5.1 mmol/L) cut-off.",
       "At 24 to 28 weeks a 75 g OGTT is still needed: fasting alone misses cases.",
       "n"
      ],
      [
       126,
       "Gestational diabetes range",
       "92 to 125 mg/dL fasting.",
       "Refer for diet advice, home glucose monitoring and follow-up.",
       "b"
      ],
      [
       250,
       "Diabetes in pregnancy",
       "126 mg/dL or more is diabetes, not just gestational.",
       "Check ketones today. Specialist care this week.",
       "d"
      ],
      [
       null,
       "Very high in pregnancy",
       "Ketoacidosis can follow quickly and threatens the fetus.",
       "Emergency: ketones, blood gas, potassium; admit and refer today.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       54,
       "Clinically important low",
       "Insulin, a sulfonylurea, or serious illness such as acute fatty liver.",
       "Treat first: glucose by mouth if awake and safe to swallow, IV dextrose if not. Recheck in 15 minutes and find the cause.",
       "d"
      ],
      [
       70,
       "Low",
       "Pregnancy lowers fasting glucose a little, but below 70 needs a look.",
       "Ask about vomiting, meals, medicines; check ketones and liver tests if unwell.",
       "w"
      ],
      [
       92,
       "Normal fasting in pregnancy",
       "Below the 92 mg/dL (5.1 mmol/L) cut-off.",
       "At 24 to 28 weeks a 75 g OGTT is still needed: fasting alone misses cases.",
       "n"
      ],
      [
       126,
       "Gestational diabetes range",
       "92 to 125 mg/dL fasting.",
       "Refer for diet advice, home glucose monitoring and follow-up.",
       "b"
      ],
      [
       250,
       "Diabetes in pregnancy",
       "126 mg/dL or more is diabetes, not just gestational.",
       "Check ketones today. Specialist care this week.",
       "d"
      ],
      [
       null,
       "Very high in pregnancy",
       "Ketoacidosis can follow quickly and threatens the fetus.",
       "Emergency: ketones, blood gas, potassium; admit and refer today.",
       "d"
      ]
     ]
    },
    {
     "a": [
      28,
      null
     ],
     "b": [
      [
       54,
       "Clinically important low",
       "Below 54 mg/dL (3.0 mmol/L) thinking is affected and a severe attack is likely.",
       "Treat first: glucose by mouth if awake and safe to swallow, IV dextrose if not. Recheck in 15 minutes and find the cause.",
       "d"
      ],
      [
       70,
       "Low",
       "Below 70 mg/dL (3.9 mmol/L). The warning level for anyone on insulin or a sulfonylurea.",
       "Give fast sugar (adult 15 g, child 0.3 g/kg), recheck in 15 minutes, then feed. Review medicines, meals, alcohol and kidney function. A child with no clear cause: take the critical sample first if it delays nothing, and refer.",
       "b"
      ],
      [
       100,
       "Normal fasting",
       "Liver output matches use.",
       "No action. A normal fasting value does not exclude diabetes after food.",
       "n"
      ],
      [
       126,
       "Raised fasting (prediabetes range)",
       "100 to 125 mg/dL. WHO starts this band at 110.",
       "Repeat, add HbA1c or an OGTT, weight and activity advice.",
       "w"
      ],
      [
       250,
       "Diabetes range",
       "Fasting 126 mg/dL (7.0 mmol/L) or more. Without symptoms one value is not a diagnosis.",
       "Repeat on another day, or add HbA1c. Look for symptoms. A child: check ketones and refer the same day.",
       "b"
      ],
      [
       600,
       "Very high",
       "Insulin supply is failing for the need.",
       "Check ketones, potassium, creatinine and hydration today. Unwell, vomiting or drowsy: treat as an emergency.",
       "d"
      ],
      [
       null,
       "Extreme",
       "600 mg/dL (33.3 mmol/L) or more is the range of the hyperosmolar state.",
       "Emergency: IV saline, potassium before insulin, find the trigger, transfer.",
       "d"
      ]
     ]
    }
   ],
   "note": "These are decision limits, not the spread of healthy people. Fasting means no food or drink except water for 8 hours. The newborn figure is the level for treatment.",
   "np": 0
  },
  {
   "n": "Glucose, random",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.05551
    ]
   ],
   "v0": 236,
   "r": [
    {
     "w": "Men",
     "s": "m",
     "a": [
      6574.5,
      null
     ],
     "lo": 65,
     "hi": 134,
     "src": "Bhutanese adults, 2022 study"
    },
    {
     "w": "Women",
     "s": "f",
     "a": [
      6574.5,
      null
     ],
     "lo": 68,
     "hi": 132,
     "src": "Bhutanese adults, 2022 study"
    }
   ],
   "z": [
    {
     "a": [
      0,
      2
     ],
     "b": [
      [
       20,
       "Dangerously low for a newborn",
       "A newborn brain has little reserve.",
       "2 mL/kg of 10% dextrose IV now, then an infusion at 6 mg/kg/min. Recheck every 30 minutes.",
       "d"
      ],
      [
       45,
       "Low for a newborn",
       "Below the 45 mg/dL (2.5 mmol/L) treatment level used in Bhutan and India.",
       "With symptoms: IV dextrose as above. Without: supervised feed now, recheck in 1 hour, and start IV glucose if still under 45.",
       "b"
      ],
      [
       null,
       "Not low",
       "At or above 45 mg/dL. High values in a newborn need their own assessment.",
       "If at risk, keep the pre-feed checks.",
       "n"
      ]
     ]
    },
    {
     "a": [
      2,
      28
     ],
     "b": [
      [
       20,
       "Dangerously low for a newborn",
       "Seizures and brain injury can follow.",
       "2 mL/kg of 10% dextrose IV now, then an infusion at 6 mg/kg/min. Look for the cause.",
       "d"
      ],
      [
       45,
       "Low for a newborn",
       "Below the Bhutanese and Indian treatment level.",
       "Treat now: with symptoms 2 mL/kg of 10% dextrose IV and an infusion; without, a supervised feed and recheck in 1 hour. After 48 hours of age also find the cause: critical sample and refer.",
       "b"
      ],
      [
       60,
       "Under the target after 48 hours",
       "The Pediatric Endocrine Society aims above 60 mg/dL after 48 hours in high-risk babies without a suspected glucose disorder, and above 70 with one.",
       "If well, feeding and not at risk, no more is needed. If at risk or unwell, recheck before feeds and refer if it persists.",
       "w"
      ],
      [
       null,
       "Not low",
       "At or above 60 mg/dL.",
       "No action for hypoglycaemia. With a suspected glucose disorder aim above 70. A high value needs its own assessment.",
       "n"
      ]
     ]
    },
    {
     "a": [
      28,
      null
     ],
     "b": [
      [
       54,
       "Clinically important low",
       "Below 54 mg/dL (3.0 mmol/L) thinking is affected and a severe attack is likely.",
       "Treat first: glucose by mouth if awake and safe to swallow, IV dextrose if not. Recheck in 15 minutes and find the cause.",
       "d"
      ],
      [
       70,
       "Low",
       "Below 70 mg/dL (3.9 mmol/L). The warning level for anyone on insulin or a sulfonylurea.",
       "Give fast sugar (adult 15 g, child 0.3 g/kg), recheck in 15 minutes, then feed. Review medicines, meals, alcohol and kidney function. A child with no clear cause: take the critical sample first if it delays nothing, and refer.",
       "b"
      ],
      [
       140,
       "Not raised",
       "Usual for a person at any time of day.",
       "No action for this result. It does not exclude diabetes.",
       "n"
      ],
      [
       200,
       "Above usual",
       "Food, stress, steroids, or early diabetes.",
       "Confirm with fasting glucose, HbA1c or OGTT when well. Pregnant: 75 g OGTT.",
       "w"
      ],
      [
       250,
       "Diabetes range if symptoms",
       "200 mg/dL (11.1 mmol/L) or more with thirst, polyuria or weight loss is diabetes.",
       "With symptoms start assessment today. Without, do fasting and post-meal tests. In a child or a pregnant woman, check ketones and refer the same day.",
       "b"
      ],
      [
       600,
       "Very high",
       "Above 250 mg/dL the Bhutan protocol looks for warning signs.",
       "Ketones, potassium, creatinine. Vomiting, breathlessness, drowsiness, low blood pressure or pregnancy: emergency and transfer.",
       "d"
      ],
      [
       null,
       "Extreme",
       "Range of the hyperosmolar state.",
       "Emergency: IV saline, potassium before insulin, find the trigger, transfer.",
       "d"
      ]
     ]
    }
   ],
   "note": "The bands use decision limits (70, 140, 200), which differ a little from the Bhutanese spread of healthy adults (about 65 to 134 mg/dL)."
  },
  {
   "n": "Glucose, 2 hours after 75 g",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.05551
    ]
   ],
   "v0": 162,
   "np": 1,
   "r": [
    {
     "w": "Pregnant women, first trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 1,
     "lo": null,
     "hi": 152,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Pregnant women, second trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 2,
     "lo": null,
     "hi": 152,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Pregnant women, third trimester",
     "s": "f",
     "a": [
      4383,
      null
     ],
     "p": 3,
     "lo": null,
     "hi": 152,
     "src": "IADPSG 2010 / WHO 2013 cut-off"
    },
    {
     "w": "Not pregnant",
     "a": [
      365.25,
      null
     ],
     "lo": null,
     "hi": 139,
     "src": "WHO and ADA-type decision limits"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       70,
       "Low at 2 hours",
       "Sometimes reactive; often of no meaning.",
       "Ask about symptoms.",
       "w"
      ],
      [
       153,
       "Normal at 2 hours in pregnancy",
       "Below 153 mg/dL (8.5 mmol/L). Fasting and 1-hour values must also be normal.",
       "Read all three values.",
       "n"
      ],
      [
       200,
       "Gestational diabetes range",
       "153 to 199 mg/dL after 75 g.",
       "Diet advice, monitoring, referral.",
       "b"
      ],
      [
       null,
       "Diabetes in pregnancy",
       "200 mg/dL or more.",
       "Ketones now; admit if ketones are raised or she is unwell, otherwise specialist care this week.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       70,
       "Low at 2 hours",
       "Sometimes reactive; often of no meaning.",
       "Ask about symptoms.",
       "w"
      ],
      [
       153,
       "Normal at 2 hours in pregnancy",
       "Below 153 mg/dL (8.5 mmol/L). Fasting and 1-hour values must also be normal.",
       "Read all three values.",
       "n"
      ],
      [
       200,
       "Gestational diabetes range",
       "153 to 199 mg/dL after 75 g.",
       "Diet advice, monitoring, referral.",
       "b"
      ],
      [
       null,
       "Diabetes in pregnancy",
       "200 mg/dL or more.",
       "Ketones now; admit if ketones are raised or she is unwell, otherwise specialist care this week.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       70,
       "Low at 2 hours",
       "Sometimes reactive; often of no meaning.",
       "Ask about symptoms.",
       "w"
      ],
      [
       153,
       "Normal at 2 hours in pregnancy",
       "Below 153 mg/dL (8.5 mmol/L). Fasting and 1-hour values must also be normal.",
       "Read all three values.",
       "n"
      ],
      [
       200,
       "Gestational diabetes range",
       "153 to 199 mg/dL after 75 g.",
       "Diet advice, monitoring, referral.",
       "b"
      ],
      [
       null,
       "Diabetes in pregnancy",
       "200 mg/dL or more.",
       "Ketones now; admit if ketones are raised or she is unwell, otherwise specialist care this week.",
       "d"
      ]
     ]
    },
    {
     "a": [
      0,
      null
     ],
     "b": [
      [
       70,
       "Low at 2 hours",
       "A late dip after a sugar load can happen.",
       "Ask about symptoms and stomach surgery.",
       "w"
      ],
      [
       140,
       "Normal tolerance",
       "Insulin clears the load.",
       "No action.",
       "n"
      ],
      [
       200,
       "Impaired glucose tolerance",
       "140 to 199 mg/dL: prediabetes.",
       "Weight, diet and activity; repeat yearly.",
       "w"
      ],
      [
       null,
       "Diabetes range",
       "200 mg/dL (11.1 mmol/L) or more.",
       "Without symptoms confirm with a second test.",
       "b"
      ]
     ]
    }
   ],
   "note": "Only after 75 g glucose (in children 1.75 g/kg up to 75 g). The Bhutan protocol uses 2 hours after a meal instead, with the same 200 mg/dL line."
  }
 ],
 "what": [
  "Glucose is the sugar that the brain burns almost without pause. It comes from food, from the liver's store (glycogen) and from new glucose made in the liver and kidney from lactate, amino acids and glycerol.",
  "<b>Insulin</b> is the one main hormone that lowers it. Glucagon, adrenaline, cortisol and growth hormone raise it. So a high value means too little insulin action, and a low value means too much insulin, too little fuel or store, or failure of the raising hormones.",
  "Laboratories report <b>venous plasma</b>. The meter measures a finger-prick drop: it is good for fast action and follow-up, not for diagnosis. 18 mg/dL = 1 mmol/L."
 ],
 "flow": [
  [
   "A meal raises glucose",
   "Insulin is released and muscle, fat and liver take glucose up."
  ],
  [
   "Fasting",
   "Insulin falls; the liver releases glucose from glycogen, then makes new glucose."
  ],
  [
   "Small children and starved people",
   "Stores are small and run out early, so fasting or infection causes hypoglycaemia."
  ],
  [
   "Insulin resistance, then failing beta cells",
   "Glucose after meals rises first, fasting glucose later."
  ],
  [
   "No insulin",
   "Glucose cannot enter cells, urine takes water and salt with it, fat is turned into ketones."
  ]
 ],
 "key": [
  [
   "Ask what kind of sample",
   "Fasting, random, 2 hours after 75 g, or after a meal; venous plasma or meter. The same number means different things."
  ],
  [
   "Act on a low value first",
   "Below 70 mg/dL (newborn below 45) treat before any other thought. Take the critical sample first only if it delays nothing: blood drawn while low for glucose, ketones, lactate, blood gas, insulin, C-peptide, cortisol and growth hormone, with spare tubes."
  ],
  [
   "Look at the patient",
   "A high value with vomiting, deep breathing or drowsiness is an emergency: check ketones, potassium, creatinine."
  ],
  [
   "Apply the diagnostic lines",
   "Diabetes: fasting 126 or more, or 2 hours 200 or more, or HbA1c 6.5% or more, or 200 or more random with symptoms. With no symptoms, confirm with a second test."
  ],
  [
   "In pregnancy use the pregnancy lines",
   "75 g OGTT: fasting 92, 1 hour 180, 2 hours 153. One value at or above its line is enough."
  ],
  [
   "Ask what else raised it",
   "Steroids, acute illness, pain, a glucose drip. Repeat when well."
  ],
  [
   "Sodium with high glucose",
   "Glucose draws water into the blood and lowers measured sodium. See the sodium page before judging it."
  ]
 ],
 "hi": [
  [
   "Type 2 diabetes",
   "Insulin resistance with a falling supply.",
   "Adult, often overweight, family history; HbA1c raised.",
   "prediabetes"
  ],
  [
   "Type 1 diabetes",
   "The beta cells are destroyed.",
   "Child or lean adult, weight loss, ketones; low C-peptide.",
   "type-1-diabetes-adult"
  ],
  [
   "Gestational diabetes",
   "Placental hormones resist insulin.",
   "OGTT at 24 to 28 weeks, earlier if at risk.",
   "dm-pregnancy"
  ],
  [
   "Stress of acute illness",
   "Adrenaline and cortisol raise liver output.",
   "Sepsis, infarction, stroke, trauma. A normal HbA1c favours stress; recheck later.",
   "inpatient-hyperglycaemia"
  ],
  [
   "Steroids",
   "More glucose made and less insulin action.",
   "High mostly after midday with a morning dose.",
   "steroid-induced-hyperglycaemia"
  ],
  [
   "Other drugs",
   "Thiazides, some antipsychotics, tacrolimus, HIV medicines.",
   "Drug history.",
   ""
  ],
  [
   "Glucose given",
   "Drip, TPN, or blood drawn above a running line.",
   "Repeat from the other arm.",
   ""
  ],
  [
   "Pancreatic disease",
   "Loss of beta cells.",
   "Chronic pancreatitis, pancreatectomy, cancer.",
   "chronic-pancreatitis-adult"
  ],
  [
   "Endocrine excess",
   "Cortisol, growth hormone or catecholamines oppose insulin.",
   "Cushingoid or acromegalic features, spells with high blood pressure.",
   "cushing-syndrome"
  ],
  [
   "Monogenic diabetes",
   "A single gene alters insulin release.",
   "Young, lean, three generations, no antibodies.",
   "monogenic-diabetes-mody"
  ]
 ],
 "lo": [
  [
   "Insulin or sulfonylurea",
   "Insulin action continues without food; sulfonylureas build up in kidney failure and old age.",
   "Drug history, missed meal. A sulfonylurea low can return for more than a day: admit.",
   "hypoglycaemic-agent-overdose"
  ],
  [
   "Alcohol",
   "Blocks new glucose formation; glycogen is gone in a fasting drinker.",
   "Smell, binge without food, ketones.",
   "alcohol-intoxication"
  ],
  [
   "Severe infection and malaria",
   "High use, poor intake, and quinine releases insulin.",
   "Fever; test for malaria.",
   "hypo-adult"
  ],
  [
   "Liver failure",
   "The liver is the glucose store and factory.",
   "Jaundice, long PT.",
   ""
  ],
  [
   "Severe malnutrition",
   "No glycogen or muscle to draw on.",
   "Assume it in every ill child with severe wasting.",
   "hypo-child"
  ],
  [
   "Newborn at risk",
   "Small stores (preterm, small), or high insulin (mother with diabetes, large baby).",
   "Screen before feeds.",
   "neonatal-hypoglycaemia"
  ],
  [
   "Ketotic hypoglycaemia of childhood",
   "A small child runs out of fuel after a long fast.",
   "10 months to 6 years, in the morning, ketones high.",
   ""
  ],
  [
   "Adrenal or pituitary failure",
   "No cortisol or growth hormone to raise glucose.",
   "Weight loss, low sodium, low blood pressure; in a baby small penis or midline defect.",
   "adrenal-insufficiency"
  ],
  [
   "Insulinoma or congenital hyperinsulinism",
   "Insulin not switched off.",
   "Fasting attacks, low ketones, measurable insulin and C-peptide.",
   "insulinoma"
  ],
  [
   "Inborn errors",
   "Glycogen, new glucose or fat burning is blocked.",
   "Infant, fasting or fever, large liver, acidosis or no ketones.",
   "inborn-errors-metabolism"
  ],
  [
   "After stomach surgery",
   "Fast emptying gives an insulin surge.",
   "1 to 3 hours after meals.",
   ""
  ],
  [
   "Sample delay",
   "Cells burn glucose in the tube.",
   "Very high white count or a tube left for hours; repeat at the bedside.",
   ""
  ]
 ],
 "pat": [
  {
   "h": "Sorting a high glucose",
   "hd": [
    "State",
    "Ketones",
    "Blood gas",
    "Clue",
    "Why"
   ],
   "rows": [
    [
     "Diabetic ketoacidosis",
     "BHB 3.0 mmol/L or more",
     "pH under 7.3 or bicarbonate under 18",
     "Glucose 200 or more, or known diabetes; may be lower",
     "No insulin: fat becomes acid"
    ],
    [
     "Hyperosmolar state",
     "Little",
     "No marked acidosis",
     "Glucose 600 or more, total osmolality over 320 (calculated effective over 300), dry, days of illness",
     "Enough insulin to stop ketones, not glucose"
    ],
    [
     "Stress",
     "None",
     "Depends on illness",
     "HbA1c normal",
     "Short surge of hormones"
    ],
    [
     "Untreated diabetes, stable",
     "None or trace",
     "Normal",
     "Thirst for weeks",
     "Partial insulin"
    ]
   ]
  },
  {
   "h": "Sorting a low glucose (sample taken while low)",
   "hd": [
    "Cause",
    "Insulin",
    "C-peptide",
    "Ketones",
    "Why"
   ],
   "rows": [
    [
     "Insulin injected",
     "High",
     "Low",
     "Low",
     "Injected insulin has no C-peptide"
    ],
    [
     "Sulfonylurea or insulinoma",
     "Not suppressed",
     "Not suppressed",
     "Low",
     "Own beta cells forced to secrete"
    ],
    [
     "Starvation, alcohol, ketotic hypoglycaemia",
     "Suppressed",
     "Suppressed",
     "High",
     "Body responds correctly"
    ],
    [
     "Fat oxidation defect",
     "Suppressed",
     "Suppressed",
     "Low",
     "Ketones cannot be made"
    ]
   ]
  }
 ],
 "sp": [
  [
   "Newborns",
   "Glucose dips in the first hours. Screen babies who are preterm, small, large, ill or born to a mother with diabetes, before feeds. Guidelines disagree: Bhutan IMNCI and ICMR treat below 45 mg/dL; the Pediatric Endocrine Society aims above 50 before 48 hours and above 60 after in high-risk babies without a suspected disorder, and above 70 with one."
  ],
  [
   "Children",
   "Symptoms of a low value are vague. WHO treats 45 mg/dL (2.5 mmol/L) or less in a well-nourished ill child and 54 (3.0) or less with severe malnutrition."
  ],
  [
   "Pregnancy",
   "Test at booking if at high risk and at 24 to 28 weeks in all others. After delivery, test again: many later get diabetes."
  ],
  [
   "Older people",
   "Lows look like stroke, falls or confusion. Prefer medicines that do not cause lows."
  ],
  [
   "Kidney disease",
   "Insulin and sulfonylureas last longer, so lows rise as kidney function falls."
  ]
 ],
 "crit": [
  [
   "Glucose below 70 mg/dL (newborn below 45)",
   "Seizure, brain injury, death",
   "Awake adult: 15 g of sugar or glucose by mouth, or a sweet drink. Child able to swallow: glucose 0.3 g/kg by mouth. Not able: adult 25% dextrose IV until normal; child 10% glucose 5 mL/kg IV; newborn 10% dextrose 2 mL/kg IV, then infusion. Recheck in 15 to 30 minutes."
  ],
  [
   "High glucose with ketones and acidosis",
   "Ketoacidosis",
   "IV saline, potassium before insulin, insulin infusion by the DKA chapter. In children use the child protocol only."
  ],
  [
   "600 mg/dL or more, drowsy and dry",
   "Hyperosmolar state",
   "IV saline, watch sodium and potassium, transfer."
  ],
  [
   "Above 250 mg/dL with warning signs",
   "Bhutan protocol emergency",
   "Start IV normal saline and refer urgently."
  ]
 ],
 "pit": [
  [
   "Delay before spinning",
   "Cells use glucose, and fluoride takes up to 4 hours to stop them fully. Chill and spin within 30 minutes; see the tubes page."
  ],
  [
   "Meter used to diagnose",
   "Confirm on venous plasma in the laboratory."
  ],
  [
   "Wet, sugary or poorly perfused finger",
   "Wash and dry; in shock use venous blood."
  ],
  [
   "Drip arm",
   "Sampling above a glucose infusion gives a false high."
  ],
  [
   "OGTT done badly",
   "At least 150 g of carbohydrate a day for 3 days before, 8 hour fast, sit, no smoking, drink within a few minutes, do not test during acute illness."
  ],
  [
   "Symptoms without a low value",
   "Without a measured low value and relief with sugar, it is not proven hypoglycaemia (Whipple's triad)."
  ]
 ],
 "cs": [
  {
   "who": "Boy, 5 hours old, 4.1 kg",
   "story": "Born at term to a mother with diabetes. Jittery and not sucking well.",
   "rows": [
    [
     "Glucose meter",
     "28",
     "mg/dL",
     "45 or more",
     "L"
    ],
    [
     "Glucose, laboratory (sent)",
     "31",
     "mg/dL",
     "45 or more",
     "L"
    ],
    [
     "Temperature",
     "36.8",
     "°C",
     "",
     ""
    ]
   ],
   "q": "What should be done now?",
   "o": [
    "Give 10% dextrose 8 mL IV, start an infusion, recheck in 30 minutes",
    "Offer a supervised breastfeed now and recheck the glucose after 1 hour",
    "Wait for the laboratory glucose to confirm before giving any treatment",
    "Give 25% dextrose 8 mL IV once and resume feeds without an infusion"
   ],
   "w": "He has symptoms and a value under 45 mg/dL, so he needs 2 mL/kg of 10% dextrose (8 mL) and then about 6 mg/kg/min (about 15 mL/hour of 10% dextrose). A feed alone is for the baby without symptoms. Waiting loses time. A strong single bolus without infusion causes a rebound low.",
   "st": [
    [
     "Symptoms?",
     "Jittery and feeding poorly: symptomatic."
    ],
    [
     "Dose",
     "4.1 kg × 2 mL = 8 mL of 10% dextrose."
    ],
    [
     "Infusion",
     "6 mg × 4.1 kg × 1440 minutes = 35 g a day, about 355 mL of 10% dextrose a day."
    ]
   ]
  },
  {
   "who": "Woman, 29 years, 26 weeks pregnant",
   "story": "Routine test. Mother has type 2 diabetes. She feels well.",
   "rows": [
    [
     "75 g OGTT"
    ],
    [
     "Glucose, fasting",
     "88",
     "mg/dL",
     "under 92",
     ""
    ],
    [
     "Glucose, 1 hour",
     "186",
     "mg/dL",
     "under 180",
     "H"
    ],
    [
     "Glucose, 2 hours",
     "148",
     "mg/dL",
     "under 153",
     ""
    ]
   ],
   "q": "How should this be read?",
   "o": [
    "Gestational diabetes, because one value reaches its cut-off",
    "Normal, because both the fasting and 2-hour values are normal",
    "Impaired glucose tolerance, so repeat the test after 4 weeks",
    "Diabetes in pregnancy, because the 1-hour value is above 180"
   ],
   "w": "With the one-step criteria one abnormal value of the three is enough. Reading only fasting and 2 hours misses her. Impaired glucose tolerance is a non-pregnant category. Diabetes in pregnancy needs fasting 126 or more or 2 hours 200 or more.",
   "st": [
    [
     "Lines",
     "92, 180, 153."
    ],
    [
     "Result",
     "1 hour 186 is above 180."
    ]
   ]
  },
  {
   "who": "Man, 52 years",
   "story": "Screening at a health camp. No thirst, weight loss or other symptoms. Fasting and OGTT in the laboratory.",
   "rows": [
    [
     "Glucose, fasting",
     "118",
     "mg/dL",
     "70–99",
     "H"
    ],
    [
     "Glucose, 2 hours after 75 g",
     "236",
     "mg/dL",
     "under 140",
     "H"
    ]
   ],
   "q": "What is the best conclusion?",
   "o": [
    "Diabetes range: confirm with a second test on another day",
    "Impaired fasting glucose only: give advice and repeat yearly",
    "Diabetes proven: start insulin today without further testing",
    "Stress hyperglycaemia: no follow-up is needed for this result"
   ],
   "w": "The 2-hour value is at or above 200, which outranks the milder fasting value. Without symptoms a second test confirms it. Calling it impaired fasting glucose ignores the 2-hour value. Insulin is not needed for a well man at this level, and nothing here suggests acute stress.",
   "st": [
    [
     "Fasting",
     "118: prediabetes range."
    ],
    [
     "2 hours",
     "236: diabetes range."
    ],
    [
     "No symptoms",
     "Confirm, for example with HbA1c."
    ]
   ]
  }
 ],
 "bt": {
  "lv": "1111111",
  "t": [
   "A glucometer should be available at every level including the primary health centre (Health Service Standard 2019). Laboratory blood sugar should be offered down to the thromde health centre; the OGTT down to 10-bed hospitals.",
   "The Bhutan protocol follows stable patients monthly with glucometer fasting and post-meal values at primary level and refers for lipids, kidney and liver tests, ECG, urine and fundus examination."
  ]
 },
 "g": {
  "bt": "Diabetes Mellitus Management Protocol, version 3.0 (2023): fasting 126 mg/dL or more, or 2 hours after a meal 200 or more, or random 200 or more with symptoms; without symptoms confirm with fasting and post-meal tests. Targets: fasting 80 to 130, after meals 140 to 180, HbA1c below 7%. Standard Treatment Guidelines 2024: severe hypoglycaemia is treated with 25% dextrose IV until stable.",
  "sa": "ICMR standard treatment workflows: newborn treatment below 45 mg/dL with 2 mL/kg of 10% dextrose for symptoms or values under 20.",
  "int": "Brazilian Diabetes Society 2025 (also a 1-hour OGTT line of 209); IADPSG 2010 / WHO 2013 for pregnancy; ADA and EASD 2024 hyperglycaemic crisis consensus."
 },
 "q": [
  {
   "q": "A well adult has one fasting glucose of 131 mg/dL. What next?",
   "o": [
    "Repeat the test or add HbA1c before naming diabetes",
    "Name diabetes now and start a medicine the same day",
    "Call it prediabetes and repeat the test in three years",
    "Check a finger-prick random value to settle the question"
   ],
   "w": "One value without symptoms needs confirmation. It is above 125, so it is not the prediabetes band. A meter is not a diagnostic test."
  },
  {
   "q": "Why can glucose still fall in a fluoride tube in the first hours?",
   "o": [
    "Fluoride stops cell use of glucose only after a delay",
    "Fluoride binds glucose and removes it from the plasma",
    "The oxalate in the tube is measured in place of glucose",
    "Red cells release insulin that lowers glucose in the tube"
   ],
   "w": "Fluoride blocks a late step of glycolysis, so early steps go on for a while. It does not bind glucose; oxalate is only the anticoagulant; red cells have no insulin."
  },
  {
   "q": "A drowsy man has a meter glucose of 38 mg/dL. He takes glibenclamide and has kidney disease. After dextrose he wakes. What next?",
   "o": [
    "Admit and monitor, because the low value can return",
    "Discharge him once he has eaten and the value is normal",
    "Stop monitoring after two normal values within one hour",
    "Give insulin for any rebound high value after the dextrose"
   ],
   "w": "Sulfonylureas last long, longer in kidney disease, and dextrose itself stimulates more insulin. Early discharge is the classic error, and insulin would be dangerous."
  },
  {
   "q": "A 4-year-old with severe wasting is floppy; glucose is 41 mg/dL. Which treatment fits Bhutan IMNCI?",
   "o": [
    "10% glucose 5 mL/kg IV, then 50 mL by nasogastric tube",
    "50% dextrose 2 mL/kg IV, then nothing until reassessed",
    "A 20 mL/kg saline bolus, then feeds after four hours",
    "Wait for a laboratory value before giving any glucose"
   ],
   "w": "IMNCI gives 10% glucose 5 mL/kg then 50 mL by tube in the lethargic child with severe malnutrition. Strong glucose injures veins and rebounds; a large saline bolus risks heart failure; waiting risks brain injury."
  }
 ],
 "src": [
  [
   "Systematic review of oral carbohydrate treatment for non-severe hypoglycaemia in type 1 diabetes. 2026",
   "https://europepmc.org/article/PMC/PMC12977992"
  ],
  [
   "Ministry of Health, Bhutan. Diabetes Mellitus Management Protocol, version 3.0. 2023",
   "https://moh.gov.bt"
  ],
  [
   "Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI). 2024",
   "https://moh.gov.bt"
  ],
  [
   "Ministry of Health, Bhutan. Standard Treatment Guidelines. 2024",
   "https://moh.gov.bt"
  ],
  [
   "Indian Council of Medical Research. Standard treatment workflow, neonatal hypoglycaemia",
   "https://www.icmr.gov.in"
  ],
  [
   "Brazilian Diabetes Society. Guideline for screening and diagnosis of type 2 diabetes. Diabetol Metab Syndr 2025 (PMC11881304)",
   "https://europepmc.org/article/PMC/PMC11881304"
  ],
  [
   "Gestational diabetes mellitus: new thinking on diagnostic criteria. 2024",
   "https://europepmc.org/article/PMC/PMC11679338"
  ],
  [
   "Umpierrez GE and others. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024",
   "https://doi.org/10.1007/s00125-024-06183-8"
  ],
  [
   "A narrative review of DKA and hyperosmolar hyperglycaemic state overlap. 2025",
   "https://europepmc.org/article/PMC/PMC12639725"
  ],
  [
   "Italian Society of Pediatric Endocrinology and Diabetology. Hypoglycaemia recommendations. 2024",
   "https://europepmc.org/article/PMC/PMC11183505"
  ],
  [
   "Revising WHO guidelines on the management of hypoglycaemia in children. 2021",
   "https://europepmc.org/article/PMC/PMC8640692"
  ],
  [
   "An overview of hypoglycemia in children including a diagnostic flowchart. 2021",
   "https://europepmc.org/article/PMC/PMC8366517"
  ],
  [
   "Beyond conventional glycaemic markers: one-hour plasma glucose in children and adolescents. 2026",
   "https://europepmc.org/article/PMC/PMC13800610"
  ],
  [
   "Prediabetes in transition: insights from the Tehran Lipid and Glucose Study. 2025",
   "https://europepmc.org/article/PMC/PMC12915364"
  ],
  [
   "Diagnosis and management of neonatal hypoglycemia: a comprehensive review of guidelines. 2023",
   "https://europepmc.org/article/PMC/PMC10378472"
  ],
  [
   "It's time for a better blood collection tube to improve the reliability of glucose results. 2012",
   "https://europepmc.org/article/PMC/PMC3526230"
  ],
  [
   "Dorji N and others. Reference intervals in healthy Bhutanese adults. PLoS ONE 2022",
   "https://doi.org/10.1371/journal.pone.0273778"
  ]
 ]
},
{
 "id": "lab-a1c",
 "grp": "Sugar and fats",
 "t": "HbA1c",
 "see": "What has the glucose averaged over the last two to three months, and can that figure be trusted in this person?",
 "also": [
  "A1c",
  "glycated haemoglobin",
  "glycosylated haemoglobin",
  "HbA1C",
  "average glucose",
  "eAG"
 ],
 "ch": [
  [
   "prediabetes",
   "Prediabetes"
  ],
  [
   "type-1-diabetes-adult",
   "Type 1 diabetes"
  ],
  [
   "dm-pregnancy",
   "Diabetes in pregnancy"
  ],
  [
   "diabetes-older-adults",
   "Diabetes in older adults"
  ],
  [
   "diabetic-kidney-disease",
   "Diabetic kidney disease"
  ],
  [
   "perioperative-diabetes",
   "Diabetes around surgery"
  ]
 ],
 "rel": [
  "lab-glucose",
  "lab-hb",
  "lab-retic",
  "lab-ferritin",
  "lab-hbel",
  "lab-haemolysis",
  "lab-creat"
 ],
 "lt": [
  {
   "n": "HbA1c",
   "u": "%",
   "v0": 7.8,
   "r": [
    {
     "w": "Children from 6 months and adults",
     "a": [
      183,
      null
     ],
     "lo": 4,
     "hi": 5.6,
     "src": "Reference range 4 to 6%, prediabetes from 5.7: reviews 2022, 2025"
    }
   ],
   "z": [
    {
     "a": [
      0,
      183
     ],
     "b": [
      [
       null,
       "Do not use at this age",
       "Fetal haemoglobin is still high and the result does not show average glucose.",
       "Use plasma glucose.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       4,
       "Unusually low",
       "Haemolysis or bleeding.",
       "Check haemoglobin and reticulocytes.",
       "w"
      ],
      [
       5.7,
       "Not raised",
       "Does not exclude gestational diabetes, which needs an OGTT.",
       "OGTT at 24 to 28 weeks.",
       "n"
      ],
      [
       6.5,
       "Raised for pregnancy",
       "High risk of hyperglycaemia in pregnancy.",
       "OGTT now rather than waiting.",
       "w"
      ],
      [
       null,
       "Diabetes range",
       "Meets the ordinary diabetes cut-off, so likely diabetes from before pregnancy.",
       "Ketones, glucose today; specialist care; eyes and kidneys.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       4,
       "Unusually low",
       "Haemolysis or bleeding.",
       "Check haemoglobin and reticulocytes.",
       "w"
      ],
      [
       5.7,
       "Not raised",
       "Does not exclude gestational diabetes, which needs an OGTT.",
       "OGTT at 24 to 28 weeks.",
       "n"
      ],
      [
       6.5,
       "Raised for pregnancy",
       "High risk of hyperglycaemia in pregnancy.",
       "OGTT now rather than waiting.",
       "w"
      ],
      [
       null,
       "Diabetes range",
       "Meets the ordinary diabetes cut-off, so likely diabetes from before pregnancy.",
       "Ketones, glucose today; specialist care; eyes and kidneys.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       4,
       "Unusually low",
       "Haemolysis or bleeding.",
       "Check haemoglobin and reticulocytes.",
       "w"
      ],
      [
       5.7,
       "Not raised",
       "Does not exclude gestational diabetes, which needs an OGTT.",
       "OGTT at 24 to 28 weeks.",
       "n"
      ],
      [
       6.5,
       "Raised for pregnancy",
       "High risk of hyperglycaemia in pregnancy.",
       "OGTT now rather than waiting.",
       "w"
      ],
      [
       null,
       "Diabetes range",
       "Meets the ordinary diabetes cut-off, so likely diabetes from before pregnancy.",
       "Ketones, glucose today; specialist care; eyes and kidneys.",
       "d"
      ]
     ]
    },
    {
     "a": [
      183,
      null
     ],
     "b": [
      [
       4,
       "Unusually low",
       "Below the usual range of 4 to 6%. Red cells may be too young.",
       "Check haemoglobin, reticulocytes, bleeding, haemolysis and transfusion.",
       "w"
      ],
      [
       5.7,
       "Normal",
       "Average glucose has been normal, if the red cells live normally.",
       "No action. Repeat by risk.",
       "n"
      ],
      [
       6.5,
       "Prediabetes range",
       "5.7 to 6.4% (39 to 46 mmol/mol).",
       "Weight, diet, activity; repeat in a year.",
       "w"
      ],
      [
       7,
       "Diabetes range, near the usual target",
       "6.5% (48 mmol/mol) or more. In known diabetes this meets the Bhutanese target of below 7%.",
       "New and no symptoms: confirm (a child: refer the same day). Known diabetes: continue, watch for lows.",
       "b"
      ],
      [
       null,
       "Diabetes range, above the usual target",
       "7% or more. The higher, the higher the average glucose.",
       "New: assess and treat, check ketones if unwell; a child: refer the same day. Known: adherence, injection technique, diet, step up treatment.",
       "b"
      ]
     ]
    }
   ],
   "note": "Reported in % (NGSP) or mmol/mol (IFCC). mmol/mol = (% − 2.152) ÷ 0.09148. So 6.5% = 48 and 7% = 53. Use a standardised laboratory method."
  }
 ],
 "what": [
  "Glucose sticks to haemoglobin without any enzyme. The more glucose in the blood and the longer the red cell lives, the more haemoglobin carries it. HbA1c is that share.",
  "It reflects about two to three months, but not evenly: the last 30 days give about half of the result, and days 90 to 120 only about a tenth.",
  "So it needs no fasting and hardly changes from day to day. It says nothing about lows or swings."
 ],
 "flow": [
  [
   "Glucose enters the red cell",
   "It binds the end of the β chain of haemoglobin."
  ],
  [
   "The bond is stable",
   "The share rises through the life of the cell."
  ],
  [
   "Old cells build up (iron deficiency, no spleen)",
   "More time to collect glucose: HbA1c reads high."
  ],
  [
   "Cells are young (bleeding, haemolysis, iron or B12 treatment)",
   "Less time: HbA1c reads low."
  ],
  [
   "A variant haemoglobin",
   "The method may read it falsely high or low."
  ]
 ],
 "key": [
  [
   "First ask if the red cells are normal",
   "Haemoglobin, MCV, recent blood loss, transfusion, haemolysis, kidney failure, pregnancy, variant haemoglobin."
  ],
  [
   "Convert to average glucose",
   "eAG mg/dL = 28.7 × HbA1c − 46.7. 7% is about 154, 9% about 212 mg/dL."
  ],
  [
   "Compare with home or laboratory glucose",
   "If they disagree widely, believe the glucose and look for the reason."
  ],
  [
   "Diagnosis",
   "6.5% or more, confirmed by a second test when there are no symptoms. A value below 6.5% does not exclude diabetes: fasting glucose and OGTT find more cases."
  ],
  [
   "Do not diagnose with it in fast-rising sugar",
   "New type 1 diabetes, acute illness or steroids can give a high glucose with a modest HbA1c."
  ],
  [
   "Set the target for the person",
   "Bhutan protocol: below 7%. Looser for the frail or those with severe lows."
  ]
 ],
 "hi": [
  [
   "Poorly controlled diabetes",
   "More glucose, more glycation.",
   "Home values high, symptoms, missed doses.",
   "type-1-diabetes-adult"
  ],
  [
   "Iron deficiency anaemia",
   "Older red cells. The rise is usually small but can cross a cut-off.",
   "Low ferritin and MCV; recheck after iron stores are restored.",
   ""
  ],
  [
   "Vitamin B12 or folate deficiency",
   "Few new cells, so the average cell is older.",
   "High MCV.",
   ""
  ],
  [
   "No spleen",
   "Red cells live longer.",
   "History, Howell-Jolly bodies.",
   ""
  ],
  [
   "Variant haemoglobin, method dependent",
   "A variant peak counted with HbA1c.",
   "Odd value or chromatogram; haemoglobin analysis.",
   ""
  ]
 ],
 "lo": [
  [
   "Haemolysis",
   "Young red cells.",
   "Reticulocytes, indirect bilirubin, LDH.",
   ""
  ],
  [
   "Recent blood loss",
   "New cells replace old.",
   "Bleeding, childbirth, surgery.",
   ""
  ],
  [
   "Blood transfusion",
   "Donor cells dilute the patient's.",
   "Wait about 3 months or use glucose.",
   ""
  ],
  [
   "Treatment of iron, B12 or folate lack, erythropoietin",
   "A burst of young cells.",
   "Reticulocytosis.",
   ""
  ],
  [
   "Sickle cell disease and other haemolytic haemoglobinopathies",
   "Very short red cell life.",
   "Do not use HbA1c.",
   ""
  ],
  [
   "Chronic kidney disease stage 4 to 5 and cirrhosis",
   "Short red cell life, anaemia, transfusion, erythropoietin. In kidney disease the value may be 0.7 to 1.5% low.",
   "Use glucose, not HbA1c.",
   "ckd-adult"
  ],
  [
   "Sickle trait and high fetal haemoglobin",
   "Trait may lower it by about 0.3%; HbF of 15 to 30% by 1 to 2% with some methods.",
   "Haemoglobin analysis; keep the same method.",
   ""
  ],
  [
   "Dapsone, high-dose vitamin E",
   "Shorter red cell life or less glycation.",
   "Drug history; use glucose. The evidence for vitamin E is weak.",
   ""
  ],
  [
   "Pregnancy",
   "Faster red cell turnover lowers it in mid pregnancy.",
   "Use glucose for diagnosis and daily control.",
   "dm-pregnancy"
  ],
  [
   "Very good control with lows",
   "True low average.",
   "Ask about hypoglycaemia, especially in the old.",
   "hypo-adult"
  ]
 ],
 "pat": [
  {
   "h": "When HbA1c and glucose disagree",
   "hd": [
    "Picture",
    "HbA1c",
    "Glucose",
    "Likely reason",
    "Why"
   ],
   "rows": [
    [
     "Anaemia, low ferritin",
     "High for glucose",
     "Normal",
     "Iron deficiency",
     "Old cells"
    ],
    [
     "Raised reticulocytes",
     "Low for glucose",
     "High",
     "Haemolysis or bleeding",
     "Young cells"
    ],
    [
     "Short illness, thirst, weight loss",
     "Modest",
     "Very high",
     "Fast onset, type 1",
     "No time to glycate"
    ],
    [
     "Result absurd or not reportable",
     "Very high or very low",
     "Any",
     "Variant haemoglobin",
     "Method interference"
    ],
    [
     "Morning values normal",
     "High",
     "High after meals",
     "Post-meal peaks",
     "Fasting misses them"
    ]
   ]
  }
 ],
 "sp": [
  [
   "Newborns",
   "Not valid: fetal haemoglobin. Neonatal diabetes is diagnosed on glucose."
  ],
  [
   "Children",
   "Valid for follow-up. For diagnosis of fast-onset type 1 diabetes use glucose at once."
  ],
  [
   "Pregnancy",
   "Use the OGTT for gestational diabetes. A value of 6.5% or more early in pregnancy points to diabetes from before."
  ],
  [
   "Older people",
   "A very low value in a frail person on insulin or a sulfonylurea means risk of lows, not success."
  ],
  [
   "Kidney disease",
   "Do not rely on it in stages 4 and 5, on dialysis or with erythropoietin."
  ]
 ],
 "pit": [
  [
   "Using it without a haemoglobin",
   "Always read a recent blood count beside it."
  ],
  [
   "Non-standardised meter or kit",
   "Diagnosis needs a certified, standardised method."
  ],
  [
   "Repeating too soon",
   "It needs about 3 months to show a full change."
  ],
  [
   "Averages hide lows",
   "A good figure can be made of highs and lows; ask and check meter readings."
  ]
 ],
 "cs": [
  {
   "who": "Woman, 34 years",
   "story": "Tired, heavy periods for a year. HbA1c was added at a screening visit.",
   "rows": [
    [
     "HbA1c",
     "6.7",
     "%",
     "4–5.6",
     "H"
    ],
    [
     "Glucose, fasting",
     "92",
     "mg/dL",
     "70–99",
     ""
    ],
    [
     "Glucose, 2 hours after 75 g",
     "122",
     "mg/dL",
     "under 140",
     ""
    ],
    [
     "Haemoglobin",
     "8.2",
     "g/dL",
     "12–16",
     "L"
    ],
    [
     "Ferritin",
     "5",
     "ng/mL",
     "30–200",
     "L"
    ]
   ],
   "q": "How should the HbA1c be read?",
   "o": [
    "Not proven diabetes: trust the glucose, treat the iron lack, recheck later",
    "Diabetes, since HbA1c is a better guide than one day of glucose values",
    "Prediabetes, so repeat HbA1c after four weeks of iron treatment",
    "Falsely raised by young red cells that follow the monthly bleeding"
   ],
   "w": "Both glucose values are normal and she is iron deficient, which can raise HbA1c by making red cells older. The effect is often small but can carry a value over a cut-off. HbA1c does not outrank glucose when red cells are abnormal. Four weeks is too soon and mixes in new cells. Young cells lower, not raise, HbA1c.",
   "st": [
    [
     "Glucose",
     "Fasting and 2 hours normal."
    ],
    [
     "Red cells",
     "Iron deficiency anaemia."
    ],
    [
     "Plan",
     "Treat iron lack and its cause; use glucose."
    ]
   ]
  },
  {
   "who": "Man, 61 years, known diabetes",
   "story": "Clinic review. Pale and slightly jaundiced for two weeks. Meter readings are mostly 220 to 300 mg/dL.",
   "rows": [
    [
     "HbA1c",
     "5.4",
     "%",
     "4–5.6",
     ""
    ],
    [
     "Glucose, fasting",
     "218",
     "mg/dL",
     "70–99",
     "H"
    ],
    [
     "Haemoglobin",
     "8.9",
     "g/dL",
     "13–18.2",
     "L"
    ],
    [
     "Reticulocytes as a percentage",
     "9",
     "%",
     "0.5–2",
     "H"
    ]
   ],
   "q": "What explains the normal HbA1c?",
   "o": [
    "Haemolysis has left mostly young red cells, so it reads falsely low",
    "Control has improved sharply and the meter is now reading too high",
    "Anaemia always raises HbA1c, so his true control is better still",
    "The fasting value is a one-off from a drip and can be left aside"
   ],
   "w": "Reticulocytes are high, so red cells are young and have had little time to collect glucose. A laboratory fasting value agrees with the meter, so the meter is not the fault. Only some anaemias (iron, B12 lack) raise it. Nothing suggests a drip.",
   "st": [
    [
     "Conflict",
     "Glucose high, HbA1c normal."
    ],
    [
     "Reason",
     "Reticulocytes 9%."
    ],
    [
     "Next",
     "Look for the cause of haemolysis; follow glucose."
    ]
   ]
  },
  {
   "who": "Boy, 10 years, type 1 diabetes",
   "story": "Three-monthly visit. The family says the morning readings are near 120 mg/dL.",
   "rows": [
    [
     "HbA1c",
     "11.2",
     "%",
     "4–5.6",
     "H"
    ],
    [
     "Glucose, random",
     "264",
     "mg/dL",
     "see glucose page",
     "H"
    ],
    [
     "Haemoglobin",
     "13.1",
     "g/dL",
     "11.5–14.7",
     ""
    ]
   ],
   "q": "What does this mean and what is the next step?",
   "o": [
    "Average near 275 mg/dL: review doses, technique and readings all day",
    "Average near 120 mg/dL as recorded: the HbA1c must be a laboratory error",
    "Average near 180 mg/dL: keep the same plan and recheck in a year",
    "Average cannot be estimated in a child: rely on morning readings only"
   ],
   "w": "28.7 × 11.2 − 46.7 = 275 mg/dL. Morning values alone miss the rest of the day, and missed doses or poor technique are common. There is no reason to call the test wrong with a normal haemoglobin. It is valid at this age.",
   "st": [
    [
     "Estimate",
     "eAG about 275 mg/dL."
    ],
    [
     "Gap",
     "Only fasting is being measured."
    ],
    [
     "Act",
     "Meter memory, injection sites, insulin storage; check ketones if unwell."
    ]
   ]
  }
 ],
 "bt": {
  "lv": "1111000",
  "t": [
   "A rapid HbA1c should be offered down to 10-bed hospitals, and the laboratory method at the national and regional referral hospitals (Health Service Standard 2019). Elsewhere send the person or an EDTA sample, or use fasting glucose."
  ]
 },
 "g": {
  "bt": "Diabetes Mellitus Management Protocol, version 3.0 (2023): target below 7%. It gives diagnosis by glucose and does not name HbA1c as a diagnostic test. Standard Treatment Guidelines 2024: target below 7%.",
  "sa": "No separate South Asian cut-off was found.",
  "int": "Brazilian Diabetes Society 2025: 6.5% or more for diabetes (sensitivity about half against the OGTT, specificity about 98%)."
 },
 "q": [
  {
   "q": "HbA1c is 6.8% in a well woman with sickle cell disease. What is the best use of it?",
   "o": [
    "Do not use it; assess her diabetes with plasma glucose",
    "Accept it as diabetes because it is above the cut-off",
    "Add 1% to allow for her short red cell survival",
    "Repeat it monthly until two results agree closely"
   ],
   "w": "Very short and variable red cell life makes the figure meaningless. No correction factor is valid, and repeating a misleading test does not help."
  },
  {
   "q": "A 19-year-old has 2 weeks of thirst and weight loss, glucose 420 mg/dL and HbA1c 6.3%. What follows?",
   "o": [
    "Treat as new diabetes now and check ketones",
    "Exclude diabetes because HbA1c is under 6.5%",
    "Call it prediabetes and review in three months",
    "Repeat HbA1c after a week before any treatment"
   ],
   "w": "Symptoms with a clearly high glucose make the diagnosis. In fast-onset disease HbA1c has had no time to rise. Waiting risks ketoacidosis."
  },
  {
   "q": "Why can HbA1c fall after iron is given to a deficient patient with unchanged glucose?",
   "o": [
    "New young red cells enter and have less glycation",
    "Iron strips glucose from haemoglobin already glycated",
    "Iron lowers insulin resistance within a few days",
    "The laboratory subtracts iron from the HbA1c peak"
   ],
   "w": "Treatment releases young cells, which have collected little glucose. The bond is not reversed by iron, and the other two do not happen."
  },
  {
   "q": "Average glucose estimated from HbA1c 8% is closest to which value?",
   "o": [
    "183 mg/dL",
    "126 mg/dL",
    "154 mg/dL",
    "240 mg/dL"
   ],
   "w": "28.7 × 8 − 46.7 = 183. About 126 matches 6%, 154 matches 7%, and 240 is near 10%."
  }
 ],
 "src": [
  [
   "Interpretation of HbA1c lies at the intersection of analytical methodology, clinical biochemistry and hematology. 2022",
   "https://europepmc.org/article/PMC/PMC9634344"
  ],
  [
   "Nathan DM and others. Translating the A1C assay into estimated average glucose values. Diabetes Care 2008",
   "https://europepmc.org/article/MED/18540046"
  ],
  [
   "Redefining HbA1c analysis in women with iron deficiency anaemia. 2024",
   "https://europepmc.org/article/PMC/PMC11317769"
  ],
  [
   "HbA1c: a review of analytical and clinical aspects. 2013",
   "https://europepmc.org/article/PMC/PMC3819436"
  ],
  [
   "Brazilian Diabetes Society. Guideline for screening and diagnosis of type 2 diabetes. 2025",
   "https://europepmc.org/article/PMC/PMC11881304"
  ],
  [
   "Ministry of Health, Bhutan. Diabetes Mellitus Management Protocol, version 3.0. 2023",
   "https://moh.gov.bt"
  ],
  [
   "Ministry of Health, Bhutan. Standard Treatment Guidelines. 2024",
   "https://moh.gov.bt"
  ]
 ]
},
{
 "id": "lab-ketone",
 "grp": "Sugar and fats",
 "t": "Ketones",
 "see": "Is this ketosis the normal answer to fasting, or ketoacidosis?",
 "also": [
  "ketone bodies",
  "beta-hydroxybutyrate",
  "β-hydroxybutyrate",
  "BHB",
  "acetoacetate",
  "acetone",
  "urine ketones",
  "ketonuria",
  "Rothera test"
 ],
 "ch": [
  [
   "dka-adult",
   "Diabetic ketoacidosis in adults"
  ],
  [
   "dka-child",
   "Diabetic ketoacidosis in children"
  ],
  [
   "alcoholic-ketoacidosis",
   "Alcoholic ketoacidosis"
  ],
  [
   "metabolic-acidosis",
   "Metabolic acidosis"
  ],
  [
   "hyperemesis-preg",
   "Hyperemesis in pregnancy"
  ],
  [
   "hypo-child",
   "Hypoglycaemia in children"
  ],
  [
   "inborn-errors-metabolism",
   "Inborn errors of metabolism"
  ],
  [
   "fatty-acid-oxidation-disorders",
   "Fatty acid oxidation disorders"
  ],
  [
   "glycogen-storage-disease",
   "Glycogen storage disease"
  ]
 ],
 "rel": [
  "lab-glucose",
  "lab-insulin",
  "lab-cl",
  "lab-k",
  "lab-lactate",
  "lab-osm",
  "lab-a1c"
 ],
 "lt": [
  {
   "n": "Blood ketones (β-hydroxybutyrate)",
   "u": "mmol/L",
   "alt": [
    [
     "mg/dL",
     10.41
    ]
   ],
   "v0": 3.6,
   "r": [
    {
     "w": "Children and adults",
     "a": [
      28,
      null
     ],
     "lo": null,
     "hi": 0.5,
     "src": "Below 0.6: hyperglycaemic crisis consensus 2024 (resolution level)"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       0.6,
       "Normal",
       "No excess ketones.",
       "No action.",
       "n"
      ],
      [
       1.5,
       "Raised",
       "Pregnancy turns to fat quickly; vomiting and missed meals.",
       "Check glucose. With diabetes or a high glucose: blood gas and refer today. Otherwise feed; if she has vomited for long, give thiamine before any dextrose.",
       "w"
      ],
      [
       3,
       "High",
       "Can be ketoacidosis at a nearly normal glucose.",
       "Blood gas, electrolytes and glucose now.",
       "b"
      ],
      [
       null,
       "Ketoacidosis range",
       "A danger to mother and fetus.",
       "Emergency: blood gas, potassium, fetal assessment, obstetric and medical teams.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       0.6,
       "Normal",
       "No excess ketones.",
       "No action.",
       "n"
      ],
      [
       1.5,
       "Raised",
       "Pregnancy turns to fat quickly; vomiting and missed meals.",
       "Check glucose. With diabetes or a high glucose: blood gas and refer today. Otherwise feed; if she has vomited for long, give thiamine before any dextrose.",
       "w"
      ],
      [
       3,
       "High",
       "Can be ketoacidosis at a nearly normal glucose.",
       "Blood gas, electrolytes and glucose now.",
       "b"
      ],
      [
       null,
       "Ketoacidosis range",
       "A danger to mother and fetus.",
       "Emergency: blood gas, potassium, fetal assessment, obstetric and medical teams.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       0.6,
       "Normal",
       "No excess ketones.",
       "No action.",
       "n"
      ],
      [
       1.5,
       "Raised",
       "Pregnancy turns to fat quickly; vomiting and missed meals.",
       "Check glucose. With diabetes or a high glucose: blood gas and refer today. Otherwise feed; if she has vomited for long, give thiamine before any dextrose.",
       "w"
      ],
      [
       3,
       "High",
       "Can be ketoacidosis at a nearly normal glucose.",
       "Blood gas, electrolytes and glucose now.",
       "b"
      ],
      [
       null,
       "Ketoacidosis range",
       "A danger to mother and fetus.",
       "Emergency: blood gas, potassium, fetal assessment, obstetric and medical teams.",
       "d"
      ]
     ]
    },
    {
     "a": [
      0,
      28
     ],
     "b": [
      [
       0.6,
       "Not raised",
       "Usual in the first 12 hours. Later, a baby with low glucose should make more ketones.",
       "With low glucose: critical sample; think of high insulin.",
       "n"
      ],
      [
       2.1,
       "Rise seen with breastfeeding",
       "Healthy exclusively breastfed babies average about 1.2 mmol/L at 48 to 59 hours; up to about 2 is within two standard deviations.",
       "Check glucose, feeding and weight loss. Unwell, drowsy or feeding poorly: blood gas, lactate, ammonia and refer.",
       "w"
      ],
      [
       3,
       "High for a newborn",
       "Above the usual rise of early breastfeeding: poor intake, illness or an inborn error.",
       "Glucose, blood gas, lactate, ammonia; assess feeding.",
       "b"
      ],
      [
       null,
       "Very high",
       "Suspect an inborn error.",
       "Glucose, gas, ammonia; specialist and transfer.",
       "d"
      ]
     ]
    },
    {
     "a": [
      28,
      null
     ],
     "b": [
      [
       0.6,
       "Normal",
       "Fat is being burnt no faster than usual.",
       "No action. In a child who is hypoglycaemic, this low value is abnormal: look for too much insulin or a fat burning defect.",
       "n"
      ],
      [
       1.5,
       "Raised",
       "Fasting, a low-carbohydrate diet, illness or too little insulin.",
       "Check glucose. In diabetes give fluids and extra insulin by the sick-day plan and recheck in 2 hours. On an SGLT2 inhibitor, stop it and get a blood gas.",
       "w"
      ],
      [
       3,
       "High",
       "Between clear ketosis and the ketoacidosis line.",
       "Diabetes, pregnancy, SGLT2 inhibitor or unwell: blood gas, bicarbonate, potassium today.",
       "b"
      ],
      [
       null,
       "Ketoacidosis range",
       "3.0 mmol/L or more meets the ketone part of the diagnosis.",
       "Blood gas and potassium now. With acidosis treat as ketoacidosis according to the cause.",
       "d"
      ]
     ]
    }
   ],
   "note": "Measured in capillary or venous blood. A urine strip detects only acetoacetate and acetone, not β-hydroxybutyrate."
  }
 ],
 "what": [
  "The liver turns fatty acids into three <b>ketone bodies</b>: β-hydroxybutyrate (the main one), acetoacetate and acetone. Brain, heart and muscle burn the first two when glucose is short.",
  "<b>Insulin</b> holds this back. A little insulin is enough to stop runaway ketone production; glucagon, adrenaline and cortisol drive it.",
  "Urine strips use nitroprusside, which reacts with acetoacetate (and acetone) but not with β-hydroxybutyrate. In ketoacidosis most of the load is β-hydroxybutyrate."
 ],
 "flow": [
  [
   "Carbohydrate runs short or insulin falls",
   "Fat is released from fat tissue."
  ],
  [
   "The liver receives many fatty acids",
   "With little insulin they are turned into ketones."
  ],
  [
   "Ketones are acids",
   "Bicarbonate is used up and the anion gap rises."
  ],
  [
   "Body and kidney compensate",
   "Deep breathing; salt, water and potassium are lost."
  ],
  [
   "Treatment",
   "Insulin switches production off; β-hydroxybutyrate turns to acetoacetate, so the urine strip may stay positive or darken while the patient improves."
  ]
 ],
 "key": [
  [
   "Read glucose with the ketone",
   "High glucose: think of ketoacidosis. Normal glucose: starvation, alcohol, pregnancy, SGLT2 inhibitor. Low glucose: fasting response or a metabolic disorder."
  ],
  [
   "Use blood β-hydroxybutyrate when you can",
   "3.0 mmol/L or more supports ketoacidosis. Below 0.6 means it has cleared."
  ],
  [
   "If only a urine strip",
   "2+ or more supports ketoacidosis. A negative strip early on does not exclude it."
  ],
  [
   "Get bicarbonate or pH",
   "Ketosis without acidosis is not ketoacidosis."
  ],
  [
   "Calculate the anion gap",
   "Na − (Cl + HCO<sub>3</sub>). Above your laboratory's upper limit (18 mmol/L in the ranges on the chloride page) shows extra acid."
  ],
  [
   "Potassium before insulin",
   "The total store is low even when blood potassium looks high."
  ]
 ],
 "hi": [
  [
   "Diabetic ketoacidosis",
   "No insulin to restrain the liver.",
   "Known or new diabetes, vomiting, deep breathing.",
   "dka-adult"
  ],
  [
   "SGLT2 inhibitor",
   "Glucose is lost in urine, insulin falls, glucagon rises.",
   "Glucose may be under 200; fasting, illness, surgery, alcohol.",
   "dka-adult"
  ],
  [
   "Starvation and very low carbohydrate diet",
   "Normal fuel switch.",
   "Mild; bicarbonate usually near normal.",
   ""
  ],
  [
   "Alcoholic ketoacidosis",
   "Binge, vomiting and no food; liver chemistry favours β-hydroxybutyrate.",
   "Glucose low to normal; urine strip can understate.",
   "alcoholic-ketoacidosis"
  ],
  [
   "Vomiting in pregnancy",
   "Fetal demand and starvation.",
   "Weight loss, dehydration.",
   "hyperemesis-preg"
  ],
  [
   "Child fasting or ill",
   "Small glycogen store.",
   "Low glucose with high ketones, recovers with sugar.",
   "hypo-child"
  ],
  [
   "Glycogen storage types 0, III, VI, IX and ketone use disorders",
   "Liver glycogen cannot be stored or released, or ketones cannot be burnt.",
   "Recurrent attacks, high values out of proportion; large liver in types III, VI and IX.",
   "inborn-errors-metabolism"
  ],
  [
   "Cortisol or growth hormone lack",
   "Fat released unopposed, little new glucose.",
   "Low glucose, poor growth, low sodium.",
   "adrenal-insufficiency"
  ]
 ],
 "lo": [
  [
   "Too much insulin (injected, sulfonylurea, insulinoma, newborn hyperinsulinism)",
   "Insulin stops fat release.",
   "Low glucose with low ketones: measure insulin and C-peptide.",
   "insulinoma"
  ],
  [
   "Fat oxidation defects",
   "Fat cannot be turned into ketones.",
   "Low glucose, low ketones, often after infection.",
   "fatty-acid-oxidation-disorders"
  ],
  [
   "False negative urine strip",
   "Strip misses β-hydroxybutyrate; strips damaged by damp or past expiry; much vitamin C.",
   "Measure blood ketones or bicarbonate.",
   ""
  ],
  [
   "Fed state",
   "Normal.",
   "No action.",
   ""
  ]
 ],
 "pat": [
  {
   "h": "Ketosis with acidosis: which one?",
   "hd": [
    "Cause",
    "Glucose",
    "Ketones",
    "Clue",
    "Why"
   ],
   "rows": [
    [
     "Diabetic",
     "200 or more, or known diabetes",
     "BHB 3.0 or more",
     "pH under 7.3 or HCO3 under 18",
     "No insulin"
    ],
    [
     "SGLT2 inhibitor",
     "Often under 200",
     "High",
     "Drug list",
     "Sugar lost in urine"
    ],
    [
     "Alcoholic",
     "Low or normal, sometimes mildly high",
     "High, strip may be weak",
     "Drinking then not eating",
     "Insulin low, no store"
    ],
    [
     "Starvation",
     "Low or normal",
     "Mild",
     "Bicarbonate near normal",
     "Some insulin remains"
    ]
   ]
  }
 ],
 "sp": [
  [
   "Newborns",
   "Ketones are low at birth and rise for two to three days in breastfed babies. Heavy ketonuria with illness suggests an inborn error."
  ],
  [
   "Children",
   "Ketones rise within a short fast. Ketotic hypoglycaemia usually appears between 10 months and 6 years; it is a diagnosis made after others are excluded."
  ],
  [
   "Pregnancy",
   "Ketoacidosis can occur at modest glucose values; test ketones in any unwell woman with diabetes."
  ],
  [
   "Older people",
   "Check SGLT2 inhibitors and poor intake."
  ],
  [
   "Kidney disease",
   "Little urine means a urine strip may not be obtained: test blood."
  ]
 ],
 "crit": [
  [
   "BHB 3.0 mmol/L or more with pH under 7.3 or HCO3 under 18",
   "Ketoacidosis: shock, low potassium, brain swelling in children",
   "IV saline, check potassium, then insulin infusion by the chapter. Children need the child protocol."
  ],
  [
   "Ketones with low glucose in a child",
   "Seizure or metabolic crisis",
   "Take the blood sample if it delays nothing, give glucose at once (doses on the glucose page), look for the cause."
  ],
  [
   "Positive ketones on an SGLT2 inhibitor",
   "Ketoacidosis hidden by a modest glucose",
   "Stop the drug and get a blood gas; with ketoacidosis give fluids and insulin with dextrose."
  ]
 ],
 "pit": [
  [
   "Captopril and other sulfhydryl drugs, valproate",
   "Can give a false positive urine nitroprusside test. Confirm with blood."
  ],
  [
   "Urine lags behind",
   "Early it understates; during recovery it overstates. Do not use urine to decide that ketoacidosis has resolved."
  ],
  [
   "Meter at high values",
   "Handheld meters are less certain at 5 mmol/L and above."
  ],
  [
   "Coloured urine and old strips",
   "Keep strips dry, in date and read at the stated time."
  ]
 ],
 "cs": [
  {
   "who": "Boy, 8 years",
   "story": "Three days of vomiting and belly pain, treated as gastroenteritis. Breathing deeply, drinking a lot.",
   "rows": [
    [
     "Glucose",
     "468",
     "mg/dL",
     "see glucose page",
     "H"
    ],
    [
     "Blood ketones",
     "5.6",
     "mmol/L",
     "under 0.6",
     "H"
    ],
    [
     "Sodium",
     "132",
     "mmol/L",
     "",
     ""
    ],
    [
     "Potassium",
     "5.1",
     "mmol/L",
     "",
     ""
    ],
    [
     "Chloride",
     "98",
     "mmol/L",
     "",
     ""
    ],
    [
     "Bicarbonate",
     "8",
     "mmol/L",
     "18 or more",
     "L"
    ],
    [
     "Venous pH",
     "7.12",
     "",
     "7.3 or more",
     "L"
    ]
   ],
   "q": "What does the report show and what matters first?",
   "o": [
    "Ketoacidosis: saline first, then insulin, watching potassium and the brain",
    "Gastroenteritis with starvation ketosis: oral fluids and recheck tomorrow",
    "Ketoacidosis: give an insulin bolus at once, before any intravenous fluid",
    "High potassium: treat that first and delay saline until it has fallen"
   ],
   "w": "Glucose, ketones and acidosis are all present; anion gap 132 − 106 = 26. Starvation does not give this picture. An early insulin bolus in a child adds to the risk of brain swelling and low potassium. Potassium 5.1 hides a low body store and falls with treatment.",
   "st": [
    [
     "Criteria",
     "Glucose, BHB 5.6, pH 7.12."
    ],
    [
     "Anion gap",
     "132 − (98 + 8) = 26."
    ],
    [
     "Plan",
     "Child DKA chapter."
    ]
   ]
  },
  {
   "who": "Man, 49 years",
   "story": "Type 2 diabetes. On a gliflozin (SGLT2 inhibitor). Poor intake for 2 days after a stomach upset. Nausea and breathlessness.",
   "rows": [
    [
     "Glucose",
     "162",
     "mg/dL",
     "see glucose page",
     ""
    ],
    [
     "Blood ketones",
     "4.8",
     "mmol/L",
     "under 0.6",
     "H"
    ],
    [
     "Sodium",
     "136",
     "mmol/L",
     "",
     ""
    ],
    [
     "Chloride",
     "100",
     "mmol/L",
     "",
     ""
    ],
    [
     "Bicarbonate",
     "10",
     "mmol/L",
     "18 or more",
     "L"
    ],
    [
     "Venous pH",
     "7.18",
     "",
     "7.3 or more",
     "L"
    ]
   ],
   "q": "What is the diagnosis?",
   "o": [
    "Ketoacidosis with a near-normal glucose from the SGLT2 inhibitor",
    "Not ketoacidosis, because the glucose is below 200 milligrams",
    "Starvation ketosis, needing only food and a review in the morning",
    "Lactic acidosis from metformin, with the ketones a minor finding"
   ],
   "w": "Known diabetes satisfies the glucose criterion whatever the value. Starvation does not lower bicarbonate to 10. The anion gap of 26 fits the measured ketones. Lactate should be checked but 4.8 mmol/L of ketones is not minor.",
   "st": [
    [
     "Diabetes known",
     "Glucose value does not exclude it."
    ],
    [
     "Action",
     "Stop the drug, fluids, insulin with dextrose, potassium."
    ]
   ]
  },
  {
   "who": "Girl, 3 years",
   "story": "Ate no supper with a cold. Found floppy at dawn; woke after sugar water. Sample taken before the sugar. Growth normal, liver not enlarged.",
   "rows": [
    [
     "Glucose",
     "41",
     "mg/dL",
     "70–99",
     "L"
    ],
    [
     "Blood ketones",
     "3.4",
     "mmol/L",
     "under 0.6",
     "H"
    ],
    [
     "Venous pH",
     "7.33",
     "",
     "",
     ""
    ]
   ],
   "q": "What is the most fitting reading?",
   "o": [
    "An expected fasting response; likely ketotic hypoglycaemia, others to exclude",
    "High insulin, since the glucose fell so low after only one missed meal",
    "A fat oxidation defect, since a young child became ill during an infection",
    "Diabetic ketoacidosis, so start an insulin infusion after some saline"
   ],
   "w": "High ketones show insulin is off and fat burning works, against high insulin and a fat oxidation defect. Insulin would be dangerous with a low glucose. Cortisol and growth hormone lack and glycogen disorders still need exclusion if it recurs or is severe.",
   "st": [
    [
     "Ketones",
     "High: insulin suppressed."
    ],
    [
     "Next",
     "Avoid long fasts; refer if recurrent."
    ]
   ]
  }
 ],
 "bt": {
  "t": [
   "Urine testing is part of the urine routine, which should be offered down to the thromde health centre (Health Service Standard 2019). Blood ketone testing is not named in that standard: ask your laboratory. Where only strips exist, use bicarbonate or blood gas to judge severity and do not wait for ketones to treat a sick child with high glucose."
  ]
 },
 "g": {
  "bt": "The Bhutan diabetes protocol 2023 lists warning signs with glucose above 250 mg/dL and starts saline before referral; it gives no ketone cut-off. Standard Treatment Guidelines 2024 lists urine ketones in its hyperglycaemic emergency work-up.",
  "sa": "ICMR workflow: blood ketones if available, otherwise urine ketones.",
  "int": "ADA, EASD and others, consensus 2024: DKA needs glucose 200 or more or known diabetes, β-hydroxybutyrate 3.0 mmol/L or more or urine ketones 2+ or more, and pH under 7.3 or bicarbonate under 18; resolved when ketones are under 0.6 and pH 7.3 or more or bicarbonate 18 or more."
 },
 "q": [
  {
   "q": "During treatment the urine ketones rise from 2+ to 3+ while bicarbonate improves. What is happening?",
   "o": [
    "β-hydroxybutyrate is turning into the form the strip detects",
    "Ketoacidosis is getting worse and the insulin dose must double",
    "The strips are certainly expired and the result can be ignored",
    "The kidney is failing and has started to lose stored ketones"
   ],
   "w": "Recovery converts β-hydroxybutyrate to acetoacetate, which the strip detects. A better bicarbonate shows the patient is improving, so kidney failure or bad strips are not the explanation, and more insulin for a strip colour causes lows."
  },
  {
   "q": "A drowsy child has glucose 30 mg/dL and ketones 0.2 mmol/L. Which group of causes fits?",
   "o": [
    "Too much insulin or failure to burn fat",
    "Ordinary overnight fasting in a small child",
    "Glycogen store used up during a fever",
    "Cortisol lack with normal fat breakdown"
   ],
   "w": "With low glucose ketones should rise. Absent ketones mean insulin is acting or fat cannot be used. The other three give high ketones."
  },
  {
   "q": "Which statement about a urine ketone strip is correct?",
   "o": [
    "It misses β-hydroxybutyrate, the main ketone in ketoacidosis",
    "It measures all three ketone bodies to the same degree",
    "It is the best test to show that ketoacidosis has resolved",
    "It cannot be falsely positive with any medicine in common use"
   ],
   "w": "Nitroprusside reacts with acetoacetate. It lags in recovery and sulfhydryl drugs can give false positives."
  },
  {
   "q": "Why is potassium checked before insulin?",
   "o": [
    "Insulin drives potassium into cells and can lower it sharply",
    "Insulin raises blood potassium and can stop the heart",
    "Ketones interfere with the laboratory potassium method",
    "Potassium is needed for insulin to bind to its receptor"
   ],
   "w": "The body store is depleted; insulin shifts what is left into cells. The other statements are false."
  }
 ],
 "src": [
  [
   "Umpierrez GE and others. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024",
   "https://doi.org/10.1007/s00125-024-06183-8"
  ],
  [
   "A review of capillary β-hydroxybutyrate cut-off levels for the exclusion and identification of diabetic ketoacidosis. 2026",
   "https://europepmc.org/article/PMC/PMC13238929"
  ],
  [
   "Potential clinical applications for continuous ketone monitoring in the hospitalized patient with diabetes. 2022",
   "https://europepmc.org/article/PMC/PMC9388986"
  ],
  [
   "Idiopathic ketotic hypoglycemia in children: an update. 2024",
   "https://europepmc.org/article/PMC/PMC11220389"
  ],
  [
   "Futatani T and others. Exclusive breast-feeding and postnatal changes in blood sodium, ketone, and glucose levels. Pediatr Int 2019",
   "https://europepmc.org/article/MED/30854754"
  ],
  [
   "Indian Council of Medical Research. Standard treatment workflow, diabetic ketoacidosis",
   "https://www.icmr.gov.in"
  ],
  [
   "Ministry of Health, Bhutan. Diabetes Mellitus Management Protocol, version 3.0. 2023",
   "https://moh.gov.bt"
  ],
  [
   "Ministry of Health, Bhutan. Standard Treatment Guidelines. 2024",
   "https://moh.gov.bt"
  ]
 ]
},
{
 "id": "lab-insulin",
 "grp": "Sugar and fats",
 "t": "Insulin and C-peptide",
 "see": "Is the body making insulin, and is that right for the glucose at that moment?",
 "also": [
  "C-peptide",
  "serum insulin",
  "fasting insulin",
  "proinsulin",
  "hypoglycaemia screen",
  "critical sample",
  "beta cell reserve"
 ],
 "ch": [
  [
   "insulinoma",
   "Insulinoma"
  ],
  [
   "hypo-adult",
   "Hypoglycaemia in adults"
  ],
  [
   "hypo-child",
   "Hypoglycaemia in children"
  ],
  [
   "neonatal-hypoglycaemia",
   "Low glucose in newborns"
  ],
  [
   "hypoglycaemic-agent-overdose",
   "Overdose of glucose-lowering medicines"
  ],
  [
   "type-1-diabetes-adult",
   "Type 1 diabetes"
  ],
  [
   "latent-autoimmune-diabetes-adults",
   "Latent autoimmune diabetes"
  ],
  [
   "monogenic-diabetes-mody",
   "Monogenic diabetes"
  ]
 ],
 "rel": [
  "lab-glucose",
  "lab-ketone",
  "lab-a1c",
  "lab-creat",
  "lab-cortisol",
  "lab-gh"
 ],
 "lt": [
  {
   "n": "C-peptide",
   "u": "ng/mL",
   "alt": [
    [
     "nmol/L",
     0.331
    ]
   ],
   "v0": 0.3,
   "r": [
    {
     "w": "Adults, fasting",
     "a": [
      6574.5,
      null
     ],
     "lo": 0.9,
     "hi": 1.8,
     "src": "Healthy fasting 0.3–0.6 nmol/L, practical review 2017"
    }
   ],
   "z": [
    {
     "a": [
      0,
      null
     ],
     "b": [
      [
       0.6,
       "Very low",
       "Under 0.6 ng/mL (0.2 nmol/L). With high glucose this is severe insulin deficiency. With low glucose it is the expected suppression, or the insulin present was injected.",
       "Read with the glucose of the same minute. With a high glucose: check ketones, start insulin and refer.",
       "b"
      ],
      [
       0.9,
       "Below the usual fasting level",
       "Limited reserve. But if glucose was under 55 mg/dL, 0.6 or more is not suppressed.",
       "Low glucose at the draw: investigate for insulinoma or sulfonylurea. For reserve, repeat with glucose above 144 mg/dL (8 mmol/L).",
       "w"
      ],
      [
       1.81,
       "Usual fasting level",
       "0.9 to 1.8 ng/mL (0.3 to 0.6 nmol/L). Wrong for a person whose glucose is under 55.",
       "If glucose was low at the draw, this is not suppressed: investigate.",
       "n"
      ],
      [
       null,
       "High",
       "Insulin resistance, after a meal, sulfonylurea, insulinoma or kidney failure.",
       "Check glucose, creatinine and drugs.",
       "w"
      ]
     ]
    }
   ],
   "note": "Meaningless without the glucose taken at the same time. Assays differ. 1 nmol/L is about 3 ng/mL. No children's range was found.",
   "np": 1
  },
  {
   "n": "Insulin",
   "u": "µU/mL",
   "alt": [
    [
     "pmol/L",
     6
    ]
   ],
   "v0": 18,
   "r": [],
   "z": [
    {
     "a": [
      0,
      null
     ],
     "b": [
      [
       3,
       "Suppressed",
       "Under 3 µU/mL. Expected when glucose is low; in high glucose it suggests deficiency.",
       "Read with glucose, C-peptide and ketones.",
       "n"
      ],
      [
       null,
       "Measurable",
       "3 µU/mL or more. Normal after food; abnormal if glucose is under 55 mg/dL.",
       "With a low glucose look for insulin, sulfonylurea or insulinoma.",
       "w"
      ]
     ]
    }
   ],
   "note": "There is no agreed healthy range: assays are not standardised. The 3 µU/mL line applies to a sample taken during hypoglycaemia. Injected analogue insulins may be missed by some assays.",
   "np": 1
  }
 ],
 "what": [
  "The beta cell makes proinsulin and cuts it into one molecule of <b>insulin</b> and one of <b>C-peptide</b>.",
  "The liver removes about half the insulin on the first pass and hardly any C-peptide. The half-life of insulin is 3 to 5 minutes and of C-peptide 20 to 30 minutes, so C-peptide is the steadier measure of the person's own output. The kidney clears it.",
  "Injected insulin contains no C-peptide. That single fact solves many puzzles."
 ],
 "flow": [
  [
   "Glucose rises",
   "Beta cells release insulin and C-peptide in equal amounts."
  ],
  [
   "Glucose falls below normal",
   "Both are switched off and ketones appear."
  ],
  [
   "Own insulin forced out (insulinoma, sulfonylurea)",
   "Both stay measurable despite low glucose; ketones stay low."
  ],
  [
   "Insulin injected",
   "Insulin high, C-peptide suppressed."
  ],
  [
   "Beta cells destroyed",
   "C-peptide falls over months to years."
  ]
 ],
 "key": [
  [
   "Take it at the right moment",
   "For low glucose: during the attack, before sugar, with glucose, ketones and if possible cortisol. For reserve: with glucose above 8 mmol/L (144 mg/dL), for example after a meal."
  ],
  [
   "Check the glucose first",
   "A level is only high or low in relation to it."
  ],
  [
   "For hypoglycaemia in an adult",
   "With glucose under 55: insulin 3 µU/mL or more, C-peptide 0.6 ng/mL or more, proinsulin 5 pmol/L or more and BHB 2.7 mmol/L or less point to the body being driven to secrete."
  ],
  [
   "Compare insulin with C-peptide",
   "High insulin with low C-peptide means injected insulin."
  ],
  [
   "Screen for sulfonylureas",
   "Their picture is the same as insulinoma."
  ],
  [
   "For diabetes type",
   "Random C-peptide under 0.6 ng/mL (0.2 nmol/L) with high glucose: severe deficiency. Non-fasting, in the first years after diagnosis, under 1.8 ng/mL (0.6 nmol/L) makes type 1 likely. Higher does not exclude early type 1. Antibodies add prognosis."
  ]
 ],
 "hi": [
  [
   "Insulin resistance, type 2 diabetes",
   "More insulin needed for the same effect.",
   "Obesity, high triglyceride, acanthosis.",
   "metabolic-syndrome"
  ],
  [
   "Sulfonylurea or meglitinide",
   "Beta cells forced to secrete.",
   "Drug screen, pharmacy mix-up, access to a relative's tablets.",
   "hypoglycaemic-agent-overdose"
  ],
  [
   "Insulinoma",
   "Secretion not switched off.",
   "Fasting or exercise attacks, weight gain.",
   "insulinoma"
  ],
  [
   "Congenital hyperinsulinism and diabetic mother",
   "Newborn beta cells overactive.",
   "High glucose need, low ketones.",
   "neonatal-hypoglycaemia"
  ],
  [
   "After stomach bypass",
   "Fast absorption, surge of gut hormones.",
   "1 to 3 hours after meals.",
   ""
  ],
  [
   "Kidney failure",
   "C-peptide is not cleared.",
   "Creatinine; read cautiously.",
   "ckd-adult"
  ],
  [
   "Quinine, pentamidine",
   "Release insulin.",
   "Malaria or other treatment.",
   ""
  ],
  [
   "Insulin antibodies",
   "Bind and release insulin; can distort assays.",
   "Very high insulin, methimazole or other drug history.",
   ""
  ]
 ],
 "lo": [
  [
   "Type 1 diabetes",
   "Autoimmune loss of beta cells.",
   "Young or lean, ketones, antibodies.",
   "type-1-diabetes-adult"
  ],
  [
   "Latent autoimmune diabetes",
   "Slow loss in an adult.",
   "Tablets fail early.",
   "latent-autoimmune-diabetes-adults"
  ],
  [
   "Pancreatic disease or surgery",
   "Loss of islets.",
   "Chronic pancreatitis.",
   "chronic-pancreatitis-adult"
  ],
  [
   "Long type 2 diabetes",
   "Beta cells wear out.",
   "Many years, now needs insulin.",
   ""
  ],
  [
   "Injected insulin (C-peptide low)",
   "Own secretion shut off.",
   "Insulin high at the same time.",
   ""
  ],
  [
   "Appropriate suppression",
   "Fasting, alcohol, hormone lack with low glucose.",
   "Ketones high.",
   "hypo-adult"
  ]
 ],
 "pat": [
  {
   "h": "Sample taken while glucose is low",
   "hd": [
    "Cause",
    "Insulin",
    "C-peptide",
    "Proinsulin",
    "Ketones",
    "Why"
   ],
   "rows": [
    [
     "Injected insulin",
     "High",
     "Low",
     "Low",
     "Low",
     "No C-peptide in the vial"
    ],
    [
     "Sulfonylurea",
     "Raised",
     "Raised",
     "Raised",
     "Low",
     "Own cells forced; drug screen positive"
    ],
    [
     "Insulinoma",
     "Raised",
     "Raised",
     "Raised",
     "Low",
     "Same as sulfonylurea but screen negative"
    ],
    [
     "Fasting, alcohol, hormone lack",
     "Suppressed",
     "Suppressed",
     "Suppressed",
     "High",
     "Normal response"
    ],
    [
     "Non-islet tumour (IGF-2)",
     "Suppressed",
     "Suppressed",
     "Suppressed",
     "Low",
     "Another hormone acts like insulin"
    ]
   ]
  }
 ],
 "sp": [
  [
   "Newborns",
   "A measurable insulin with low glucose and low ketones suggests hyperinsulinism even if the number looks small. A glucose need above 8 mg/kg/min is another clue."
  ],
  [
   "Children",
   "Do not do a fasting test outside a specialist unit. Keep a critical sample when a child is found low."
  ],
  [
   "Older people",
   "Sulfonylureas with poor kidney function are a common cause."
  ],
  [
   "Kidney disease",
   "C-peptide reads high."
  ]
 ],
 "pit": [
  [
   "Sample after sugar",
   "The answer is lost. Draw first if it delays nothing."
  ],
  [
   "Haemolysed sample",
   "Insulin is destroyed by enzymes from red cells, giving a false low."
  ],
  [
   "Assay blind to analogues",
   "A low insulin does not exclude injected analogue: tell the laboratory."
  ],
  [
   "Insulin with no glucose",
   "Uninterpretable."
  ],
  [
   "Ordering fasting insulin to diagnose resistance",
   "No agreed cut-off; use glucose, lipids, waist."
  ]
 ],
 "cs": [
  {
   "who": "Woman, 27 years, ward nurse",
   "story": "Third episode of confusion at home. No diabetes. Blood drawn before sugar.",
   "rows": [
    [
     "Glucose",
     "32",
     "mg/dL",
     "70–99",
     "L"
    ],
    [
     "Insulin",
     "86",
     "µU/mL",
     "",
     ""
    ],
    [
     "C-peptide",
     "0.1",
     "ng/mL",
     "0.9–1.8",
     "L"
    ],
    [
     "Blood ketones",
     "0.2",
     "mmol/L",
     "",
     ""
    ]
   ],
   "q": "What explains these values?",
   "o": [
    "Insulin that was injected, with her own secretion switched off",
    "A small insulinoma releasing insulin that cannot be seen on a scan",
    "A sulfonylurea tablet taken by mistake in place of another drug",
    "Adrenal failure, with loss of the hormones that raise glucose"
   ],
   "w": "High insulin with almost no C-peptide can only be insulin from outside. Insulinoma and sulfonylurea raise both. Adrenal failure suppresses insulin and allows ketones. She needs safe care and a kind, private discussion.",
   "st": [
    [
     "Low ketones",
     "Insulin is acting."
    ],
    [
     "C-peptide",
     "Absent: not her own."
    ]
   ]
  },
  {
   "who": "Man, 76 years",
   "story": "Found confused in the morning. Has kidney disease. Says he has no diabetes; wife takes tablets.",
   "rows": [
    [
     "Glucose",
     "38",
     "mg/dL",
     "70–99",
     "L"
    ],
    [
     "Insulin",
     "19",
     "µU/mL",
     "",
     ""
    ],
    [
     "C-peptide",
     "3.4",
     "ng/mL",
     "0.9–1.8",
     "H"
    ],
    [
     "Creatinine",
     "2.1",
     "mg/dL",
     "0.68–1.30",
     "H"
    ]
   ],
   "q": "What is the most urgent reading?",
   "o": [
    "Likely sulfonylurea: admit, keep glucose running and screen for the drug",
    "Insulinoma proven: discharge after sugar and arrange a scan in a month",
    "Injected insulin: one bolus of dextrose and observation for two hours",
    "Normal response to overnight fasting in an old man with kidney disease"
   ],
   "w": "Both insulin and C-peptide are unsuppressed: something is driving his own cells. With tablets at home this is a sulfonylurea until screened, and the effect lasts long with poor kidneys. Insulinoma cannot be proven without excluding it. Injected insulin would leave C-peptide low. A normal response suppresses both.",
   "st": [
    [
     "Pattern",
     "Endogenous secretion."
    ],
    [
     "Risk",
     "Recurrence for a day or more."
    ]
   ]
  },
  {
   "who": "Girl, 13 years",
   "story": "One month of thirst and weight loss. Lean. Sample 2 hours after a meal.",
   "rows": [
    [
     "Glucose",
     "388",
     "mg/dL",
     "see glucose page",
     "H"
    ],
    [
     "C-peptide",
     "0.4",
     "ng/mL",
     "",
     ""
    ],
    [
     "Blood ketones",
     "1.9",
     "mmol/L",
     "under 0.6",
     "H"
    ]
   ],
   "q": "What does the C-peptide tell you?",
   "o": [
    "Severe insulin deficiency: start insulin today and refer",
    "Insulin resistance: begin metformin and review in a month",
    "Normal reserve for age: diet advice and repeat in a year",
    "Injected insulin: ask the family who has been giving it"
   ],
   "w": "Under 0.6 ng/mL despite a high glucose after food means the beta cells cannot respond: treat as type 1. Metformin alone would lead to ketoacidosis. Resistance gives high C-peptide. Nothing suggests injections.",
   "st": [
    [
     "Context",
     "High glucose should push C-peptide high."
    ],
    [
     "Action",
     "Insulin, ketones, refer the same day."
    ]
   ]
  }
 ],
 "bt": {
  "t": [
   "C-peptide is not named in the Health Service Standard 2019; the older laboratory standard lists insulin at the national referral hospital. Ask your laboratory before drawing, and freeze or transport the sample as it directs.",
   "At district level: record the glucose, take the sample before sugar if it delays nothing, treat, and refer any unexplained low glucose."
  ]
 },
 "g": {
  "bt": "Bhutanese diabetes protocol 2023 and Standard Treatment Guidelines 2024 give no insulin or C-peptide cut-offs.",
  "sa": "No South Asian cut-off was found.",
  "int": "Endocrine Society 2009 (adult hypoglycaemia): investigate only with Whipple's triad (symptoms, a measured low glucose and relief when the glucose is raised), and measure glucose, insulin, C-peptide, proinsulin, β-hydroxybutyrate and hypoglycaemic drugs during the episode."
 },
 "q": [
  {
   "q": "Why is C-peptide preferred to insulin for judging beta cell reserve in an insulin-treated patient?",
   "o": [
    "Injected insulin adds to the insulin result but carries no C-peptide",
    "C-peptide is the active hormone and insulin is only its precursor",
    "The kidney never clears C-peptide, so levels are always stable",
    "C-peptide is unaffected by the glucose level at the time of sampling"
   ],
   "w": "Insulin assays can read the injected drug. C-peptide is not the active hormone, the kidney does clear it, and it does vary with glucose."
  },
  {
   "q": "A non-diabetic woman feels shaky after meals; her meter has never shown a low value. What next?",
   "o": [
    "Document a low value with symptoms before any insulin test",
    "Measure fasting insulin and C-peptide to look for insulinoma",
    "Order a pancreas scan to find a small insulin-secreting tumour",
    "Give a sulfonylurea screen on the next clinic visit while well"
   ],
   "w": "Without Whipple's triad the tests mislead. Levels taken when well cannot diagnose, and scanning first finds incidental lesions."
  },
  {
   "q": "Which sample picture suggests insulinoma rather than starvation?",
   "o": [
    "Insulin and C-peptide measurable with low ketones",
    "Insulin and C-peptide suppressed with high ketones",
    "Insulin high and C-peptide absent with low ketones",
    "Insulin and C-peptide suppressed with low ketones"
   ],
   "w": "Secretion that is not switched off blocks ketones. The second is starvation, the third injected insulin, the fourth another insulin-like factor or a fat oxidation defect."
  },
  {
   "q": "A man with creatinine 4 mg/dL has a high C-peptide and glucose 210. Main caution?",
   "o": [
    "Poor kidney clearance raises C-peptide, so reserve may be less",
    "High C-peptide proves he has an insulinoma despite the glucose",
    "Kidney disease lowers C-peptide, so reserve is even higher",
    "C-peptide cannot be measured at all once creatinine rises"
   ],
   "w": "The kidney removes much C-peptide, so a high value overstates secretion. Poor kidneys raise it, not lower it; it can still be measured; and with a glucose of 210 a high value does not point to insulinoma."
  }
 ],
 "src": [
  [
   "A practical review of C-peptide testing in diabetes. Diabetes Ther 2017",
   "https://europepmc.org/article/PMC/PMC5446389"
  ],
  [
   "Jones AG, Hattersley AT. The clinical utility of C-peptide measurement. Diabet Med 2013",
   "https://europepmc.org/article/PMC/PMC3748788"
  ],
  [
   "Cryer PE and others. Evaluation and management of adult hypoglycemic disorders: an Endocrine Society guideline. 2009",
   "https://europepmc.org/article/MED/19088155"
  ],
  [
   "A case of post-bariatric hypoglycemia with factitious hypoglycemia. 2026",
   "https://europepmc.org/article/PMC/PMC12866149"
  ],
  [
   "Importance of insulin immunoassays in the diagnosis of factitious hypoglycemia. 2014",
   "https://europepmc.org/article/PMC/PMC4293663"
  ],
  [
   "Selective inhibition of insulin-degrading enzyme eliminates haemolysis interference in serum insulin measurements. 2026",
   "https://europepmc.org/article/MED/42351586"
  ],
  [
   "Non-diabetic hypoglycemia: evaluation and management in adults. 2025",
   "https://europepmc.org/article/PMC/PMC12250112"
  ],
  [
   "Arabic Association for the Study of Diabetes and Metabolism. Non-diabetic hypoglycemia position statement. 2025",
   "https://europepmc.org/article/PMC/PMC12498471"
  ]
 ]
},
{
 "id": "lab-lipids",
 "grp": "Sugar and fats",
 "t": "Cholesterol and triglycerides",
 "see": "Which lipid is raised, is there a cause to treat, and is the danger to the arteries or to the pancreas?",
 "also": [
  "lipid profile",
  "total cholesterol",
  "LDL",
  "HDL",
  "non-HDL cholesterol",
  "triglycerides",
  "TG",
  "dyslipidaemia",
  "hyperlipidaemia",
  "familial hypercholesterolaemia"
 ],
 "ch": [
  [
   "lipids-adult",
   "Lipids in adults"
  ],
  [
   "hypertriglyceridaemia",
   "Hypertriglyceridaemia"
  ],
  [
   "pancreatitis-adult",
   "Acute pancreatitis"
  ],
  [
   "metabolic-syndrome",
   "Metabolic syndrome"
  ],
  [
   "acs-adult",
   "Acute coronary syndrome"
  ],
  [
   "nephrotic-child",
   "Nephrotic syndrome in children"
  ],
  [
   "subclinical-hypothyroidism",
   "Subclinical hypothyroidism"
  ],
  [
   "obesity-child",
   "Obesity in children"
  ]
 ],
 "rel": [
  "lab-glucose",
  "lab-a1c",
  "lab-tsh",
  "lab-albumin",
  "lab-alp",
  "lab-na",
  "lab-amylase"
 ],
 "lt": [
  {
   "n": "Total cholesterol",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.02586
    ]
   ],
   "v0": 262,
   "r": [
    {
     "w": "Children, 2 to 19 years",
     "a": [
      730.5,
      7305
     ],
     "lo": null,
     "hi": 169,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Adults",
     "a": [
      7305,
      null
     ],
     "lo": null,
     "hi": 199,
     "src": "NCEP ATP III"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Cholesterol rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Cholesterol rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Cholesterol rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      0,
      730.5
     ],
     "b": [
      [
       null,
       "No cut-off at this age",
       "Under 2 years there are no agreed desirable levels.",
       "If there is a strong family history, ask a specialist.",
       "w"
      ]
     ]
    },
    {
     "a": [
      730.5,
      7305
     ],
     "b": [
      [
       170,
       "Acceptable",
       "Under 170.",
       "No action unless family history.",
       "n"
      ],
      [
       200,
       "Borderline for a child",
       "170 to 199.",
       "Look at LDL and non-HDL; diet and activity.",
       "w"
      ],
      [
       null,
       "High for a child",
       "200 or more.",
       "Full profile, family history, secondary causes.",
       "b"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "b": [
      [
       200,
       "Desirable",
       "Under 200.",
       "Judge risk as a whole.",
       "n"
      ],
      [
       240,
       "Borderline high",
       "200 to 239.",
       "Profile and overall risk.",
       "w"
      ],
      [
       null,
       "High",
       "240 or more.",
       "Profile, secondary causes, risk and treatment.",
       "b"
      ]
     ]
    }
   ],
   "note": "Bhutanese healthy adults ran to about 242 (men) and 227 mg/dL (women): common is not the same as desirable."
  },
  {
   "n": "LDL cholesterol",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.02586
    ]
   ],
   "v0": 184,
   "r": [
    {
     "w": "Children, 2 to 19 years",
     "a": [
      730.5,
      7305
     ],
     "lo": null,
     "hi": 109,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Adults, optimal",
     "a": [
      7305,
      null
     ],
     "lo": null,
     "hi": 99,
     "src": "NCEP ATP III"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       null,
       "Read as pregnancy",
       "LDL rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       null,
       "Read as pregnancy",
       "LDL rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       null,
       "Read as pregnancy",
       "LDL rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      0,
      730.5
     ],
     "b": [
      [
       null,
       "No cut-off at this age",
       "Under 2 years there are no agreed desirable levels.",
       "If there is a strong family history, ask a specialist.",
       "w"
      ]
     ]
    },
    {
     "a": [
      730.5,
      7305
     ],
     "b": [
      [
       110,
       "Acceptable",
       "Under 110.",
       "No action.",
       "n"
      ],
      [
       130,
       "Borderline for a child",
       "110 to 129.",
       "Diet and activity; repeat.",
       "w"
      ],
      [
       190,
       "High for a child",
       "130 or more; 160 or more with a family history suggests familial disease.",
       "Repeat fasting, secondary causes, family testing, specialist.",
       "b"
      ],
      [
       null,
       "Very high",
       "Familial hypercholesterolaemia likely.",
       "Specialist referral; test parents and siblings.",
       "d"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "b": [
      [
       100,
       "Optimal",
       "Under 100. Very high risk patients aim lower, under 70 or 55.",
       "Keep treatment if at risk.",
       "n"
      ],
      [
       130,
       "Near optimal",
       "100 to 129.",
       "Depends on risk.",
       "n"
      ],
      [
       160,
       "Borderline high",
       "130 to 159.",
       "Risk assessment, lifestyle.",
       "w"
      ],
      [
       190,
       "High",
       "160 to 189.",
       "Risk assessment; statin if risk is high.",
       "b"
      ],
      [
       null,
       "Very high",
       "190 or more: think of familial disease.",
       "Exclude secondary causes, start a statin (not in pregnancy, breastfeeding or when planning pregnancy), screen the family.",
       "d"
      ]
     ]
    }
   ],
   "note": "Often calculated (Friedewald): LDL = total − HDL − triglycerides ÷ 5 in mg/dL. Not valid with triglycerides over 400, and it underestimates when LDL is low."
  },
  {
   "n": "HDL cholesterol",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.02586
    ]
   ],
   "v0": 36,
   "r": [
    {
     "w": "Children, 2 to 19 years",
     "a": [
      730.5,
      7305
     ],
     "lo": 46,
     "hi": null,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Men",
     "s": "m",
     "a": [
      7305,
      null
     ],
     "lo": 40,
     "hi": null,
     "src": "Desirable level, Indian laboratory review 2024"
    },
    {
     "w": "Women, desirable",
     "s": "f",
     "a": [
      7305,
      null
     ],
     "lo": 50,
     "hi": null,
     "src": "Desirable level, Indian laboratory review 2024"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       null,
       "Read as pregnancy",
       "HDL changes through pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       null,
       "Read as pregnancy",
       "HDL changes through pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       null,
       "Read as pregnancy",
       "HDL changes through pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ]
     ]
    },
    {
     "a": [
      0,
      730.5
     ],
     "b": [
      [
       null,
       "No cut-off at this age",
       "Under 2 years there are no agreed desirable levels.",
       "If there is a strong family history, ask a specialist.",
       "w"
      ]
     ]
    },
    {
     "a": [
      730.5,
      7305
     ],
     "b": [
      [
       40,
       "Low for a child",
       "Under 40.",
       "Weight, activity, triglycerides, diet.",
       "w"
      ],
      [
       45.01,
       "Borderline for a child",
       "40 to 45.",
       "Lifestyle.",
       "w"
      ],
      [
       null,
       "Acceptable",
       "Over 45.",
       "No action.",
       "n"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "s": "m",
     "b": [
      [
       40,
       "Low",
       "Raises heart risk.",
       "Weight, activity, smoking, glucose.",
       "w"
      ],
      [
       null,
       "Desirable",
       "40 or more.",
       "No action; it does not cancel a high LDL.",
       "n"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "s": "f",
     "b": [
      [
       50,
       "Low",
       "Under 50 in a woman.",
       "Weight, activity, smoking, glucose.",
       "w"
      ],
      [
       null,
       "Desirable",
       "50 or more.",
       "No action; it does not cancel a high LDL.",
       "n"
      ]
     ]
    }
   ]
  },
  {
   "n": "Triglycerides",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.01129
    ]
   ],
   "v0": 210,
   "r": [
    {
     "w": "Children, 2 to 9 years",
     "a": [
      730.5,
      3652.5
     ],
     "lo": null,
     "hi": 74,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Children, 10 to 19 years",
     "a": [
      3652.5,
      7305
     ],
     "lo": null,
     "hi": 89,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Adults, fasting",
     "a": [
      7305,
      null
     ],
     "lo": null,
     "hi": 149,
     "src": "EAS and EFLM consensus 2016"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       500,
       "Read as pregnancy",
       "Triglycerides rise, most in late pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ],
      [
       1000,
       "Severe, even for pregnancy",
       "500 or more: pancreatitis risk rises.",
       "Ask about abdominal pain. No alcohol, control glucose, very low fat diet, specialist care this week.",
       "b"
      ],
      [
       null,
       "Extreme",
       "1,000 or more: high pancreatitis risk to mother and fetus.",
       "Admit and refer today with the obstetric team; abdominal pain or vomiting is an emergency.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       500,
       "Read as pregnancy",
       "Triglycerides rise, most in late pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ],
      [
       1000,
       "Severe, even for pregnancy",
       "500 or more: pancreatitis risk rises.",
       "Ask about abdominal pain. No alcohol, control glucose, very low fat diet, specialist care this week.",
       "b"
      ],
      [
       null,
       "Extreme",
       "1,000 or more: high pancreatitis risk to mother and fetus.",
       "Admit and refer today with the obstetric team; abdominal pain or vomiting is an emergency.",
       "d"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       500,
       "Read as pregnancy",
       "Triglycerides rise, most in late pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding.",
       "w"
      ],
      [
       1000,
       "Severe, even for pregnancy",
       "500 or more: pancreatitis risk rises.",
       "Ask about abdominal pain. No alcohol, control glucose, very low fat diet, specialist care this week.",
       "b"
      ],
      [
       null,
       "Extreme",
       "1,000 or more: high pancreatitis risk to mother and fetus.",
       "Admit and refer today with the obstetric team; abdominal pain or vomiting is an emergency.",
       "d"
      ]
     ]
    },
    {
     "a": [
      0,
      730.5
     ],
     "b": [
      [
       null,
       "No cut-off at this age",
       "Under 2 years there are no agreed desirable levels.",
       "If there is a strong family history, ask a specialist.",
       "w"
      ]
     ]
    },
    {
     "a": [
      730.5,
      3652.5
     ],
     "b": [
      [
       75,
       "Acceptable",
       "Under 75.",
       "No action.",
       "n"
      ],
      [
       100,
       "Borderline",
       "75 to 99.",
       "Diet and activity.",
       "w"
      ],
      [
       1000,
       "High",
       "100 or more.",
       "Weight, glucose, TSH, liver, drugs. At 500 or more the pancreas is at risk: ask about abdominal pain and refer.",
       "b"
      ],
      [
       null,
       "Extreme",
       "Pancreatitis risk.",
       "Ask about abdominal pain today and admit if present. Specialist care; very low fat diet.",
       "d"
      ]
     ]
    },
    {
     "a": [
      3652.5,
      7305
     ],
     "b": [
      [
       90,
       "Acceptable",
       "Under 90.",
       "No action.",
       "n"
      ],
      [
       130,
       "Borderline",
       "90 to 129.",
       "Diet and activity.",
       "w"
      ],
      [
       1000,
       "High",
       "130 or more.",
       "Weight, glucose, TSH, liver, drugs. At 500 or more the pancreas is at risk: ask about abdominal pain and refer.",
       "b"
      ],
      [
       null,
       "Extreme",
       "Pancreatitis risk.",
       "Ask about abdominal pain today and admit if present. Specialist care; very low fat diet.",
       "d"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "b": [
      [
       150,
       "Desirable",
       "Under 150 fasting.",
       "No action.",
       "n"
      ],
      [
       500,
       "Raised",
       "Heart risk rather than pancreas.",
       "Alcohol, glucose, weight, drugs; repeat fasting if 440 or more.",
       "w"
      ],
      [
       1000,
       "Severe",
       "500 to 999: pancreatitis risk rises.",
       "Stop alcohol, control glucose, very low fat diet, medicine to lower triglyceride.",
       "b"
      ],
      [
       null,
       "Extreme",
       "1,000 or more: high pancreatitis risk.",
       "Ask about abdominal pain today; admit if present.",
       "d"
      ]
     ]
    }
   ],
   "note": "Without fasting, flag 175 or more. Consider a fasting repeat when a non-fasting value is above 440."
  },
  {
   "n": "Non-HDL cholesterol",
   "u": "mg/dL",
   "alt": [
    [
     "mmol/L",
     0.02586
    ]
   ],
   "v0": 226,
   "r": [
    {
     "w": "Children, 2 to 19 years",
     "a": [
      730.5,
      7305
     ],
     "lo": null,
     "hi": 119,
     "src": "US expert panel table, as printed 2024"
    },
    {
     "w": "Adults, desirable",
     "a": [
      7305,
      null
     ],
     "lo": null,
     "hi": 129,
     "src": "Indian laboratory review 2024"
    }
   ],
   "z": [
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 1,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 2,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      4383,
      null
     ],
     "s": "f",
     "p": 3,
     "b": [
      [
       null,
       "Read as pregnancy",
       "Rises in pregnancy.",
       "Do not judge heart risk in pregnancy; repeat some months after delivery and breastfeeding. Very high values need specialist care.",
       "w"
      ]
     ]
    },
    {
     "a": [
      0,
      730.5
     ],
     "b": [
      [
       null,
       "No cut-off at this age",
       "Under 2 years there are no agreed desirable levels.",
       "If there is a strong family history, ask a specialist.",
       "w"
      ]
     ]
    },
    {
     "a": [
      730.5,
      7305
     ],
     "b": [
      [
       120,
       "Acceptable",
       "Under 120.",
       "No action.",
       "n"
      ],
      [
       145,
       "Borderline for a child",
       "120 to 144.",
       "Lifestyle; repeat.",
       "w"
      ],
      [
       null,
       "High for a child",
       "145 or more.",
       "Fasting profile and causes.",
       "b"
      ]
     ]
    },
    {
     "a": [
      7305,
      null
     ],
     "b": [
      [
       130,
       "Desirable",
       "Under 130; lower targets at high risk (100 or 85).",
       "No action if low risk.",
       "n"
      ],
      [
       null,
       "Above desirable",
       "130 or more.",
       "Judge with overall risk; high values need treatment as for LDL.",
       "w"
      ]
     ]
    }
   ],
   "note": "Total minus HDL: all the cholesterol that can enter an artery wall. Needs no fasting."
  }
 ],
 "what": [
  "Fats travel in blood inside lipoproteins. <b>Chylomicrons</b> carry fat from a meal, <b>VLDL</b> carries fat made by the liver (both are mostly triglyceride), <b>LDL</b> delivers cholesterol and can enter artery walls, <b>HDL</b> carries it back.",
  "A profile measures total cholesterol, HDL and triglycerides. LDL is usually calculated. Non-HDL is total minus HDL.",
  "Food changes the values little: after habitual meals triglyceride rises by about 26 mg/dL and LDL falls by about 8, HDL does not change."
 ],
 "flow": [
  [
   "The liver packs triglyceride and cholesterol into VLDL",
   "More when there is excess sugar, alcohol or insulin resistance."
  ],
  [
   "Lipase removes triglyceride",
   "Insulin and thyroid hormone help this and LDL clearance."
  ],
  [
   "Remnants become LDL",
   "The liver takes LDL up by its receptor."
  ],
  [
   "Few receptors or slow clearance",
   "LDL stays long and builds plaque."
  ],
  [
   "Very high triglyceride",
   "Fat particles overload the pancreas and inflame it."
  ]
 ],
 "key": [
  [
   "Check triglycerides first",
   "Over 400, do not trust a calculated LDL. Over 1,000, think of the pancreas."
  ],
  [
   "Calculate",
   "Non-HDL = total − HDL. LDL = total − HDL − TG ÷ 5. Example: 262 − 36 − 210 ÷ 5 = 184."
  ],
  [
   "Look for a cause before treating",
   "Glucose or HbA1c, TSH, urine protein, creatinine, ALP and bilirubin, alcohol, drugs, pregnancy."
  ],
  [
   "Ask about family",
   "Early heart disease (men under 55, women under 65) or very high LDL in relatives."
  ],
  [
   "Judge risk, not one number",
   "Age, smoking, blood pressure, diabetes, kidney disease, past heart attack or stroke."
  ],
  [
   "Treat by risk",
   "Known artery disease: statin whatever the value. LDL 190 or more: statin. Then follow LDL, again 4 to 12 weeks after a change."
  ]
 ],
 "hi": [
  [
   "Diet, obesity, insulin resistance",
   "More VLDL made and slower clearance: high TG, low HDL.",
   "Waist, blood pressure, glucose.",
   "metabolic-syndrome"
  ],
  [
   "Uncontrolled diabetes",
   "Lipase needs insulin: TG climbs.",
   "HbA1c.",
   ""
  ],
  [
   "Alcohol",
   "Liver makes more VLDL.",
   "History; GGT, MCV.",
   ""
  ],
  [
   "Hypothyroidism",
   "Fewer LDL receptors.",
   "TSH; recheck lipids after treatment.",
   "subclinical-hypothyroidism"
  ],
  [
   "Nephrotic syndrome",
   "Liver makes more lipoprotein to replace lost protein.",
   "Oedema, urine protein, low albumin.",
   "nephrotic-child"
  ],
  [
   "Cholestasis",
   "Abnormal lipoprotein from bile backflow.",
   "ALP, bilirubin.",
   ""
  ],
  [
   "Chronic kidney disease",
   "Slow TG clearance.",
   "Creatinine, urine.",
   "ckd-adult"
  ],
  [
   "Pregnancy",
   "Hormones raise all lipids.",
   "Trimester.",
   ""
  ],
  [
   "Drugs",
   "Steroids, isotretinoin, oral oestrogens, beta blockers, some HIV and cancer medicines.",
   "Drug list.",
   ""
  ],
  [
   "Familial hypercholesterolaemia",
   "Faulty LDL receptor or related gene, one copy or two.",
   "LDL 190 or more (child 160 or more), tendon xanthomas, early heart disease in family.",
   ""
  ],
  [
   "Familial or combined hypertriglyceridaemia",
   "Genes plus a second trigger.",
   "Very high TG, attacks of pancreatitis.",
   "hypertriglyceridaemia"
  ]
 ],
 "lo": [
  [
   "Severe illness or sepsis",
   "Less made, more used.",
   "Acute setting; repeat after recovery.",
   ""
  ],
  [
   "Liver failure",
   "The factory fails.",
   "Low albumin, long PT.",
   ""
  ],
  [
   "Malnutrition and malabsorption",
   "No raw material.",
   "Weight loss, diarrhoea.",
   ""
  ],
  [
   "Hyperthyroidism",
   "Faster LDL clearance.",
   "TSH.",
   ""
  ],
  [
   "Treatment",
   "Statins and others.",
   "Drug list.",
   ""
  ],
  [
   "After heart attack",
   "Levels fall in the acute phase.",
   "Take on arrival; repeat later.",
   "acs-adult"
  ]
 ],
 "pat": [
  {
   "h": "Reading the pattern",
   "hd": [
    "Pattern",
    "LDL",
    "TG",
    "HDL",
    "Think of",
    "Why"
   ],
   "rows": [
    [
     "Isolated high LDL",
     "High",
     "Normal",
     "Normal",
     "Familial disease, hypothyroid",
     "Clearance problem"
    ],
    [
     "Metabolic",
     "Mild",
     "150 to 500",
     "Low",
     "Insulin resistance, diabetes",
     "More VLDL, less HDL"
    ],
    [
     "Extreme TG",
     "Cannot calculate",
     "1,000 or more",
     "Low",
     "Diabetes, alcohol, pregnancy on a genetic background",
     "Clearance saturated"
    ],
    [
     "Mixed",
     "High",
     "High",
     "Low",
     "Nephrotic, combined familial",
     "Both made more"
    ]
   ]
  }
 ],
 "sp": [
  [
   "Children",
   "Test with a family history of dyslipidaemia or early heart disease, diabetes, hypertension or obesity, from 2 years; universal screening is advised in the US at 9 to 11 and 17 to 21 years."
  ],
  [
   "Pregnancy",
   "Statins are not used in pregnancy, breastfeeding or when planning pregnancy unless a specialist advises it; specialist care for very high triglyceride."
  ],
  [
   "Older people",
   "Treat by overall health and risk."
  ],
  [
   "Kidney disease",
   "Heart risk is high even with modest LDL."
  ]
 ],
 "crit": [
  [
   "Triglycerides 1,000 mg/dL (11.3 mmol/L) or more",
   "Acute pancreatitis",
   "Ask about pain and vomiting; if present admit, fluids, lipase, glucose; stop alcohol and causal drugs."
  ],
  [
   "LDL 190 mg/dL or more in an adult, or 160 or more in a child with family history",
   "Early heart attack in the person and relatives",
   "Start assessment and family testing; refer children."
  ]
 ],
 "pit": [
  [
   "Friedewald with high TG",
   "Invalid above 400 mg/dL: use non-HDL or a direct LDL."
  ],
  [
   "Testing during acute illness",
   "Cholesterol falls and TG rises; repeat later."
  ],
  [
   "Milky serum",
   "Very high TG can falsely lower measured sodium and upset other tests."
  ],
  [
   "Units",
   "Cholesterol mg/dL × 0.02586 = mmol/L; triglyceride × 0.01129."
  ],
  [
   "Single value",
   "Repeat before lifelong decisions."
  ]
 ],
 "cs": [
  {
   "who": "Man, 54 years",
   "story": "Type 2 diabetes and high blood pressure. Non-fasting sample. Smokes.",
   "rows": [
    [
     "Total cholesterol",
     "262",
     "mg/dL",
     "under 200",
     "H"
    ],
    [
     "HDL cholesterol",
     "36",
     "mg/dL",
     "40 or more",
     "L"
    ],
    [
     "Triglycerides",
     "210",
     "mg/dL",
     "under 150",
     "H"
    ],
    [
     "LDL cholesterol, calculated",
     "184",
     "mg/dL",
     "under 100",
     "H"
    ]
   ],
   "q": "What is the best next step?",
   "o": [
    "Start a statin with lifestyle and stop smoking, and check for other causes",
    "Repeat fasting in one year, since a non-fasting sample cannot be used",
    "Start a triglyceride medicine first, as that is the main abnormality",
    "Reassure him, because his LDL is below the familial cut-off of 190"
   ],
   "w": "He has diabetes, hypertension and smoking: high risk. LDL 184 and non-HDL 226 need a statin. Non-fasting samples are acceptable here. Triglyceride 210 carries little pancreas risk. 190 is a line for suspecting familial disease, not for starting treatment in high risk people.",
   "st": [
    [
     "Calculate",
     "262 − 36 − 42 = 184; non-HDL 226."
    ],
    [
     "Risk",
     "High."
    ],
    [
     "Also",
     "HbA1c, TSH, urine protein."
    ]
   ]
  },
  {
   "who": "Boy, 9 years",
   "story": "Father had a heart attack at 38. The boy is well and of normal weight. TSH and urine normal.",
   "rows": [
    [
     "Total cholesterol",
     "318",
     "mg/dL",
     "under 170",
     "H"
    ],
    [
     "HDL cholesterol",
     "46",
     "mg/dL",
     "over 45",
     ""
    ],
    [
     "Triglycerides",
     "90",
     "mg/dL",
     "under 75",
     "H"
    ],
    [
     "LDL cholesterol, calculated",
     "254",
     "mg/dL",
     "under 110",
     "H"
    ]
   ],
   "q": "What is the most likely reading?",
   "o": [
    "Familial hypercholesterolaemia: refer, and test the parents and siblings",
    "Diet-related rise: advise less fried food and recheck after five years",
    "Non-fasting effect: repeat fasting, and if normal no follow-up is needed",
    "Hypertriglyceridaemia: start a fibrate and a very low fat diet now"
   ],
   "w": "LDL far above 160 with early family heart disease and no secondary cause points to an inherited fault. Diet cannot explain this, and food lowers LDL slightly, not raises it. The triglyceride rise is trivial.",
   "st": [
    [
     "Calculate",
     "318 − 46 − 18 = 254."
    ],
    [
     "Family",
     "Father 38 years."
    ],
    [
     "Act",
     "Specialist; test relatives one after another (cascade testing)."
    ]
   ]
  },
  {
   "who": "Woman, 41 years",
   "story": "Severe upper abdominal pain and vomiting. Drinks home-brew. Serum looks milky.",
   "rows": [
    [
     "Triglycerides",
     "1850",
     "mg/dL",
     "under 150",
     "HH"
    ],
    [
     "Total cholesterol",
     "390",
     "mg/dL",
     "under 200",
     "H"
    ],
    [
     "Sodium",
     "128",
     "mmol/L",
     "",
     ""
    ],
    [
     "Glucose",
     "240",
     "mg/dL",
     "see glucose page",
     "H"
    ]
   ],
   "q": "What should be read from this?",
   "o": [
    "Triglyceride pancreatitis is likely; the sodium may be falsely low",
    "Cholesterol is the cause of the pain; start a high-dose statin first",
    "True severe hyponatraemia; give hypertonic saline before all else",
    "Normal amylase would exclude pancreatitis in this setting"
   ],
   "w": "Triglyceride over 1,000 with this pain is likely pancreatitis. Milky serum can lower measured sodium falsely, so check it on a blood gas machine, which measures directly, before treating it. Statins do not treat this emergency. Amylase can be falsely normal with very high triglyceride.",
   "st": [
    [
     "Pancreas",
     "Admit, lipase, fluids."
    ],
    [
     "Causes",
     "Alcohol, diabetes."
    ],
    [
     "Sodium",
     "Confirm before acting."
    ]
   ]
  }
 ],
 "bt": {
  "lv": "1111110",
  "t": [
   "Cholesterol (total, HDL and LDL) and triglyceride should be offered down to the thromde health centre (Health Service Standard 2019). The Bhutan diabetes protocol refers diabetic patients to secondary level for the lipid profile."
  ]
 },
 "g": {
  "bt": "Diabetes Mellitus Management Protocol 2023 asks for a lipid profile but gives no lipid cut-offs in the text read. Standard Treatment Guidelines 2024 give a high-dose statin, 40 to 80 mg, at once in acute coronary syndrome.",
  "sa": "An Indian laboratory review (2024) prints LDL under 100 as desirable in general and low risk, under 70 at medium and high risk, under 55 at very high risk.",
  "int": "EAS and EFLM 2016: fasting not routinely needed. NCEP ATP III categories for adults; US expert panel categories for children."
 },
 "q": [
  {
   "q": "A man's triglyceride is 620 mg/dL. What about his calculated LDL?",
   "o": [
    "It is not valid; use non-HDL cholesterol or a direct LDL",
    "It is valid if the sample was taken after an overnight fast",
    "It is valid once 124 mg/dL is subtracted for the VLDL part",
    "It is falsely high, so his true LDL must be lower than shown"
   ],
   "w": "Above 400 the fixed factor of 5 fails, even when fasting. The subtraction is the formula itself. The error is usually underestimation."
  },
  {
   "q": "A woman has LDL 210 mg/dL, weight gain, tiredness and dry skin. What first?",
   "o": [
    "Check TSH and treat hypothyroidism, then repeat the lipids",
    "Start two lipid medicines together before any other test",
    "Label familial disease and test all her relatives today",
    "Repeat the lipid profile every week until it settles down"
   ],
   "w": "Hypothyroidism is a common reversible cause. Secondary causes are excluded before labelling familial disease."
  },
  {
   "q": "Which value changes least between a fasting and a non-fasting sample?",
   "o": [
    "HDL cholesterol",
    "Triglycerides",
    "Calculated LDL cholesterol",
    "Calculated remnant cholesterol"
   ],
   "w": "HDL is not affected by the fed state. Triglyceride and remnants rise; calculated LDL falls a little."
  },
  {
   "q": "Why does nephrotic syndrome raise cholesterol?",
   "o": [
    "The liver makes more lipoprotein while protein is lost in urine",
    "Cholesterol cannot leave the body through the damaged kidney",
    "Oedema concentrates the lipids in the remaining plasma water",
    "Low albumin makes the laboratory method read falsely high"
   ],
   "w": "Hepatic synthesis rises with the loss of protein. The kidney is not the route of cholesterol removal, and the others are wrong."
  }
 ],
 "src": [
  [
   "Nordestgaard BG and others. Fasting is not routinely required for determination of a lipid profile: EAS and EFLM consensus. 2016",
   "https://europepmc.org/article/MED/27122601"
  ],
  [
   "Utilization of small dense LDL cholesterol testing in Korean patients (NCEP ATP III categories). 2022",
   "https://europepmc.org/article/PMC/PMC9370471"
  ],
  [
   "Pediatric hyperlipidemia. 2024",
   "https://europepmc.org/article/PMC/PMC11019319"
  ],
  [
   "Laboratory evaluation of lipid parameters in clinical practice. 2024",
   "https://europepmc.org/article/PMC/PMC11019328"
  ],
  [
   "2025 Egyptian guidelines for the management of dyslipidemia. 2026",
   "https://europepmc.org/article/PMC/PMC12819915"
  ],
  [
   "Hypertriglyceridemia: causes, consequences, diagnosis, and management. 2026",
   "https://europepmc.org/article/PMC/PMC13625823"
  ],
  [
   "Analysis of a familial hypercholesterolemia cohort from Mexico. 2025",
   "https://europepmc.org/article/PMC/PMC12642200"
  ],
  [
   "Fatigued with Friedewald: the new LDL-C equations. 2025",
   "https://europepmc.org/article/PMC/PMC11903449"
  ],
  [
   "Hypertriglyceridemia-induced acute pancreatitis: course and outcome. 2022",
   "https://europepmc.org/article/PMC/PMC9815197"
  ],
  [
   "Dorji N and others. Reference intervals in healthy Bhutanese adults. PLoS ONE 2022",
   "https://doi.org/10.1371/journal.pone.0273778"
  ],
  [
   "Ministry of Health, Bhutan. Standard Treatment Guidelines. 2024",
   "https://moh.gov.bt"
  ]
 ]
},
{
id:"lab-trop",
grp:"Heart and muscle",
t:"Troponin",
see:"Is heart muscle being injured now, and is the cause a blocked artery or something else?",
also:["troponin I","troponin T","hs-cTn","high-sensitivity troponin","cardiac troponin","cTnI","cTnT"],
ch:[["acs-adult","Acute coronary syndrome"],["chest-pain-adult-approach","Chest pain in adults"],["chest-pain-child","Chest pain in children"],["myocarditis","Myocarditis"],["pericarditis-adult","Pericarditis"],["acute-heart-failure","Acute heart failure"],["takotsubo-cardiomyopathy","Takotsubo cardiomyopathy"],["sepsis-adult","Sepsis in adults"],["ckd-adult","Chronic kidney disease"],["kawasaki-child","Kawasaki disease"]],
rel:["lab-bnp","lab-ck","lab-ldh","lab-lactate","lab-creat","lab-ddimer","lab-k"],
lt:[
{n:"Troponin T, high sensitivity (Roche)",u:"ng/L",alt:[["ng/mL",0.001]],v0:68,r:[
{w:"Cord blood and first 2 days, term baby",a:[0,2],lo:null,hi:88,src:"Stockholm term newborns, 2019"},
{w:"Days 2 to 6, term baby",a:[2,7],lo:null,hi:664,src:"Stockholm term newborns, 2019"},
{w:"1 to 4 weeks",a:[7,29],lo:null,hi:97,src:"Chinese children, 2024"},
{w:"1 to 6 months",a:[29,182.63],lo:null,hi:60.6,src:"Chinese children, 2024"},
{w:"6 to 12 months",a:[182.63,365.25],lo:null,hi:22.5,src:"Chinese children, 2024"},
{w:"1 to 3 years",a:[365.25,1461],lo:null,hi:11.4,src:"Chinese children, 2024"},
{w:"4 to 9 years",a:[1461,3652.5],lo:null,hi:9.1,src:"Chinese children, 2024"},
{w:"Boys 10 to 17 years",s:"m",a:[3652.5,6574.5],lo:null,hi:8.9,src:"Chinese children, 2024"},
{w:"Girls 10 to 17 years",s:"f",a:[3652.5,6574.5],lo:null,hi:8.6,src:"Chinese children, 2024"},
{w:"Adults",a:[6574.5,null],lo:null,hi:14,src:"Manufacturer 99th percentile"}],
z:[
{a:[0,2],b:[[88.0001,"Within the newborn limit","Healthy term babies have far higher values than adults at birth.","No action for troponin alone.","n"],[null,"Above the newborn limit","Lack of oxygen, sepsis, heart disease or a high but still healthy value.","Examine, ECG, pulse oximetry in hand and foot, repeat. Ask a paediatrician.","b"]]},
{a:[2,7],b:[[664.0001,"Within the limit for the first days","Troponin rises after birth in healthy term babies.","No action for troponin alone.","n"],[null,"Above even the first-week limit","Look for asphyxia, sepsis, myocarditis, a coronary or structural defect.","ECG, saturation, echocardiogram, senior paediatrician today.","d"]]},
{a:[7,29],b:[[97.0001,"Within the newborn limit","Higher than in older children, and still falling from the first days of life.","No action for troponin alone.","n"],[null,"Above the newborn limit","Myocarditis, sepsis, a heart defect or an abnormal coronary artery.","ECG, echocardiogram, repeat in a few hours.","b"]]},
{a:[29,182.63],b:[[60.6001,"Within the infant limit","Young infants run higher than older children.","No action for troponin alone.","n"],[null,"Raised for a young infant","Myocarditis, abnormal left coronary artery, sepsis, fast rhythm.","ECG and echocardiogram today.","b"]]},
{a:[182.63,365.25],b:[[22.5001,"Within the infant limit","The limit is still above the adult one.","No action for troponin alone.","n"],[null,"Raised","Myocarditis, sepsis, Kawasaki disease, heart defect.","ECG, repeat, echocardiogram.","b"]]},
{a:[365.25,1461],b:[[11.4001,"Within the child limit","No sign of heart muscle injury at this moment.","If pain began under 3 hours ago and the story is worrying, repeat.","n"],[null,"Raised for a child","Myocarditis is the first thought, then sepsis, Kawasaki disease, poisoning, kidney disease.","ECG, repeat, echocardiogram. Refer if rising, unwell or ECG abnormal.","b"]]},
{a:[1461,3652.5],b:[[9.1001,"Within the child limit","No sign of heart muscle injury at this moment.","If pain began under 3 hours ago and the story is worrying, repeat.","n"],[null,"Raised for a child","Myocarditis is the first thought, then sepsis, Kawasaki disease, poisoning, kidney disease.","ECG, repeat, echocardiogram. Refer if rising, unwell or ECG abnormal.","b"]]},
{a:[3652.5,6574.5],s:"m",b:[[8.9001,"Within the child limit","No sign of heart muscle injury at this moment.","Repeat if the story is worrying.","n"],[null,"Raised for a child","Myocarditis, pericarditis with muscle involvement, sepsis, poisoning, hard exercise.","ECG, repeat, echocardiogram. Refer if rising, unwell or ECG abnormal.","b"]]},
{a:[3652.5,6574.5],s:"f",b:[[8.6001,"Within the child limit","No sign of heart muscle injury at this moment.","Repeat if the story is worrying.","n"],[null,"Raised for a child","Myocarditis, pericarditis with muscle involvement, sepsis, poisoning, hard exercise.","ECG, repeat, echocardiogram. Refer if rising, unwell or ECG abnormal.","b"]]},
{a:[6574.5,null],b:[[5,"Very low","The level used to rule out a heart attack on one sample, if pain began more than 3 hours ago, the ECG shows no ischaemia and risk is low.","Look for the other causes of the pain.","n"],[14.0001,"Below the 99th percentile","No injury shown at this moment. One early sample can miss a heart attack.","Repeat after 1 to 3 hours if the story is worrying. Under 12 ng/L with a change under 3 ng/L at 1 hour rules out.","n"],[52,"Above the 99th percentile","Myocardial injury. It does not yet say why.","Repeat in 1 hour. A change of 5 ng/L or more rules in. ECG again.","b"],[null,"At or above the rule-in value","With a fitting story a heart attack is likely. Myocarditis, pulmonary embolism, shock and kidney failure can also do this.","ECG now, treat as acute coronary syndrome if the story fits, call for transfer.","d"]]}],
note:"Each maker's assay has its own limits: never carry a number from one to another. Healthy women run lower than men, and the value rises with age. Adults here use the single limit of 14 ng/L; the 2026 universal definition asks for separate limits for women and men, so use your laboratory's if it prints them."},
{n:"Troponin I, high sensitivity (Abbott)",u:"ng/L",alt:[["ng/mL",0.001]],v0:120,r:[
{w:"Birth to 6 months",a:[0,182.63],lo:null,hi:55.8,src:"CALIPER, 2023"},
{w:"6 months to 17 years",a:[182.63,6574.5],lo:null,hi:5.5,src:"CALIPER, 2023"},
{w:"Women",s:"f",a:[6574.5,null],lo:null,hi:16,src:"High-STEACS trial"},
{w:"Men",s:"m",a:[6574.5,null],lo:null,hi:34,src:"High-STEACS trial"}],
z:[
{a:[0,182.63],b:[[55.8001,"Within the limit for a young infant","Newborns run high.","No action for troponin alone.","n"],[null,"Raised for a young infant","Healthy newborns can exceed this. Also sepsis, asphyxia, myocarditis, coronary defect.","Examine, ECG, repeat, echocardiogram.","b"]]},
{a:[182.63,6574.5],b:[[5.5001,"Within the child limit","No injury shown at this moment.","Repeat if the story is worrying.","n"],[null,"Raised for a child","Myocarditis first, then sepsis, Kawasaki disease, poisoning.","ECG, repeat, echocardiogram.","b"]]},
{a:[6574.5,null],s:"f",b:[[4,"Very low","Rule-out level on one sample, if pain began more than 3 hours ago, the ECG shows no ischaemia and risk is low.","Look for other causes.","n"],[16.0001,"Below the 99th percentile for women","One early sample can miss a heart attack.","Repeat at 1 to 3 hours if the story is worrying.","n"],[64,"Above the 99th percentile","Myocardial injury, cause not yet known.","Repeat in 1 hour. A change of 6 ng/L or more rules in. ECG again.","b"],[null,"At or above the rule-in value","With a fitting story a heart attack is likely.","ECG now, treat as acute coronary syndrome if it fits, call for transfer.","d"]]},
{a:[6574.5,null],s:"m",b:[[4,"Very low","Rule-out level on one sample, if pain began more than 3 hours ago, the ECG shows no ischaemia and risk is low.","Look for other causes.","n"],[34.0001,"Below the 99th percentile for men","One early sample can miss a heart attack.","Repeat at 1 to 3 hours if the story is worrying.","n"],[64,"Above the 99th percentile","Myocardial injury, cause not yet known.","Repeat in 1 hour. A change of 6 ng/L or more rules in. ECG again.","b"],[null,"At or above the rule-in value","With a fitting story a heart attack is likely.","ECG now, treat as acute coronary syndrome if it fits, call for transfer.","d"]]}],
note:"These limits belong to the Abbott Architect and Alinity family only. Children's limits come from a Canadian study of healthy children. In pg/mL the number is the same as in ng/L."},
{n:"Change in high-sensitivity troponin T after 1 hour (up or down), adult",u:"ng/L",v0:8,np:1,r:[],z:[
{a:[0,6574.5],b:[[null,"The adult rule does not apply","The 1 hour rules were built and tested in adults.","In a child, judge the trend with a paediatrician.","w"]]},
{a:[6574.5,null],b:[[3,"No important change","With a first value under 12 ng/L this rules out a heart attack.","If the first value was raised, think of chronic injury and check again later. A first value of 52 ng/L or more with chest pain still needs work-up: a late heart attack can be flat.","n"],[5,"Uncertain","Neither rules in nor out.","Third sample at 3 hours, ECG again.","w"],[null,"Significant change","Injury is acute. With ischaemic symptoms or ECG change this is a heart attack until shown otherwise.","Treat and transfer. If the story does not fit, search for the other cause.","d"]]}],
note:"Roche assay, the 0 and 1 hour rule of the European Society of Cardiology (ESC). It needs exact sample times. A patient who presents very late can have a high, almost flat value."}
],
what:["Troponin is part of the switch on the thin filament of striated muscle. The heart makes its own forms of troponin <b>I</b> and <b>T</b>, so a test for them points at heart muscle. Most of it is built into the filament; about 5% floats free in the cell.","When a heart muscle cell is injured, the free part leaks first and the bound part follows over days. In a heart attack the level rises within 2 to 3 hours, peaks at 12 to 24 hours and stays raised for days or weeks. The half-life of the molecule itself is about 2 hours (I) and 2 to 4 hours (T).","<b>High-sensitivity</b> assays measure troponin in most healthy people. The upper limit is the <b>99th percentile</b> of a healthy group. A value above it means <b>myocardial injury</b>. It does not mean heart attack. A heart attack is injury with a rise or fall <b>and</b> evidence that the muscle was starved of blood: symptoms, ECG, imaging or a clot seen in the artery."],
flow:[
["An artery closes or demand outruns supply","the muscle downstream gets too little oxygen."],
["Cell membranes fail","free troponin leaks into the blood within hours."],
["The contractile filaments break down","release continues, so the level stays high long after the pain has gone."],
["Kidneys and liver remove it slowly","a weak kidney leaves a higher background level."],
["The pattern over time tells the story","a rise or fall means something is happening now; a flat high value means long-standing injury."]
],
key:[
["ECG first, then troponin","ST elevation needs reperfusion at once. Do not wait for a result."],
["Ask when the pain began","Under 3 hours, one normal value means little: the 99th percentile alone detects as few as 7 in 10 early heart attacks."],
["Compare with the limit of this assay and this patient","Age, sex and maker all change the number."],
["Repeat and calculate the change","Change = second value minus first. Example: troponin T 18 then 31 ng/L after 1 hour: change 13, more than 5, so acute injury."],
["If raised but flat","A change of under 20% between samples suggests stable, chronic injury: heart failure, kidney disease, old age."],
["If acute, ask why","Blocked artery (primary), supply and demand mismatch from another illness (secondary), or injury without ischaemia such as myocarditis."],
["Match it to the patient","Chest pain and ECG change support a heart attack. Fever, sepsis, fast rhythm, bleeding or breathlessness from another cause point elsewhere, but sepsis and bleeding can also set off a true heart attack."]
],
hiT:"Raised troponin",
loT:"Low or normal value that can mislead",
hi:[
["Heart attack from a clot (primary myocardial infarction)","A plaque breaks, a clot blocks the artery and the muscle dies.","Pressing chest pain, sweating, ECG change, large rise. Older people, women and people with diabetes may have breathlessness or vomiting instead.","acs-adult"],
["Supply and demand mismatch (secondary infarction or injury)","Fast or very slow rhythm, very high or low pressure, hypoxia or severe anaemia.","The trigger is obvious; values are often lower. Correct it and repeat.","acs-adult"],
["Sepsis and critical illness, any age","Inflammation, low pressure and toxins injure heart cells.","Fever, lactate, cultures. The rise tracks how ill the patient is.","sepsis-adult"],
["Myocarditis","Virus or immune cells damage muscle directly.","Young person or child after a viral illness, chest pain, new breathlessness, fast pulse out of proportion to fever. ECG, echocardiogram.","myocarditis"],
["Heart failure","Stretched walls lose cells continuously.","Usually modest and flat. BNP high.","acute-heart-failure"],
["Kidney disease","Less clearance, and real heart muscle disease. Halving the filtration rate roughly doubles the background level.","High but steady. Judge by the change, not one value.","ckd-adult"],
["Pulmonary embolism","The right ventricle is suddenly overloaded.","Sudden breathlessness, low saturation, clear chest, leg swelling."],
["Takotsubo syndrome","A surge of stress hormones stuns the apex.","Older woman after shock or grief, ECG like a heart attack, modest rise, open arteries.","takotsubo-cardiomyopathy"],
["Trauma, cardiac surgery, shock from the defibrillator, stroke","Direct damage or a nervous system surge.","The history."],
["Kawasaki disease and abnormal coronary artery in infants","Inflamed or wrongly placed coronaries starve the muscle.","Child with 5 days of fever and red eyes and lips; or a baby who screams and sweats with feeds.","kawasaki-child"],
["Poisons and cancer drugs","Anthracyclines, immune checkpoint drugs, carbon monoxide.","Exposure history.","carbon-monoxide"],
["Healthy newborn","Birth stresses the heart.","Well baby; use the age limit."],
["False positive in the tube","Fibrin clots, heterophile antibodies, or troponin bound to the patient's own antibody (macrotroponin).","Value does not fit, no pattern on repeats. Ask the laboratory to test another assay."]
],
lo:[
["Sample taken too early","The protein has not yet reached the blood.","Repeat at 1 to 3 hours."],
["Unstable angina","Ischaemia without cell death.","Normal troponin does not make ongoing pain safe. Manage as acute coronary syndrome (ACS) if the story fits."],
["Biotin tablets","Biotin can lower the measured value in some immunoassays.","Ask about hair and nail supplements."],
["Haemolysed sample","Can lower the result.","Collect again."],
["Very early ST-elevation infarct","The blocked territory drains nothing: about 1 in 6 are still below the limit.","The ECG decides."]
],
pat:[
{h:"Raised troponin: tell the patterns apart",hd:["Situation","Pattern over hours","Usual size","Other clue","Reasoning"],rows:[
["Heart attack","Clear rise, then slow fall","Often many times the limit","Pain, ECG change","A block of muscle is dying."],
["Sepsis, fast rhythm, bleeding","Rise and fall","Often smaller","Another illness dominates","Demand is high or supply low all over the heart."],
["Kidney disease, stable heart failure","Flat","Mildly raised","Same as old results","A steady leak and slow clearance."],
["Myocarditis","Rise, can stay up for days","Any","Young, viral illness, poor function","Inflammation continues."],
["Late presentation","Falling or flat high","High","Pain days ago","The peak has passed."],
["Interference","Erratic or unmoving","Any","Patient well, I and T disagree","The signal is not troponin."]]},
{h:"Troponin and other markers",hd:["Marker","Starts to rise","Peak","Lasts","Use now"],rows:[
["Troponin T","3 to 4 h","10 to 24 h","10 to 14 days","First choice."],
["Troponin I","4 to 6 h","10 to 24 h","4 to 7 days","First choice."],
["CK-MB","3 to 4 h","12 to 24 h","2 to 3 days","Only if troponin cannot be measured. A second infarct is also judged by troponin."],
["Myoglobin","1 to 3 h","6 to 12 h","12 to 24 h","Not specific for the heart."],
["LDH","10 to 12 h","24 to 72 h","8 to 14 days","No longer used for infarction."]]}
],
sp:[
["Newborns","Far above adult values for days: 99th percentile 88 ng/L in cord blood and 664 ng/L at 2 to 5 days in one study of healthy term babies."],
["Children","Heart attack from atheroma is rare. Think of myocarditis, sepsis, Kawasaki disease, coronary anomaly, poisoning. There is no validated rule-out pathway for children."],
["Pregnancy","Heart attack is uncommon but real, and the artery may tear (dissection). Do not explain a raised value by pregnancy. Look for pre-eclampsia, embolism and cardiomyopathy."],
["Older people","About 1 in 3 over 75 years assessed for heart attack has a value above the limit, against 1 in 20 under 50. The change on repeat sampling matters most."],
["Kidney disease and dialysis","A raised steady value is common and still predicts risk. A rise of more than the usual swing is not explained by the kidney."]
],
crit:[
["ST elevation or new serious ECG change, any troponin","Muscle is dying by the minute.","Call for reperfusion now. Aspirin and the other drugs by the acute coronary syndrome chapter. Do not wait for troponin."],
["Raised and rising troponin with chest pain","Heart attack; dangerous rhythms.","Monitor, defibrillator near, ECG every time pain returns, treat as ACS, arrange transfer."],
["Raised troponin with shock, breathlessness or fainting","Myocarditis, embolism or a large infarct.","Monitor, oxygen if saturation is under 90%, careful fluids, echocardiogram, senior help."],
["Raised troponin in a child with tachycardia, poor perfusion or large liver","Myocarditis can collapse within hours.","Monitor, avoid large fluid boluses, call the paediatric intensive care team."]
],
pit:[
["Calling every raised troponin a heart attack","Write 'myocardial injury' until symptoms, ECG and imaging show ischaemia."],
["Comparing results from two hospitals","Different assays. Start the series again."],
["Using a rule for one assay on another","The 0 and 1 hour cut-offs are assay specific."],
["Point of care strips that only say positive or negative","Usually not high sensitivity: a negative early strip does not rule out. Repeat later and refer by the story."],
["Ignoring kidney disease","Take two or three samples and look for change."],
["Stopping at the second sample","If pain or suspicion continues, take a third."],
["Forgetting the second attack","Troponin stays high; new pain needs serial values and ECG."]
],
cs:[
{who:"Man, 58 years",story:"Smoker with diabetes. Heaviness in the upper belly and sweating for 2 hours. ECG shows slight ST depression in the side leads.",rows:[["Troponin T, on arrival","18","ng/L","up to 14","H"],["Troponin T, 1 hour later","31","ng/L","up to 14","H"],["Creatinine","1.0","mg/dL","0.68 to 1.30",""],["Potassium","4.1","mmol/L","3.4 to 5.3",""]],q:"What is the best reading?",o:["Acute myocardial injury, treat as a heart attack","Chronic injury from diabetes, repeat next week","Gastritis, since the first value was only slightly high","Kidney-related rise, so no action on the value"],w:"The change is 13 ng/L, above the 5 ng/L rule-in change, with symptoms and ECG change. A chronic rise would be flat. Gastritis cannot raise troponin. His creatinine is normal.",st:[["First value","18 is above 14 but below 52"],["Change","31 − 18 = 13 ng/L"],["Fit","Diabetes can hide typical pain"],["Act","Aspirin and the ACS chapter, transfer"]]},
{who:"Woman, 71 years",story:"On dialysis three times a week. Seen for tiredness after a missed session. No chest pain. ECG unchanged from last year.",rows:[["Troponin T, on arrival","64","ng/L","up to 14","H"],["Troponin T, 3 hours later","66","ng/L","up to 14","H"],["Creatinine","8.4","mg/dL","0.69 to 1.00","H"],["Potassium","5.3","mmol/L","3.2 to 5.4",""]],q:"How should the troponin be read?",o:["Stable chronic injury, arrange her dialysis","Large heart attack, give thrombolysis now","Normal for dialysis, so ignore it for good","Laboratory error, since there is no chest pain"],w:"The value barely moves (3%), which fits chronic injury. It is above the rule-in number of 52, but that number is for patients suspected of a heart attack and is not a diagnosis by itself. It is not normal: it marks high risk. Thrombolysis without ST elevation is wrong. Silent ischaemia exists, so new symptoms restart the series.",st:[["Change","(66 − 64) / 64 = 3%"],["Meaning","Under 20%: not acute"],["Keep","Record it as her baseline"]]},
{who:"Boy, 9 years",story:"Cold last week. Now tired, vomiting, chest ache. Temperature 37.8 °C, pulse 150, liver felt 3 cm below the ribs.",rows:[["Troponin T","1,240","ng/L","up to 9.1","HH"],["Sodium","134","mmol/L","133 to 144",""],["Haemoglobin","12.4","g/dL","11.5 to 14.7",""]],q:"What is most likely, and what next?",o:["Myocarditis: monitor and refer to intensive care","Dehydration: give a large fluid bolus and recheck","Muscle strain from coughing: give pain relief","Heart attack from atheroma: give thrombolysis"],w:"Very high troponin with a fast pulse and large liver after a virus is myocarditis until proved otherwise. A large bolus can drown a failing heart. Coughing strain does not raise cardiac troponin. Atheroma is not a cause at 9 years.",st:[["Limit","9.1 ng/L at this age"],["Signs","Pulse 150 and liver: the pump is failing"],["Act","Monitor, ECG, echocardiogram, small cautious fluids only"]]}
],
bt:{lv:"1100000",t:["The Health Service Standard 2019 says troponin should be offered at the national and regional referral hospitals. Elsewhere, do the ECG, treat on the story and ECG, and refer without waiting for a blood result.","Send the time of pain onset, the time of each sample and the assay name with the referral."]},
g:{bt:"Standard Treatment Guidelines 2024, for suspected acute coronary syndrome: send for cardiac markers if possible; no troponin cut-off is given.",sa:"The India National Essential Diagnostics List names troponin I or T among serum tests.",int:"Fifth Universal Definition of Myocardial Infarction 2026: injury is a value above the sex-specific 99th percentile; acute injury needs a rise or fall; heart attacks are called primary, secondary or procedure related. ESC 0 and 1 hour algorithm: assay-specific rule-out and rule-in values."},
q:[
{q:"A man with 1 hour of crushing pain has a normal troponin and a normal first ECG. Next step?",o:["Repeat ECG and troponin after 1 to 3 hours","Discharge with an antacid and advice","Tell him a heart attack is now ruled out","Wait 24 hours before the next sample"],w:"Very early samples miss infarcts. Discharge or ruling out on one early value is unsafe. Waiting 24 hours loses the time for treatment."},
{q:"What does a raised troponin prove on its own?",o:["Heart muscle has been injured","A coronary artery is blocked","The patient needs thrombolysis","The pain comes from the heart"],w:"Many conditions injure the heart. A blocked artery and the need for thrombolysis depend on the ECG and clinical picture, and a chronic rise may be unrelated to today's pain."},
{q:"A patient with severe kidney disease has troponin raised above the limit. What best separates an acute from a chronic cause?",o:["A second sample showing a rise or fall","The creatinine level measured today","The size of the first troponin value","Whether troponin I or T was measured"],w:"Change over time shows an active process. Creatinine explains a background level but not timing; one value can be high in both."},
{q:"A woman's troponin I is 24 ng/L on an assay with limits 16 for women and 34 for men. Reading?",o:["Above her limit: repeat to look for change","Normal, because it is under 34 ng/L","A heart attack, diagnosed on this one value","False, because women cannot exceed 16"],w:"Use the female limit, or injury in women is missed. A limit is not a ceiling: values above 16 are real. One value above the limit is not a heart attack without change and ischaemia."}
],
src:[
["Task force. Fifth Universal Definition of Myocardial Infarction. 2026","https://europepmc.org/article/PMC/PMC13523810"],
["Brazilian guideline for chest pain in the emergency unit (table of 0/1 h cut-offs). 2025","https://europepmc.org/article/PMC/PMC12981354"],
["Age- and sex-specific upper reference limits for cardiac biomarkers in Chinese children. 2024","https://europepmc.org/article/PMC/PMC11569211"],
["Cardiac troponin T in healthy full-term infants. 2019","https://europepmc.org/article/PMC/PMC6848050"],
["Comprehensive pediatric reference limits for hs-cTnI and NT-proBNP in the CALIPER cohort. 2023 (abstract)","https://europepmc.org/article/MED/37021828"],
["Specific reference interval for hs-cTnI among healthy children (table of earlier studies). 2024","https://europepmc.org/article/PMC/PMC11228900"],
["Sex-specific thresholds of high-sensitivity troponin in suspected acute coronary syndrome (High-STEACS)","https://europepmc.org/article/PMC/PMC6876271"],
["Inconsistent findings of cardiac troponin T and I in clinical routine (maker's limits)","https://europepmc.org/article/PMC/PMC8305654"],
["Cardiac markers in pediatric laboratory medicine: critical review. 2025","https://europepmc.org/article/PMC/PMC11763470"],
["High-sensitivity troponin: a review. 2022","https://europepmc.org/article/PMC/PMC8965602"],
["Ministry of Health Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
["Ministry of Health Bhutan. Standard Treatment Guidelines 2024"],
["ICMR. National List of Essential In Vitro Diagnostics, India"]
]
},
{
id:"lab-bnp",
grp:"Heart and muscle",
t:"BNP and NT-proBNP",
see:"Is the heart being stretched, and can heart failure be ruled out as the cause of breathlessness?",
also:["BNP","NT-proBNP","natriuretic peptide","brain natriuretic peptide","B-type natriuretic peptide","proBNP"],
ch:[["acute-heart-failure","Acute heart failure"],["cardiomyopathy-adult","Cardiomyopathy"],["peripartum-cardiomyopathy","Peripartum cardiomyopathy"],["heart-disease-pregnancy","Heart disease in pregnancy"],["af-adult","Atrial fibrillation"],["ckd-adult","Chronic kidney disease"],["pulmonary-hypertension","Pulmonary hypertension"],["myocarditis","Myocarditis"],["kawasaki-child","Kawasaki disease"],["chd-child","Congenital heart disease"]],
rel:["lab-trop","lab-creat","lab-na","lab-k","lab-lactate"],
lt:[
{n:"NT-proBNP",u:"pg/mL",alt:[],v0:1400,r:[
{w:"Pregnant, first trimester",s:"f",p:1,a:[4383,null],lo:null,hi:200,src:"Review of BNP in pregnancy, 2026"},
{w:"Pregnant, second trimester",s:"f",p:2,a:[4383,null],lo:null,hi:200,src:"Review of BNP in pregnancy, 2026"},
{w:"Pregnant, third trimester",s:"f",p:3,a:[4383,null],lo:null,hi:150,src:"Review of BNP in pregnancy, 2026"},
{w:"First week of life",a:[0,7],lo:null,hi:13224,src:"Review of children's studies, 2024"},
{w:"1 to 4 weeks",a:[7,29],lo:null,hi:3876,src:"Chinese children, 2024"},
{w:"1 to 11 months",a:[29,365.25],lo:null,hi:577,src:"Chinese children, 2024"},
{w:"1 to 3 years",a:[365.25,1461],lo:null,hi:351,src:"Chinese children, 2024"},
{w:"4 to 6 years",a:[1461,2556.75],lo:null,hi:319,src:"Chinese children, 2024"},
{w:"7 to 9 years",a:[2556.75,3652.5],lo:null,hi:245,src:"Chinese children, 2024"},
{w:"10 to 12 years",a:[3652.5,4748],lo:null,hi:178,src:"Chinese children, 2024"},
{w:"13 to 17 years",a:[4748,6574.5],lo:null,hi:144,src:"Chinese children, 2024"},
{w:"Adults, not acutely ill",a:[6574.5,null],lo:null,hi:125,src:"ESC cut-off for chronic heart failure"}],
z:[
{a:[4383,null],s:"f",p:1,b:[[200.0001,"Usual for pregnancy","Blood volume rises, the peptide rises only a little.","No action for this value alone.","n"],[null,"Raised for pregnancy","Heart disease, pre-eclampsia or lung embolism strain.","Blood pressure, urine protein, saturation, ECG, echocardiogram; same day if breathless.","b"]]},
{a:[4383,null],s:"f",p:2,b:[[200.0001,"Usual for pregnancy","Blood volume rises, the peptide rises only a little.","No action for this value alone.","n"],[null,"Raised for pregnancy","Heart disease, pre-eclampsia or lung embolism strain.","Blood pressure, urine protein, saturation, ECG, echocardiogram; same day if breathless.","b"]]},
{a:[4383,null],s:"f",p:3,b:[[150.0001,"Usual for late pregnancy","A normal value argues against heart failure.","If breathless, look for other causes.","n"],[null,"Raised for pregnancy","Valve disease, cardiomyopathy or pre-eclampsia until explained.","Examine, saturation, ECG, echocardiogram; obstetric and medical review today if breathless.","b"]]},
{a:[0,7],b:[[13224.0001,"Within the wide first-week range","The changeover of circulation at birth loads the ventricles.","Judge by the baby, not by this value.","n"],[null,"Above the first-week range","Heart defect, heart muscle disease or severe illness.","Saturation in hand and foot, four limb pulses, echocardiogram.","d"]]},
{a:[7,29],b:[[3876.0001,"Within the newborn limit","Still high after birth, falling fast.","A healthy baby needs nothing.","n"],[null,"Raised for a newborn","Heart defect, cardiomyopathy, arrhythmia, sepsis.","Echocardiogram.","b"]]},
{a:[29,365.25],b:[[577.0001,"Within the infant limit","Heart failure is unlikely in an acutely breathless infant, though not excluded.","Look for lung causes.","n"],[null,"Raised for an infant","Left to right shunt, cardiomyopathy, myocarditis, coronary anomaly, sepsis.","Examine liver and pulses, ECG, echocardiogram.","b"]]},
{a:[365.25,1461],b:[[351.0001,"Within the child limit","The heart is probably not under strain.","Look for other causes.","n"],[null,"Raised","Heart disease, Kawasaki disease, sepsis, kidney disease.","ECG, echocardiogram.","b"]]},
{a:[1461,2556.75],b:[[319.0001,"Within the child limit","The heart is probably not under strain.","Look for other causes.","n"],[null,"Raised","Heart disease, rheumatic heart disease, sepsis, kidney disease.","ECG, echocardiogram.","b"]]},
{a:[2556.75,3652.5],b:[[245.0001,"Within the child limit","The heart is probably not under strain.","Look for other causes.","n"],[null,"Raised","Heart disease, rheumatic heart disease, myocarditis, kidney disease.","ECG, echocardiogram.","b"]]},
{a:[3652.5,4748],b:[[178.0001,"Within the child limit","The heart is probably not under strain.","Look for other causes.","n"],[null,"Raised","Rheumatic heart disease, cardiomyopathy, myocarditis, kidney disease.","ECG, echocardiogram.","b"]]},
{a:[4748,6574.5],b:[[144.0001,"Within the limit for age","The heart is probably not under strain.","Look for other causes.","n"],[null,"Raised","Rheumatic heart disease, cardiomyopathy, myocarditis, kidney disease.","ECG, echocardiogram.","b"]]},
{a:[6574.5,18262.5],b:[[125,"Heart failure unlikely","Stretched heart muscle would release more.","Look for lung, anaemia, obesity or other causes.","n"],[300,"Above the clinic cut-off","If symptoms came on slowly, heart failure is possible. In an acute attack it is still unlikely.","Slow symptoms: ECG and echocardiogram.","w"],[450,"Uncertain zone","Heart failure or another strain.","Examine, chest film, ECG, echocardiogram.","w"],[2000,"Acute heart failure likely if acutely breathless","Above the rule-in value for under 50 years. In a stable patient the echocardiogram is needed soon.","Treat congestion if present; echocardiogram.","b"],[null,"Very high","High risk whatever the cause.","Echocardiogram and specialist within 2 weeks if stable; admit if unwell.","d"]]},
{a:[18262.5,27758],b:[[125,"Heart failure unlikely","Stretched heart muscle would release more.","Look for other causes.","n"],[300,"Above the clinic cut-off","Under 250 is common at this age without heart failure, but it is not fully excluded.","Slow symptoms: echocardiogram if 250 or more, or if signs or ECG suggest heart disease.","w"],[900,"Uncertain zone","Heart failure, atrial fibrillation, kidney or lung strain.","Examine, chest film, ECG, echocardiogram.","w"],[2000,"Acute heart failure likely if acutely breathless","Above the rule-in value for 50 to 75 years.","Treat congestion if present; echocardiogram.","b"],[null,"Very high","High risk whatever the cause.","Echocardiogram and specialist within 2 weeks if stable; admit if unwell.","d"]]},
{a:[27758,null],b:[[125,"Heart failure unlikely","A low value at this age is strong evidence against.","Look for other causes.","n"],[300,"Often only age","Over 75 the suggested clinic threshold is 500.","Echocardiogram if symptoms or signs fit.","w"],[1800,"Uncertain zone","Age, kidney function and rhythm all add to it.","Examine, chest film, ECG, echocardiogram at 500 or more.","w"],[2000,"Acute heart failure likely if acutely breathless","Above the rule-in value for over 75 years.","Treat congestion if present; echocardiogram.","b"],[null,"Very high","High risk whatever the cause.","Echocardiogram and specialist within 2 weeks if stable; admit if unwell.","d"]]}
],
note:"Cut-offs are decision limits, not healthy ranges: under 125 for slow symptoms, under 300 in an acute attack. Newborn studies disagree widely: one gives 3,876 as the upper limit for the whole first month, another found healthy babies up to 13,224. For infants, one pooled study allows values up to about 1,100, higher than the 577 used here. Values in pg/mL equal ng/L."},
{n:"BNP",u:"pg/mL",alt:[],v0:450,r:[
{w:"Pregnant, first trimester",s:"f",p:1,a:[4383,null],lo:null,hi:50,src:"Review of BNP in pregnancy, 2026"},
{w:"Pregnant, second trimester",s:"f",p:2,a:[4383,null],lo:null,hi:50,src:"Review of BNP in pregnancy, 2026"},
{w:"Pregnant, third trimester",s:"f",p:3,a:[4383,null],lo:null,hi:50,src:"Review of BNP in pregnancy, 2026"},
{w:"2 weeks to 17 years",a:[14,6574.5],lo:null,hi:32.7,src:"Review of children's studies, 2024"},
{w:"Adults, not acutely ill",a:[6574.5,null],lo:null,hi:35,src:"ESC cut-off for chronic heart failure"}],
z:[
{a:[4383,null],s:"f",p:1,b:[[50.0001,"Usual for pregnancy","","No action.","n"],[100,"Above the usual pregnancy value","Early strain or a high normal.","Examine; repeat or echocardiogram if symptoms.","w"],[null,"Likely cardiac complication","Above 100 in pregnancy points to a heart problem.","Echocardiogram and senior review today.","d"]]},
{a:[4383,null],s:"f",p:2,b:[[50.0001,"Usual for pregnancy","","No action.","n"],[100,"Above the usual pregnancy value","Early strain or a high normal.","Examine; repeat or echocardiogram if symptoms.","w"],[null,"Likely cardiac complication","Above 100 in pregnancy points to a heart problem.","Echocardiogram and senior review today.","d"]]},
{a:[4383,null],s:"f",p:3,b:[[50.0001,"Usual for pregnancy","","No action.","n"],[100,"Above the usual pregnancy value","Early strain or a high normal.","Examine; repeat or echocardiogram if symptoms.","w"],[null,"Likely cardiac complication","Above 100 in pregnancy points to a heart problem.","Echocardiogram and senior review today.","d"]]},
{a:[0,14],b:[[null,"No reliable newborn limit","Healthy newborns have high and very variable values that fall fast: in one study the mean was 232 pg/mL on day 0 to 1 and 48 pg/mL on days 4 to 6, with a wide scatter.","Judge by the baby. If unwell: saturation in hand and foot, four limb pulses, echocardiogram.","w"]]},
{a:[14,6574.5],b:[[32.8,"Within the child range","The heart is probably not under strain.","Look for other causes.","n"],[100,"Mildly raised","Shunt, valve or muscle disease, or illness.","Examine, ECG; echocardiogram if it fits.","w"],[null,"Raised","Significant strain on the heart or kidneys.","ECG, echocardiogram, paediatric referral.","b"]]},
{a:[6574.5,null],b:[[35,"Heart failure unlikely","","Look for other causes.","n"],[100,"Above the clinic cut-off","Possible heart failure if symptoms came on slowly; unlikely in an acute attack.","Slow symptoms: ECG and echocardiogram.","w"],[400,"Grey zone, heart failure possible","Heart failure, lung embolism, lung disease, kidney disease or atrial fibrillation.","Examine, chest film, ECG, echocardiogram.","b"],[null,"Very high","Strongly in favour of heart failure.","Treat congestion, echocardiogram, admit if unwell.","d"]]}
],
note:"Under 35 for slow symptoms, under 100 in an acute attack. Sacubitril raises BNP. No upper limit is given for the first 2 weeks of life; the limit of 32.7 after that comes from one study with one rapid assay."}
],
what:["When the wall of a ventricle is stretched, the muscle makes proBNP and cuts it into two pieces: <b>BNP</b>, the active hormone, and <b>NT-proBNP</b>, an inactive remainder. Both measure the same event.","BNP makes the kidney lose salt and water, relaxes vessels and damps the renin system: it is the heart's own defence against overload.","BNP lasts about <b>20 minutes</b>, NT-proBNP <b>60 to 120 minutes</b>. NT-proBNP depends more on the kidneys for clearance and is more stable in the tube. The two numbers are not interchangeable.","The test is strongest when <b>low</b>: it rules heart failure out. A high value needs a cause and an echocardiogram."],
flow:[
["Pressure or volume overload","ventricle walls stretch."],
["Muscle cells release BNP and NT-proBNP","more stretch, more release."],
["Kidneys excrete salt and water","BNP tries to unload the heart."],
["The defence is overwhelmed","congestion appears although the level is high."],
["Treatment unloads the ventricle","the level falls over days; a failure to fall warns of poor outcome."]
],
key:[
["Ask: acute attack or slow symptoms","Acute breathlessness uses BNP 100 or NT-proBNP 300. Slow symptoms use 35 or 125."],
["Below the cut-off","Heart failure is very unlikely. Search elsewhere: pneumonia, asthma, COPD, anaemia, obesity."],
["Acute attack, apply age to NT-proBNP","Rule in: over 450 under 50 years, over 900 at 50 to 75, over 1,800 over 75."],
["Slow symptoms, apply age","Suggested thresholds 125 under 50 years, 250 at 50 to 74, 500 from 75. A value between 125 and the age threshold does not fully exclude heart failure: examine, do an ECG and get an echocardiogram if these suggest it."],
["Correct for body weight","In obesity the value is lower. For NT-proBNP cut the threshold by 25% at BMI 30 to 34.9, 30% at 35 to 39.9, 40% at 40 or more. Example: age 60, BMI 37: 250 × 0.70 = 175."],
["Look for other reasons to be high","Atrial fibrillation, kidney disease, old age, sepsis, embolism."],
["Then echocardiogram","The peptide says that the heart is strained, not why or how it pumps."]
],
hiT:"Raised natriuretic peptide",
loT:"Low value, and when it misleads",
hi:[
["Heart failure, pumping or filling type","High filling pressure stretches the wall. Filling failure (the share of blood pumped out, the ejection fraction, is preserved) gives lower values.","Orthopnoea, raised neck veins, crackles, oedema; echocardiogram.","acute-heart-failure"],
["Rheumatic and other valve disease","Volume or pressure load on a chamber.","Murmur, young adult or child.","heart-disease-pregnancy"],
["Atrial fibrillation","Atria and ventricles are strained even without failure.","Irregular pulse, ECG. Use higher thresholds.","af-adult"],
["Kidney disease","Less clearance and more volume.","Creatinine. NT-proBNP rises more.","ckd-adult"],
["Acute coronary syndrome","Ischaemic muscle stiffens and stretches.","ECG, troponin.","acs-adult"],
["Pulmonary embolism and pulmonary hypertension","The right ventricle is overloaded.","Clear lungs, low saturation.","pulmonary-hypertension"],
["Chronic lung disease with right heart strain","High lung artery pressure strains the right ventricle.","History, saturation, raised neck veins, oedema."],
["Sepsis","Inflammation and fluids.","Fever, lactate.","sepsis-adult"],
["Myocarditis and cardiomyopathy, including after delivery","Weak muscle.","Young person or recent mother with new breathlessness.","peripartum-cardiomyopathy"],
["Congenital heart disease in children","Left to right shunt overloads the ventricle.","Sweating with feeds, poor growth, fast breathing, large liver.","chd-child"],
["Kawasaki disease","Heart muscle is inflamed; higher values go with resistance to immunoglobulin.","Fever 5 days, rash, red eyes and lips.","kawasaki-child"],
["Older age, female sex","Healthy levels are higher.","Use age thresholds."],
["Sacubitril with valsartan","The drug stops BNP being broken down.","Follow NT-proBNP instead."]
],
lo:[
["No cardiac strain","The usual meaning.","Look for another cause."],
["Obesity","Fat tissue goes with lower levels.","Lower the threshold."],
["Constriction around the heart","The stiff sac stops the ventricle from stretching, so the value is lower than the congestion suggests.","Raised neck veins, previous TB, calcified pericardium."],
["Well treated heart failure","Unloading lowers it.","The diagnosis still stands."]
],
pat:[
{h:"Acute breathlessness in an adult",hd:["Finding","NT-proBNP","Think of","Reasoning"],rows:[
["Crackles, orthopnoea, big heart","Far above the age cut-off","Heart failure","Stretch is large."],
["Wheeze, smoker","Under 300","COPD or asthma","The ventricle is not stretched."],
["Wheeze, smoker, swollen legs","Moderately raised","Right heart strain or both diseases","Lung disease can strain the right ventricle."],
["Sudden, clear chest","Moderately raised","Pulmonary embolism","Right ventricle only."],
["Fever, shock","Raised","Sepsis, or heart failure as well","The value cannot separate them; use echocardiogram."]]},
{h:"BNP or NT-proBNP",hd:["Feature","BNP","NT-proBNP","Reasoning"],rows:[
["Half-life","20 minutes","60 to 120 minutes","NT-proBNP changes more slowly."],
["Acute rule-out","Under 100","Under 300","Different molecules, different numbers."],
["Chronic rule-out","Under 35","Under 125","For slow symptoms."],
["Kidney disease","Raised","Raised more","Kidney clears NT-proBNP."],
["Sacubitril","Rises","Falls with response","Only BNP is broken down by neprilysin."]]}
],
sp:[
["Newborns","Very high in the first days, falling through the first month. One value rarely decides; repeat and do an echocardiogram if unwell."],
["Children","Limits fall steadily with age. Healthy children's limits do not diagnose heart failure by themselves."],
["Pregnancy","Suggested upper limits: BNP 50, NT-proBNP 200 in the first two trimesters and 150 in the third. Breathlessness with a high value needs an echocardiogram: rheumatic mitral stenosis and cardiomyopathy are missed as 'normal pregnancy'."],
["Older people","Thresholds rise with age; a very low value remains useful."],
["Kidney disease","Expect a higher background. Compare with the patient's own earlier value."]
],
crit:[
["Very high value with breathlessness, low saturation or low pressure","Pulmonary oedema or cardiogenic shock.","Sit up, oxygen, ECG, treat by the acute heart failure chapter, refer."],
["Raised value in a pregnant or recently delivered woman who cannot lie flat","Maternal death from cardiomyopathy or mitral stenosis.","Oxygen, restrict fluids, urgent physician and obstetric care."],
["Raised value in an infant who sweats and tires with feeds","Heart failure or coronary anomaly.","Saturation, ECG, urgent paediatric referral."]
],
pit:[
["Treating a number without the patient","Examine; the value supports, it does not decide."],
["Using the adult limit in a baby","Use the age row."],
["Mixing BNP with NT-proBNP cut-offs","Check which test the report names."],
["Forgetting obesity","A borderline value in a very obese person can hide failure."],
["Withholding fluids or diuretic on the number alone","Decide on congestion and perfusion."],
["Comparing across laboratories","Trend with one method."]
],
cs:[
{who:"Woman, 67 years",story:"Cooks on a wood fire. Cough for years, now breathless for two days with wheeze. No oedema, pulse regular, temperature normal.",rows:[["NT-proBNP","180","pg/mL","below 125","H"],["Haemoglobin","15.1","g/dL","12.0 to 16.0",""],["Creatinine","0.8","mg/dL","0.69 to 1.00",""]],q:"What does the result support?",o:["A lung cause; acute heart failure is unlikely","Acute heart failure; start a diuretic infusion","Heart failure; the value is above 125","Nothing, because she is over 65 years"],w:"In an acute attack the rule-out value is 300, and 180 is below it. The 125 limit belongs to slow symptoms. A diuretic has no target without congestion. Age raises the value, so a low one is still useful.",st:[["Setting","Acute"],["Cut-off","300"],["Next","Treat the airway disease; echocardiogram later if symptoms persist"]]},
{who:"Woman, 29 years",story:"Three weeks after delivery. Cough at night, sleeps sitting up, told it is a chest infection. Pulse 118, temperature normal.",rows:[["NT-proBNP","3,800","pg/mL","below 125","H"],["Haemoglobin","10.8","g/dL","12.0 to 16.0","L"],["White cells","9.4","×10⁹/L","4.2 to 10.3",""]],q:"What should be done now?",o:["Echocardiogram and treat as heart failure","Change the antibiotic and review in a week","Iron tablets, as anaemia explains the value","Reassure, since delivery raises the value"],w:"A woman who cannot lie flat with a very high value has heart failure until disproved; cardiomyopathy after delivery fits. Infection and mild anaemia do not explain this level or orthopnoea. Delivery does not excuse it.",st:[["Value","Over ten times the acute rule-out"],["Story","Orthopnoea, tachycardia, no fever"],["Act","Echocardiogram, referral"]]},
{who:"Boy, 3 months",story:"Feeds slowly, sweats on the forehead, has not gained weight. Breathing 70 a minute, liver 3 cm.",rows:[["NT-proBNP","9,600","pg/mL","below 577","H"],["Haemoglobin","10.9","g/dL","9.4 to 13.0",""]],q:"What is the likely problem?",o:["Heart failure, probably from a heart defect","Healthy infant with a normal high value","Iron deficiency causing fast breathing","A simple viral cough that needs no tests"],w:"At 3 months the upper limit is 577. Sweating with feeds, poor gain and a large liver are signs of heart failure. A newborn's high values have gone by this age. Haemoglobin 10.9 does not cause this.",st:[["Age limit","577"],["Signs","Feeding sweat, growth, liver"],["Act","Saturation, pulses, echocardiogram, refer"]]}
],
bt:{lv:"1000000",t:["The Health Service Standard 2019 lists BNP at the national referral hospital only; NT-proBNP is not named. Ask your laboratory.","Without the test, use history, neck veins, crackles, chest film, ECG and ultrasound of heart and lungs, and refer for echocardiogram."]},
g:{bt:"The searchable text of the Standard Treatment Guidelines 2024 gives no natriuretic peptide cut-off.",sa:"No Indian or South Asian cut-off was opened for this page.",int:"European Society of Cardiology: rule-out in acute cases BNP under 100 and NT-proBNP under 300; in chronic cases under 35 and under 125. Heart Failure Association 2023 algorithm: age thresholds 125, 250, 500 and lower ones in obesity."},
q:[
{q:"Which statement about a low natriuretic peptide is most useful?",o:["It makes heart failure very unlikely","It proves the lungs are the cause","It shows the ejection fraction is normal","It excludes every kind of heart disease"],w:"The strength of the test is ruling out heart failure. It does not name the other cause, measure ejection fraction, or exclude coronary or valve disease."},
{q:"A 45 year old man with BMI 41 has slow breathlessness and NT-proBNP 95. What is right?",o:["Obesity lowers it, so consider an echocardiogram","It is under 125, so heart failure is excluded","The value is high for his age and weight","Repeat as BNP, which obesity cannot affect"],w:"At BMI 40 or more the threshold falls by 40%: 125 × 0.6 = 75, and 95 is above it. BNP is also lower in obesity."},
{q:"A patient starts sacubitril with valsartan. Two weeks later BNP is higher though he is better. Why?",o:["The drug slows the breakdown of BNP","His heart failure is getting worse","The sample was surely haemolysed","The drug raises NT-proBNP instead"],w:"Sacubitril blocks neprilysin, which degrades BNP. NT-proBNP is not a substrate and tends to fall with response."},
{q:"An 80 year old with atrial fibrillation has NT-proBNP 700 and slow ankle swelling. Best reading?",o:["Raised, but age and rhythm add; do an echo","Over 500, which on its own proves heart failure","Normal, so heart failure is ruled out","Useless in any patient over 75 years"],w:"700 is above the 500 threshold for this age but atrial fibrillation also raises it. The echocardiogram decides. It is not below the rule-out value."}
],
src:[
["Natriuretic peptide testing and heart failure diagnosis in primary care (ESC and NICE thresholds)","https://europepmc.org/article/PMC/PMC9799346"],
["Age-adjusted natriuretic peptide thresholds (HFA 2023, obesity adjustment)","https://europepmc.org/article/PMC/PMC12450762"],
["The role of biomarkers across the care continuum in acute heart failure","https://europepmc.org/article/PMC/PMC13488223"],
["Natriuretic peptides in chronic heart failure (atrial fibrillation, obesity, neprilysin)","https://europepmc.org/article/PMC/PMC6396059"],
["Usefulness of BNP levels in pregnancy. 2026 (abstract)","https://europepmc.org/article/MED/41451358"],
["BNP and NT-proBNP in pediatric patients: review. 2024","https://europepmc.org/article/PMC/PMC11354905"],
["Age- and sex-specific upper reference limits for cardiac biomarkers in Chinese children. 2024","https://europepmc.org/article/PMC/PMC11569211"],
["NT-proBNP in constrictive pericarditis and restrictive cardiomyopathy. 2015 (abstract)","https://europepmc.org/article/MED/25820049"],
["Koch A, Singer H. Normal values of B type natriuretic peptide in infants, children, and adolescents. Heart 2003 (abstract)","https://europepmc.org/article/MED/12860862"],
["Cardiac markers in pediatric laboratory medicine (half-lives). 2025","https://europepmc.org/article/PMC/PMC11763470"],
["NT-proBNP to predict immunoglobulin resistance in Kawasaki disease: meta-analysis. 2026 (abstract)","https://europepmc.org/article/MED/43190097"],
["Ministry of Health Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
["Ministry of Health Bhutan. Standard Treatment Guidelines 2024"]
]
},
{
id:"lab-ck",
grp:"Heart and muscle",
t:"CK, CK-MB and myoglobin",
see:"Is muscle breaking down, how badly, and are the kidneys at risk?",
also:["CPK","CK","creatine kinase","creatine phosphokinase","CK-MB","myoglobin","rhabdomyolysis test"],
ch:[["rhabdomyolysis","Muscle breakdown"],["compartment-adult","Compartment syndrome"],["myositis-adult","Inflammatory myositis"],["juvenile-dermatomyositis","Juvenile dermatomyositis"],["duchenne-muscular-dystrophy","Duchenne muscular dystrophy"],["statin-intolerance","Statin intolerance"],["heat-illness","Heat illness"],["snakebite-adult","Snake bite"],["aki-adult","Acute kidney injury in adults"],["aki-child","Acute kidney injury in children"],["subclinical-hypothyroidism","Thyroid underactivity"],["acs-adult","Acute coronary syndrome"]],
rel:["lab-trop","lab-ldh","lab-alt","lab-k","lab-creat","lab-ca","lab-phos","lab-uric","lab-tft"],
lt:[
{n:"Creatine kinase (CK)",u:"U/L",alt:[],v0:6400,r:[
{w:"1 to 11 months",a:[28,365.25],lo:38,hi:346,src:"Beijing children, 2026"},
{w:"1 year",a:[365.25,730.5],lo:49,hi:265,src:"Beijing children, 2026"},
{w:"2 to 11 years",a:[730.5,4383],lo:48,hi:192,src:"Beijing children, 2026"},
{w:"Boys 12 to 17 years",s:"m",a:[4383,6574.5],lo:47,hi:250,src:"Beijing children, 2026"},
{w:"Girls 12 to 17 years",s:"f",a:[4383,6574.5],lo:28,hi:184,src:"Beijing children, 2026"},
{w:"Men",s:"m",a:[6574.5,null],lo:61,hi:311,src:"Bhutanese adults, 2022"},
{w:"Women",s:"f",a:[6574.5,null],lo:46,hi:212,src:"Bhutanese adults, 2022"}],
z:[
{a:[0,28],b:[[5000.0001,"No firm range in the first 4 weeks","Healthy newborns run higher than older babies, and adult limits do not apply.","Judge by tone, feeding and breathing. Repeat after 1 to 2 weeks if raised.","w"],[null,"Very high even for a newborn","Birth asphyxia, muscle disease, infection or a metabolic disorder.","Creatinine, potassium, urine output; senior paediatrician today.","d"]]},
{a:[28,365.25],b:[[38,"Low","Little muscle mass.","Usually no action.","w"],[346.0001,"Normal","","No action.","n"],[1730,"Raised","Injection, fall, fit, viral illness or muscle disease.","Examine tone and strength. Repeat after a week.","w"],[5000,"Over 5 times the limit","Muscle breakdown, dystrophy or myositis.","Creatinine, potassium, urine. If well and it persists, look for muscle disease.","b"],[15000,"High kidney risk if this is breakdown","A large amount of muscle protein in the blood.","Fluids, urine output, potassium and creatinine repeatedly.","b"],[null,"Very high","Severe breakdown or muscular dystrophy.","Treat as muscle breakdown until the history shows otherwise; refer.","d"]]},
{a:[365.25,730.5],b:[[49,"Low","Little muscle mass.","Usually no action.","w"],[265.0001,"Normal","","No action.","n"],[1325,"Raised","Fall, fit, injection, viral illness or muscle disease.","Repeat after a week of rest.","w"],[5000,"Over 5 times the limit","Myositis, muscle breakdown or dystrophy.","Creatinine, potassium, urine today.","b"],[15000,"High kidney risk if this is breakdown","A large amount of muscle protein in the blood.","Fluids, urine output, potassium and creatinine repeatedly.","b"],[null,"Very high","Severe breakdown or muscular dystrophy.","Treat as muscle breakdown until shown otherwise; refer.","d"]]},
{a:[730.5,4383],b:[[48,"Low","Little muscle mass.","Usually no action.","w"],[192.0001,"Normal","","No action.","n"],[960,"Raised","Running, falls, injection, viral illness or muscle disease.","Repeat after a week without hard play.","w"],[5000,"Over 5 times the limit","Viral myositis, muscle breakdown or dystrophy.","Creatinine, potassium, urine. Repeat until normal.","b"],[15000,"High kidney risk if this is breakdown","A large amount of muscle protein in the blood.","Admit, fluids, urine output, potassium and creatinine.","b"],[null,"Very high","Severe breakdown, or muscular dystrophy in a boy.","Admit unless known dystrophy and well; check kidneys.","d"]]},
{a:[4383,6574.5],s:"m",b:[[47,"Low","Little muscle mass.","Usually no action.","w"],[250.0001,"Normal","","No action.","n"],[1250,"Raised","Sport, injection, fit or muscle disease.","Repeat after a week of rest.","w"],[5000,"Over 5 times the limit","Muscle breakdown or muscle disease.","Creatinine, potassium, urine today.","b"],[15000,"High kidney risk","Large muscle breakdown.","Admit, fluids, urine output, potassium, creatinine.","b"],[null,"Very high","Severe breakdown.","Emergency care; refer.","d"]]},
{a:[4383,6574.5],s:"f",b:[[28,"Low","Little muscle mass.","Usually no action.","w"],[184.0001,"Normal","","No action.","n"],[920,"Raised","Sport, injection, fit or muscle disease.","Repeat after a week of rest.","w"],[5000,"Over 5 times the limit","Muscle breakdown or muscle disease.","Creatinine, potassium, urine today.","b"],[15000,"High kidney risk","Large muscle breakdown.","Admit, fluids, urine output, potassium, creatinine.","b"],[null,"Very high","Severe breakdown.","Emergency care; refer.","d"]]},
{a:[6574.5,null],s:"m",b:[[61,"Low","Little muscle mass, inactivity or old age.","Usually no action.","w"],[311.0001,"Normal","","No action.","n"],[1555,"Raised","Exercise, injection, fit, statin, low thyroid or muscle disease.","Ask about these. Repeat after 3 to 7 days of rest.","w"],[5000,"Over 5 times the limit","Muscle breakdown if it came on acutely.","Creatinine, potassium, calcium, urine. Stop statin and other causes.","b"],[15000,"High kidney risk","From about 5,000 the risk of kidney injury climbs.","Fluids, urine output, repeat potassium and creatinine, admit.","b"],[null,"Very high","Severe breakdown with danger to the kidneys and heart rhythm.","ECG, potassium now, early fluids, refer.","d"]]},
{a:[6574.5,null],s:"f",b:[[46,"Low","Little muscle mass, inactivity or old age.","Usually no action.","w"],[212.0001,"Normal","","No action.","n"],[1060,"Raised","Exercise, injection, fit, statin, low thyroid or muscle disease.","Ask about these. Repeat after 3 to 7 days of rest.","w"],[5000,"Over 5 times the limit","Muscle breakdown if it came on acutely.","Creatinine, potassium, calcium, urine. Stop statin and other causes.","b"],[15000,"High kidney risk","From about 5,000 the risk of kidney injury climbs.","Fluids, urine output, repeat potassium and creatinine, admit.","b"],[null,"Very high","Severe breakdown with danger to the kidneys and heart rhythm.","ECG, potassium now, early fluids, refer.","d"]]}
],
note:"CK depends on muscle mass, sex and recent work; many healthy people run above the maker's limit. Children's limits are from China; no Bhutanese child limits or firm newborn limits were found."},
{n:"CK-MB activity as a share of total CK",u:"%",alt:[],v0:30,np:1,r:[],z:[{a:[0,null],b:[[6,"Pattern of skeletal muscle","Skeletal muscle holds little MB.","Look for a muscle cause.","n"],[20.0001,"Fits heart muscle, if total CK is raised","Heart muscle holds more MB.","ECG and troponin.","b"],[25.0001,"Unclear","Between the heart pattern and interference.","Troponin and ECG.","w"],[null,"Think of interference (macro-CK)","An antibody-bound enzyme fools the MB method.","Trust troponin; tell the laboratory.","w"]]}],
note:"Applies to the activity method in adults. Young children have more CK-MB. Use troponin for the heart whenever it is available."}
],
what:["<b>Creatine kinase</b> moves energy in muscle: it rebuilds ATP from creatine phosphate. It has forms from skeletal muscle (almost all MM), heart (more MB) and brain (BB).","A healthy muscle leaks a little. A damaged membrane pours it out. CK starts to rise <b>2 to 12 hours</b> after injury, peaks at <b>24 to 72 hours</b> and then falls by about 40 to 50% a day if injury has stopped. Half-life about 36 hours.","<b>Myoglobin</b> is the oxygen store of muscle. It is small, appears first and is gone within a day (half-life 1 to 3 hours). The kidney filters it; it colours urine tea or cola brown and injures the tubules.","<b>CK-MB</b> was the old heart test. Troponin has replaced it."],
flow:[
["Muscle is crushed, starved, overworked or poisoned","energy runs out and calcium floods the cells."],
["Cell membranes break","CK, myoglobin, potassium, phosphate and AST spill out."],
["Swollen muscle soaks up fluid","blood volume falls and calcium is deposited in dead muscle."],
["Myoglobin reaches a dry, acid tubule","casts block it and oxidants damage it."],
["Kidney injury and high potassium","these are what kill, so act on them, not on the CK number."]
],
key:[
["Compare with the limit for age and sex","Divide the result by the upper limit. Example: man, 4,665 ÷ 311 = 15 times."],
["Over 5 times or over 1,000 with muscle symptoms","This is the usual definition of muscle breakdown (rhabdomyolysis)."],
["Ask what happened 1 to 3 days ago","Crush, long lie, fit, hard work or march, injection, snake bite, alcohol, drugs, fever."],
["Look at the kidneys and salts","Creatinine, potassium, calcium, phosphate, uric acid."],
["Test the urine","Dipstick positive for blood with no red cells under the microscope suggests myoglobin."],
["Repeat","A falling value means the injury has stopped. A second rise means continuing damage or compartment syndrome."],
["If raised for weeks in a well person","Rest for a week and repeat. Over 1.5 times the limit and persisting: check thyroid, drugs, electrolytes, then muscle disease."]
],
hiT:"Raised CK",
loT:"Normal or low CK that can mislead",
hi:[
["Hard or unaccustomed exercise, carrying loads, marching","Muscle fibres tear.","History; falls with rest."],
["Trauma, crush, long lie, electric shock, burns","Direct damage and pressure cutting the blood supply.","Swollen tense limb: check for compartment syndrome.","compartment-adult"],
["Fits and intramuscular injections","Violent contraction or needle damage.","History; modest and settles."],
["Viral myositis in children","Virus inflames calf muscle, often influenza B; also dengue.","Child 5 to 9 years, calf pain, walks on toes after a cold. Usually benign."],
["Snake bite","Venom breaks down muscle.","Bite history, muscle pain, dark urine.","snakebite-adult"],
["Heat stroke, fever with shivering","Heat and energy failure.","Temperature, confusion.","heat-illness"],
["Alcohol, cocaine and other toxins","Toxic to muscle, and long immobility.","History."],
["Drugs: statins, fibrates, colchicine, some antipsychotics, hydroxychloroquine, isotretinoin","Damage to the muscle membrane or its energy supply.","Timing after start or dose rise; interacting medicines.","statin-intolerance"],
["Underactive thyroid","Muscle turnover and clearance slow.","Tired, cold, slow reflexes; TSH.","subclinical-hypothyroidism"],
["Low potassium, sodium or phosphate","The muscle cell cannot keep its membrane charge.","Salts."],
["Inflammatory myositis","Immune attack on muscle.","Weak hips and shoulders over weeks, rash in dermatomyositis.","myositis-adult"],
["Muscular dystrophy","The membrane is fragile from birth.","Boy, late walking, big calves, uses hands to stand. Very high CK.","duchenne-muscular-dystrophy"],
["Malignant hyperthermia and neuroleptic malignant syndrome","Uncontrolled muscle contraction.","Anaesthetic or antipsychotic, rigidity, high fever."],
["Heart attack or myocarditis","Heart CK.","Troponin and ECG.","acs-adult"],
["Macro-CK","CK bound to antibody is cleared slowly.","Well person, unchanging; CK-MB share over 25%."]
],
lo:[
["Sample taken late","CK has already fallen; myoglobin is gone.","Dark urine, creatinine."],
["Sample taken very early","The peak has not come.","Repeat after 6 to 12 hours."],
["Little muscle left","Old age, wasting, late muscular dystrophy.","Normal does not exclude damage."],
["Myoglobin normal","Short half-life.","Use CK to judge muscle injury."]
],
pat:[
{h:"Which muscle problem?",hd:["Situation","CK","Other clue","Reasoning"],rows:[
["After heavy exercise","Up to several times, sometimes very high","Well, normal creatinine","Falls within days."],
["Muscle breakdown with kidney risk","Over 5 times, often many thousands","Dark urine, high potassium, low calcium","Cells have burst."],
["Viral myositis in a child","Often 1,000 to 5,000 or more","Calf pain after a cold","Gone in about a week."],
["Dystrophy","Very high and stays high","Weakness since early childhood","A lifelong leak."],
["Inflammatory myositis","Raised for weeks","Proximal weakness, rash","Continuing immune damage."],
["Low thyroid","Mild to moderate","Slow, cold, high TSH","Improves with thyroxine."]]},
{h:"Statin and muscle symptoms",hd:["CK","Name","Do","Reasoning"],rows:[
["Normal","Muscle symptoms only","Review the need, other causes, interactions","Most statin complaints look like this."],
["Under 4 times","Mild rise","Recheck; weigh benefit against symptoms","Often settles or is unrelated."],
["4 to 10 times","Marked rise","With symptoms: stop if heart risk is low; if heart risk is high, weigh and recheck CK","Heart benefit has to be weighed against muscle harm."],
["Over 10 times","Myopathy","Stop the statin, check kidneys","Uncommon and dangerous."],
["Weakness and high CK after stopping","Immune necrotising myopathy","Refer for antibodies","It does not settle on its own."]]}
],
sp:[
["Newborns","CK is higher after birth. A very high value in a boy that persists needs testing for dystrophy."],
["Children","Viral myositis is the commonest cause of breakdown. A boy with persistent very high CK or unexplained high ALT needs assessment for Duchenne dystrophy."],
["Pregnancy","No trimester limits were found. Ask about fits (eclampsia) and injections."],
["Older people","A fall with a long lie is the classic cause; check CK even without pain."],
["Kidney disease","Watch potassium closely and give fluid with care."]
],
crit:[
["Potassium high or ECG changed","Cardiac arrest.","Treat potassium at once (see the potassium page). Give calcium for ECG change; avoid routine calcium otherwise, as it can rebound high later."],
["Muscle breakdown with low volume","Kidney failure.","<b>Adult:</b> isotonic saline early, aim for urine 200 to 300 mL an hour, less in heart disease or old age. <b>Child:</b> 10 to 20 mL/kg if in shock, then 1.5 to 2 times maintenance with a potassium-free isotonic fluid, urine 2 to 4 mL/kg an hour."],
["No urine, or fluid overload","Acute kidney injury.","Stop forcing fluid; refer for dialysis."],
["Tense painful limb, pain on stretching","Compartment syndrome.","Urgent surgical review; do not wait for loss of pulse."]
],
pit:[
["Sodium bicarbonate or mannitol by habit","Not shown to help; bicarbonate can lower ionised calcium."],
["Calling AST and ALT rise 'hepatitis'","Muscle holds both; early AST is far above ALT. They should fall with CK."],
["One CK only","Repeat daily while it matters."],
["Intramuscular injection before sampling","Ask; it raises CK."],
["Using a normal dipstick to exclude","Myoglobin clears quickly."],
["Giving NSAIDs for the pain","They can harm a stressed kidney."]
],
cs:[
{who:"Man, 24 years",story:"Two days of carrying stones on a road site in the heat. Thighs swollen and painful, urine like black tea. Dipstick: blood 3+, no red cells.",rows:[["CK","48,000","U/L","61 to 311","HH"],["Creatinine","2.4","mg/dL","0.68 to 1.30","H"],["Potassium","5.9","mmol/L","3.4 to 5.3","H"],["Calcium, total","6.4","mg/dL","7.2 to 10.3","L"]],q:"What is most important now?",o:["ECG, potassium treatment and saline with urine watched","Calcium by vein to bring the level back to normal","Blood transfusion for the blood seen on the dipstick","Frusemide and fluid restriction to protect the kidney"],w:"He has muscle breakdown with kidney injury and high potassium. The low calcium is in the dead muscle and returns later, so routine calcium is not given. The dipstick reads myoglobin, not bleeding. He is dry: restriction and early diuretic would harm.",st:[["Times limit","48,000 ÷ 311 = 154"],["Danger","Potassium first"],["Kidney","Early isotonic fluid, refer if little urine"]]},
{who:"Boy, 6 years",story:"Cold and fever last week. Today refuses to walk, stands on his toes, calves tender. Reflexes and power otherwise normal, urine pale.",rows:[["CK","2,400","U/L","48 to 192","H"],["Creatinine","0.4","mg/dL","0.26 to 0.53",""],["Potassium","4.2","mmol/L","3.6 to 5.3",""]],q:"What is the most likely diagnosis?",o:["Viral myositis; fluids, rest and repeat the CK","Guillain-Barré syndrome; refer for immunoglobulin","Duchenne dystrophy; arrange genetic testing now","Septic arthritis of both hips; start antibiotics"],w:"Sudden calf pain after a viral illness in a school-age child with normal reflexes is benign acute childhood myositis. Guillain-Barré weakens and loses reflexes, with little CK rise. Dystrophy is gradual. Septic arthritis does not raise CK like this.",st:[["Times limit","12.5"],["Kidney","Creatinine and urine normal"],["Follow up","Repeat CK until normal; if it stays high, think again"]]},
{who:"Boy, 3 years",story:"ALT found high twice during checks for tummy ache. Walked at 20 months, falls often, climbs up his own legs to stand.",rows:[["CK","18,500","U/L","48 to 192","HH"],["ALT","210","U/L","9 to 25","H"],["Bilirubin, total","0.4","mg/dL","0.14 to 0.75",""]],q:"What explains these results?",o:["A muscle disease, probably Duchenne dystrophy","Chronic viral hepatitis needing a liver biopsy","Muscle breakdown needing forced fluid for days","A statin or other drug harming liver and muscle"],w:"ALT comes from muscle too. Late walking, falls and the Gowers sign with very high CK point to dystrophy. A biopsy of the liver would be wrong. The high CK is lifelong, not an acute breakdown. No drug is given.",st:[["Times limit","96"],["ALT","From muscle"],["Act","Paediatric referral, genetic test, family counselling"]]}
],
bt:{lv:"1111000",t:["The Health Service Standard 2019 says CPK and CK-MB should be offered down to the 20-bed hospitals. Below that, use history, urine dipstick, creatinine referral and potassium.","Refer early if urine is scanty, potassium is high or a limb is tense."]},
g:{bt:"The searchable text of the Standard Treatment Guidelines 2024 gives no CK cut-off for muscle breakdown.",sa:"The India National Essential Diagnostics List names CPK and CK-MB among serum tests.",int:"European Academy of Neurology 2024: investigate a lasting CK above 1.5 times the limit in adults; repeat after at least 3 days, preferably a week, without exercise. European Atherosclerosis Society: CK above 10 times the limit with symptoms is statin myopathy."},
q:[
{q:"A man's CK is 900 two days after a football match. He is well. Best step?",o:["Rest a week and repeat the test","Admit him for forced fluid therapy","Refer for a muscle biopsy now","Start a course of prednisolone"],w:"Exercise commonly raises CK. Fluids, biopsy and steroid are not indicated in a well man with a likely reason."},
{q:"Urine dipstick is strongly positive for blood, microscopy shows no red cells. Which fits?",o:["Myoglobin or free haemoglobin","A kidney stone with bleeding","Infection of the bladder only","Contamination from menstrual loss"],w:"The strip reacts to haem pigment. Stones and menses give red cells; infection shows white cells."},
{q:"Why can calcium be low early in muscle breakdown?",o:["Calcium moves into the damaged muscle","The kidney loses calcium in urine","The parathyroid glands suddenly stop working","CK binds calcium in the blood"],w:"Injured muscle takes up calcium, and it may come back later causing high calcium. That is why it is not replaced without symptoms or need."},
{q:"A patient with chest pain days after an injection has CK raised, CK-MB 3% of total. Best test?",o:["Troponin with an ECG","A second CK-MB today","Myoglobin in the blood","LDH and its fractions"],w:"A low MB share suggests skeletal muscle, but only troponin and ECG test the heart properly. Myoglobin is not specific; LDH is obsolete for this."}
],
src:[
["Dorji T and others. Reference intervals in healthy Bhutanese adults. PLoS One 2022","https://doi.org/10.1371/journal.pone.0273778"],
["Pediatric reference intervals for myocardial enzymes in Beijing. 2026","https://europepmc.org/article/PMC/PMC13818085"],
["EAN 2024 guideline on the diagnostic approach to oligo/asymptomatic hyperCKemia","https://europepmc.org/article/PMC/PMC12860458"],
["Updates on rhabdomyolysis: a clinically oriented narrative review. 2026","https://europepmc.org/article/PMC/PMC13494421"],
["Rhabdomyolysis in children: a state-of-the-art review. 2025","https://europepmc.org/article/PMC/PMC12025397"],
["Critical care considerations in rhabdomyolysis-associated acute kidney injury. 2026","https://europepmc.org/article/PMC/PMC13324666"],
["Recognising atypical presentations of benign acute childhood myositis. 2025","https://europepmc.org/article/PMC/PMC12432339"],
["Clinical features of dengue-associated myositis in children. 2026","https://europepmc.org/article/PMC/PMC13157141"],
["European Atherosclerosis Society consensus on statin-associated muscle symptoms. 2015","https://europepmc.org/article/PMC/PMC4416140"],
["Newborn screening for Duchenne muscular dystrophy. 2026","https://europepmc.org/article/PMC/PMC13818008"],
["Ministry of Health Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
["ICMR. National List of Essential In Vitro Diagnostics, India"]
]
},
{
id:"lab-ldh",
grp:"Heart and muscle",
t:"LDH",
see:"Are cells breaking somewhere, how much, and where should you look?",
also:["lactate dehydrogenase","LD","serum LDH"],
ch:[["haemolytic-anaemia","Haemolytic anaemia"],["vitamin-b12-deficiency","Vitamin B12 deficiency"],["leukaemia-lymphoma","Leukaemia and lymphoma"],["tumour-lysis-syndrome","Tumour lysis syndrome"],["testicular-cancer","Testicular cancer"],["pneumocystis-pneumonia","Pneumocystis pneumonia"],["pleural-effusion-adult","Pleural effusion"],["preeclampsia-preg","Pre-eclampsia"],["rhabdomyolysis","Muscle breakdown"],["acute-liver-failure-adult","Acute liver failure"]],
rel:["lab-haemolysis","lab-alt","lab-ck","lab-retic","lab-smear","lab-b12","lab-uric","lab-trop"],
lt:[
{n:"LDH",u:"U/L",alt:[],v0:780,r:[
{w:"0 to 14 days",a:[0,15],lo:null,hi:1128,src:"Gloucestershire Hospitals NHS"},
{w:"15 days to 11 months",a:[15,365],lo:null,hi:424,src:"Gloucestershire Hospitals NHS"},
{w:"1 to 9 years",a:[365,3652],lo:null,hi:305,src:"Gloucestershire Hospitals NHS"},
{w:"10 to 14 years",a:[3652,5479],lo:null,hi:260,src:"Gloucestershire Hospitals NHS"},
{w:"15 years and older",a:[5479,null],lo:null,hi:250,src:"Gloucestershire Hospitals NHS"}],
z:[
{a:[4383,null],s:"f",p:1,b:[[250,"Within the usual limit","","No action.","n"],[600,"Raised in pregnancy","Haemolysis, liver strain, muscle or a haemolysed sample.","Platelets, AST, smear and blood pressure.","b"],[null,"In the HELLP range","Above 600 with low platelets and high AST defines HELLP syndrome.","Blood pressure, platelets and AST now; obstetric emergency team.","d"]]},
{a:[4383,null],s:"f",p:2,b:[[250,"Within the usual limit","","No action.","n"],[600,"Raised in pregnancy","Haemolysis, liver strain, muscle or a haemolysed sample.","Platelets, AST, smear and blood pressure.","b"],[null,"In the HELLP range","Above 600 with low platelets and high AST defines HELLP syndrome.","Blood pressure, platelets and AST now; obstetric emergency team.","d"]]},
{a:[4383,null],s:"f",p:3,b:[[250,"Within the usual limit","","No action.","n"],[600,"Raised in pregnancy","Haemolysis, liver strain, muscle or a haemolysed sample.","Platelets, AST, smear and blood pressure.","b"],[null,"In the HELLP range","Above 600 with low platelets and high AST defines HELLP syndrome.","Blood pressure, platelets and AST now; obstetric emergency team.","d"]]},
{a:[0,15],b:[[1128,"Normal for a newborn","Birth and a high cell turnover release LDH.","No action.","n"],[2256,"High","Haemolysis, lack of oxygen, sepsis, or a squeezed heel sample.","Repeat from a vein. Bilirubin, blood group, smear.","w"],[null,"Very high: twice the limit or more","Severe lack of oxygen, sepsis, viral infection, haemolysis or a metabolic disorder.","Examine now. Repeat from a vein, glucose, bilirubin, blood count, ALT; senior paediatrician today.","b"]]},
{a:[15,365],b:[[424,"Normal","","No action.","n"],[848,"Raised","Spleen haemolysis, liver or muscle disease, or a haemolysed sample.","ALT, CK, reticulocytes, smear.","w"],[null,"Very high","Red cells burst in the vessels, or B12 deficiency, or leukaemia.","Smear today.","b"]]},
{a:[365,3652],b:[[305,"Normal","","No action.","n"],[610,"Raised","Spleen haemolysis, liver or muscle disease, or a haemolysed sample.","ALT, CK, reticulocytes, smear.","w"],[1220,"Clearly raised","Strong haemolysis, lymphoma, leukaemia, liver damage.","Smear, reticulocytes, direct antiglobulin test today.","b"],[null,"Very high: 4 times the limit or more","Typical when red cells burst inside the vessels, and in B12 deficiency.","Urine for blood, smear, platelets, creatinine now.","d"]]},
{a:[3652,5479],b:[[260,"Normal","","No action.","n"],[520,"Raised","Spleen haemolysis, liver or muscle disease, or a haemolysed sample.","ALT, CK, reticulocytes, smear.","w"],[1040,"Clearly raised","Strong haemolysis, lymphoma, leukaemia, liver damage.","Smear, reticulocytes, direct antiglobulin test today.","b"],[null,"Very high: 4 times the limit or more","Typical when red cells burst inside the vessels, and in B12 deficiency.","Urine for blood, smear, platelets, creatinine now.","d"]]},
{a:[5479,null],b:[[250,"Normal","","No action.","n"],[500,"Raised","Spleen haemolysis, liver, muscle or lung disease, or a haemolysed sample.","ALT, CK, reticulocytes, smear.","w"],[1000,"Clearly raised","Strong haemolysis, lymphoma, liver damage.","Smear, reticulocytes, platelets, direct antiglobulin test today.","b"],[null,"Very high: 4 times the limit or more","Typical when red cells burst inside the vessels, and in B12 deficiency.","Urine for blood, smear, platelets, creatinine now.","d"]]}
],
note:"Methods differ a lot. A study of healthy Bhutanese adults found 304 to 630 U/L with an older method, so compare with the limit printed on your report and think in multiples of that limit. No range for each trimester was found."},
{n:"Pleural fluid LDH ÷ serum LDH",u:"ratio",alt:[],v0:0.9,np:1,r:[],z:[{a:[0,null],b:[[0.6001,"Does not show an exudate by itself","Little leak or cell death in the pleural space.","Check the protein ratio and the fluid LDH against the serum limit.","n"],[null,"Exudate","Inflamed or cancerous pleura.","Cells, ADA, cytology, Gram and acid-fast stains.","b"]]}],note:"Light's criteria: exudate if fluid protein ÷ serum protein is over 0.5, LDH ratio over 0.6, or fluid LDH above two thirds of the serum upper limit. Any one is enough."},
{n:"ALT ÷ LDH (both as raw U/L) when ALT is very high",u:"ratio",alt:[],v0:0.8,np:1,r:[],z:[{a:[0,null],b:[[1.5,"Favours liver starved of blood","Low flow releases LDH heavily.","Look for shock, heart failure, low oxygen.","b"],[null,"Favours another liver injury","Virus or drug releases ALT far more than LDH.","Hepatitis tests, drug and herb history, paracetamol.","b"]]}],note:"A pointer used in adults with ALT in the thousands, not a proof."}
],
what:["<b>LDH</b> turns pyruvate into lactate and back. It sits in the cytoplasm of almost every cell: heart, red cells, liver, muscle, lung, kidney, white cells and tumours.","A raised value means that cells have broken or are turning over fast. It does not say which cells. That is its weakness and, with the right companions, its use.","It is released by the sample itself if red cells break in the tube. It rises 10 to 12 hours after injury, peaks at 1 to 3 days and can stay up for 8 to 14 days."],
flow:[
["A cell is injured or dies","its cytoplasm empties."],
["LDH enters the blood","the more tissue, the higher the value."],
["Companions name the source","red cells: indirect bilirubin and reticulocytes; muscle: CK; liver: ALT."],
["The level follows the disease","falls with effective treatment, rises with relapse."]
],
key:[
["Reject a pink sample","Haemolysis raises LDH falsely; repeat."],
["State the multiple of the limit","Result ÷ upper limit. Example: 1,480 ÷ 250 = 5.9 times."],
["Run the companions","CBC with smear, reticulocytes, bilirubin split, ALT, AST, CK, creatinine."],
["Red cell pattern","High LDH with indirect bilirubin, reticulocytes and low haptoglobin means haemolysis. 4 to 5 times or more suggests destruction inside the vessels."],
["Few reticulocytes with very high LDH","Think of B12 or folate deficiency or marrow disease: cells die inside the marrow."],
["No obvious source","Look for lymphoma, leukaemia, other cancer, tissue without blood supply (kidney, gut, limb)."],
["Follow the trend","One method, serial values."]
],
hiT:"Raised LDH",
loT:"Low LDH",
hi:[
["Haemolysed sample or slow separation","Red cells are full of LDH.","Pink serum, high potassium; repeat."],
["Haemolysis: malaria, G6PD deficiency, autoimmune, transfusion reaction, thalassaemia","Red cells break.","Anaemia, indirect bilirubin, reticulocytes, smear.","haemolytic-anaemia"],
["B12 or folate deficiency","Large red cell precursors die in the marrow.","Large cells, low platelets, low reticulocytes; can mimic clotting emergencies.","vitamin-b12-deficiency"],
["HELLP syndrome (haemolysis, raised liver enzymes, low platelets) and severe pre-eclampsia","Red cells are cut and the liver injured.","Pregnancy after 20 weeks or just delivered; platelets low, AST high.","preeclampsia-preg"],
["Clots in small vessels (thrombotic microangiopathy, TMA): thrombotic thrombocytopenic purpura (TTP), haemolytic uraemic syndrome (HUS); also disseminated intravascular coagulation (DIC)","Cells are sheared in clotted small vessels.","Fragments on smear, low platelets; kidney or brain signs."],
["Liver injury, above all from low blood flow","Liver cells empty.","ALT very high; see ALT to LDH ratio.","acute-liver-failure-adult"],
["Muscle injury","Muscle holds much LDH.","CK high.","rhabdomyolysis"],
["Lymphoma and leukaemia","Fast turnover.","Nodes, spleen, fever, weight loss; smear. Level above the limit counts against outlook in lymphoma scoring.","leukaemia-lymphoma"],
["Tumour lysis","Dying cancer cells after treatment or spontaneously.","Uric acid, potassium, phosphate up, calcium down.","tumour-lysis-syndrome"],
["Germ cell tumour of testis or ovary","Tumour bulk.","Lump; AFP and hCG with LDH.","testicular-cancer"],
["Pneumocystis pneumonia","Injured lung.","HIV or immune suppression, breathless on effort, low saturation. Sensitive but not specific.","pneumocystis-pneumonia"],
["Infarction of heart, lung, kidney, gut","Dead tissue.","Pain at the site, CT or troponin."],
["Severe infection, shock, lack of oxygen at birth","Widespread cell injury.","The clinical picture; lactate."]
],
lo:[
["Usually of no meaning","Little normal variation downwards.","No action."],
["Inherited LDH subunit lack (rare)","An enzyme form is missing.","Exercise cramps with unexpectedly low LDH."]
],
pat:[
{h:"High LDH: which tissue?",hd:["Pattern","Smear and count","Other tests","Think of","Reasoning"],rows:[
["LDH, indirect bilirubin, reticulocytes up","Spherocytes, bite cells or parasites","Coombs, G6PD, malaria test","Haemolysis","Marrow replaces losses."],
["LDH very high, reticulocytes low","Oval large cells, pale counts","B12, folate","Megaloblastic anaemia","Cells die before release."],
["LDH up, platelets low, fragments","Schistocytes","Creatinine, coagulation","TMA, DIC, HELLP","Shearing in small vessels."],
["LDH up with CK","Normal","Urine blood without cells","Muscle","CK is specific for muscle."],
["LDH up with ALT in thousands","Normal","ALT ÷ LDH under 1.5","Low-flow liver","Shock releases much LDH."],
["LDH up, lymph nodes","May show blasts","Biopsy, imaging","Lymphoma, leukaemia","Turnover."]]},
{h:"LDH in body fluids",hd:["Fluid","Use","Reasoning"],rows:[
["Pleural","Light's criteria: exudate or not","Inflamed pleura leaks and cells die."],
["Ascites and CSF","Raised in infection and cancer, not specific","Cells die in the fluid."]]}
],
sp:[
["Newborns","Up to 1,128 U/L is normal in the first 2 weeks; heel pricks add haemolysis."],
["Children","Higher than adults. A very high value with pallor, bruises or bone pain needs a smear the same day for leukaemia."],
["Pregnancy","Over 600 U/L with AST 70 or more and platelets under 100 is HELLP. LDH rises with labour-related haemolysis too, so recheck."],
["Older people","Unexplained lasting rise needs a search for cancer or B12 deficiency."],
["Kidney disease","Kidney infarction raises LDH strikingly with flank pain."]
],
crit:[
["LDH high with low platelets and fragments","TTP, HUS, DIC or HELLP can kill within days.","Smear, coagulation, creatinine; urgent referral. In HELLP also control blood pressure, give magnesium by the pre-eclampsia chapter and refer for delivery. Do not give platelets in suspected TTP without specialist advice."],
["LDH very high with anaemia and dark urine","Fast haemolysis and kidney injury.","Malaria test, G6PD history, stop the drug, fluids, transfuse for symptoms, refer."],
["LDH high with high uric acid and potassium in a new leukaemia","Tumour lysis: arrhythmia and kidney failure.","Hydrate, monitor potassium, call a specialist before treatment."]
],
pit:[
["Using LDH to find a heart attack","Obsolete; use troponin."],
["Comparing with a range from a different method","Older Bhutanese values use another method."],
["Accepting a haemolysed result","Repeat."],
["Ruling out cancer with a normal value","Many cancers have normal LDH."],
["Calling it haemolysis without reticulocytes and bilirubin","LDH has many sources."]
],
cs:[
{who:"Woman, 44 years",story:"Vegan. Tired for months, sore tongue, pins and needles in the feet. Pale and faintly yellow.",rows:[["Haemoglobin","6.8","g/dL","12.0 to 16.0","L"],["MCV","118","fL","76 to 96","H"],["Platelets","96","×10⁹/L","151 to 399","L"],["Reticulocytes","0.8","%","0.5 to 2",""],["LDH","2,900","U/L","below 250","H"]],q:"What explains the LDH?",o:["B12 deficiency: red cell precursors dying in marrow","Autoimmune haemolysis breaking cells in the spleen","A heart attack that has passed without any pain","A haemolysed sample from a difficult venepuncture"],w:"Very large cells, low platelets and few reticulocytes with a vegan diet and neuropathy fit B12 deficiency. Autoimmune haemolysis usually raises reticulocytes. A heart attack does not give big cells. A haemolysed tube does not explain the blood count.",st:[["Times limit","11.6"],["Marrow","Reticulocytes not raised"],["Act","B12 level and treatment; watch potassium at the start"]]},
{who:"Woman, 27 years, 34 weeks pregnant",story:"Pain under the right ribs and headache. BP 162/104.",rows:[["LDH","940","U/L","below 250","H"],["AST","182","U/L","12 to 48","H"],["Platelets","72","×10⁹/L","151 to 399","L"],["Haemoglobin","10.6","g/dL","11.0 or more","L"]],q:"What must be done?",o:["Treat as HELLP: obstetric emergency and delivery plan","Treat as gallstones: antacid and review next week","Treat as normal late pregnancy: repeat in a month","Treat as viral hepatitis: rest and fluids at home"],w:"LDH over 600, AST over 70 and platelets under 100 define HELLP; the high pressure fits, though 10 to 20% of cases have no hypertension or proteinuria. Gallstones would not lower platelets or give this pressure. Pregnancy alone never does this. Hepatitis does not explain the pressure.",st:[["LDH","Over 600"],["AST","Over 70"],["Platelets","Under 100"],["Act","Control pressure, magnesium by the chapter, refer"]]},
{who:"Boy, 5 years",story:"Two weeks of bone pain, pallor and bruises on the shins and back.",rows:[["LDH","1,650","U/L","below 305","H"],["Haemoglobin","7.1","g/dL","11.5 to 14.7","L"],["Platelets","24","×10⁹/L","210 to 490","L"],["White cells","38","×10⁹/L","6 to 17","H"],["Uric acid","9.2","mg/dL","2.0 to 5.0","H"]],q:"What should happen next?",o:["Smear today and urgent transfer to a child cancer unit","Iron syrup for the anaemia and recheck in one month","Antibiotics for infection and repeat counts in a week","Vitamin D for bone pain and review in three months"],w:"Bone pain, bruises, low platelets and high white cells with high LDH point to leukaemia. Iron, antibiotics or vitamin D delay it while tumour lysis can start.",st:[["Times limit","5.4"],["Count","Two lines low, white cells high"],["Act","Smear, fluids, uric acid and potassium, transfer"]]}
],
bt:{lv:"1111000",t:["The Health Service Standard 2019 lists LDH down to the 20-bed hospitals.","If LDH cannot be done, smear, reticulocytes, bilirubin and CK still sort most cases."]},
g:{bt:"The searchable text of the Standard Treatment Guidelines 2024 gives no LDH cut-off.",sa:"The India National Essential Diagnostics List names LDH among serum tests.",int:"Tennessee criteria for HELLP: LDH over 600 U/L, AST 70 or more, platelets under 100. Light's criteria for pleural fluid as above."},
q:[
{q:"Why is LDH alone a poor guide to the diseased organ?",o:["Almost every tissue contains the enzyme","It is released mainly by liver cells","It is cleared too fast to be measured","It rises only in healthy exercising people"],w:"LDH is in heart, red cells, liver, muscle, lung and tumours. Companions such as CK, ALT and reticulocytes are needed."},
{q:"LDH and potassium are high in a well man; the serum is pink. Next?",o:["Take a new sample carefully","Start insulin for potassium","Order a bone marrow test","Treat for haemolytic anaemia"],w:"A haemolysed tube gives both. Act on a repeat, unless the ECG is abnormal. Marrow tests and anaemia treatment have no basis."},
{q:"Which finding best shows that a high LDH comes from haemolysis?",o:["Raised reticulocytes and indirect bilirubin","Raised CK together with aching muscles","Raised ALT, several times above the LDH","Raised uric acid together with high calcium"],w:"Red cell loss gives bilirubin and a marrow response. CK points to muscle, high ALT to liver, uric acid to turnover."},
{q:"A man found very ill has ALT 3,000 U/L and LDH 4,000 U/L. What does the ratio suggest?",o:["Liver injury from low blood flow","Acute viral hepatitis alone","A gallstone blocking the bile duct","Alcohol-related liver disease"],w:"3,000 ÷ 4,000 = 0.75, under 1.5, favouring low flow. Viral hepatitis usually gives ALT far above LDH; stones raise ALP and bilirubin; alcohol rarely pushes ALT this high."}
],
src:[
["Gloucestershire Hospitals NHS. Lactate dehydrogenase","https://gloshospitals.nhs.uk/our-services/services-we-offer/pathology/tests-and-investigations/lactate-dehydrogenase-ldh"],
["Dorji T and others. Reference intervals in healthy Bhutanese adults. PLoS One 2022","https://doi.org/10.1371/journal.pone.0273778"],
["Barcellini and Fattizzo. Clinical applications of hemolytic markers. Dis Markers 2015","https://doi.org/10.1155/2015/635670"],
["Haram K and others. The HELLP syndrome. BMC Pregnancy Childbirth 2009","https://doi.org/10.1186/1471-2393-9-8"],
["Effectiveness of pleural cholesterol compared with Light's criteria","https://europepmc.org/article/PMC/PMC13413300"],
["Heart-liver interactions: hypoxic hepatitis. Diagnostics 2026","https://doi.org/10.3390/diagnostics16193126"],
["Vitamin B12 deficiency in TTP-like cases. 2024","https://europepmc.org/article/PMC/PMC11451856"],
["Advances in pathogen detection of Pneumocystis jirovecii pneumonia. 2025","https://europepmc.org/article/PMC/PMC12720040"],
["IMPI and NCCN-IPI in diffuse large B-cell lymphoma (scoring of LDH). 2026","https://europepmc.org/article/PMC/PMC13863824"],
["Testicular cancer: diagnosis, treatment and biomarker advances","https://europepmc.org/article/PMC/PMC12795979"],
["Cardiac markers in pediatric laboratory medicine (time course). 2025","https://europepmc.org/article/PMC/PMC11763470"],
["Ministry of Health Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
["ICMR. National List of Essential In Vitro Diagnostics, India"]
]
},
{
id:"lab-lactate",
grp:"Heart and muscle",
t:"Lactate",
see:"Are the tissues short of oxygen or is something stopping the body from clearing lactate?",
also:["lactic acid","blood lactate","plasma lactate","serum lactate","lactic acidosis"],
ch:[["sepsis-adult","Sepsis in adults"],["sepsis-child","Sepsis in children"],["shock-adult","Shock in adults"],["shock-child","Shock in children"],["malaria-adult","Malaria in adults"],["malaria-child","Malaria in children"],["metformin-lactic-acidosis","Metformin lactic acidosis"],["thiamine-adult","Thiamine deficiency"],["mesenteric-ischaemia","Mesenteric ischaemia"],["carbon-monoxide","Carbon monoxide poisoning"],["cyanide-poisoning","Cyanide poisoning"],["inborn-errors-metabolism","Inborn errors of metabolism"]],
rel:["lab-ck","lab-ketone","lab-glucose","lab-na","lab-cl","lab-creat","lab-csf","lab-pct"],
lt:[
{n:"Lactate (blood or plasma)",u:"mmol/L",alt:[["mg/dL",9.008]],v0:5.4,r:[
{w:"Birth to 2 months, capillary",a:[0,91],lo:null,hi:3.5,src:"Review of lactate in children, 2025"},
{w:"3 to 23 months, capillary",a:[91,730.5],lo:null,hi:3.3,src:"Review of lactate in children, 2025"},
{w:"2 to 17 years, venous",a:[730.5,6574.5],lo:null,hi:2.2,src:"Review of lactate in children, 2025"},
{w:"Adults",a:[6574.5,null],lo:null,hi:2,src:"Threshold used in sepsis and TB guidance"}],
z:[
{a:[0,91],b:[[3.5001,"Normal for a young baby","","No action.","n"],[5,"Raised","Crying, a squeezed heel, cold limbs or early illness.","Repeat from a free-flowing sample and examine.","w"],[null,"High","Shock, lack of oxygen, sepsis, heart defect or a metabolic disorder.","Glucose, saturation, pulses; treat and refer. Think of inborn errors if no cause.","d"]]},
{a:[91,730.5],b:[[3.3001,"Normal","","No action.","n"],[5,"Raised","Struggling, tourniquet, fever, fit or early illness.","Repeat and examine for shock.","w"],[null,"High","Shock, severe sepsis, severe malaria, lack of oxygen or metabolic disease.","Resuscitate, glucose, cause; refer.","d"]]},
{a:[730.5,6574.5],b:[[2.2001,"Normal","","No action.","n"],[4,"Raised","Struggling, salbutamol, fit, dehydration or early shock.","Assess perfusion; repeat after treatment.","w"],[5,"High","Tissue oxygen supply or clearance is failing.","Treat now and repeat within hours.","b"],[null,"Very high","With acidosis this is lactic acidosis; in malaria it marks severe disease.","Emergency treatment of the cause; transfer.","d"]]},
{a:[6574.5,null],b:[[2.0001,"Normal","A normal value does not exclude serious illness.","Judge the patient; repeat if unwell.","n"],[4,"Raised","Early shock, liver disease, drugs, fit or a poor sample.","Look for the cause and repeat after treatment.","w"],[5,"High","Lactic acidosis likely if pH is low; high risk of death.","Treat shock and the cause now.","b"],[null,"Very high","Severe shock, dead bowel or limb, metformin, poison or severe malaria.","Emergency care, cause and repeat; refer to intensive care.","d"]]}],
note:"Venous values run slightly higher than arterial (about 0.2 mmol/L in a study of children in shock). A venous result of 2 or less can stand for arterial in sepsis; a raised one should be confirmed if it would change care. To change mmol/L to mg/dL multiply by 9."}
],
what:["When cells have too little oxygen, or work faster than oxygen can be used, glucose is turned into <b>lactate</b>. The liver (50 to 70%) and the kidneys (about 30%) turn it back into glucose or burn it.","A high level means too much is made, too little is cleared, or both. <b>Type A</b> comes from poor oxygen delivery; <b>type B</b> from drugs, liver failure, vitamin lack, cancer or inherited faults with normal circulation.","<b>Hyperlactataemia</b> is a raised level (usually 2 to 4 mmol/L) without acidosis. <b>Lactic acidosis</b> is a high level (typically over 5) with low pH or bicarbonate.","The ordinary test measures L-lactate only. D-lactate from gut bacteria in short bowel disease is missed."],
flow:[
["Oxygen supply falls or demand soars","shock, low oxygen, fit."],
["Pyruvate cannot enter the mitochondria","it becomes lactate so that energy can still be made."],
["Liver clears less when starved of blood","the level climbs further."],
["Acid builds up","the heart and vessels respond less to treatment."],
["Treatment restores flow","the level falls; a level that stays high warns of failure or a missed cause."]
],
key:[
["Check the sample first","No fist pumping, avoid a tourniquet if possible, run at once or chill; a delayed sample rises falsely."],
["Look for shock","Cold limbs, capillary refill, pulse, blood pressure, urine, confusion."],
["Compare pH, bicarbonate and anion gap","Anion gap = sodium − (chloride + bicarbonate). Example: 138 − (98 + 6) = 34."],
["If no shock, think type B","Metformin, salbutamol or adrenaline, linezolid, HIV medicines, liver failure, thiamine lack, lymphoma, poisons."],
["Treat the cause, not the number","Bicarbonate does not fix the cause."],
["Repeat after 2 to 4 hours","A falling value supports your treatment; also watch capillary refill."],
["Septic shock in adults","Needing a vasopressor for mean pressure 65 and lactate over 2 after fluids. Deaths over 40% in that group."]
],
hiT:"Raised lactate",
loT:"Normal lactate that can mislead",
hi:[
["Sample problem: tight tourniquet, fist pumping, struggling child, slow transport","Muscle or blood cells keep making lactate.","Patient well; repeat correctly."],
["Sepsis and septic shock","Poor flow, stress hormones and slow clearance.","Fever, fast pulse, low pressure.","sepsis-adult"],
["Bleeding, dehydration, heart failure shock","Too little blood reaching tissue.","Cold, fast pulse.","shock-adult"],
["Severe falciparum malaria","Blocked small vessels and anaemia.","Fever, travel south; 5 or more marks severe disease.","malaria-adult"],
["Low oxygen or severe anaemia, carbon monoxide","Oxygen cannot be delivered.","Saturation, haemoglobin; pulse oximeter misreads carbon monoxide.","carbon-monoxide"],
["Dead bowel or limb, compartment syndrome","Local tissue dies.","Pain far more than the findings, atrial fibrillation.","mesenteric-ischaemia"],
["Fits and hard exercise","Muscle work.","Falls after the muscle work stops; repeat."],
["Salbutamol and adrenaline","Drive sugar use into lactate.","Asthma or anaphylaxis treatment; improving patient."],
["Liver failure","Less clearance.","Jaundice, high INR."],
["Thiamine deficiency: alcohol, poor food, pregnancy vomiting, rice-only diet","The enzyme that uses pyruvate needs thiamine.","Heart failure or confusion; give thiamine.","thiamine-adult"],
["Metformin with kidney failure, linezolid, HIV nucleoside drugs, propofol","Mitochondria or clearance are blocked.","Drug history; kidney function.","metformin-lactic-acidosis"],
["Cyanide, methanol and other poisons","Cells cannot use oxygen.","Fire smoke, sudden collapse.","cyanide-poisoning"],
["Lymphoma and leukaemia","Tumour cells burn glucose to lactate.","Nodes, blasts, weight loss."],
["Inherited metabolic disease","A block in energy pathways.","Sick baby, low sugar, no infection.","inborn-errors-metabolism"]
],
lo:[
["Early or compensated shock","The liver keeps up.","Watch pulse, refill and urine."],
["Local dead bowel early on","A small area may not raise it.","Keep looking if pain is severe."],
["D-lactic acidosis","The assay does not see D-lactate.","Confusion after meals with short bowel."],
["Low or very low values","No clinical meaning.","No action."]
],
pat:[
{h:"High lactate: which kind?",hd:["Picture","pH","Other clue","Think of","Reasoning"],rows:[
["Cold, low pressure","Low","Little urine","Shock","Supply failure."],
["Warm, fever, low pressure","Low or normal","Infection focus","Sepsis","Supply and clearance."],
["Well, improving asthma","Normal or mildly low","Recent salbutamol","Drug effect","Adrenergic drive."],
["Kidney failure on metformin","Very low","Large anion gap","Metformin","Clearance lost."],
["Alcohol, poor food","Low","Fast heart, oedema","Thiamine lack","Enzyme stalls."],
["Well after a fit","Low, recovers","Falls fast","Muscle work","Clears within hours."]]},
{h:"Thresholds in named guidance",hd:["Setting","Value","Source"],rows:[
["Septic shock (with vasopressor need)","Over 2 mmol/L","Sepsis-3"],
["Severe malaria, venous","5 mmol/L or more","WHO"],
["Linezolid for drug-resistant TB","Over 2 raised; over 4 acidosis","Bhutan TB guideline 2025"]]}
],
sp:[
["Newborns","Higher limits; birth stress raises it. A persisting high level with low sugar or poor feeding needs a metabolic search."],
["Children","Crying, holding down and tourniquet raise it. In sick children measure it at first assessment."],
["Pregnancy","Pre-eclampsia, bleeding, sepsis and thiamine lack from vomiting are causes. No pregnancy range was found."],
["Older people","Sepsis may have little fever; a raised value is a warning. Check metformin and kidneys."],
["Living at altitude","No altitude limits were found. Low oxygen saturation adds to any other cause."],
["Kidney disease","Metformin accumulates; dialysis removes both."]
],
crit:[
["Lactate 4 or more with low pressure or poor perfusion","Shock and death.","Airway, oxygen if low, IV access, fluid by the shock or sepsis chapter for age with reassessment, antibiotics early, refer."],
["Very high lactate, pH low, on metformin","Arrest and arrhythmia.","Stop metformin, treat shock, refer for dialysis."],
["High lactate with severe abdominal pain and soft belly","Dead bowel.","Urgent surgical review and CT."],
["Sudden collapse with very high lactate after smoke","Cyanide.","100% oxygen; antidote by the cyanide chapter."],
["High lactate with fever and possible malaria","Severe malaria.","Blood film or rapid test and artesunate by the malaria chapter."]
],
pit:[
["Trusting a delayed or squeezed sample","Repeat correctly."],
["Treating every high value with litres of fluid","Lactate from salbutamol, liver failure or drugs does not need it; fluid can harm."],
["Waiting for lactate before treating shock","Examine and treat first."],
["Calling a normal value reassuring","Trend and examination matter."],
["Giving glucose to an alcohol user without thiamine","Give thiamine as well."]
],
cs:[
{who:"Woman, 68 years",story:"Diabetes on metformin. Three days of vomiting and loose stool. Drowsy, deep fast breathing, BP 92/54.",rows:[["Lactate","14.0","mmol/L","below 2.0","HH"],["pH","7.05","","7.35–7.45","L"],["Bicarbonate","6","mmol/L","22 to 30","L"],["Sodium","138","mmol/L","137 to 147",""],["Chloride","98","mmol/L","102 to 111","L"],["Creatinine","5.1","mg/dL","0.69 to 1.00","H"],["Glucose","150","mg/dL","",""]],q:"What is the best interpretation and action?",o:["Metformin lactic acidosis: stop it and refer for dialysis","Diabetic ketoacidosis: start insulin and saline by vein","Simple dehydration: oral fluids and review tomorrow","Old kidney disease: restrict fluid and add bicarbonate"],w:"Kidney failure with metformin and a gap of 34 gives severe lactic acidosis. Glucose is near normal and there is no ketone clue. Oral fluid cannot treat shock. Bicarbonate alone and fluid restriction leave the cause.",st:[["Anion gap","138 − (98 + 6) = 34"],["Cause","Lactate 14 with kidney failure"],["Act","Stop metformin, support, dialysis"]]},
{who:"Man, 50 years",story:"Fever and cough for four days, now confused. Pulse 126, BP 84/50, cold hands.",rows:[["Lactate, arrival","5.8","mmol/L","below 2.0","HH"],["Lactate, 3 hours","5.4","mmol/L","below 2.0","HH"],["White cells","19","×10⁹/L","3.6 to 9.6","H"],["Creatinine","1.8","mg/dL","0.68 to 1.30","H"]],q:"What does the second value tell you?",o:["Perfusion is still failing: reassess and escalate care","Treatment has worked: he can move to the general ward","The antibiotic is proven wrong: stop it and wait","The sample is faulty: ignore lactate from now on"],w:"The fall is small and still far above 2 with low pressure. It is not success. A lactate trend does not prove the antibiotic wrong; review the source and coverage without stopping. Nothing suggests a faulty sample.",st:[["Change","5.8 to 5.4: 7% fall"],["State","Shock, most likely septic"],["Act","Fluid response check, vasopressor, source, transfer"]]},
{who:"Girl, 4 years",story:"Seen for two days of loose stool. Playing, refill 1 second. Blood taken with a tight tourniquet while she fought for several minutes.",rows:[["Lactate","4.6","mmol/L","below 2.2","H"],["Glucose","88","mg/dL","",""],["Bicarbonate","22","mmol/L","19 to 28",""]],q:"What should be done with the result?",o:["Repeat from a calm, free-flowing sample","Start a fluid bolus for hidden shock","Screen for an inherited metabolic fault","Begin antibiotics for probable sepsis"],w:"She is well perfused with normal bicarbonate, and struggling with a tourniquet raises lactate. A bolus, metabolic screen or antibiotics on this value alone would treat the sampling.",st:[["Sample","Poor technique"],["Child","Well, normal bicarbonate"],["Act","Repeat; continue rehydration"]]}
],
bt:{lv:"1100000",t:["The Health Service Standard 2019 lists lactate at the national and regional referral hospitals.","Elsewhere use capillary refill, pulse, pressure, urine and mental state; treat shock and refer without waiting.","Use a fluoride oxalate (grey) tube if the sample cannot be run at once, keep it cold and send quickly."]},
g:{bt:"National TB guideline 2025: during linezolid treatment, lactate over 2.0 mmol/L is raised and confirmed lactic acidosis is over 4.0. Standard Treatment Guidelines 2024 give no lactate cut-off in the searched text.",sa:"No Indian or South Asian cut-off was opened for this page.",int:"Sepsis-3: septic shock needs a vasopressor to keep mean pressure 65 and lactate over 2. Surviving Sepsis Campaign for children 2026: measure lactate at initial assessment. WHO malaria guidance: venous plasma lactate 5 mmol/L or more is severe."},
q:[
{q:"Which sampling practice falsely raises lactate?",o:["Fist clenching with a long tourniquet","Running the sample within minutes","Keeping the blood cold while in transit","Using a fluoride oxalate tube"],w:"Working muscle and stasis make lactate. Quick running, cold and fluoride limit glycolysis."},
{q:"An adult with asthma improves after much salbutamol, lactate 4.2, BP normal. Reading?",o:["Drug effect; watch and repeat","Septic shock; give vasopressors","Dead bowel; call the surgeon","Liver failure; check for coma"],w:"Salbutamol raises lactate in an otherwise improving patient. There is no shock, abdominal sign or liver disease."},
{q:"Which lactate is not detected by the usual hospital assay?",o:["D-lactate from gut bacteria","L-lactate from shocked muscle","L-lactate from metformin use","L-lactate after a long seizure"],w:"Standard enzymes react with the L form. D-lactate, seen in short bowel, needs a special test."},
{q:"A patient in shock has lactate 7. What matters most?",o:["Treat the cause and restore perfusion","Give bicarbonate until the value falls","Wait for a second lactate before acting","Restrict all fluids to protect the lungs"],w:"Lactate falls when flow returns. Bicarbonate does not correct the cause, waiting loses time, and restricting fluid worsens most shock."}
],
src:[
["Lactate in pediatric conditions: review. 2025","https://europepmc.org/article/PMC/PMC11988452"],
["Type B lactic acidosis: an educational review","https://europepmc.org/article/PMC/PMC13568782"],
["Severe lactic acidosis: causes and management","https://europepmc.org/article/PMC/PMC13608886"],
["Salbutamol-induced raised lactate in asthma: case report. 2025","https://europepmc.org/article/PMC/PMC12580530"],
["Sepsis-3 definitions. JAMA 2016 (abstract)","https://europepmc.org/article/MED/26903338"],
["Surviving Sepsis Campaign guidelines for children 2026 (abstract)","https://europepmc.org/article/MED/42329352"],
["WHO guidelines for malaria","https://www.who.int/publications/i/item/guidelines-for-malaria"],
["Ministry of Health Bhutan. National tuberculosis guideline 2025"],
["Ministry of Health Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"]
]
},
{id:"lab-crp",
 grp:"Inflammation and infection",
 t:"C-reactive protein",
 see:"How much inflammation is there today, and is it going up or down?",
 also:["CRP","hs-CRP","high sensitivity CRP","acute phase protein","CRP quantitative","CRP latex test","inflammation marker"],
 ch:[["sepsis-adult","Sepsis in adults"],["sepsis-child","Sepsis in children"],["neosepsis-child","Neonatal sepsis"],["pneumonia-adult","Pneumonia in adults"],["pneumonia-child","Pneumonia in children"],["fever-approach","Approach to fever"],["sle-adult","Systemic lupus erythematosus"],["pancreatitis-adult","Acute pancreatitis"]],
 rel:["lab-esr","lab-pct","lab-wbc","lab-bcx","lab-ferritin","lab-aso","lab-fever","lab-albumin"],
 lt:[
  {n:"CRP",u:"mg/L",alt:[["mg/dL",0.1]],v0:48,
   r:[
    {w:"Pregnancy, first trimester",s:"f",p:1,a:[4383,null],hi:9.4,src:"100 healthy pregnancies, 95th centile, 2021"},
    {w:"Pregnancy, second trimester",s:"f",p:2,a:[4383,null],hi:9.2,src:"100 healthy pregnancies, 95th centile, 2021"},
    {w:"Pregnancy, third trimester, not in labour",s:"f",p:3,a:[4383,null],hi:16,src:"100 healthy pregnancies, 95th centile, 2021"},
    {w:"All other ages, both sexes",a:[0,null],hi:5,src:"Oxford University Hospitals laboratory"}],
   z:[
    {a:[0,7],b:[
     [5,"Normal, but one value proves nothing","A newborn liver answers slowly. The first CRP was raised in only 35 of 100 babies with proven early sepsis.","Treat by risk and signs. Repeat after 12 to 24 hours; IMNCI repeats the whole screen within 12 hours if suspicion is strong.","w"],
     [10,"Slightly raised","Birth alone lifts CRP: term babies without infection peak at a median of 9 mg/L about 35 hours after birth.","Look at the baby and the other parts of the screen. Repeat next day.","w"],
     [null,"Clearly raised","Infection, or a hard delivery, asphyxia, meconium in the lungs or bleeding.","Blood culture, then antibiotics if the baby is ill or two parts of the screen are abnormal. Repeat daily to see the fall.","b"]]},
    {a:[7,91],b:[
     [5,"Normal","Serious infection is less likely, but not in the first 12 hours of fever.","Fever still needs urine, blood culture and a full examination. Under 22 days: admit, and take spinal fluid too, whatever the CRP.","w"],
     [20.0001,"Slightly raised","Virus, early bacterial infection.","With fever: urine and blood culture, repeat in 12 to 24 hours. Under 22 days: admit, and take spinal fluid too, whatever the CRP.","w"],
     [null,"Above 20: one of the danger markers in young infants","The American guideline for babies of 8 to 60 days counts a CRP above 20 as abnormal.","Admit, blood and urine culture, antibiotic. Lumbar puncture unless unsafe: always under 22 days, strongly considered from 22 to 60 days.","b"]]},
    {a:[91,5844],b:[
     [5,"Normal","No large inflammation at this hour.","If the fever began today and the child looks ill, repeat in 12 to 24 hours.","n"],
     [20,"Slightly raised","Most often a virus. Serious infection is less likely below 20.","Decide by the child, not by the number. Tell the family when to come back.","w"],
     [80,"Moderately raised","Virus or bacterium. Adenovirus alone often gives values near 50.","Look for the focus: chest, ear, urine, joint, belly, skin, eschar.","w"],
     [null,"Above 80: serious bacterial infection likely","In febrile children this level raised the odds about eight times.","Urine, chest film if breathing is fast, blood culture, antibiotic by focus. Think of Kawasaki disease in a long fever.","b"]]},
    {s:"f",p:1,a:[4383,null],b:[
     [9.4,"Usual for the first trimester","Pregnancy itself lifts CRP a little.","No action for the number.","n"],
     [100,"Raised","Infection or inflammation.","Urine first, then chest, belly and breasts.","w"],
     [null,"High","Bacterial infection likely.","Find the source today: kidney, appendix, lung, womb. Cultures and antibiotic.","b"]]},
    {s:"f",p:2,a:[4383,null],b:[
     [9.2,"Usual for the second trimester","Pregnancy itself lifts CRP a little.","No action for the number.","n"],
     [100,"Raised","Infection or inflammation.","Urine first, then chest, belly and breasts.","w"],
     [null,"High","Bacterial infection likely.","Find the source today: kidney, appendix, lung, womb. Cultures and antibiotic.","b"]]},
    {s:"f",p:3,a:[4383,null],b:[
     [16,"Usual for the third trimester","Median 4 mg/L; 95 of 100 women stay below 16 before labour.","No action for the number.","n"],
     [100,"Raised","Labour itself does this: median 13, and one woman in three was above 15.","With ruptured membranes, fever or a tender womb think of chorioamnionitis. Follow the trend.","w"],
     [null,"High","Bacterial infection likely.","Cultures, antibiotic, obstetric review now.","b"]]},
    {a:[5844,null],b:[
     [5,"Normal","No large inflammation at this hour.","Think of causes that leave CRP low if the patient is ill: first hours, lupus flare, liver failure, steroids.","n"],
     [20,"Slightly raised","Virus, small local infection, obesity, smoking, chronic disease.","In a cough illness no routine antibiotic at this level. Repeat after 2 weeks if there is no reason.","w"],
     [100.0001,"Moderately raised","Bacterial or viral infection, scrub typhus, malaria, tuberculosis, arthritis, recent operation, cancer.","Find the focus. In a cough illness a back-up prescription is reasonable.","w"],
     [null,"Above 100: serious until explained","More than half are infection. No reason was found in 18 of 100.","Examine from head to foot, chest film, urine, cultures. In a cough illness give the antibiotic now.","b"]]}],
   note:"Laboratories differ slightly (under 5 or under 10 mg/L). In the first days of life birth itself raises CRP, so the bands there follow studies of newborns. 1 mg/dL is 10 mg/L: always read the unit."},
  {n:"hs-CRP for heart risk, adults only",u:"mg/L",alt:[["mg/dL",0.1]],v0:2.4,np:1,r:[],
   z:[
    {a:[0,6574.5],b:[[null,"Not used under 18 years","The risk groups were made in adults.","Use the ordinary CRP and its ranges.","w"]]},
    {a:[6574.5,null],b:[
     [1,"Lower risk","Little low-grade inflammation.","Treat smoking, blood pressure, sugar and lipids as usual.","n"],
     [3.0001,"Middle","Average low-grade inflammation.","Only helps when the decision about a statin is open. Repeat after 2 weeks.","w"],
     [10.0001,"Higher risk","Low-grade inflammation of the vessel wall, fat tissue, gums or smoking.","Two values, 2 weeks apart, when well. Then work on all risk factors.","w"],
     [null,"Not a heart value","This is acute inflammation or infection.","Look for the cause. Repeat hs-CRP when the patient is well.","b"]]}],
   note:"The same protein, measured with a finer method. It must be taken when the person has had no infection or injury for two weeks."}],
 what:[
  "CRP is made by the <b>liver</b>. White cells that meet bacteria, dead tissue or immune complexes send the messenger <b>interleukin 6</b>; within hours the liver pours CRP into the blood. It sticks to dying cells and to some bacteria and marks them for removal.",
  "It is quick. After a sharp stimulus it passes 5 mg/L in about <b>6 hours</b> and peaks near <b>48 hours</b>. Its half-life is always about <b>19 hours</b>, in health and in disease, so the level depends only on how much the liver makes now. This is why a falling CRP means that the cause is dying down today, while the ESR stays high for weeks.",
  "It shows <b>how much</b> inflammation, never <b>which kind</b>. Bacteria, scrub typhus, a crushed leg and pancreatitis can give the same number."],
 flow:[
  ["Ask first","Why do I want it? If the patient needs antibiotics anyway, CRP must not delay them."],
  ["Note the hour","How long has the fever lasted? Under 12 hours a normal value is worth little."],
  ["Read the unit","30 mg/L and 3.0 mg/dL are the same. Errors of ten times happen here."],
  ["Put it beside the patient","Pulse, breathing, blood pressure, alertness and a focus weigh more than the number."],
  ["Repeat once","After 24 to 48 hours the direction tells more than the first value."],
  ["Stop measuring","When the patient is well and the value falls, further tests change nothing."]],
 key:[
  ["Trend before number","At a half-life of 19 hours CRP halves in less than a day once the cause is controlled. Still rising after 48 hours of antibiotic: wrong drug, pus that needs drainage, or wrong diagnosis."],
  ["A normal CRP does not exclude sepsis in the first hours","The liver needs about 6 hours to start. A child with purple spots and cold hands is treated whatever the paper says."],
  ["Under 20 helps to withhold antibiotics in a cough illness","CRP testing lowered antibiotic use from 516 to 397 of 1000 people in trials, without a clear harm. The British guideline: under 20 none, 20 to 100 back-up prescription, over 100 treat."],
  ["Over 100 needs a reason","In 839 such patients 55% had infection, 8% rheumatic disease, 5% cancer; in 18% nothing was found. Above 350, 89% were infection."],
  ["It cannot separate tropical fevers","Mean CRP was 78 mg/L in scrub typhus, murine typhus and Q fever. Malaria raises it too. Look for the eschar, do the strips."],
  ["Lupus flare with low CRP","Lupus often raises the ESR alone. A high CRP in a woman with lupus means infection until excluded."],
  ["After an operation, watch day 4","CRP peaks on day 2 to 3 and then falls. A value that stays high after day 4, above all over 100, or rises again, suggests a leak or an infection."],
  ["Newborn: two values, not one","The first CRP found 35 of 100 early infections, the next morning 79, three in a row 89. Three normal values make sepsis very unlikely."]],
 hiT:"Raised CRP: what it can mean",
 loT:"Normal or low CRP in an ill patient",
 hi:[
  ["Bacterial pneumonia, sepsis, meningitis","Bacteria trigger interleukin 6 strongly.","Fast breathing, focus in the chest, low pressure, confusion. Values often above 100.","pneumonia-adult"],
  ["Abscess or deep pus","A closed focus keeps stimulating the liver.","CRP stays high on the right antibiotic. Ultrasound of liver, kidney, psoas and pelvis.","liverabscess-adult"],
  ["Kidney infection","Bacteria in kidney tissue; bladder infection alone hardly raises CRP.","Fever, loin pain, white cells and nitrite in urine.","uti-adult"],
  ["Scrub typhus and other rickettsia","Inflamed small vessels in every organ.","Eschar, headache, low platelets, ALT raised a little.","scrub-adult"],
  ["Malaria","Bursting red cells release parasite toxins.","Travel or home in the south; smear and strip. Nearly every case has a CRP above 5.","malaria-adult"],
  ["Tuberculosis","Long, moderate cytokine release.","Weeks of cough, night sweats, weight loss. CRP is moderate, ESR high.","tb-adult"],
  ["Adenovirus and influenza in children","Some viruses imitate bacteria.","Red throat and eyes with adenovirus: median 49 mg/L, and 1 in 4 children passed 100."],
  ["Kawasaki disease","Inflamed medium arteries.","Child with fever for 5 days, red eyes and lips, rash, swollen hands.","kawasaki-child"],
  ["Rheumatic fever","Immune answer to a throat streptococcus.","Child 5 to 15 years, moving joint pain, murmur. The Jones criteria use CRP of 30 mg/L or more."],
  ["Giant cell arteritis, polymyalgia, rheumatoid arthritis","Sterile inflammation of vessels or joints.","Age over 50 with headache, or stiff shoulders; swollen small joints.","giant-cell-arteritis"],
  ["Operation, fracture, burn, heart attack","Dead tissue is enough, without any germ.","Peak on day 2 to 3, then steady fall."],
  ["Acute pancreatitis","Digested fat and tissue.","Over 210 mg/L on days 2 to 4 points to a complicated course; useless on day 1.","pancreatitis-adult"],
  ["Crohn's disease","Inflamed full thickness of the bowel wall.","Diarrhoea for weeks, weight loss, low albumin.","crohns-adult"],
  ["Lymphoma, kidney cancer and others","The tumour or dead tissue makes interleukin 6.","Weight loss, no fever pattern, no answer to antibiotics."]],
 lo:[
  ["Too early","The liver needs 6 hours to start and 48 hours to peak.","Illness of a few hours. Repeat next day."],
  ["Viral infection","Interferon answers more than interleukin 6.","Runny nose, contacts, normal or low white cells."],
  ["Dengue","The virus stirs less CRP than malaria, although many patients still pass 5.","Falling platelets, rising haematocrit, rash. A low CRP in a shocked patient may be dengue.","dengue-adult"],
  ["Lupus flare","The high interferon of lupus holds back CRP.","High ESR, low complement, protein in urine.","sle-adult"],
  ["Liver failure","The factory itself is damaged.","Jaundice, high INR, low albumin. Even a moderate value deserves a search for infection."],
  ["Steroids, tocilizumab","They block the message to the liver.","Drug history. A serious infection may show no rise at all."],
  ["Newborn, above all preterm","Weak and slow liver answer.","Any change in feeding, tone or temperature counts more.","neosepsis-child"],
  ["Small or walled-off infection","Little stimulus reaches the blood.","Skin abscess, old bone infection, heart valve infection with slow germs.","endocarditis-adult"]],
 pat:[
  {h:"CRP and ESR together",hd:["CRP","ESR","Think of","Why"],rows:[
   ["High","High","Infection for days, vasculitis, active arthritis","Both the liver and the plasma proteins have changed"],
   ["High","Normal","First two days of a bacterial infection, injury","CRP moves in hours, fibrinogen needs days"],
   ["Normal","High","Lupus, anaemia, pregnancy, old age, myeloma, recovery","ESR feels immunoglobulins and red cells, not only inflammation"],
   ["Normal","Normal","No large inflammation, or illness only hours old","Repeat if the patient looks ill"]]},
  {h:"What helps to decide",hd:["Setting","Value","What it says","Limit"],rows:[
   ["Febrile child","Under 20 mg/L","Serious infection less likely (odds fall to one third)","Not in the first hours"],
   ["Febrile child","80 mg/L or more","Serious infection likely (odds rise eight times)","Adenovirus can do the same"],
   ["Adult with cough","Over 100 mg/L","Treat as bacterial","Scrub typhus is also possible"],
   ["Child under 5 with pneumonia","40 mg/L or more","Found in 77% of proven bacterial pneumonia and 17% of RSV","It does not name the germ"],
   ["Newborn","Three daily values normal","Early sepsis very unlikely (99.7%)","One value is not enough"],
   ["Pancreatitis, day 2 to 4","210 mg/L or more","Complicated course","Of no use on the first day"]]},
  {h:"CRP or procalcitonin?",hd:["","CRP","Procalcitonin"],rows:[
   ["Starts to rise","About 6 hours","2 to 4 hours"],
   ["Peak","48 hours","6 to 24 hours"],
   ["Half-life","19 hours","About 24 hours"],
   ["Local infection","Usually rises","Often stays low"],
   ["Cost and access here","Common and cheap","Ask your laboratory"]]}],
 sp:[
  ["Newborns","Take the first value with the septic screen and the second 12 to 24 hours later. IMNCI counts a positive CRP as one of five parts of the screen; two abnormal parts mean likely sepsis. In late infection of preterm babies a single CRP finds only 62 of 100."],
  ["Children","The number supports your eyes. Fast breathing, chest indrawing, poor drinking, sleepiness and slow capillary refill decide first. A CRP under 5 does not send an ill-looking child home."],
  ["Pregnancy and after birth","Use the higher limits: about 9 in the first two trimesters and 16 in the third. Labour, caesarean section and birth raise it for days, so watch the direction."],
  ["Older people","Fever may be missing in pneumonia. A CRP over 100 in a confused old person asks for a chest film and urine."],
  ["Liver disease","In cirrhosis CRP still helps (sensitivity 77%, specificity 85% for infection), but values are lower. A level that stays at 29 mg/L or more goes with a higher risk of death."],
  ["High altitude","People from low land had a small rise after climbing to 3500 m, from 1 to about 6 mg/L by day 4. A larger value needs another reason."]],
 crit:[
  ["Any CRP, with low blood pressure, fast breathing, confusion or purple spots","Sepsis. The number is not needed to act","Oxygen, two lines, blood culture, antibiotic within the hour, fluid by protocol, lactate and glucose."],
  ["Newborn who does not feed, is cold, floppy or grunting, CRP raised or not","Neonatal sepsis","Blood culture, then antibiotics at IMNCI doses: ampicillin with gentamicin in early infection, cloxacillin with gentamicin in late infection from the community. Warmth, glucose. Do not wait for the second CRP."],
  ["Over 100 mg/L and a hard belly, a hot joint or severe pain out of proportion","Perforation, septic joint, dead muscle or fascia","Surgeon now. Aspirate the joint before the antibiotic if this does not delay care."],
  ["Still rising after 48 hours of antibiotic","Undrained pus, wrong drug, wrong diagnosis","Repeat examination and cultures, ultrasound, think of scrub typhus and tuberculosis, read the sensitivity report."],
  ["Rising after day 4 of an abdominal operation","Leak from the bowel join or an abscess","Tell the surgeon the same day. Imaging before the patient collapses."],
  ["Over 500 mg/L","Severe infection in nearly 9 of 10; more than 1 in 4 died within 30 days in one series","High dependency bed, source search and cultures now."]],
 pit:[
  ["Mixing mg/dL and mg/L","4.8 mg/dL is 48 mg/L. Write the unit each time."],
  ["Antibiotic because CRP is 15","A cold does this. Look at the patient; no focus and well means no antibiotic."],
  ["\"CRP normal, so no sepsis\" in the third hour","Repeat after 12 to 24 hours, and treat the sick patient meanwhile."],
  ["Daily CRP in a patient who eats and walks","It leads to longer antibiotics. In a large trial CRP guidance did not shorten treatment."],
  ["Using CRP to name the germ","No level separates typhoid, scrub typhus, malaria and pneumonia."],
  ["Latex slide read as a number","The slide says positive or negative only. A trend needs a quantitative method."],
  ["hs-CRP during a cold","It shows the cold and not the heart. Wait two weeks."],
  ["Chasing a CRP of 8 for months","Obesity, smoking and gum disease hold it slightly up. Take the history, examine, repeat once."]],
 cs:[
  {who:"Boy, 4 years, 16 kg",
   story:"Fever since six hours. He cries when his legs are touched and wants to lie down. Hands and feet are cold, capillary refill 4 seconds, pulse 168. Four small spots on the belly do not fade under a glass.",
   rows:[["CRP","7","mg/L","under 5","H"],["Haemoglobin","11.6","g/dL","11.0 to 13.8",""],["White cell count","3.4","×10⁹/L","6.0 to 17.0","L"],["Platelets","118","×10⁹/L","210 to 490","L"],["Malaria strip: negative"]],
   q:"The nurse says: \"CRP is only 7.\" What do you do?",
   o:["Treat as septic shock now; the CRP is too early to help","Send him home, CRP under 20 means virus","Repeat CRP in 12 hours and decide then","Give paracetamol and wait for the blood culture"],
   w:"Six hours are not enough for the liver. Cold limbs, slow refill, leg pain and spots that do not fade mean blood poisoning, probably meningococcal. Low white cells and platelets make it worse, not better. A CRP under 20 speaks for a virus only when the illness is old enough. Waiting 12 hours for a second value or for the culture can cost his life.",
   st:[["The clock","Fever 6 hours: CRP only starts to rise"],["The child","Poor perfusion is shock even with a normal blood pressure"],["The count","White cells 3.4 and platelets 118 are used up"],["Act","Line or bone needle, culture, ceftriaxone at once: 100 mg/kg, so 1.6 g for 16 kg (IMNCI dose for meningitis). Ringer lactate or saline 10 to 20 mL/kg, so 160 to 320 mL, then examine again. Transfer"],["Tomorrow","The CRP will probably be far higher. As a guide it would come too late"]]},
  {who:"Man, 34 years",
   story:"Cough and runny nose for four days, his two children have the same. Temperature 37.8 °C, breathing 16, chest clear. He eats and works. He asks for an injection.",
   rows:[["CRP","14","mg/L","under 5","H"],["White cell count","6.9","×10⁹/L","3.6 to 9.6",""],["Neutrophils","61","%","39.3 to 73.0",""],["Haemoglobin","15.4","g/dL","13.0 to 18.2",""]],
   q:"What is the best plan?",
   o:["No antibiotic; explain, and return if breathless or fever lasts over a week","Amoxicillin for 5 days because CRP is raised","Ceftriaxone injection once","Chest film, blood culture and repeat CRP daily"],
   w:"Four days are enough for CRP to rise if this was pneumonia. A value of 14 with a clear chest, normal breathing and sick contacts is a virus. The flag H is only against the healthy limit of 5. Amoxicillin or an injection would bring side effects and no benefit. A film and daily tests need a reason such as fast breathing or crackles.",
   st:[["Time is right","Day 4 is past the peak time, so the value can be trusted"],["Under 20","Level at which routine antibiotics are not advised in a cough illness"],["The chest","Clear, breathing 16"],["What to tell him","Cough may last 3 weeks. Come back for breathlessness, chest pain, blood or fever over 7 days"]]},
  {who:"Woman, 26 years, lupus for 3 years",
   story:"Fever 38.9 °C for three days with joint pains. She takes prednisolone 10 mg and thinks that the lupus is back. On the right lower chest there are crackles.",
   rows:[["CRP","132","mg/L","under 5","H"],["ESR","74","mm/h","0 to 20","H"],["White cell count","12.6","×10⁹/L","4.2 to 10.3","H"],["Haemoglobin","10.9","g/dL","12.0 to 16.0","L"],["Creatinine","0.8","mg/dL","0.69 to 1.00",""],["Urine: no protein, no blood"]],
   q:"What does the CRP change?",
   o:["It points to infection: chest film, cultures, treat as pneumonia","It proves a lupus flare: raise prednisolone to 60 mg","Nothing, because lupus always gives such values","It shows that prednisolone has failed"],
   w:"A lupus flare lifts the ESR and usually leaves the CRP low. 132 with crackles and a high white cell count is pneumonia in a patient with weak defence. More steroid alone could kill her. The value says nothing about whether prednisolone works for the lupus.",
   st:[["ESR high","Fits both and so does not help"],["CRP high","Unusual for a flare without fluid around heart or lung"],["White cells","Lupus lowers them; infection raises them"],["Urine clean","No sign of kidney lupus"],["Steroid","Do not stop it suddenly: ask about stress dosing"]]}],
 bt:{lv:"1111000",t:[
  "CRP should be offered from Hospital 2 level upwards (Health Service Standard 2019). Smaller laboratories often use the latex slide, which only says positive or negative.",
  "The Standard Treatment Guidelines 2024 use CRP or ESR as a minor criterion for rheumatic fever and list CRP in cellulitis.",
  "Without CRP nothing essential is lost: breathing rate, pulse, blood pressure, alertness, white cells and urine find most serious infections.",
  "Fever with a high CRP and no focus here means looking for an eschar in armpits, groin, belt line and scalp before calling it \"sepsis of unknown origin\".",
  "No Bhutanese study of CRP in healthy people was found; the limits come from other countries."]},
 g:{bt:"IMNCI 2024: the newborn septic screen has five parts: white cells under 5000 or over 20,000 (only after 72 hours of age), neutrophils under 1800, ESR over 15 mm, positive CRP, immature to total neutrophils over 0.2. Two abnormal parts mean likely sepsis. If it is negative and suspicion stays strong, repeat within 12 hours. STG 2024: raised CRP or ESR is a minor criterion for rheumatic fever.",
  sa:"In Southeast Asian fever clinics CRP at 10 mg/L found 95% of bacterial infections but was right in only 49% of the others; it did better than procalcitonin (area under the curve 0.83 against 0.74, where 1.0 is a perfect test and 0.5 is chance). A trial in Thailand and Myanmar with a limit of 40 mg/L lowered antibiotic use from 39% to 34% without harm.",
  int:"British guideline for adults with a lower respiratory infection: over 100 mg/L antibiotic, 20 to 100 back-up prescription, under 20 none. American paediatric guideline 2021 for well-looking febrile infants of 8 to 60 days: CRP over 20 mg/L is abnormal. ADAPT-Sepsis 2025: daily CRP did not shorten antibiotics in intensive care."},
 q:[
  {q:"CRP was 180 mg/L on Monday morning, the abscess was drained the same day. About what do you expect on Wednesday morning if all goes well?",o:["Clearly lower, below 90 mg/L","Still 180, because CRP stays for weeks","Exactly 0","Above 250, because drainage stirs the liver"],w:"With a half-life of 19 hours the level can fall to under a fifth in 48 hours when production stops. In practice it falls more slowly because healing also stirs the liver, but it should at least halve."},
  {q:"A report says CRP 6.2 mg/dL. Which value is this in mg/L?",o:["62","0.62","6.2","620"],w:"1 mg/dL is 10 mg/L. Read as 6.2 mg/L, a real infection would be missed."},
  {q:"Which patient may have a serious infection with a nearly normal CRP?",o:["Man on tocilizumab for rheumatoid arthritis","Girl with fever and cough for five days","Woman two days after a caesarean section","Boy with an abscess for one week"],w:"Tocilizumab blocks the interleukin 6 signal, so the liver never hears of the infection. The others have had time and a working signal."},
  {q:"Day 5 after bowel surgery: CRP was 150 on day 3 and is 190 today. What is right?",o:["Tell the surgeon and look for a leak or abscess now","Normal after surgery, repeat in one week","Stop all antibiotics because it is sterile inflammation","Give iron"],w:"After surgery CRP peaks on day 2 to 3. A rise later is a warning that often comes before the fever and the hard belly."}],
 src:[
  ["Ministry of Health, Bhutan. Hospital Based IMNCI, 3rd edition, 2024","https://moh.gov.bt/wp-content/uploads/2025/01/Hospital-Based-IMNCI-3rd-edition-2024.pdf"],
  ["Ministry of Health, Bhutan. Standard Treatment Guidelines 2024","https://moh.gov.bt/wp-content/uploads/2026/03/Standard-Treatment-Guidelines-2024.pdf"],
  ["Ministry of Health, Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
  ["CRP and procalcitonin in fever, Southeast Asia. BMC Infect Dis 2015","https://doi.org/10.1186/s12879-015-1272-6"],
  ["CRP-guided antibiotics in Thailand and Myanmar. Lancet Glob Health 2019","https://doi.org/10.1016/s2214-109x(18)30444-3"],
  ["CRP in scrub typhus, murine typhus and Q fever. BMC Infect Dis 2020","https://doi.org/10.1186/s12879-020-05058-8"],
  ["CRP in dengue and malaria. PLoS Negl Trop Dis 2013","https://doi.org/10.1371/journal.pntd.0002420"],
  ["Pepys and Hirschfield. C-reactive protein: a critical update. J Clin Invest 2003","https://www.jci.org/articles/view/18921"],
  ["Oxford University Hospitals. CRP test page","https://www.ouh.nhs.uk/biochemistry/tests/tests-catalogue/c-reactive-protein/"],
  ["High-sensitivity CRP and heart risk. Cleve Clin J Med 2003","https://www.ccjm.org/content/ccjom/70/7/634.full.pdf"],
  ["CRP in healthy pregnancy. Front Immunol 2021","https://doi.org/10.3389/fimmu.2021.722118"],
  ["CRP in labour. Obstet Gynecol 1991","https://doi.org/10.1097/00006250-199102000-00002"],
  ["CRP after birth in healthy newborns. Neonatology 2019","https://doi.org/10.1159/000497237"],
  ["Serial CRP in neonatal infection. Pediatrics 1998","https://doi.org/10.1542/peds.102.4.e41"],
  ["CRP for late-onset infection in newborns. Cochrane Database Syst Rev 2019","https://doi.org/10.1002/14651858.cd012126.pub2"],
  ["American Academy of Pediatrics. Well-appearing febrile infants 8 to 60 days old. Pediatrics 2021","https://doi.org/10.1542/peds.2021-052228"],
  ["CRP and procalcitonin in cirrhosis, review. Diagn Microbiol Infect Dis 2014","https://doi.org/10.1016/j.diagmicrobio.2014.03.029"],
  ["CRP and survival in cirrhosis. J Hepatol 2012","https://doi.org/10.1016/j.jhep.2011.12.030"],
  ["CRP at high altitude. Cytokine 1999","https://doi.org/10.1006/cyto.1999.0533"],
  ["Laboratory tests for serious infection in febrile children. BMJ 2011","https://doi.org/10.1136/bmj.d3082"],
  ["CRP in childhood pneumonia, PERCH study. Clin Infect Dis 2017","https://doi.org/10.1093/cid/cix150"],
  ["CRP in children with adenovirus. Swiss Med Wkly 2002","https://doi.org/10.4414/smw.2002.10040"],
  ["Point-of-care tests to guide antibiotics. Cochrane Database Syst Rev 2022","https://doi.org/10.1002/14651858.cd010130.pub3"],
  ["Causes of CRP above 100 mg/L. Can Fam Physician 2017","https://europepmc.org/article/MED/28615410"],
  ["CRP above 500 mg/L. Rev Med Interne 2011","https://doi.org/10.1016/j.revmed.2011.04.001"],
  ["CRP after major surgery. Anesth Analg 2014","https://doi.org/10.1213/ane.0000000000000263"],
  ["CRP in acute pancreatitis. Br J Surg 1989","https://doi.org/10.1002/bjs.1800760224"],
  ["ADAPT-Sepsis trial. JAMA 2025","https://doi.org/10.1001/jama.2024.26458"],
  ["CDC. Diagnosing acute rheumatic fever","https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/diagnosing-acute-rheumatic-fever.html"],
  ["Royal College of Physicians. NICE guideline on pneumonia","https://www.rcp.ac.uk/resources/pneumonia-in-adults-diagnosis-and-management-nice-guideline/"]]},
{id:"lab-pct",
 grp:"Inflammation and infection",
 t:"Procalcitonin",
 see:"Is this a severe bacterial infection, and may the antibiotic be stopped?",
 also:["PCT","procalcitonin test","sepsis marker","bacterial infection marker","PCT-guided antibiotics"],
 ch:[["sepsis-adult","Sepsis in adults"],["sepsis-child","Sepsis in children"],["neosepsis-child","Neonatal sepsis"],["pneumonia-adult","Pneumonia in adults"],["hospital-acquired-pneumonia","Hospital-acquired pneumonia"],["malaria-adult","Malaria in adults"],["burns-adult","Burns in adults"]],
 rel:["lab-crp","lab-bcx","lab-lactate","lab-wbc","lab-abst","lab-malaria","lab-creat"],
 lt:[
  {n:"Procalcitonin",u:"ng/mL",alt:[["µg/L",1]],v0:1.4,
   r:[
    {w:"Newborns, first 3 days",a:[0,3],hi:4.4,src:"healthy newborns at 12 to 36 hours, Pediatrics International 2020"},
    {w:"All ages from day 4",a:[3,null],hi:0.1,src:"University of Nebraska laboratory limit"}],
   z:[
    {a:[0,3],b:[
     [4.4,"Cannot be read alone","Healthy newborns rise to a median of 1 and up to 4.4 ng/mL between 12 and 36 hours after birth. Breathing trouble raises it too.","Decide by risk factors, signs, blood culture and the IMNCI screen. A second value next day shows the direction.","w"],
     [null,"Above the usual rise after birth","Bacterial sepsis, severe asphyxia or shock.","Blood culture and antibiotics now if not yet given.","b"]]},
    {a:[3,91],b:[
     [0.1,"Normal","Severe bacterial infection is unlikely if the fever has lasted some hours.","Urine and blood culture are still needed: bladder and kidney infection are the commonest hidden ones. Under 22 days: admit, and take spinal fluid too, whatever the value.","w"],
     [0.5001,"Border zone","Under 0.3 the odds of a blood or brain infection fall to one tenth.","Urine and blood culture, CRP, neutrophils. Repeat after 6 to 12 hours. Under 22 days: admit, and take spinal fluid too, whatever the value.","w"],
     [null,"Above 0.5: danger marker in a febrile young infant","Counts as abnormal in the American guideline for 8 to 60 days.","Admit, blood and urine culture, antibiotic. Lumbar puncture unless unsafe: always under 22 days, strongly considered from 22 to 60 days.","b"]]},
    {a:[91,null],b:[
     [0.1,"Normal","A severe, generalised bacterial infection is unlikely, if the illness is older than 6 hours.","Think of a virus, or of a local infection such as an abscess, bone or valve infection.","n"],
     [0.25,"Low","Bacterial chest infection unlikely.","Supports stopping or not starting an antibiotic in a stable patient with a mild chest infection.","n"],
     [0.5001,"Border zone","Early or local bacterial infection, virus, kidney failure.","Decide by the patient. Repeat after 6 to 24 hours.","w"],
     [2.0001,"Raised","Bacterial infection is likely. Also trauma, operation, burns, malaria.","Find the source, take cultures, treat.","b"],
     [10.0001,"High risk of sepsis","The whole body answers.","Blood pressure, lactate, cultures, antibiotic within the hour if the patient looks septic.","b"],
     [null,"Very high","Severe sepsis or septic shock is likely. Severe malaria and multi-organ failure can do the same.","Intensive care level. Malaria smear if there was any travel.","d"]]}],
   note:"The first two bands together (under 0.25) are the area where most stable patients need no antibiotic. The laboratory limit of 0.1 is stricter. ng/mL and µg/L are the same number."}],
 what:[
  "Procalcitonin is the raw form of the thyroid hormone <b>calcitonin</b>. In health only the thyroid makes it and uses it up, so almost none is found in blood (under 0.05 ng/mL).",
  "When bacterial poisons and strong messengers flood the body, <b>almost every tissue</b> switches the gene on and releases the raw form. After an injection of bacterial toxin in volunteers it appeared at <b>4 hours</b> and stayed high from 6 to 24 hours. It falls by half in about <b>24 hours</b>, slower in kidney failure.",
  "Viruses usually release interferon, which holds this gene back. This is why procalcitonin separates severe bacterial from viral disease a little better than CRP. It is still a helper: about one in four septic adults is missed and one in five is wrongly marked."],
 flow:[
  ["Treat first","A patient who looks septic gets culture and antibiotic. The test never delays this."],
  ["Take a base value","It is only useful if you will repeat it."],
  ["Look for false causes","Operation, burn, trauma, shock from the heart, malaria, kidney failure, first days of life."],
  ["Repeat every 2 to 3 days","The fall shows control of the infection."],
  ["Think about stopping","Well, focus controlled, and value at most 0.5 or down by 80% from the peak."],
  ["Finish the short course","If the test is not here, stop by the usual days for that infection and by the patient."]],
 key:[
  ["Its best use is to stop, not to start","The international sepsis guideline 2026 suggests clinical judgement alone for starting, and procalcitonin with judgement for stopping when the duration is unclear."],
  ["80% down or at most 0.5","This was the stopping rule in a Dutch trial of 1546 intensive care patients: 5 days of antibiotic instead of 7, and deaths at 28 days 20% against 25%."],
  ["It works in our region","In a teaching hospital in Bangladesh a bedside test cut antibiotics from 9 to 4.7 days in 532 adults with suspected sepsis; deaths were similar (8.7% and 7.9%)."],
  ["Low does not mean no bacteria","An abscess, bone infection or early illness can leave it normal, because little reaches the blood."],
  ["Pneumonia: do not wait for it","It found only 38 to 91% of bacterial pneumonia in studies. American guidance starts the antibiotic in proven pneumonia whatever the value."],
  ["Severe malaria gives huge values","Thai patients had a median of 40 ng/mL before treatment. Smear first in every traveller with fever."],
  ["In dengue it is a warning","0.7 ng/mL or more went with shock or organ failure. Look for plasma leak and a second, bacterial infection."],
  ["Young infants gain most","Between 7 and 91 days it finds blood and brain infection better than CRP (area under the curve 0.91 against 0.77, where 1.0 is a perfect test and 0.5 is chance)."]],
 hiT:"Raised: what it can mean",
 loT:"Low although infection is possible",
 hi:[
  ["Bacterial sepsis","Toxins switch the gene on in all tissues.","Focus, low pressure, fast breathing. Values often above 2.","sepsis-adult"],
  ["Gram-negative bacteraemia","Endotoxin is the strongest trigger.","In one study of febrile patients the level was about 2.1 with Gram-negative and 0.5 with Gram-positive germs. This does not replace the culture."],
  ["Bacterial pneumonia, kidney infection","Many bacteria, much tissue.","Crackles or loin pain; urine and chest film.","pneumonia-adult"],
  ["Scrub typhus","Rickettsia damage vessels.","Together with murine typhus and Q fever the average was near 1 ng/mL and 1 in 7 was above 2. Eschar.","scrub-adult"],
  ["Severe malaria","Bursting parasites act like bacterial toxin.","Smear, strip. It follows the number of parasites.","malaria-adult"],
  ["Major operation, trauma, burns","Dead tissue and gut bacteria.","Highest on day 1, then falls by half each day. A second rise is infection.","burns-adult"],
  ["Shock from the heart, after resuscitation","The gut wall leaks.","Large heart attack, cold patient, no focus."],
  ["Birth","Normal switch-over in the first 48 to 72 hours.","Well baby, age under 3 days.","neosepsis-child"],
  ["Kidney failure and dialysis","Slower removal, constant mild inflammation.","A level of 0.5 may be the patient's usual value. Compare with an old one."],
  ["Medullary thyroid cancer, small cell lung cancer","The tumour makes it.","Very high for months in a person who is not ill; lump in the neck. Average 126 ng/mL in one series.","thyroid-cancer"],
  ["Drugs that release messengers","Antibodies against T cells, interleukin 2.","Transplant or cancer unit, hours after the infusion."],
  ["Invasive fungi","Some Candida infections raise it, usually less than bacteria.","Long intensive care stay, line, broad antibiotics.","invasive-candidiasis"]],
 lo:[
  ["First 6 hours","The gene needs time.","Repeat after 6 to 12 hours."],
  ["Virus","Interferon holds the gene back.","Contacts, runny nose, rash, normal white cells.","influenza"],
  ["Local infection","Toxins do not reach the whole body.","Abscess, bone infection, sinus, gall bladder early on.","skin-abscess-adult"],
  ["Slow germs on a heart valve","Few bacteria at a time.","New murmur, long fever, small bleeds. Three blood cultures.","endocarditis-adult"],
  ["Mycoplasma and other atypical pneumonia","Little endotoxin.","Dry cough for days, young adult, patchy film."],
  ["Tuberculosis","Slow, walled-off infection.","Weeks of illness. A low value never excludes it.","tb-adult"],
  ["Antibiotic already works","Half gone each day.","Tablets before admission."],
  ["Sterile inflammation","Gout, lupus flare, Crohn's flare without infection.","CRP high and procalcitonin low; still take fluid from a hot joint.","crohns-adult"]],
 pat:[
  {h:"How to use the number in adults",hd:["Value (ng/mL)","Cough or chest infection, stable, no pneumonia on the film","Suspected sepsis, intensive care"],rows:[
   ["Under 0.1","Antibiotic strongly discouraged","Search for another cause; stop if the patient is well"],
   ["0.1 to 0.25","Antibiotic discouraged","The same"],
   ["0.25 to 0.5","Antibiotic reasonable","Sepsis less likely; stopping can be considered"],
   ["0.5 to 2","Antibiotic advised","Continue, look for the source"],
   ["Above 2","Antibiotic advised, admit","High risk; repeat in 2 to 3 days"]]},
  {h:"Following it: what the curve says",hd:["Course","Meaning","Next step"],rows:[
   ["Halves each day","Infection controlled","Plan the stop date"],
   ["Flat after 2 to 3 days","Focus not drained or drug wrong","Ultrasound or CT, change of lines, read the sensitivity report"],
   ["Falls, then rises again","New infection","Cultures from blood, urine, chest and line"],
   ["Always near 0.5 on dialysis","Usual level in kidney failure","Judge by the change, not by the limit"]]},
  {h:"Procalcitonin and CRP side by side",hd:["PCT","CRP","Think of"],rows:[
   ["High","High","Bacterial sepsis, severe malaria, major trauma"],
   ["Low","High","Virus with strong inflammation, abscess, lupus serositis, arthritis, tuberculosis"],
   ["High","Low or rising","Very early sepsis: CRP comes later"],
   ["Low","Low","No severe bacterial infection, or only a few hours old"]]}],
 sp:[
  ["Newborns","Do not use adult limits in the first 3 days. Healthy term babies had 0.14 to 4.39 ng/mL and preterm babies 0.15 to 4.44 at 12 to 36 hours. Repeated values shortened antibiotics from 65 to 55 hours in a trial of early sepsis."],
  ["Young infants, 8 to 60 days","Above 0.5 ng/mL is abnormal. A normal value alone does not allow you to leave out the urine and the blood culture."],
  ["Children","In the emergency room under 0.5 makes severe bacterial infection much less likely, 0.5 to 2 is unclear, above 2 is likely. In a British trial of 1949 hospital children adding it to usual care did not shorten antibiotics (96 against 99.7 hours)."],
  ["Pregnancy and birth","At term healthy women stay near or under 0.11 ng/mL. After birth values up to 5 were seen on days 2 and 3 without infection."],
  ["Kidney disease","The half-life lengthens from 30 to about 45 hours when kidney function is very low. The test is still right in most (sensitivity 73%, specificity 88%)."],
  ["Weak immunity","It can rise even with few white cells, but a low value does not allow you to wait in a feverish patient with low neutrophils."]],
 crit:[
  ["Any value in a patient with shock, confusion or fast breathing","Sepsis by signs","Oxygen, line, blood culture, antibiotic within the hour, fluid, lactate, source."],
  ["Above 10 ng/mL","Septic shock or severe malaria likely, even if the patient still talks","Measure pressure and urine every hour, lactate, malaria smear, intensive care bed."],
  ["Above 0.5 ng/mL in a febrile infant under 60 days","Blood, urine or brain infection likely","Admit. Cultures of blood and urine, lumbar puncture if stable, antibiotic after the samples."],
  ["Second rise during treatment","New or undrained infection","Examine wound, lines, chest and belly today. Culture again. Imaging."],
  ["Low value but the patient gets worse","Too early, local pus, or fungus and tuberculosis","Trust the patient. Treat, repeat after 6 to 12 hours, image."]],
 pit:[
  ["Waiting for the result before the first dose","Each hour counts in shock. The first dose is a clinical decision."],
  ["One value without a second","It costs money and answers nothing. Order it only if you will act on the change."],
  ["Low value, so the abscess needs no knife","Local pus hides from the test. Drain it."],
  ["Continuing antibiotics because the value is 0.6 in a well patient","Judge by the fall from the peak and by the patient."],
  ["Day 1 after an operation","The knife raised it. Wait for the second rise."],
  ["A value of 0.8 in a patient on dialysis","Compare with his usual level. Look at him, at the fistula and at the line."],
  ["Thinking that it excludes scrub typhus or tuberculosis","It does not. Both can give low values."]],
 cs:[
  {who:"Girl, 5 weeks, 4.1 kg",
   story:"Temperature 38.4 °C since last night. She drinks a little less but smiles. No cough, no rash. The grandmother thinks of a cold in the house.",
   rows:[["Procalcitonin","1.6","ng/mL","under 0.1","H"],["CRP","18","mg/L","under 5","H"],["White cell count","16.8","×10⁹/L","6.0 to 21.0",""],["Haemoglobin","11.9","g/dL","10.7 to 17.1",""],["Platelets","402","×10⁹/L","170 to 500",""],["Urine by catheter: white cells many, nitrite positive"]],
   q:"What is right?",
   o:["Admit; blood and urine culture, decide on lumbar puncture, antibiotic into the vein","Cold in the family: paracetamol at home","Oral antibiotic for the urine and review in one week","Repeat procalcitonin tomorrow and decide then"],
   w:"Procalcitonin above 0.5 at this age is a danger marker, even if she smiles. The urine shows where the germ is, but at 5 weeks it can pass into blood and brain. Tablets at home are not safe at this age, a cold does not give nitrite in the urine, and waiting a day for a second value gives the germ that day.",
   st:[["Age","Under 60 days signs are few, and germs pass easily from the blood into the brain"],["Two markers","Fever with procalcitonin 1.6; CRP 18 is still under its limit of 20, so it comes later"],["White cells","Normal, and this misleads"],["Samples","Catheter urine and blood before the first dose"],["The drug","First line in IMNCI for a young infant when meningitis is possible: ampicillin with gentamicin. Change by the culture"],["After treatment","Ultrasound of the kidneys"]]},
  {who:"Man, 61 years, intensive care day 6",
   story:"Pneumonia with septic shock on arrival. Now without oxygen, no vasopressor for three days, eats, temperature 36.9 °C. The team wants to complete 14 days of antibiotic.",
   rows:[["Procalcitonin on day 1","22","ng/mL","under 0.1","HH"],["Procalcitonin on day 4","5.8","ng/mL","under 0.1","H"],["Procalcitonin today","1.9","ng/mL","under 0.1","H"],["CRP","46","mg/L","under 5","H"],["White cell count","8.7","×10⁹/L","3.6 to 9.6",""],["Creatinine","1.1","mg/dL","0.68 to 1.30",""],["Blood culture: no growth after 5 days"]],
   q:"What does the curve allow?",
   o:["Stop the antibiotic: well, focus controlled, fallen by more than 80%","Continue 14 days, since 1.9 is still above normal","Change to a stronger drug, since it is not normal yet","Stop only when it is under 0.05"],
   w:"22 to 1.9 is a fall of 91%. The rule asks for 80% or a value of at most 0.5. He is well and breathes without oxygen. More days bring only resistance and side effects. A falling value means that the present drug works, so no stronger one is needed, and nobody has to wait for a normal value.",
   st:[["Calculate","(22 minus 1.9) divided by 22 is 0.91"],["Check the patient","Pressure, breathing, appetite, temperature"],["Check exceptions","Staphylococcus aureus in blood, empyema, endocarditis or an abscess need the full time; none is here"],["CRP lags","46 is normal for this day"],["Afterwards","Watch for 48 hours"]]},
  {who:"Man, 29 years, back from Assam 9 days ago",
   story:"Fever and shivering for four days, headache, vomiting. Yellow eyes. Answers slowly. Someone has started ceftriaxone because the marker was so high.",
   rows:[["Procalcitonin","34","ng/mL","under 0.1","HH"],["CRP","168","mg/L","under 5","H"],["Haemoglobin","9.8","g/dL","13.0 to 18.2","L"],["Platelets","41","×10⁹/L","138 to 360","L"],["White cell count","6.2","×10⁹/L","3.6 to 9.6",""],["Creatinine","2.1","mg/dL","0.68 to 1.30","H"]],
   q:"Which test is missing and most urgent?",
   o:["Malaria smear and rapid test, now","A second procalcitonin in 48 hours","Widal test","Thyroid ultrasound"],
   w:"Severe malaria raises procalcitonin as high as septic shock. Travel, jaundice, low platelets, low haemoglobin and slow answers fit. If the smear is positive, artesunate starts within the hour; ceftriaxone may stay until cultures are back. A second procalcitonin and a thyroid scan would not change today's treatment, and a Widal test cannot prove typhoid from one sample.",
   st:[["The marker","34 shows a severe illness, not which one"],["Travel","Incubation fits"],["The count","Platelets 41 and Hb 9.8 with yellow eyes: red cells burst"],["Severe","Slow answers (the brain) and yellow eyes. Artesunate 2.4 mg/kg into the vein at 0, 12 and 24 hours, then once a day"],["Both can be present","Take blood cultures as well"]]}],
 bt:{t:[
  "Procalcitonin is not named in the Health Service Standard 2019, in the Standard Treatment Guidelines 2024 or in IMNCI 2024. Ask your laboratory if it is offered.",
  "Without it, use what you have: signs, CRP on two days, white cells, blood culture, and a fixed short course for each infection.",
  "If only few tests are available, keep them for two questions: stopping antibiotics in a septic patient who is well, and a febrile infant under 3 months.",
  "No Bhutanese study was found. The trial from Bangladesh is the closest."]},
 g:{bt:"No national guidance names the test. IMNCI 2024 judges the newborn by risk, signs and its five-part screen, and gives antibiotics for 7 to 10 days in early and 10 to 14 days in culture-proven sepsis.",
  sa:"Bangladesh 2026 (532 adults): median antibiotic time 4.7 days with bedside testing and 9.0 days without; new infections 3.0% and 3.8%. Southeast Asian fever study: at 0.1 ng/mL it found 90% of bacterial infections, at 0.5 only 60%, and CRP did better.",
  int:"Surviving Sepsis Campaign 2026: do not use it to decide on starting; use it with judgement to stop. ADAPT-Sepsis 2025 (England): daily testing saved nearly one day of antibiotic, deaths were not worse. American pneumonia guideline 2019: start treatment regardless of the value."},
 q:[
  {q:"A stable patient on day 5 has 0.4 ng/mL after a peak of 1.2. May the antibiotic stop?",o:["Yes, if he is well and the focus is controlled: it is under 0.5","No, the fall is only 67%","No, it must be under 0.1","Only if the CRP is normal too"],w:"One of the two is enough: at most 0.5 or a fall of 80%. The patient must be well."},
  {q:"Why is it often low in an abscess?",o:["Little bacterial toxin reaches the rest of the body","Abscesses are caused by viruses","Pus destroys the test","The thyroid is switched off"],w:"The marker comes from all tissues together. A closed local infection does not stir them."},
  {q:"A healthy term baby has 2.0 ng/mL at 30 hours of age. What does this mean?",o:["It lies inside the normal rise after birth","Sepsis is proven","Medullary thyroid cancer","The sample was mixed up"],w:"Healthy term babies reach up to 4.4 ng/mL at this age. Risk factors, signs and culture decide."},
  {q:"A man with septic shock arrives. The laboratory needs 3 hours for the result. What do you do?",o:["Culture and antibiotic now, use the value later to plan the stop","Wait 3 hours, because the test decides","Give the antibiotic only if CRP is high","Give fluid only"],w:"Starting is a clinical decision. The base value is useful for later comparison."}],
 src:[
  ["Ministry of Health, Bhutan. Hospital Based IMNCI, 3rd edition, 2024","https://moh.gov.bt/wp-content/uploads/2025/01/Hospital-Based-IMNCI-3rd-edition-2024.pdf"],
  ["Ministry of Health, Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
  ["Procalcitonin to stop antibiotics in Bangladesh. EClinicalMedicine 2026","https://doi.org/10.1016/j.eclinm.2026.104171"],
  ["Procalcitonin by type of germ in febrile patients. Indian J Med Res 2015","https://doi.org/10.4103/0971-5916.156617"],
  ["CRP and procalcitonin in fever, Southeast Asia. BMC Infect Dis 2015","https://doi.org/10.1186/s12879-015-1272-6"],
  ["Procalcitonin in severe malaria, Thailand. Am J Trop Med Hyg 1998","https://doi.org/10.4269/ajtmh.1998.59.860"],
  ["Procalcitonin and lactate in dengue, Thailand. PLoS Negl Trop Dis 2016","https://doi.org/10.1371/journal.pntd.0004961"],
  ["Scrub typhus, murine typhus and Q fever markers. BMC Infect Dis 2020","https://doi.org/10.1186/s12879-020-05058-8"],
  ["University of Nebraska Medical Center. Procalcitonin guidance","https://www.unmc.edu/intmed/divisions/id/asp/procal.html"],
  ["Procalcitonin after endotoxin. J Clin Endocrinol Metab 1994","https://doi.org/10.1210/jcem.79.6.7989463"],
  ["Procalcitonin for diagnosis of sepsis, review. Lancet Infect Dis 2013","https://doi.org/10.1016/s1473-3099(12)70323-7"],
  ["Surviving Sepsis Campaign, adults, 2026","https://doi.org/10.1097/ccm.0000000000007075"],
  ["Dutch trial of procalcitonin to stop antibiotics. Lancet Infect Dis 2016","https://doi.org/10.1016/s1473-3099(16)00053-0"],
  ["Summary of the Dutch trial with the stopping rule. Am Fam Physician 2016","https://www.aafp.org/pubs/afp/issues/2016/1015/p663a.html"],
  ["ADAPT-Sepsis trial. JAMA 2025","https://doi.org/10.1001/jama.2024.26458"],
  ["BATCH trial in children. Lancet Child Adolesc Health 2025","https://doi.org/10.1016/s2352-4642(24)00306-7"],
  ["Procalcitonin in febrile infants of 7 to 91 days. JAMA Pediatr 2016","https://doi.org/10.1001/jamapediatrics.2015.3210"],
  ["American Academy of Pediatrics. Well-appearing febrile infants 8 to 60 days old. Pediatrics 2021","https://doi.org/10.1542/peds.2021-052228"],
  ["Procalcitonin in healthy newborns. Pediatr Int 2020","https://doi.org/10.1111/ped.14282"],
  ["NeoPIns trial. Lancet 2017","https://doi.org/10.1016/s0140-6736(17)31444-7"],
  ["Procalcitonin in pregnancy and after birth. J Perinat Med 2011","https://doi.org/10.1515/jpm.2011.082"],
  ["Procalcitonin removal in kidney failure. Eur J Anaesthesiol 2000","https://doi.org/10.1046/j.0265-0215.2000.00783.x"],
  ["Procalcitonin accuracy in kidney disease. Nephrol Dial Transplant 2013","https://doi.org/10.1093/ndt/gfs339"],
  ["Procalcitonin in medullary thyroid cancer. J Clin Endocrinol Metab 2009","https://doi.org/10.1210/jc.2008-1862"],
  ["American pneumonia guideline 2019, summary. Am Fam Physician 2020","https://www.aafp.org/pubs/afp/issues/2020/0715/p121.html"]]},
{id:"lab-aso",
 grp:"Inflammation and infection",
 t:"ASO titre",
 see:"Did a streptococcus pass through this patient in the last weeks?",
 also:["ASO","ASLO","antistreptolysin O","anti-DNase B","streptococcal serology","rheumatic fever test","ASOT"],
 ch:[["tonsillopharyngitis","Sore throat and tonsillitis"],["scarlet-fever","Scarlet fever"],["glomerular-adult","Glomerular disease"],["polyarthritis-approach","Approach to many painful joints"],["ssti-child","Skin infection in children"],["c3-glomerulopathy","C3 glomerulopathy"],["iga-nephropathy","IgA nephropathy"]],
 rel:["lab-swab","lab-esr","lab-crp","lab-comp","lab-urine","lab-uprot","lab-creat"],
 lt:[
  {n:"ASO titre",u:"IU/mL",alt:[],v0:420,
   r:[
    {w:"Children, 1 to 4 years",a:[365.25,1826.3],hi:170,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"Children, 5 to 14 years",a:[1826.3,5478.8],hi:276,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"15 to 24 years",a:[5478.8,9131.3],hi:238,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"25 to 34 years",a:[9131.3,12783.8],hi:177,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"35 years and older",a:[12783.8,null],hi:127,src:"Australian rheumatic fever guideline 2020, 80th centile"}],
   z:[
    {a:[0,365.25],b:[[null,"Not useful in the first year","In the first months the antibodies are the mother's, and streptococcal disease of the throat is rare. No limit exists for this age.","Do not order it. Look for another cause of the illness.","w"]]},
    {a:[365.25,1826.3],b:[
     [170,"Usual for the age","Rheumatic fever is rare under 3 years.","A fresh infection may not show yet. Repeat after 2 to 4 weeks if the picture fits.","n"],
     [340,"Raised","A streptococcus in the last weeks or months.","Only important with joint, heart or kidney signs. Examine heart and urine.","w"],
     [null,"Clearly raised","Recent infection likely.","Heart, joints, skin, urine, blood pressure. No treatment for the number alone.","b"]]},
    {a:[1826.3,5478.8],b:[
     [276,"Usual for the age","Schoolchildren meet streptococci often, so their normal limit is the highest of all ages.","Normal in about 1 of 4 to 5 with rheumatic fever: add anti-DNase B or repeat after 2 to 4 weeks.","n"],
     [552,"Raised","Infection in the last weeks or months, or a high personal level.","Look for the Jones criteria. In a healthy child: no treatment.","w"],
     [null,"More than twice the limit","Recent infection very likely.","Heart, joints, movements, skin, urine, blood pressure, ESR and CRP, ECG. No treatment for the number alone.","b"]]},
    {a:[5478.8,9131.3],b:[
     [238,"Usual for the age","It neither proves nor excludes a recent infection.","Repeat after 2 to 4 weeks if joint, heart or kidney signs fit.","n"],
     [476,"Raised","Infection in the last weeks or months.","Search for joint, heart and kidney signs.","w"],
     [null,"More than twice the limit","Recent infection very likely.","Urine, blood pressure, creatinine, heart. No treatment for the number alone.","b"]]},
    {a:[9131.3,12783.8],b:[
     [177,"Usual for the age","It neither proves nor excludes a recent infection.","Repeat after 2 to 4 weeks if joint, heart or kidney signs fit.","n"],
     [354,"Raised","Infection in the last weeks or months.","Search for joint, heart and kidney signs.","w"],
     [null,"More than twice the limit","Recent infection very likely.","Urine, blood pressure, creatinine, heart. No treatment for the number alone.","b"]]},
    {a:[12783.8,null],b:[
     [127,"Usual for the age","Adults meet streptococci less often.","Repeat after 2 to 4 weeks if the signs fit.","n"],
     [254,"Raised","Infection in the last weeks or months. Many laboratories still print a limit of 200 for adults.","Skin, throat, joints, urine.","w"],
     [null,"More than twice the limit","Recent infection very likely.","Urine, blood pressure, creatinine, heart. No treatment for the number alone.","b"]]}],
   note:"These limits mean that 80 of 100 healthy people are below. 20 healthy people of 100 are above. Limits differ by country: 217 in schoolchildren in Bangladesh, 262 in and around Delhi, about 390 in Uganda and Nigeria. No Bhutanese study was found. Use the limit on your report if your laboratory has its own."},
  {n:"Anti-DNase B",u:"U/mL",alt:[],v0:620,
   r:[
    {w:"Children, 1 to 4 years",a:[365.25,1826.3],hi:366,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"Children, 5 to 14 years",a:[1826.3,5478.8],hi:499,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"15 to 24 years",a:[5478.8,9131.3],hi:473,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"25 to 34 years",a:[9131.3,12783.8],hi:390,src:"Australian rheumatic fever guideline 2020, 80th centile"},
    {w:"35 years and older",a:[12783.8,null],hi:265,src:"Australian rheumatic fever guideline 2020, 80th centile"}],
   z:[
    {a:[0,365.25],b:[[null,"Not useful in the first year","In the first months the antibodies are the mother's, and streptococcal disease of the throat is rare. No limit exists for this age.","Do not order it. Look for another cause of the illness.","w"]]},
    {a:[365.25,1826.3],b:[[366,"Usual for the age","No sign of a recent infection.","Repeat with ASO after 2 to 4 weeks if needed.","n"],[null,"Raised","Infection of throat or skin in the last weeks or months.","Look at skin, urine, blood pressure, heart.","b"]]},
    {a:[1826.3,5478.8],b:[[499,"Usual for the age","No sign of a recent infection.","Repeat with ASO after 2 to 4 weeks if needed.","n"],[null,"Raised","Infection of throat or skin in the last weeks or months.","Look at skin, urine, blood pressure, heart.","b"]]},
    {a:[5478.8,9131.3],b:[[473,"Usual for the age","No sign of a recent infection.","Repeat with ASO after 2 to 4 weeks if needed.","n"],[null,"Raised","Infection of throat or skin in the last weeks or months.","Look at skin, urine, blood pressure, heart.","b"]]},
    {a:[9131.3,12783.8],b:[[390,"Usual for the age","No sign of a recent infection.","Repeat with ASO after 2 to 4 weeks if needed.","n"],[null,"Raised","Infection of throat or skin in the last weeks or months.","Look at skin, urine, blood pressure, heart.","b"]]},
    {a:[12783.8,null],b:[[265,"Usual for the age","No sign of a recent infection.","Repeat with ASO after 2 to 4 weeks if needed.","n"],[null,"Raised","Infection of throat or skin in the last weeks or months.","Look at skin, urine, blood pressure, heart.","b"]]}],
   note:"The better test after a skin infection. Limits depend strongly on the method: Delhi found only 134 in schoolchildren with another kit. Use the limit of your laboratory."}],
 what:[
  "Group A streptococci release a poison that breaks red cells, <b>streptolysin O</b>. The body answers with an antibody, <b>antistreptolysin O</b>. The test measures how much of this antibody is in the blood.",
  "It looks <b>backwards</b>. The titre starts to rise 1 to 2 weeks after the infection, is highest after 3 to 6 weeks and needs 6 to 12 months to return. At the time of the sore throat it is useless; when joints or kidneys fall ill weeks later the germ is gone and the antibody is the only trace.",
  "In the skin, fats bind the poison before the immune system sees it. This is why ASO often stays low after impetigo and infected scabies, and <b>anti-DNase B</b>, an antibody against another product, is the better test there."],
 flow:[
  ["Start from the disease","Migrating joint pain, new murmur, jerky movements, swollen face with dark urine. Without these do not order it."],
  ["Ask about the last 6 weeks","Sore throat, scarlet rash, impetigo, infected scabies. One third of children with rheumatic fever remember nothing."],
  ["Take ASO, with a throat swab","The swab can still be positive. Anti-DNase B too, if it can be sent."],
  ["Compare with the limit for the age","200 is not the right limit for a schoolchild."],
  ["Repeat after 2 to 4 weeks","A fourfold change proves a recent infection better than one high value."],
  ["Decide by the criteria","ASO is only the entry ticket for the Jones criteria. It is not one of the major or minor signs."]],
 key:[
  ["A high ASO is not rheumatic fever","It says that a streptococcus was here. The diagnosis needs two major signs, or one major and two minor."],
  ["No penicillin for a number","The Indian Academy of Pediatrics is clear: a high ASO without Jones criteria must not be treated and is no reason for monthly injections."],
  ["A normal ASO does not exclude it","About 1 in 4 to 5 patients with rheumatic fever have a normal ASO. Two tests together find more."],
  ["Chorea and slow carditis are exempt","They come months after the infection, when the titre has already fallen. They can be diagnosed without proof of streptococci."],
  ["Swollen face and dark urine: measure the pressure first","Nephritis after streptococci comes about 10 days after a sore throat and up to 3 weeks after a skin infection. Low C3 supports it more than ASO does."],
  ["Think of it in schoolchildren","Age 5 to 15 years, crowded rooms and repeated sore throats are the setting for rheumatic fever. One missed attack can cost a heart valve."],
  ["Follow-up","The national guideline asks for ASO, CBC and ESR every year in patients on penicillin prophylaxis. A new rise means a new infection: check whether injections were missed."]],
 hiT:"Raised ASO: what it can mean",
 loT:"Normal ASO although streptococci are suspected",
 hi:[
  ["Recent sore throat with group A streptococci","Antibody answer to streptolysin O.","Sore throat 1 to 6 weeks ago, no other sign. Nothing to treat now.","tonsillopharyngitis"],
  ["Scarlet fever","The same germ with a rash toxin.","Rough red rash, strawberry tongue, later peeling fingers.","scarlet-fever"],
  ["Acute rheumatic fever","The immune answer also hits heart, joints and brain.","Child of 5 to 15 years, joint pain that moves, murmur, ESR and CRP high, long PR interval."],
  ["Nephritis after streptococci","Immune complexes in the kidney filter.","Puffy face, cola urine, high pressure, low C3, creatinine up.","glomerular-adult"],
  ["Reactive arthritis after streptococci","Joint reaction without heart disease.","Joints do not move from one to the next, poor answer to aspirin or ibuprofen."],
  ["Healthy child in the school years","Many silent contacts.","One in five healthy children is over the limit. No signs, same value after 4 weeks."],
  ["Group C or G streptococci","They make the same poison.","Sore throat outbreak or skin infection; culture names the group."],
  ["Liver disease","Raised immunoglobulins and changed proteins disturb the test.","Jaundice, known hepatitis. Interpret with care."],
  ["High cholesterol or fatty blood","Fats neutralise the poison in the tube and imitate antibodies.","Milky serum. Use anti-DNase B."]],
 lo:[
  ["Too early","Antibodies need 1 to 2 weeks.","Sore throat this week. Take a swab, not a titre."],
  ["Skin infection","Skin fats block the poison.","Scars of impetigo, scabies. Anti-DNase B is raised in most of them.","ssti-child"],
  ["Early penicillin","Less antigen, weaker answer.","Treated in the first days."],
  ["Late: chorea, slow carditis","The titre has fallen after months.","Jerky hands, worse handwriting, months after a sore throat."],
  ["Weak antibody answer","1 in 4 to 5 patients simply do not make much.","Second sample after 2 to 4 weeks; second antibody."],
  ["Another disease","No streptococcus at all.","Lupus, viral arthritis, septic joint, leukaemia, endocarditis.","polyarthritis-approach"]],
 pat:[
  {h:"Time after the infection",hd:["Weeks","Throat swab","ASO","Anti-DNase B","What may appear"],rows:[
   ["0 to 1","Positive","Normal","Normal","Sore throat, scarlet fever"],
   ["1 to 3","Often negative","Rising","Starts to rise","Nephritis, first joint pain"],
   ["3 to 6","Usually negative","Peak","Rising","Rheumatic fever: fever, joints, carditis"],
   ["6 to 8","Negative","Starts to fall","Peak","Late carditis"],
   ["8 to 26","Negative","Normal or falling","Falling","Chorea"],
   ["Over 26","Negative","Back to usual","Back to usual","Silent valve disease"]]},
  {h:"Rheumatic fever: Jones criteria for areas with much disease",hd:["Kind","Sign"],rows:[
   ["Proof of streptococci","Raised or rising ASO or anti-DNase B, positive throat culture or rapid test, recent scarlet fever"],
   ["Major","Carditis (heard or seen by echo)"],
   ["Major","Arthritis of one or more joints, or pain in many joints when nothing else explains it"],
   ["Major","Chorea; ring-shaped rash; painless nodules"],
   ["Minor","Fever; pain in one joint; ESR 30 or more or CRP 30 mg/L (3.0 mg/dL) or more; long PR interval. Joint pain does not count when arthritis is already a major sign, nor the PR interval when carditis is"],
   ["First attack","Proof, and two major or one major with two minor"],
   ["Return of the disease","Proof, and two major, one major with two minor, or three minor"]]},
  {h:"Two kidney pictures after a throat infection",hd:["","After streptococci","IgA disease"],rows:[
   ["Time from the sore throat","About 10 days","1 to 2 days"],
   ["C3","Low, back to normal within 8 weeks in most","Normal"],
   ["ASO","Often raised","By chance only"],
   ["Return","Rare","Often, with each cold"]]}],
 sp:[
  ["Under 3 years","Strep throat and rheumatic fever are rare. A titre mostly shows the mother's antibodies in the first months. Look for other causes of joint pain."],
  ["Schoolchildren","Highest normal limits. A printed limit of 200 makes more than one healthy child in five look ill."],
  ["Adults","First attacks of rheumatic fever are uncommon in adults. Use a lower limit and think of other arthritis first."],
  ["Pregnancy","The test reads as usual. A woman with a murmur and old joint pain needs an echo more than a titre."],
  ["Skin disease","Infected scabies is a common start of nephritis in children. Treat the scabies in the whole family."],
  ["Patients on monthly penicillin","A rising titre asks about missed injections. It does not alone mean a new attack."]],
 crit:[
  ["Raised ASO with breathlessness, fast heart and a new murmur","Rheumatic carditis with heart failure","Bed rest, oxygen, chest film, ECG, echo, transfer to a hospital with a paediatrician or physician today."],
  ["Puffy face, dark urine, headache or fits","Nephritis with very high blood pressure and swelling of the brain","Measure the pressure now, stop fluids beyond losses, furosemide and pressure drug by protocol, potassium and creatinine, admit. One in five had a hypertensive emergency in a South Indian series."],
  ["One hot joint, fever, child refuses to move it","Septic arthritis until excluded, whatever the ASO is","Aspirate the joint. Do not call it rheumatic fever."],
  ["Urine output falls and creatinine rises over days to weeks","Rapidly progressive nephritis","Kidney unit the same day: biopsy and treatment within days save the kidney."]],
 pit:[
  ["ASO in every child with growing pains","One in five is above the limit. It leads to years of needless injections."],
  ["Limit of 200 for all ages","Use the limit for the age."],
  ["\"ASO positive\" from the latex slide","The slide has one limit, often 200. Ask for the titre by dilution."],
  ["Aspirin before the diagnosis","It clears the joints within days and hides how they move. Paracetamol first, if the child can bear it."],
  ["Repeating it to see if the treatment works","Penicillin does not lower the antibody. ESR and CRP show the activity."],
  ["Normal ASO, so the nephritis is not from streptococci","After skin infection it stays normal in many. Anti-DNase B and C3."],
  ["Milky serum","Fats give a false high value. Repeat fasting or use anti-DNase B."]],
 cs:[
  {who:"Girl, 9 years, 26 kg",
   story:"For two weeks one joint after the other has been swollen, warm and very painful: first the right knee, then the left ankle, now the wrist. Temperature 38.6 °C. She had a sore throat about a month ago. A soft blowing murmur at the apex, not known before.",
   rows:[["ASO titre","640","IU/mL","under 276","H"],["ESR","78","mm/h","2 to 9","H"],["CRP","64","mg/L","under 5","H"],["Haemoglobin","10.9","g/dL","11.5 to 14.7","L"],["White cell count","13.2","×10⁹/L","4.5 to 14.5",""],["ECG: PR interval 0.22 seconds"]],
   q:"What makes the diagnosis?",
   o:["Joints, carditis, fever, high ESR and a recent streptococcus: Jones criteria are met","The ASO of 640 alone","The low haemoglobin","Nothing yet; blood culture is not needed and she can go home"],
   w:"Two major signs, arthritis that moves and carditis, plus proof of streptococci. The ASO alone would show only a past sore throat, and a low haemoglobin fits many illnesses. Take blood cultures as well, because endocarditis also gives fever and a murmur.",
   st:[["Major signs","Moving arthritis (swollen joints, not only pain); new murmur"],["Minor signs","Fever, high ESR and CRP. The long PR interval (0.22 seconds) fits, but it is not counted again once carditis is a major sign"],["Proof","ASO more than twice the limit for her age"],["Clear the germ","Penicillin V 250 mg every 6 hours for 10 days (national guideline), or one injection of benzathine penicillin by weight: American dose 6 lakh units up to 27 kg, 12 lakh units above. The 24 lakh units printed in the national guideline have no weight beside them and are not a dose for a child of 26 kg"],["Protect the heart","Under 30 kg: benzathine penicillin 6 lakh units at each prophylaxis injection; echo; register her"]]},
  {who:"Boy, 11 years",
   story:"His knees hurt in the evening after football, never in the morning. No fever, no swelling. He grows fast. A private laboratory printed \"ASO positive, limit 200\". The mother was told that he needs an injection every 3 weeks until he is 21.",
   rows:[["ASO titre","260","IU/mL","under 276",""],["ESR","6","mm/h","2 to 9",""],["CRP","1","mg/L","under 5",""],["Haemoglobin","12.8","g/dL","11.5 to 14.7",""],["Heart sounds and ECG: normal"]],
   q:"What do you tell the mother?",
   o:["He is healthy; the value is usual for his age; no injections","He has mild rheumatic fever and needs the injections","Repeat ASO every month until it is under 200","Give penicillin for 10 days to be safe"],
   w:"260 is below the limit for 5 to 14 years, and he has no major sign. Pain after sport with a normal ESR is not rheumatic fever. Injections for ten years would harm more than help. Ten days of penicillin or a monthly titre would treat a number, not a boy.",
   st:[["The limit","200 comes from adults"],["The joints","No swelling, no morning pain"],["ESR and CRP normal","Active rheumatic fever almost always raises them; chorea is the exception"],["Examine once well","Heart, joints, hips"],["Come back if","Fever, swollen joint, breathlessness, jerky movements"]]},
  {who:"Boy, 6 years, 19 kg",
   story:"The eyes are swollen in the morning for three days and the urine looks like tea. He had itchy, crusted sores on legs and hands three weeks ago. Blood pressure 138/92. Since today a headache.",
   rows:[["ASO titre","180","IU/mL","under 276",""],["Creatinine","1.1","mg/dL","0.26 to 0.53","H"],["Potassium","5.6","mmol/L","3.6 to 5.3","H"],["Haemoglobin","11.0","g/dL","11.5 to 14.7","L"],["Urine: blood 3+, protein 2+, red cell casts"],["C3: low"]],
   q:"The ASO is normal. What now?",
   o:["Nephritis after a skin infection: admit, treat pressure and fluid now, send anti-DNase B if possible","Streptococci are excluded, so look for stones","Repeat ASO in four weeks and see him then","Steroid tablets and home"],
   w:"After infected scabies the ASO often stays normal. Swelling, casts, high pressure and low C3 make the diagnosis. The pressure with headache is the danger today: convulsions can follow, so four weeks of waiting is unsafe. Stones do not give casts or swollen eyes. Steroid tablets do not treat this nephritis and raise the pressure further.",
   st:[["Pressure first","138/92 is far too high at 6 years and he has a headache"],["Fluid","Weigh, limit salt and water, furosemide by protocol"],["Low C3","Must be normal again after 8 weeks, otherwise think of another nephritis"],["Potassium 5.6","It can climb fast while little urine flows: ECG, no potassium in fluids, repeat today"],["Family","Treat scabies in everybody"]]}],
 bt:{lv:"1111000",t:[
  "ASO is on the chemistry list that should be offered from Hospital 2 level upwards (Health Service Standard 2019). In small laboratories it is a latex slide with one fixed limit. Ask for dilution to get a titre.",
  "Anti-DNase B was not found in the national lists. Ask the referral laboratory.",
  "The Standard Treatment Guidelines 2024 list ASO for rheumatic fever and for acute nephritis, and as a yearly follow-up test for patients on prophylaxis.",
  "Prophylaxis in the guideline: benzathine penicillin 6 lakh units under 30 kg and 12 lakh units over 30 kg.",
  "Every child with a proven attack needs an echo and a place in a follow-up register, because the damage comes with the next attack."]},
 g:{bt:"STG 2024: proof of streptococci is recent scarlet fever, raised ASO or another antibody, or a positive throat culture. Treat with penicillin V 250 mg every 6 hours for 10 days or one injection of benzathine penicillin (24 lakh units printed, no dose by weight for children), then prophylaxis every month.",
  sa:"India, ICMR workflow 2024: throat culture or rapid test positive, or ASO over 320 units. Indian Academy of Pediatrics 2008: over 333 in children and over 250 in adults counts as raised; high ASO alone is not treated. Healthy children of 5 to 15 years: limit 217 in Bangladesh and 262 around Delhi.",
  int:"Jones criteria 2015: a raised or rising titre is better proof than one value. Australian guideline 2020: limits by age as on this page, two samples 2 to 4 weeks apart. CDC: chorea and slow carditis do not need proof of infection."},
 q:[
  {q:"A healthy girl of 8 years has an ASO of 420 at a check before school sports. Heart, joints and urine are normal. What do you do?",o:["Nothing more; explain and record it","Penicillin every 3 weeks","Echo every month","Tonsils out"],w:"A high value without disease shows only a past contact. One healthy child in five is above the limit."},
  {q:"A boy has had a sore throat for two days. Which test helps today?",o:["Throat swab or rapid test","ASO","Anti-DNase B","C3"],w:"Antibodies start to rise only after 1 to 2 weeks."},
  {q:"A girl of 12 years has jerky hands and changed handwriting. ASO is 150. Is rheumatic chorea excluded?",o:["No, the titre has often fallen when chorea appears","Yes, ASO under 276 excludes it","Yes, chorea always comes with fever","No, but only if CRP is high"],w:"Chorea comes months after the infection. The Jones criteria accept it without proof of streptococci."},
  {q:"Which finding proves a recent streptococcal infection best?",o:["ASO 160, then 700 after three weeks","ASO 300 once","A red throat","ESR 60"],w:"A fourfold rise between two samples shows that the contact was recent."}],
 src:[
  ["Ministry of Health, Bhutan. Standard Treatment Guidelines 2024","https://moh.gov.bt/wp-content/uploads/2026/03/Standard-Treatment-Guidelines-2024.pdf"],
  ["Ministry of Health, Bhutan. Health Service Standard 2019","https://moh.gov.bt/wp-content/uploads/2025/01/Health-Service-Standard_2019.pdf"],
  ["Indian Academy of Pediatrics. Consensus on rheumatic fever, 2008","https://indianpediatrics.net/july2008/july-565-573.htm"],
  ["ASO limits in schoolchildren, Bangladesh. SAGE Open Med 2022","https://doi.org/10.1177/20503121221108558"],
  ["ASO and anti-DNase B limits around Delhi. Ann Pediatr Cardiol 2019","https://doaj.org/article/605b2064adca492d93960033dc3c21f6"],
  ["Nephritis after infection in South India. Indian J Pediatr 2015","https://doi.org/10.1007/s12098-015-1752-0"],
  ["ICMR. Standard treatment workflow, acute rheumatic fever, 2024","https://icmr.gov.in/icmrobject/uploads/STWs/1726651147_1_acute_rheumatic_fever.pdf"],
  ["Prevention of rheumatic fever, summary of the American Heart Association. Am Fam Physician 2010","https://www.aafp.org/pubs/afp/issues/2010/0201/p346.html"],
  ["Rheumatic Heart Disease Australia. Guideline 2020","https://www.rhdaustralia.org.au/arf-rhd-guideline"],
  ["Streptococcal antibodies by age, Fiji. Clin Vaccine Immunol 2009","https://doi.org/10.1128/cvi.00291-08"],
  ["Streptococcal antibodies, Uganda. Arch Dis Child 2020","https://doi.org/10.1136/archdischild-2020-318859"],
  ["ASO limits, Nigeria. Int J Cardiol Cardiovasc Risk Prev 2024","https://doi.org/10.1016/j.ijcrp.2024.200256"],
  ["Titres in rheumatic fever, New Zealand. Pediatr Infect Dis J 2019","https://doi.org/10.1097/inf.0000000000002190"],
  ["Sensitivity of streptococcal antibodies. J Infect 2018","https://doi.org/10.1016/j.jinf.2017.12.008"],
  ["Skin fats and streptolysin O. J Exp Med 1976","https://doi.org/10.1084/jem.144.3.754"],
  ["CDC. Diagnosing acute rheumatic fever","https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/diagnosing-acute-rheumatic-fever.html"],
  ["CDC. Nephritis after streptococcal infection","https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/post-streptococcal-glomerulonephritis.html"],
  ["MSD Manual Professional. Glomerulonephritis after infection","https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/postinfectious-glomerulonephritis-pign"],
  ["GPnotebook. Antistreptolysin O titre","https://gpnotebook.com/en-GB/pages/infectious-disease/anti-streptolysin-o-titre"]]}
]);
