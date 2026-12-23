/* Clinical Quest cases, set 460 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: liver, herd, groin and last days.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "amoebic-liver-abscess-36m-left-lobe-hydatid-needle",
   "chapter": "amoebiasis",
   "chapterTitle": "Amoebiasis (Amoebic Dysentery)",
   "title": "A hole in the liver",
   "teaser": "A 36-year-old construction worker in Samtse has fever and pain under the right ribs for ten days. He had bloody stools last month. The scan shows a 9 cm hole in his liver. 'Put in a needle,' says one. 'Cancer,' says another.",
   "specialty": "Gastroenterology / Infectious disease",
   "hue": 35,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Metronidazole First",
   "diagnosis": "Amoebic liver abscess",
   "patient": "Man, 36 (58 kg)",
   "setting": "Hospital, Samtse",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "104",
    "BP": "116/72",
    "WBC": "17,400"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It can burst into the chest, belly or heart sac."
   },
   "objectives": [
    {
     "t": "Separate the causes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right drugs in order",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when to use a needle",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Fever</b>, right rib pain, and <b>bloody stools</b> a month ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stools, water, toilets, alcohol, dogs and sheep, weight, cough, shoulder pain, jaundice, travel, HIV",
       "a": "<b>Bloody mucus stools 5 weeks ago; drinks stream water; four men, one pit toilet; little alcohol; no dogs; pain goes to the right shoulder; no jaundice.</b>",
       "k": "key",
       "min": 1,
       "why": "Only about a third recall dysentery; dogs and sheep would raise hydatid; shoulder pain shows that it is near the diaphragm.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Liver, tap between ribs, lungs, heart, belly, colour, spine of ribs",
       "a": "<b>Liver 5 cm, very sore when tapped over the right ribs; right base dull; heart sounds clear; belly soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear heart sounds matter, as a left abscess can burst into the heart sac; a soft belly means no rupture.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>One 9 cm hole at the right top, smooth, low echoes, 2 cm from the surface; no inner walls or daughter cysts.</b>",
       "k": "key",
       "why": "One, right-sided, is amoebic; many holes suggest bacteria; inner walls suggest hydatid.",
       "sec": "invest"
      },
      {
       "t": "Amoebic antibody; blood cultures; liver tests",
       "tier": 1,
       "tat": 30,
       "a": "<b>Antibody strongly positive; cultures negative; ALP 280; bilirubin 1.1.</b>",
       "k": "key",
       "why": "The antibody is positive in over 90%, while stool is often negative.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "What is it?",
     "sec": "complications",
     "teach": "Amoebic: young man, single right lobe, serology +, past dysentery. Pyogenic: older, biliary/DM, multiple, culture +. Hydatid: walls/daughters: never blind needle.",
     "options": [
      {
       "t": "Amoebic liver abscess",
       "ok": true,
       "why": "Young man, one hole at the right, bloody stools, and a positive antibody.",
       "ref": "Amoebiasis chapter, complications and tests"
      },
      {
       "t": "Liver cancer",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It does not begin with ten days of fever and this antibody."
      },
      {
       "t": "Hydatid cyst",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "There are no inner walls, and he has high fever."
      },
      {
       "t": "Gallstones",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The gall bladder is not the site."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drug",
     "q": "Which drug, and for how long?",
     "sec": "manage",
     "teach": "Metronidazole: 400 mg TDS × 5 d is the STG dysentery course; liver abscess: 750–800 mg TDS × 7–10 days (Merck/WHO; dose STANDARD) or tinidazole 2 g daily × 3–5 days. No alcohol.",
     "options": [
      {
       "t": "Metronidazole 800 mg three times daily for 10 days, no alcohol",
       "ok": true,
       "why": "The short low course is for the gut; the liver needs more.",
       "ref": "Amoebiasis chapter, manage; liver dose STANDARD"
      },
      {
       "t": "Metronidazole 400 mg for one day",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "One day leaves live amoebae behind."
      },
      {
       "t": "Ceftriaxone only",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It does not kill amoebae."
      },
      {
       "t": "Albendazole",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is for worms and hydatid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Needle",
     "multi": true,
     "q": "When would you put in a needle? Select all.",
     "sec": "manage",
     "teach": "No routine. Aspirate: no response in 3–5 days, rupture imminent (large, thin rim < 1 cm), left lobe large, doubt of pyogenic; under US, after hydatid excluded.",
     "options": [
      {
       "t": "No better after 3–5 days of the drug",
       "ok": true,
       "why": "It may be bacteria, or too large to heal alone.",
       "ref": "Amoebiasis chapter, manage; days STANDARD"
      },
      {
       "t": "About to burst, above all in the left lobe near the heart",
       "ok": true,
       "why": "A burst into the heart sac kills.",
       "ref": "Amoebiasis chapter, manage; left-lobe rule STANDARD"
      },
      {
       "t": "Bacteria seem likely",
       "ok": true,
       "why": "Bacterial pus needs drainage.",
       "ref": "Amoebiasis chapter, manage"
      },
      {
       "t": "Every abscess on day 1",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Most heal with the drug alone."
      },
      {
       "t": "Before hydatid is excluded",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can spread cysts, and cause fatal allergy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "The fever is gone in three days. Is treatment complete?",
     "sec": "manage",
     "teach": "No: luminal drug (paromomycin 25–35 mg/kg/day in 3 doses × 7 d or diloxanide 500 mg TDS × 10 d) to clear cysts, not on NEML: obtain. Family/household stool, latrine, boil water. Scan hole takes months.",
     "options": [
      {
       "t": "No: he needs a second drug for the gut, such as diloxanide or paromomycin, and his housemates need testing",
       "ok": true,
       "why": "Metronidazole leaves cysts in the bowel, and it can return.",
       "ref": "Amoebiasis chapter, luminal drug"
      },
      {
       "t": "Yes: he is cured",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Without the second drug about one in ten relapses."
      },
      {
       "t": "Continue metronidazole for 6 months",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It can damage his nerves."
      },
      {
       "t": "Repeat until the scan is empty",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "The hole takes months to fill, and this is normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden",
     "q": "Another man with the same abscess suddenly coughs up a cupful of brown, anchovy-like fluid. What is it?",
     "sec": "complications",
     "teach": "Rupture into the bronchus: often self-drains: metronidazole, posture, X-ray; into pleura: drain; peritoneum/pericardium: emergency.",
     "options": [
      {
       "t": "The abscess has burst into the lung: position him, X-ray, continue metronidazole, drain if fluid lies in the chest",
       "ok": true,
       "why": "It may drain itself, but needs watching.",
       "ref": "Amoebiasis chapter, complications"
      },
      {
       "t": "TB: start four drugs",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The brown fluid comes from the liver."
      },
      {
       "t": "Vomited chocolate",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He coughed it up, and did not vomit."
      },
      {
       "t": "Remove the lung",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Such surgery is not needed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fever + right rib pain + past dysentery in a young man = amoebic abscess.</b></li><li>Metronidazole works within 3–5 days; if not, use a needle.</li><li>Exclude hydatid before any needle.</li><li>Second drug for the gut, and clean water for all.</li></ul>"
  });

  add({
   "id": "brucellosis-48f-yak-herder-spine-tb-steroid-lab-warning",
   "chapter": "brucellosis",
   "chapterTitle": "Brucellosis — all ages",
   "title": "Sweats that smell of hay",
   "teaser": "A 48-year-old yak herder from Merak has had fever that comes and goes for four months, with drenching sweats and low back pain. She drinks raw milk, and helped a yak that lost its calf. She is on TB tablets, 'without improvement', and wants a steroid injection.",
   "specialty": "Infectious disease",
   "hue": 75,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Lost Calf",
   "diagnosis": "Brucellosis with spondylitis",
   "patient": "Woman, 48 (54 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.6 °C",
    "Pulse": "76",
    "BP": "112/70",
    "ESR": "58"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It is entering her spine, heart valve or brain."
   },
   "objectives": [
    {
     "t": "Ask about animals",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Confirm safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat long enough and stop the source",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Fever that comes and goes</b>, sweats, back pain, <b>raw milk</b> and an aborted calf.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Animals, births, milk, cheese, others ill, TB contact, urine, legs, periods, pregnancy, joint, mood",
       "a": "<b>Yaks; pulled a dead calf with bare hands 5 months ago; raw milk daily; husband has a swollen testicle; no TB contact; no period for 2 years; legs normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A dead calf, raw milk and a husband with a swollen testicle make the diagnosis almost by themselves.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Spine, hips, power, saddle, liver, spleen, murmur, nodes, joints",
       "a": "<b>Sore over L4; no hump; power and saddle normal; spleen 3 cm; no murmur.</b>",
       "k": "key",
       "min": 1,
       "why": "No hump and normal legs argue against advanced TB; a murmur would mean endocarditis, the main killer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures, with the laboratory WARNED",
       "tier": 1,
       "tat": 20,
       "a": "<b>Three sets: small rods on day 6: Brucella.</b>",
       "k": "key",
       "why": "The germ infects laboratory staff easily, so they must know.",
       "sec": "invest"
      },
      {
       "t": "Brucella agglutination; Xpert; MRI of the spine",
       "tier": 1,
       "tat": 40,
       "a": "<b>Titre 1:640; Xpert negative; L4 upper corner worn, disc mostly kept, no abscess.</b>",
       "k": "key",
       "why": "TB eats the disc and makes abscesses; Brucella tends to spare it.",
       "sec": "invest"
      },
      {
       "t": "Echo, liver tests, HIV",
       "tier": 2,
       "tat": 40,
       "a": "<b>Valves normal; ALT 88; HIV negative.</b>",
       "k": "key",
       "why": "Valves are checked, as infection there needs surgery.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is it?",
     "sec": "ddx",
     "teach": "Undulant fever, sweats, back pain, spleen, relative bradycardia + raw milk/abortion = brucellosis.",
     "options": [
      {
       "t": "Brucellosis in the spine",
       "ok": true,
       "why": "Exposure, culture and titre agree.",
       "ref": "Brucellosis chapter, presentation and tests"
      },
      {
       "t": "TB that needs more time",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Xpert is negative, and no gain in 2 months."
      },
      {
       "t": "Simple back strain",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not cause fever for 4 months."
      },
      {
       "t": "Lymphoma for certain",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The culture has given the answer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lab",
     "q": "What must you write on the blood culture form?",
     "sec": "invest",
     "teach": "'Suspected Brucella': BSL-2/3 precautions; one of the commonest lab-acquired infections; prolonged incubation.",
     "options": [
      {
       "t": "'Suspected Brucella', and phone the laboratory",
       "ok": true,
       "why": "Sniffing an open plate can infect them.",
       "ref": "Brucellosis chapter, tests"
      },
      {
       "t": "Nothing special",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It puts workers at risk, and the germ may be missed."
      },
      {
       "t": "'Urgent' only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "They would not know to protect themselves."
      },
      {
       "t": "Do not send it, as it is dangerous",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "Culture is the best proof, and is safe with warning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "What treatment does her spine need?",
     "sec": "manage",
     "teach": "Spondylitis: gentamicin 5 mg/kg = 270 mg daily 7–14 days + doxycycline 100 mg BD + rifampicin 600–900 mg daily for 12 weeks. (Uncomplicated: 6 weeks.) Watch kidney.",
     "options": [
      {
       "t": "Gentamicin 270 mg daily for 7–14 days, with doxycycline and rifampicin for 12 weeks",
       "ok": true,
       "why": "5 mg/kg × 54 kg; the spine needs three drugs and twice the time.",
       "ref": "Brucellosis chapter, manage 2"
      },
      {
       "t": "Doxycycline alone for 2 weeks",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "One drug for 2 weeks relapses in many."
      },
      {
       "t": "Ceftriaxone for a week",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is weak against this germ inside cells."
      },
      {
       "t": "Steroid injection into the back",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A steroid feeds the infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family",
     "multi": true,
     "q": "What do you do for the family and herd? Select all.",
     "sec": "complications",
     "teach": "Husband: orchitis: test, treat 6 weeks. Boil milk. Gloves for births; bury/burn aborted material; vets: test, vaccinate; notify (zoonosis).",
     "options": [
      {
       "t": "Test and treat her husband",
       "ok": true,
       "why": "His swollen testicle is the same disease.",
       "ref": "Brucellosis chapter, complications and groups"
      },
      {
       "t": "Boil all milk; gloves and mask for births; do not touch dead calves",
       "ok": true,
       "why": "This is how it reaches people.",
       "ref": "Brucellosis chapter, prevention"
      },
      {
       "t": "Report to health and livestock officers",
       "ok": true,
       "why": "More herds and people may be affected.",
       "ref": "Brucellosis chapter, Bhutan zoonoses guideline"
      },
      {
       "t": "Kill all yaks at once",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The livestock office must test first."
      },
      {
       "t": "Isolate her from her children",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It almost never spreads between people."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnant",
     "scene": "<p>Next: her <b>niece, 20 weeks pregnant</b>, has the same fever with a positive culture.</p>",
     "q": "What do you give?",
     "sec": "populations",
     "teach": "< 36 weeks: rifampicin + cotrimoxazole 960 mg BD + folic acid × 6 weeks. ≥ 36 weeks: rifampicin only until birth. No doxycycline, no gentamicin.",
     "options": [
      {
       "t": "Rifampicin with co-trimoxazole 960 mg twice daily and folic acid, for 6 weeks",
       "ok": true,
       "why": "It protects the pregnancy from loss.",
       "ref": "Brucellosis chapter, manage 1"
      },
      {
       "t": "Doxycycline and gentamicin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They harm the baby's teeth and ears."
      },
      {
       "t": "Treat after birth",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Untreated, she may lose the baby."
      },
      {
       "t": "Co-trimoxazole at 38 weeks as well",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Near birth it can cause brain jaundice."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Long fever + sweats + back pain: 'Raw milk? Lost calves?'</b></li><li>Warn the laboratory.</li><li>Six weeks of two drugs; spine: 12 weeks of three.</li><li>Boil the milk, glove the birth, tell the vet.</li></ul>"
  });

  add({
   "id": "femoral-hernia-76f-vomiting-dementia-groin-hidden",
   "chapter": "acute-abdomen-adult",
   "chapterTitle": "Acute Abdomen: Bowel Obstruction & Perforation — Adults",
   "title": "Nobody looked at her groin",
   "teaser": "A 76-year-old thin widow from Lhuentse has vomited for three days. She says little, and has mild memory loss. She was treated for gastroenteritis, then for constipation with enemas. Today the vomit is brown and smells of stool.",
   "specialty": "Surgery",
   "hue": 20,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lift the Blanket",
   "diagnosis": "Strangulated femoral hernia with small bowel obstruction",
   "patient": "Woman, 76 (41 kg)",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "90/54",
    "Pulse": "124",
    "Lactate": "4.9",
    "Temp": "38.2 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A loop of bowel is dying in her groin."
   },
   "objectives": [
    {
     "t": "Find the cause by looking",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Resuscitate and operate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Decide with her, and care after",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Three days of vomiting</b>, a swollen belly, and <b>brown vomit</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain pattern, last gas and stool, vomit colour, operations, lumps, drugs, heart, wishes, who knows her",
       "a": "<b>Cramps, now constant pain; no gas for 2 days; never operated; niece says 'she hides a lump and is shy'; no blood thinner; lives alone, gardens.</b>",
       "k": "key",
       "min": 1,
       "why": "No past operation makes adhesions unlikely, so look for a hernia; pain that becomes constant means that the bowel is dying.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly, all scars, both groins and below the fold with the blanket off, rectum, lungs, mind",
       "a": "<b>Belly swollen and high-pitched; 3 cm hard, red, sore lump below and outside the right pubic bone; rectum empty.</b>",
       "k": "key",
       "min": 1,
       "why": "Below and outside the pubic bone is a femoral hernia; an empty rectum argues against constipation.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, potassium, creatinine, CBC",
       "tier": 1,
       "tat": 15,
       "a": "<b>Lactate 4.9; K 2.7; creatinine 2.4; WBC 19,800.</b>",
       "k": "key",
       "why": "Lactate and white cells suggest dead bowel; low potassium needs care before anaesthesia.",
       "sec": "invest"
      },
      {
       "t": "Belly X-ray or CT",
       "tier": 2,
       "tat": 20,
       "a": "<b>Loops of small bowel, ending in the right groin.</b>",
       "k": "key",
       "why": "It confirms, but must not delay surgery when the lump is clear.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Missed",
     "q": "What was missed?",
     "sec": "complications",
     "teach": "Obstruction in a never-operated abdomen: groins! Femoral hernia: thin old women, strangulates early.",
     "options": [
      {
       "t": "A strangulated femoral hernia, as her groin was never examined",
       "ok": true,
       "why": "The lump, constant pain and lactate say so.",
       "ref": "Acute abdomen chapter, presentation and complications"
      },
      {
       "t": "Gastroenteritis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She has had no stool or gas for 2 days."
      },
      {
       "t": "Constipation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The rectum is empty, and vomit smells of stool."
      },
      {
       "t": "A swollen node: antibiotics",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A node does not block the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First hour",
     "multi": true,
     "q": "What do you do in the first hour? Select all.",
     "sec": "manage",
     "teach": "O2, RL 500 mL boluses (small lady: 250–500 with reassess), NG free drainage, catheter, KCl once urine (≤ 10 mmol/h), paracetamol (15 mg/kg = 600 mg) + morphine 1–2.5 mg, ceftriaxone 2 g + metronidazole 500 mg.",
     "options": [
      {
       "t": "Stomach tube on free drainage and nil by mouth",
       "ok": true,
       "why": "It prevents fatal inhalation of vomit.",
       "ref": "Acute abdomen chapter, first hour"
      },
      {
       "t": "Ringer's lactate 250–500 mL boluses with reassessment; potassium by slow drip once she passes urine",
       "ok": true,
       "why": "She is dry, small and old.",
       "ref": "Acute abdomen chapter, first hour"
      },
      {
       "t": "Ceftriaxone 2 g and metronidazole 500 mg IV",
       "ok": true,
       "why": "The bowel wall is dying and leaking germs.",
       "ref": "Acute abdomen chapter, first hour"
      },
      {
       "t": "Another enema",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It adds pressure to a blocked bowel."
      },
      {
       "t": "Metoclopramide for the vomiting",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It drives the bowel against the block."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Push",
     "q": "A colleague wants to push the lump back. Do you allow it?",
     "sec": "complications",
     "teach": "Never reduce a red, tender, strangulated hernia: dead bowel returns to the belly. Surgery within hours; bowel resection.",
     "options": [
      {
       "t": "No: dead bowel would be hidden inside her; operate within hours",
       "ok": true,
       "why": "The red, hard lump is already strangulated.",
       "ref": "Acute abdomen chapter, complications; reduction rule STANDARD"
      },
      {
       "t": "Yes, with sedation",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Dead bowel would then burst in her belly."
      },
      {
       "t": "Yes, with ice",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The danger is the same with ice."
      },
      {
       "t": "Watch for 72 hours with a tube",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "That is for adhesions without danger signs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Consent",
     "q": "She has mild memory loss, and says, 'I do not want a bag, but I want to live.' What do you do?",
     "sec": "populations",
     "teach": "Capacity is decision-specific: explain simply, check understanding, include niece; she decides. Discuss a stoma chance, CPR, goals. Do not exclude by age.",
     "options": [
      {
       "t": "Explain in simple words, check that she understands, include her niece, and follow her choice",
       "ok": true,
       "why": "Memory loss does not remove her right to decide.",
       "ref": "STANDARD (not in chapter): capacity"
      },
      {
       "t": "Ask only the niece",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "She can speak for herself."
      },
      {
       "t": "Refuse surgery because of age",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She gardens and lives alone."
      },
      {
       "t": "Promise that there will be no bag",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It is a promise you may break."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "q": "Day 2 after surgery: she sees insects on the wall and pulls her drip. What do you do?",
     "sec": "complications",
     "teach": "Delirium: causes: pain, infection, urine, sodium, drugs, hypoxia; niece present, glasses, light; no benzodiazepine; haloperidol 0.5 mg only if danger.",
     "options": [
      {
       "t": "Look for pain, infection, low oxygen, full bladder and drug effects; niece at her side, glasses, light",
       "ok": true,
       "why": "Delirium is a sign, and has a cause to find.",
       "ref": "Delirium chapter, manage"
      },
      {
       "t": "Diazepam 10 mg",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It deepens delirium, and stops her breathing."
      },
      {
       "t": "Tie her hands",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It increases fear and injuries."
      },
      {
       "t": "It is her dementia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It started yesterday, so it is delirium."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting + swollen belly: take off the blanket and feel both groins, below the fold too.</b></li><li>Never operated + obstruction = hernia until excluded.</li><li>Tube, fluid, potassium, antibiotics, theatre within hours. Do not push a red lump back.</li><li>Ask her, not only the family.</li></ul>"
  });

  add({
   "id": "palliative-61m-morphine-start-breathlessness-family-bleed",
   "chapter": "palliative-care",
   "chapterTitle": "Palliative and end-of-life care",
   "title": "He wants to go home to his hut",
   "teaser": "A 61-year-old man from Lhuentse with stomach cancer that has spread is in severe pain. He gets tramadol 'when he shouts'. The ward fears that morphine will 'kill him or make him an addict'. His son wants another drip, and asks you not to tell him the truth.",
   "specialty": "Palliative care",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before He Shouts",
   "diagnosis": "Severe cancer pain at the end of life",
   "patient": "Man, 61 (47 kg)",
   "setting": "District hospital",
   "vitals": {
    "Pain": "9/10",
    "RR": "18",
    "Creatinine": "0.9 mg/dL",
    "Calcium": "9.8 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each day of pain takes away the days he has left."
   },
   "objectives": [
    {
     "t": "Control pain by the clock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell the truth kindly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan a safe death at home",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Pain 9 out of 10</b>, treated only when he shouts, and a <b>wish to go home</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain by type, what helps, bowels, vomiting, sleep, breath, fears, what he knows, wishes, home, faith, money",
       "a": "<b>Constant deep pain with burning to the back; tramadol helps for an hour; no stool for 6 days; sleeps 2 hours; 'I know I am dying; I want my hut and my lama'.</b>",
       "k": "key",
       "min": 1,
       "why": "He already knows; burning pain needs an added drug; constipation must be treated before morphine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly, rectum, legs, spine, mouth, skin, breathing, jaundice, mind",
       "a": "<b>Hard mass; stool in the rectum; legs strong, spine not sore; mouth white with thrush; mind clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Strong legs and a painless spine exclude cord pressure; thrush makes eating painful, and is easily treated.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Only tests that would change care: calcium, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Calcium 9.8; creatinine 0.9.</b>",
       "k": "key",
       "why": "High calcium mimics dying, and weak kidneys change the morphine dose.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Morphine",
     "q": "Pain is 9/10 on tramadol. How do you start morphine?",
     "sec": "manage",
     "teach": "Step 3: oral morphine 5 mg every 4 h by the clock (2.5 mg if frail; 47 kg, had tramadol: 5 mg), double at bedtime, same dose for breakthrough up to hourly; + paracetamol; amitriptyline 10–25 mg for burning; increase 30–50%.",
     "options": [
      {
       "t": "Oral morphine 5 mg every 4 hours by the clock, the same dose extra for breakthrough, with paracetamol; stop tramadol",
       "ok": true,
       "why": "By the clock it prevents pain, rather than chasing it.",
       "ref": "Palliative chapter, starting and titrating morphine"
      },
      {
       "t": "Morphine only when he shouts",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It leaves him in pain most of the day."
      },
      {
       "t": "Morphine 50 mg every 4 hours",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the starting dose."
      },
      {
       "t": "Pethidine injections every 6 hours",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is short-acting and causes fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "With it",
     "multi": true,
     "q": "What must go with morphine? Select all.",
     "sec": "complications",
     "teach": "Regular laxative always (senna 15 mg nocte ± lactulose), antiemetic for first days (metoclopramide unless obstructed/haloperidol 0.5–1.5 mg), breakthrough, education. Thrush: nystatin/fluconazole.",
     "options": [
      {
       "t": "Senna or lactulose every day, after clearing the rectum",
       "ok": true,
       "why": "Nearly all patients get constipated, and it does not wear off.",
       "ref": "Palliative chapter, complications and drugs"
      },
      {
       "t": "Medicine for nausea for the first days; treat the mouth thrush",
       "ok": true,
       "why": "Nausea fades within a week; thrush stops him eating.",
       "ref": "Palliative chapter, complications; thrush STANDARD"
      },
      {
       "t": "Amitriptyline 10–25 mg at night for the burning pain",
       "ok": true,
       "why": "Nerve pain needs its own drug.",
       "ref": "Palliative chapter, neuropathic pain; dose STANDARD"
      },
      {
       "t": "Naloxone at each bedside dose",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It would take away his relief."
      },
      {
       "t": "A laxative only if he complains",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "By then the bowel is blocked."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fear",
     "q": "The nurse says, 'Morphine will kill him.' How do you answer?",
     "sec": "drugs",
     "teach": "Titrated morphine does not shorten life; addiction is rare in cancer pain; sleepiness fades in 2–3 days; watch rate < 8 + not rousable.",
     "options": [
      {
       "t": "At the right dose it does not shorten life or cause addiction in cancer pain; watch for deep sleep and slow breathing",
       "ok": true,
       "why": "Untreated pain is the greater harm.",
       "ref": "Palliative chapter, drugs; evidence STANDARD"
      },
      {
       "t": "You are right: avoid it",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Avoiding it leaves him in agony."
      },
      {
       "t": "Save it for the last day",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "He needs it now, and for as long as he lives."
      },
      {
       "t": "Give it without telling anyone",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The family and nurses must understand it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Truth",
     "q": "His son says, 'Do not tell him.' What do you do?",
     "sec": "presentation",
     "teach": "Ask what he knows and wants to know; he already knows. Family meeting; permission; no lies; hope: comfort, time at home. More IV drips add swelling and do not help.",
     "options": [
      {
       "t": "Listen to the son's fear, then ask the father what he knows and wants, and bring them together",
       "ok": true,
       "why": "He already knows, and silence leaves him alone.",
       "ref": "Palliative chapter, communication"
      },
      {
       "t": "Promise the son to lie",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He loses trust, and his chance to say goodbye."
      },
      {
       "t": "Tell the father everything in the corridor",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Truth needs time and a private place."
      },
      {
       "t": "Refuse to talk to the son",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "He is afraid, and will be his carer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "q": "He goes home tomorrow. What must be ready?",
     "sec": "manage",
     "teach": "Morphine supply + written times, breakthrough, laxative; injectable/sublingual for last days; breathlessness: fan, morphine; bleeding: dark towels, midazolam 2.5–5 mg; BHU phone, visits; who to call at death; lama; family support.",
     "options": [
      {
       "t": "Enough morphine with written times, a plan for breathlessness, bleeding and the last hours, BHU visits, a phone number, and his lama",
       "ok": true,
       "why": "A good death at home needs preparation.",
       "ref": "Palliative chapter, manage and home care"
      },
      {
       "t": "A drip stand and saline",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It adds swelling and does not help him."
      },
      {
       "t": "Nothing, as nothing can be done",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "There is much to do, until the last breath and after."
      },
      {
       "t": "Tell him to come back if he worsens",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He would die on the road."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cancer pain: morphine by mouth, by the clock, with a laxative.</b></li><li>Start 2.5–5 mg; the same dose for breakthrough; raise by a third to a half.</li><li>Ask what he knows. Do not lie.</li><li>Home needs a plan: drugs, dark towels, a phone number, his faith.</li></ul>"
  });

  add({
   "id": "delirium-79m-quiet-hip-tramadol-retention-haloperidol-parkinson",
   "chapter": "delirium-adult",
   "chapterTitle": "Delirium — Acute Confusion in Adults",
   "title": "The quiet patient in bed nine",
   "teaser": "A 79-year-old man with Parkinson disease had hip surgery in Bumthang two days ago. Yesterday he shouted and got haloperidol. Today he is stiff and silent. 'He is finally resting,' says the ward. He has not eaten, drunk or passed urine since morning.",
   "specialty": "Geriatrics",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Quiet Is Not Well",
   "diagnosis": "Hypoactive delirium with several causes, made worse by haloperidol",
   "patient": "Man, 79 (55 kg)",
   "setting": "Surgical ward",
   "vitals": {
    "Temp": "37.9 °C",
    "RR": "26",
    "SpO2": "88%",
    "Sodium": "124"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Quiet delirium is missed most often, and kills most."
   },
   "objectives": [
    {
     "t": "Recognise quiet delirium",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find and treat every cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent it in the next patient",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Silent, stiff, not drinking</b>, two days after surgery.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before the operation, change hour by hour, all drugs given and missed, alcohol, falls, pain, glasses, hearing aid, stool",
       "a": "<b>Read his prayers daily before; confused since the first night; Parkinson tablets missed for 2 days ('nil by mouth'); tramadol and haloperidol given; no alcohol; hearing aid in a drawer; no stool for 5 days.</b>",
       "k": "key",
       "min": 1,
       "why": "Sudden change from clear means delirium, not dementia; missed Parkinson tablets and haloperidol together lock the body.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attention, stiffness, chest, bladder, rectum, wound, legs, head, weakness on one side, mouth",
       "a": "<b>Cannot say the months backwards; very stiff; crackles on the right; bladder at the navel; rectum full; no weak side; no head wound; calves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Failure of attention is the core sign; no weak side or head wound makes stroke and bleeding less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "4AT, glucose, sodium, calcium, creatinine, CBC, urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>4AT 9; Na 124; glucose 96; creatinine 1.7; WBC 16,000; CK 900.</b>",
       "k": "key",
       "why": "A score of 4 or more means likely delirium; CK is checked because of stiffness and fever after haloperidol.",
       "sec": "invest"
      },
      {
       "t": "Bladder scan, chest X-ray, ECG",
       "tier": 1,
       "tat": 15,
       "a": "<b>950 mL; right lower shadow; QTc 490 ms.</b>",
       "k": "key",
       "why": "Full bladder and pneumonia are two causes that can be treated today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Resting?",
     "q": "Is he resting?",
     "sec": "presentation",
     "teach": "Hypoactive delirium: sleepy, silent, inattentive: worst outcome. 4AT ≥ 4.",
     "options": [
      {
       "t": "No: quiet delirium, an emergency",
       "ok": true,
       "why": "He cannot attend, and changed within days.",
       "ref": "Delirium chapter, presentation and tests"
      },
      {
       "t": "Yes, let him sleep",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He has low oxygen, low sodium and a full bladder."
      },
      {
       "t": "Dementia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He read his prayers three days ago."
      },
      {
       "t": "Depression",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not begin overnight with crackles."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Haloperidol",
     "q": "What about haloperidol?",
     "sec": "manage",
     "teach": "Contraindicated in Parkinson/Lewy: rigid crisis; QTc 490. Watch for NMS (fever, rigidity, CK, sweating). If a drug is ever needed: quetiapine 12.5 mg (STANDARD).",
     "options": [
      {
       "t": "Stop it and write it as forbidden: it blocks dopamine in Parkinson disease",
       "ok": true,
       "why": "It locked his muscles, so he cannot swallow or speak.",
       "ref": "Delirium chapter, distress or risk"
      },
      {
       "t": "Give more at night",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A higher dose could kill him."
      },
      {
       "t": "Change to metoclopramide",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It blocks dopamine as well."
      },
      {
       "t": "Add diazepam",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It makes delirium and breathing worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Parkinson",
     "q": "His Parkinson tablets were stopped for surgery. What do you do?",
     "sec": "complications",
     "teach": "Never miss levodopa: restart at usual dose/time now, via NG if cannot swallow; sudden stop → NMS-like crisis. (STANDARD)",
     "options": [
      {
       "t": "Give his usual levodopa now, by stomach tube if he cannot swallow, at his usual hours",
       "ok": true,
       "why": "Without it he cannot move, swallow or cough.",
       "ref": "STANDARD (not in chapter): Parkinson disease in hospital; Parkinson chapter"
      },
      {
       "t": "Wait until he eats",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He cannot eat because it is missing."
      },
      {
       "t": "Restart at half dose next week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "A week of delay can kill him."
      },
      {
       "t": "Stop it for good, as it confuses",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Levodopa is his lifeline."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Causes",
     "multi": true,
     "q": "Which causes do you treat today? Select all.",
     "sec": "manage",
     "teach": "O2; antibiotics for aspiration/hospital pneumonia; catheter for 950 mL (out early); laxative; tramadol → paracetamol 1 g (55 kg) TDS–QDS ± small morphine/block; Na 124 slowly (tramadol too); hearing aid.",
     "options": [
      {
       "t": "Oxygen and antibiotics for pneumonia",
       "ok": true,
       "why": "SpO₂ 88% starves the brain.",
       "ref": "Delirium chapter, treat the cause"
      },
      {
       "t": "Empty the bladder and treat the constipation",
       "ok": true,
       "why": "Both can cause delirium on their own.",
       "ref": "Delirium chapter, treat the cause"
      },
      {
       "t": "Stop tramadol, use paracetamol; correct sodium slowly",
       "ok": true,
       "why": "Tramadol confuses, and lowers sodium.",
       "ref": "Delirium chapter, treat the cause; tramadol effect STANDARD"
      },
      {
       "t": "Hearing aid, glasses, family at the bed, light by day and quiet by night",
       "ok": true,
       "why": "Being able to hear brings him back to the world.",
       "ref": "Delirium chapter, supportive care"
      },
      {
       "t": "Tie him to the bed for safety",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It increases fear, clots and falls."
      },
      {
       "t": "3% saline to normal sodium today",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It could damage his brainstem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "What would have prevented it?",
     "sec": "populations",
     "teach": "From admission: nerve block, early surgery, no tramadol/anticholinergics, levodopa on time, glasses/hearing aids, mobilise day 1, fluids, bowels, sleep, 4AT daily. Prevents about one third–40%.",
     "options": [
      {
       "t": "A simple plan from the first day: his tablets on time, good pain relief, hearing aid, out of bed, fluids, bowels, sleep, and a daily 4AT",
       "ok": true,
       "why": "It prevents about one in three cases.",
       "ref": "Delirium chapter, populations; figure STANDARD"
      },
      {
       "t": "Haloperidol for all old patients",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It harms and does not prevent."
      },
      {
       "t": "Sleeping tablets each night",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Sleeping tablets are a cause of delirium."
      },
      {
       "t": "Keep them in bed for a week",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It causes delirium, clots and pneumonia."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Suddenly quiet and not attending = delirium. Do a 4AT.</b></li><li>Look for: oxygen, infection, bladder, bowel, pain, sodium, drugs.</li><li>Parkinson disease: never haloperidol or metoclopramide, never miss levodopa.</li><li>Hearing aid, glasses, family, daylight: the best medicine.</li></ul>"
  });
})();
