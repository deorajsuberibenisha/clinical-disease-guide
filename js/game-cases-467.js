/* Clinical Quest cases, set 467 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: children, tablets and nerves.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "pale-nappies-5w",
   "chapter": "neonatal-cholestasis",
   "chapterTitle": "Neonatal cholestasis (conjugated jaundice in infants)",
   "title": "Look at the nappy",
   "teaser": "A five-week-old girl feeds well and smiles, but she is still yellow. 'It is only breast-milk jaundice,' everyone says. Her nappies are the colour of putty.",
   "specialty": "Paediatrics / Hepatology",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Colour of the Stool",
   "diagnosis": "Cholestasis from suspected biliary atresia",
   "patient": "Girl, 5 weeks, 3.9 kg",
   "setting": "District hospital child clinic",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "138",
    "RR": "40",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each week of blocked bile scars the liver."
   },
   "objectives": [
    {
     "t": "Ask for the right bilirubin",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prevent a bleed into the brain",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Reach the surgeon in time",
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
   "intro": "<p>She is thriving, but at five weeks she is <b>still yellow</b>. Her mother has brought a used nappy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, colour of stool and urine, feeding, weight, bleeding, birth injection, infections, family, medicines",
       "a": "<b>Yellow since week 2; stools pale for two weeks; urine stains the nappy dark yellow; breastfed; a small nosebleed yesterday; born at home, with no vitamin K injection.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale stools and dark urine mean that bile is not reaching the gut.",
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
       "t": "Skin, eyes, stool in the nappy, liver, spleen, bruises, face, heart, soft spot",
       "a": "<b>Yellow-green; stool like putty; liver firm, 4 cm below the ribs; two small bruises; heart normal; soft spot flat.</b>",
       "k": "key",
       "min": 1,
       "why": "Look at the stool yourself. Families often do not know that pale is abnormal.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Total and conjugated bilirubin",
       "tier": 1,
       "tat": 30,
       "a": "<b>Total 158 µmol/L; conjugated 104 µmol/L.</b>",
       "k": "key",
       "why": "Above 17 conjugated is always abnormal. Here it is 104.",
       "sec": "invest"
      },
      {
       "t": "Clotting, liver tests, GGT",
       "tier": 1,
       "tat": 30,
       "a": "<b>INR 3.8; ALT 120; GGT 720; albumin normal.</b>",
       "k": "key",
       "why": "Clotting fails because vitamin K is not absorbed without bile.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound after fasting",
       "tier": 2,
       "tat": 30,
       "a": "<b>Gall bladder tiny and irregular; no cyst.</b>",
       "k": "key",
       "why": "It supports a blocked bile tree, but a normal scan would not exclude it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which test",
     "q": "She is yellow at five weeks and gains weight. Which result matters most?",
     "sec": "glance",
     "teach": "Yellow after 2 weeks (3 weeks if breastfed and well): measure total AND conjugated bilirubin. Conjugated above 17 µmol/L (1 mg/dL) = disease.",
     "options": [
      {
       "t": "The conjugated bilirubin",
       "ok": true,
       "why": "It separates harmless jaundice from liver disease in one test.",
       "ref": "Neonatal cholestasis chapter, glance"
      },
      {
       "t": "Only the total bilirubin",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The total cannot tell the two apart."
      },
      {
       "t": "None: breast-milk jaundice needs no test",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It does not cause pale stools."
      },
      {
       "t": "Sunlight for two weeks, and then review",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Light does not treat conjugated jaundice, and time is short."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "INR is 3.8, and she had a nosebleed. What do you give before anything else?",
     "sec": "pearls",
     "teach": "Vitamin K now, by injection. Without bile it is not absorbed from the gut. A bleed into the brain is the feared event. Dose STANDARD: 1 mg.",
     "options": [
      {
       "t": "Vitamin K by injection, today",
       "ok": true,
       "why": "A nosebleed can be the warning before a bleed into the brain.",
       "ref": "Neonatal cholestasis chapter, glance and pearls; dose STANDARD"
      },
      {
       "t": "Vitamin K drops by mouth",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without bile she cannot absorb them well."
      },
      {
       "t": "Ibuprofen for the liver",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It raises the risk of bleeding."
      },
      {
       "t": "Nothing until the specialist sees her",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She could bleed on the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clock",
     "q": "Her parents want to wait until after a festival in four weeks. What do you explain?",
     "sec": "glance",
     "teach": "The operation (Kasai) joins liver to bowel so that bile can flow. It works best before about 45–60 days. She is 35 days old.",
     "options": [
      {
       "t": "She needs a specialist this week: an operation works best before 45–60 days of age",
       "ok": true,
       "why": "35 + 28 days = 63 days. She would miss her best chance.",
       "ref": "Neonatal cholestasis chapter, glance"
      },
      {
       "t": "Four weeks make no difference",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "They could decide whether she needs a new liver."
      },
      {
       "t": "She must first reach 6 kg",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Waiting for weight means more scarring."
      },
      {
       "t": "Medicine will open the ducts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No medicine opens ducts that have closed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else does she need while the referral is arranged? Select all.",
     "sec": "manage",
     "teach": "Vitamins A, D, E and K; enough calories, breast milk continues; ursodeoxycholic acid by the specialist; look for infection and thyroid disease.",
     "options": [
      {
       "t": "Extra vitamins A, D, E and K",
       "ok": true,
       "why": "These vitamins need bile to be absorbed.",
       "ref": "Neonatal cholestasis chapter, manage and drugs"
      },
      {
       "t": "Continue breastfeeding, and check her weight",
       "ok": true,
       "why": "She needs energy to grow before the operation.",
       "ref": "Neonatal cholestasis chapter, complications"
      },
      {
       "t": "Check for infection and a slow thyroid",
       "ok": true,
       "why": "Both can cause jaundice and need treatment.",
       "ref": "Neonatal cholestasis chapter, differential"
      },
      {
       "t": "Stop breast milk",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is not the cause, and it feeds her."
      },
      {
       "t": "Phototherapy",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It does not clear conjugated bilirubin, and can turn the skin bronze. STANDARD."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another baby",
     "q": "A breastfed boy of three weeks is slightly yellow. Stools are mustard yellow. Conjugated bilirubin is 8 µmol/L. What now?",
     "sec": "scenarios",
     "teach": "Well, normal weight, coloured stools, conjugated below 17: breast-milk jaundice is likely. Explain the stool colours, and review.",
     "options": [
      {
       "t": "Reassure, continue breastfeeding, and show the parents which stool colours are abnormal",
       "ok": true,
       "why": "8 is below 17, and bile is reaching the gut.",
       "ref": "Neonatal cholestasis chapter, scenarios"
      },
      {
       "t": "Urgent liver surgery",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He has no sign of a block."
      },
      {
       "t": "Stop breastfeeding for good",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Breast milk is safe and good for him."
      },
      {
       "t": "Never look again",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "If the stools turn pale, he must return at once."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yellow after two weeks: look at the stool, and split the bilirubin.</b></li><li>Conjugated above 17 µmol/L is never normal.</li><li>Vitamin K by injection, without delay.</li><li>The operation works best before 45–60 days.</li></ul>"
  });

  add({
   "id": "woke-screaming-boarder-14m",
   "chapter": "acute-scrotum-child",
   "chapterTitle": "Acute scrotum in children",
   "title": "What the boarder was shy to say",
   "teaser": "A 14-year-old boarder woke at 3 am with belly pain and vomiting. He was given antacid. At 6 am he whispers that something else hurts.",
   "specialty": "Paediatric surgery / Urology",
   "hue": 195,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Examine Everything",
   "diagnosis": "Testicular torsion",
   "patient": "Boy, 14 years, 47 kg",
   "setting": "District hospital with a surgeon",
   "vitals": {
    "Pulse": "112",
    "BP": "124/78",
    "Temp": "36.9 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The testis dies after about six hours."
   },
   "objectives": [
    {
     "t": "Find the pain he will not name",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Race the clock",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell the causes apart",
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
   "intro": "<p>He woke at 3 am with <b>belly pain and vomiting</b>. It is now 6 am. He is too embarrassed to say more.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Ask him alone: exact time, place of pain, earlier attacks, injury, urine, fever, sexual contact",
       "a": "<b>Left testis; sudden, from sleep; a shorter attack last month went away; no injury, burning urine, fever or sexual contact.</b>",
       "k": "key",
       "min": 1,
       "why": "He tells you only when he is alone. A past attack suggests a twist that undid itself.",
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
       "t": "With a chaperone: belly, groins, both testes, the inner-thigh reflex",
       "a": "<b>Belly soft; left testis high, sideways, hard and very tender; stroking the thigh does not lift it; right side normal; no blue spot.</b>",
       "k": "key",
       "min": 1,
       "why": "A high testis without the reflex is the classic picture.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine test",
       "tier": 1,
       "tat": 2,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It makes infection less likely, and takes one minute.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Score",
     "q": "Hard testis, swelling, vomiting, high position and no reflex. What does the TWIST score say?",
     "sec": "glance",
     "teach": "TWIST (points STANDARD): hard 2 + swelling 2 + no reflex 1 + vomiting 1 + high testis 1 = 7. A score of 5 or more: straight to theatre.",
     "options": [
      {
       "t": "7 out of 7: a twisted testis, straight to theatre",
       "ok": true,
       "why": "2 + 2 + 1 + 1 + 1 = 7, and 5 is enough.",
       "ref": "Acute scrotum chapter, glance; points STANDARD"
      },
      {
       "t": "Infection: antibiotics for ten days",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Infection is unusual at his age without urine signs, and he would lose the testis."
      },
      {
       "t": "Gastritis: more antacid",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The belly pain comes from the testis."
      },
      {
       "t": "A low score: review tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tomorrow it would be dead."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clock",
     "q": "It is 6:10 am. The ultrasound opens at 9. What do you do?",
     "sec": "glance",
     "teach": "Pain began at 3:00. Six hours end at 9:00. Do not wait for a scan if a twist is likely. If there is no surgeon, transfer at once.",
     "options": [
      {
       "t": "Call the surgeon and go to theatre now",
       "ok": true,
       "why": "The best window closes at 9:00, when the scan would only begin.",
       "ref": "Acute scrotum chapter, glance and pearls"
      },
      {
       "t": "Wait for the ultrasound at 9",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The scan would use up all the time he has."
      },
      {
       "t": "Pain relief, and see how he is by noon",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Pain can ease because the testis has died."
      },
      {
       "t": "Send him back to school",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He will lose the testis within hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operation",
     "q": "The testis turns pink after it is untwisted. What else must be done in the same operation?",
     "sec": "qbank",
     "teach": "Fix both sides. The loose attachment is usually on both sides, so the other can twist too.",
     "options": [
      {
       "t": "Stitch both testes in place",
       "ok": true,
       "why": "The other side usually has the same loose hanging.",
       "ref": "Acute scrotum chapter, qbank"
      },
      {
       "t": "Fix only the left",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A later twist on the right could leave him without either."
      },
      {
       "t": "Remove it to be safe",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is alive and pink, so it can be kept."
      },
      {
       "t": "Nothing: untwisting is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It can twist again tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before theatre",
     "multi": true,
     "q": "What do you do while the theatre is made ready? Select all.",
     "sec": "manage",
     "teach": "Strong pain relief, nothing by mouth, consent that includes possible removal, call the parents or guardian, privacy. Gentle outward turning only if surgery is far away.",
     "options": [
      {
       "t": "Strong pain relief",
       "ok": true,
       "why": "It is right, and does not hide the diagnosis.",
       "ref": "Acute scrotum chapter, manage; opioid STANDARD"
      },
      {
       "t": "Explain to him and his guardian that the testis may be saved, or may have to be removed",
       "ok": true,
       "why": "Honest consent comes before the operation.",
       "ref": "Acute scrotum chapter, complications; consent STANDARD"
      },
      {
       "t": "Nothing by mouth",
       "ok": true,
       "why": "He needs an anaesthetic. STANDARD.",
       "ref": "Acute scrotum chapter, manage; STANDARD"
      },
      {
       "t": "An ice pack and rest until morning rounds",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It is a delay with a cold name."
      },
      {
       "t": "Tell his classmates why he is away",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is private, and he trusted you."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another boy",
     "q": "A boy of 9 has had mild pain for two days. He is tender only at the top, with a small blue spot. The reflex is present. What is it?",
     "sec": "scenarios",
     "teach": "Twisted appendage: a small leftover at the top. Blue dot, reflex present. Pain relief and rest. If in any doubt, explore.",
     "options": [
      {
       "t": "A twisted appendage: pain relief, rest and a check",
       "ok": true,
       "why": "The testis itself is safe, and the pain settles in days.",
       "ref": "Acute scrotum chapter, glance and scenarios"
      },
      {
       "t": "Removal of the testis",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The testis itself is healthy and must stay."
      },
      {
       "t": "Antibiotics for a month",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "There is no infection for them to treat."
      },
      {
       "t": "No examination, as he is only 9",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The examination is what makes it safe to wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Belly pain in a boy: always examine the testes, with privacy.</b></li><li>Sudden, high, hard, no reflex: theatre within six hours.</li><li>Never let an ultrasound delay surgery.</li><li>Fix both sides.</li></ul>"
  });

  add({
   "id": "yellow-in-week-three-41m",
   "chapter": "att-hepatotoxicity",
   "chapterTitle": "Anti-tuberculosis drug-induced liver injury (ATT-DILI)",
   "title": "The tablets that turned him yellow",
   "teaser": "A 41-year-old man began treatment for lung infection three weeks ago. The cough is better, but he vomits every tablet, and his eyes are yellow.",
   "specialty": "Infectious disease / Hepatology",
   "hue": 60,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One at a Time",
   "diagnosis": "Liver injury from tuberculosis medicines",
   "patient": "Man, 41 years, 52 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "92",
    "BP": "112/70",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If the tablets go on, his liver can fail."
   },
   "objectives": [
    {
     "t": "Know when to stop",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep treating the TB safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Restart in the right order",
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
   "intro": "<p>In week 3 of his <b>TB treatment</b> he <b>vomits, cannot eat, and has yellow eyes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact tablets, doses taken, alcohol, herbs, hepatitis, HIV, sputum result, itching, bleeding, sleep pattern",
       "a": "<b>Isoniazid, rifampicin, pyrazinamide and ethambutol daily; two mugs of ara each evening; a herbal tonic from a relative; hepatitis B never tested; sputum was strongly positive; HIV negative; sleeps normally.</b>",
       "k": "key",
       "min": 1,
       "why": "Alcohol and tonics add to the injury. A strongly positive sputum means that he must not stay without treatment for long.",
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
       "t": "Eyes, liver, belly fluid, flapping tremor, mind, bruises, lungs",
       "a": "<b>Yellow eyes; liver tender, 2 cm; no fluid; no flap; clear mind; no bruises; crackles at the left top.</b>",
       "k": "key",
       "min": 1,
       "why": "A clear mind and no flap mean that the liver has not failed yet. Check it every day.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ALT, bilirubin, INR",
       "tier": 1,
       "tat": 30,
       "a": "<b>ALT 286 U/L (upper limit 40); bilirubin 4.1 mg/dL; INR 1.2.</b>",
       "k": "key",
       "why": "286 ÷ 40 = 7 times the limit. INR is the best guide to liver failure.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis A, B, C and E tests",
       "tier": 2,
       "tat": 60,
       "a": "<b>Hepatitis B carrier; the others negative.</b>",
       "k": "key",
       "why": "A virus can cause or worsen the injury.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the liver",
       "tier": 1,
       "tat": 20,
       "a": "<b>No blocked ducts.</b>",
       "k": "key",
       "why": "It rules out blocked bile ducts as the cause.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop?",
     "q": "ALT is 7 times the limit, and he is yellow. What do you do with the tablets?",
     "sec": "glance",
     "teach": "Stop isoniazid, rifampicin and pyrazinamide if ALT is 3 times or more with symptoms or jaundice, or 5 times or more without. Ethambutol does not harm the liver.",
     "options": [
      {
       "t": "Stop isoniazid, rifampicin and pyrazinamide today",
       "ok": true,
       "why": "All three can injure the liver, and he is past both limits.",
       "ref": "ATT liver injury chapter, glance"
      },
      {
       "t": "Continue: TB is more dangerous",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Liver failure could kill him within weeks."
      },
      {
       "t": "Halve every dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Half doses still harm the liver, and breed resistance."
      },
      {
       "t": "Stop only ethambutol",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is the one that is safe for the liver."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Meanwhile",
     "q": "His sputum was strongly positive. What protects him, and others, while the liver rests?",
     "sec": "glance",
     "teach": "Severe or infectious TB: a bridge that spares the liver, such as ethambutol + levofloxacin + a third drug (linezolid or an injectable), with the TB programme.",
     "options": [
      {
       "t": "A bridge such as ethambutol, levofloxacin and a third liver-safe drug, with the TB programme",
       "ok": true,
       "why": "It holds the TB back without more harm.",
       "ref": "ATT liver injury chapter, glance"
      },
      {
       "t": "No treatment for two months",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The TB would grow and spread to his family."
      },
      {
       "t": "Levofloxacin alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "One drug breeds resistance."
      },
      {
       "t": "A stronger herbal tonic",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It may be part of the cause."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Restart",
     "q": "Two weeks later ALT is 62 and bilirubin is normal. How do you restart?",
     "sec": "glance",
     "teach": "Restart when ALT is below 2 × limit (2 × 40 = 80) and bilirubin is normal. One drug at a time: rifampicin, then isoniazid. Pyrazinamide is often left out.",
     "options": [
      {
       "t": "Rifampicin first, then isoniazid some days later, with ALT checked each time",
       "ok": true,
       "why": "62 is below 80. One at a time shows which drug is guilty.",
       "ref": "ATT liver injury chapter, glance"
      },
      {
       "t": "All at once, to save time",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "If he turns yellow again, you will not know why."
      },
      {
       "t": "Pyrazinamide first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is the hardest on the liver, and is often left out for good."
      },
      {
       "t": "Never again any TB drug",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Most patients tolerate a careful restart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger",
     "multi": true,
     "q": "Which signs mean that his liver is failing, and that he needs a liver unit? Select all.",
     "sec": "scenarios",
     "teach": "Confusion or a turned-round sleep pattern, INR rising, low glucose, bleeding. ALT falling with INR rising is a bad sign, not a good one (STANDARD).",
     "options": [
      {
       "t": "Confusion or sleepiness",
       "ok": true,
       "why": "The brain is feeling the failing liver.",
       "ref": "ATT liver injury chapter, scenarios"
      },
      {
       "t": "A rising INR",
       "ok": true,
       "why": "The liver has stopped making clotting factors.",
       "ref": "ATT liver injury chapter, scenarios"
      },
      {
       "t": "Low blood glucose",
       "ok": true,
       "why": "The liver can no longer hold the sugar up. STANDARD.",
       "ref": "ATT liver injury chapter, complications; STANDARD"
      },
      {
       "t": "Orange urine from rifampicin",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "It is a harmless colour from the medicine."
      },
      {
       "t": "A better appetite",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "That is a sign that the liver is recovering."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman in week 2 feels well. Her ALT is 100 (limit 40), and bilirubin is normal. What do you do?",
     "sec": "scenarios",
     "teach": "100 ÷ 40 = 2.5 times, no symptoms: continue, repeat in 1–2 weeks, and teach the warning signs. Stopping too easily also harms.",
     "options": [
      {
       "t": "Continue, repeat the test in 1–2 weeks, and teach her the warning signs",
       "ok": true,
       "why": "A small rise is common, and usually settles.",
       "ref": "ATT liver injury chapter, scenarios and pearls"
      },
      {
       "t": "Stop everything today",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She would lose good treatment for a harmless rise."
      },
      {
       "t": "Double the doses",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This could cause real injury."
      },
      {
       "t": "Never test again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The next result decides her safety."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting or yellow eyes on TB treatment: stop and test the same day.</b></li><li>Limit: 3 times with symptoms, 5 times without.</li><li>Restart one drug at a time when ALT is below twice the limit.</li><li>Test hepatitis B before treatment, and no alcohol.</li></ul>"
  });

  add({
   "id": "lump-when-he-cries-7w",
   "chapter": "inguinal-hernia-child",
   "chapterTitle": "Inguinal hernia in children",
   "title": "The lump that would not go back",
   "teaser": "A seven-week-old boy has had a groin lump that comes when he cries. Today it stays, it is hard, and he vomits. An uncle says, 'Boys grow out of it.'",
   "specialty": "Paediatric surgery",
   "hue": 170,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "It Never Heals Itself",
   "diagnosis": "Incarcerated inguinal hernia in an infant",
   "patient": "Boy, 7 weeks, 4.5 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "164",
    "RR": "44",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The trapped bowel, and the testis, are losing blood."
   },
   "objectives": [
    {
     "t": "Tell a trapped hernia from harmless swellings",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Free it safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the repair and the night after",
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
   "intro": "<p>A groin lump that <b>used to come and go</b> has been <b>stuck for four hours</b>. He screams and vomits.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, comes and goes, last time it was soft, vomit colour, stool, weeks at birth, breathing pauses",
       "a": "<b>Lump since week 3; stuck for four hours; milk vomit, not green; stool this morning; born at 35 weeks; no breathing pauses.</b>",
       "k": "key",
       "min": 1,
       "why": "A lump that came and went before is a hernia. Green vomit would mean blocked bowel.",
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
       "t": "Lump, skin, light test, both testes, belly, soft spot, colour",
       "a": "<b>Firm tender lump from groin to scrotum; skin normal; no glow with a torch; testis felt below it; belly soft; no sign of shock.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal skin and a soft belly mean that a gentle attempt is allowed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound, only if in doubt",
       "tier": 2,
       "tat": 30,
       "a": "<b>Not needed: the examination is clear.</b>",
       "k": "key",
       "why": "The diagnosis is made by hand. A scan must not cause delay.",
       "sec": "invest"
      },
      {
       "t": "Glucose and electrolytes",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose 84 mg/dL; sodium and potassium normal.</b>",
       "k": "key",
       "why": "He has vomited, and may need an operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "The lump is firm, tender and does not glow. What is it?",
     "sec": "presentation",
     "teach": "Hydrocele: soft, not tender, glows, and you can get above it. Trapped hernia: firm, tender, cannot be pushed back, baby upset, vomiting.",
     "options": [
      {
       "t": "A hernia that is trapped",
       "ok": true,
       "why": "It used to come and go, and now it is hard, tender and stuck.",
       "ref": "Child hernia chapter, presentation"
      },
      {
       "t": "Fluid around the testis (hydrocele)",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That is painless and does not make him vomit."
      },
      {
       "t": "A swollen lymph node",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would not have come and gone with crying."
      },
      {
       "t": "Wind",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Wind does not make a hard groin lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Free it",
     "q": "There is no shock, and the skin is normal. How do you try to free it?",
     "sec": "manage",
     "teach": "Pain relief and calm, then steady gentle pressure for some minutes toward the canal. Shock, red skin, green vomit or rigid belly: no pushing, straight to surgery.",
     "options": [
      {
       "t": "Pain relief, let him settle, then steady gentle pressure",
       "ok": true,
       "why": "Most trapped hernias in infants go back this way.",
       "ref": "Child hernia chapter, manage"
      },
      {
       "t": "Hard, fast pushing while he screams",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can tear the bowel that is trapped inside."
      },
      {
       "t": "Wait until tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The bowel could be dead by then."
      },
      {
       "t": "A needle into the lump",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would puncture the bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It went back",
     "q": "It slips back with a gurgle, and he sleeps. The uncle packs the bags. What do you say?",
     "sec": "pearls",
     "teach": "It will trap again, often within days. Repair within 24–48 hours, once the swelling has settled. It never closes by itself.",
     "options": [
      {
       "t": "He stays: the repair is done within 24–48 hours",
       "ok": true,
       "why": "The first year is the most dangerous time for a second trapping.",
       "ref": "Child hernia chapter, manage and pearls"
      },
      {
       "t": "Go home, and come back at school age",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could lose bowel or testis long before."
      },
      {
       "t": "A truss or a tight belt",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not cure, and can press on the bowel. STANDARD."
      },
      {
       "t": "It is cured now",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The opening is still there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After surgery",
     "q": "He was born at 35 weeks, and is 7 weeks old. What must be watched on the night after the anaesthetic?",
     "sec": "populations",
     "teach": "Babies born early can stop breathing after an anaesthetic. Monitor breathing, heart rate and oxygen overnight. A spinal anaesthetic is one option.",
     "options": [
      {
       "t": "Pauses in breathing, on a monitor all night",
       "ok": true,
       "why": "His breathing control is still immature.",
       "ref": "Child hernia chapter, populations"
      },
      {
       "t": "Nothing: he can leave after two hours",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A pause at home could be fatal."
      },
      {
       "t": "Only the wound",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The wound is rarely the danger."
      },
      {
       "t": "His height",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It does not matter tonight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Straight to theatre",
     "multi": true,
     "q": "Which findings would forbid pushing it back? Select all.",
     "sec": "manage",
     "teach": "Signs of dead bowel: shock, red or blue skin over the lump, green vomit with a swollen or rigid belly, blood in the stool. In a girl, the lump may hold an ovary.",
     "options": [
      {
       "t": "Red or dark skin over the lump",
       "ok": true,
       "why": "The bowel under it may be dead.",
       "ref": "Child hernia chapter, presentation and manage"
      },
      {
       "t": "Shock or a rigid belly",
       "ok": true,
       "why": "Pushing dead bowel back would spread the infection.",
       "ref": "Child hernia chapter, manage"
      },
      {
       "t": "Green vomit with a swollen belly for a day",
       "ok": true,
       "why": "The bowel has been blocked for too long.",
       "ref": "Child hernia chapter, complications; time STANDARD"
      },
      {
       "t": "The lump appears when he cries",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "That is how every hernia behaves."
      },
      {
       "t": "The parents are worried",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Worry is not a sign of dead bowel."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A child's groin hernia never heals by itself: refer every one.</b></li><li>Hard, tender, stuck, vomiting = trapped.</li><li>Pain relief and gentle steady pressure, then repair within 24–48 hours.</li><li>Born early: monitor breathing overnight after the anaesthetic.</li></ul>"
  });

  add({
   "id": "cotton-wool-feet-52f",
   "chapter": "vitamin-b12-deficiency",
   "chapterTitle": "Vitamin B12 deficiency: diagnosis and treatment",
   "title": "Walking on cotton wool",
   "teaser": "A 52-year-old nun feels as if she walks on cotton wool, and falls in the dark. Her blood count was 'normal', so she was told that nothing is wrong.",
   "specialty": "Neurology / Haematology",
   "hue": 130,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Normal Blood, Sick Nerves",
   "diagnosis": "Vitamin B12 deficiency with nerve damage",
   "patient": "Woman, 52 years, 51 kg",
   "setting": "Regional hospital medical clinic",
   "vitals": {
    "BP": "118/72",
    "Pulse": "84",
    "Temp": "36.6 °C",
    "Glucose": "98 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Damaged nerves may not recover if treatment is late."
   },
   "objectives": [
    {
     "t": "Do not be calmed by a normal blood count",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat nerves urgently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the reason and make it last",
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
   "intro": "<p>For four months her <b>feet have been numb</b>. She <b>falls in the dark</b> and forgets names.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Food, medicines, stomach surgery, tongue, mood, bowels, alcohol, nitrous oxide, thyroid, family",
       "a": "<b>No meat, fish or eggs for 30 years, little milk; metformin for eight years; omeprazole for five; sore tongue; low mood; no alcohol; no surgery.</b>",
       "k": "key",
       "min": 1,
       "why": "Three reasons at once: the diet, metformin and omeprazole.",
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
       "t": "Tongue, skin, power, reflexes, vibration, joint position, standing with eyes closed, walk",
       "a": "<b>Smooth red tongue; vibration absent to the knees; big toe position lost; sways and falls with the eyes closed; ankle reflexes absent, soles turn up; power good.</b>",
       "k": "key",
       "min": 1,
       "why": "Lost position sense with upgoing soles means that the spinal cord is involved.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and film",
       "tier": 1,
       "tat": 30,
       "a": "<b>Haemoglobin 12.4 g/dL; cell size normal; a few neutrophils with too many lobes.</b>",
       "k": "key",
       "why": "A normal haemoglobin does not exclude it. The film gives a hint.",
       "sec": "invest"
      },
      {
       "t": "Total vitamin B12 and folate",
       "tier": 2,
       "tat": 60,
       "a": "<b>B12 128 ng/L; folate normal.</b>",
       "k": "key",
       "why": "Below 180 confirms deficiency.",
       "sec": "invest"
      },
      {
       "t": "Intrinsic factor antibody, thyroid test, glucose control",
       "tier": 2,
       "tat": 60,
       "a": "<b>Antibody negative; TSH normal; HbA1c 6.4%.</b>",
       "k": "key",
       "why": "They look for pernicious anaemia and other causes of numb feet.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Believe her",
     "q": "Her haemoglobin is 12.4. Can B12 deficiency still be the cause?",
     "sec": "glance",
     "teach": "Yes. Nerve damage can come without anaemia or large cells. Test when symptoms or risks fit. Total B12 below 180 ng/L confirms it.",
     "options": [
      {
       "t": "Yes: nerves can suffer without anaemia, and her B12 is 128",
       "ok": true,
       "why": "The guideline warns against excluding it because the count is normal.",
       "ref": "B12 chapter, glance and evidence note"
      },
      {
       "t": "No: without anaemia it is impossible",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This old belief leaves people disabled."
      },
      {
       "t": "No: it must be diabetes",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her diabetes is well controlled, and it does not turn the soles up."
      },
      {
       "t": "It is her age",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "52 is not a reason to fall in the dark."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "How do you treat her?",
     "sec": "scenarios",
     "teach": "With nerve signs: hydroxocobalamin 1 mg IM on alternate days until there is no further improvement, then every 2 months (maintenance STANDARD).",
     "options": [
      {
       "t": "Hydroxocobalamin 1 mg into the muscle, on alternate days until she stops improving",
       "ok": true,
       "why": "Nerve damage is urgent, and injections do not depend on the gut.",
       "ref": "B12 chapter, qbank and glance"
      },
      {
       "t": "1 mg once a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is far too little for damaged nerves."
      },
      {
       "t": "A multivitamin tablet",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The amount is tiny, and she absorbs poorly."
      },
      {
       "t": "Wait until she becomes anaemic",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The nerve damage would become permanent."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Trap",
     "q": "A colleague wants to start folic acid at once 'for the blood'. What do you say?",
     "sec": "pearls",
     "teach": "B12 first. Folic acid alone can correct the blood while the spinal cord gets worse.",
     "options": [
      {
       "t": "B12 first: folic acid alone can make the nerves worse",
       "ok": true,
       "why": "It feeds the blood but not the nerves.",
       "ref": "B12 chapter, pearls and drugs"
      },
      {
       "t": "Good idea: folic acid alone is enough",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could speed up the damage to the cord."
      },
      {
       "t": "Iron injections instead",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She is not short of iron."
      },
      {
       "t": "Steroid tablets",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They do not replace a vitamin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Keep it",
     "multi": true,
     "q": "How do you keep it from coming back? Select all.",
     "sec": "glance",
     "teach": "Treat the cause: diet, metformin, omeprazole. Lifelong B12 if absorption is poor: by injection, or at least 1 mg daily by mouth.",
     "options": [
      {
       "t": "Lifelong B12, by injection or 1 mg or more by mouth each day",
       "ok": true,
       "why": "Her diet and medicines will not change enough.",
       "ref": "B12 chapter, glance"
      },
      {
       "t": "Ask whether she still needs omeprazole",
       "ok": true,
       "why": "Less stomach acid means less B12 from food.",
       "ref": "B12 chapter, glance"
      },
      {
       "t": "Check B12 in others on long-term metformin",
       "ok": true,
       "why": "It is a common and silent effect.",
       "ref": "B12 chapter, glance and Bhutan note"
      },
      {
       "t": "Stop B12 when she feels well",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It will fall again, and the nerves with it."
      },
      {
       "t": "Tell her to give up her vow",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Respect it. Supplements solve the problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man of 23 has numb legs and staggers. He inhales gas from small metal cartridges at parties. His B12 is low-normal. What is happening?",
     "sec": "scenarios",
     "teach": "Nitrous oxide destroys the working form of B12, so the blood level can look normal. Stop the gas, and give IM B12 urgently.",
     "options": [
      {
       "t": "The gas has switched off his B12: stop it, and give B12 by injection now",
       "ok": true,
       "why": "A nearly normal level does not protect him.",
       "ref": "B12 chapter, scenarios"
      },
      {
       "t": "Anxiety from parties",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Anxiety does not make him stagger."
      },
      {
       "t": "Alcohol, which will pass",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The gas can leave him paralysed."
      },
      {
       "t": "A slipped disc: rest in bed",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Rest will not restore the vitamin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Numb feet, falls in the dark, a sore tongue: test B12, even if the blood count is normal.</b></li><li>Nerve signs: injections on alternate days, now.</li><li>B12 before folic acid.</li><li>Think of diet, metformin, omeprazole and nitrous oxide.</li></ul>"
  });
})();
