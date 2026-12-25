/* Clinical Quest cases, set 445 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: women and childbirth.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "pid-tubo-ovarian-abscess-19-confidential-burst",
   "chapter": "pid-adult",
   "chapterTitle": "Pelvic Inflammatory Disease (PID)",
   "title": "Treated for PID, and getting worse",
   "teaser": "A 19-year-old student in Thimphu was treated for PID four days ago with one injection and doxycycline. She is now vomiting the tablets, has fever and cannot stand straight. Her mother insists on staying in the room. The clinic says, 'Continue the tablets; it takes time.'",
   "specialty": "Gynaecology",
   "hue": 325,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Seventy-Two Hours",
   "diagnosis": "Tubo-ovarian abscess after failed outpatient treatment of PID",
   "patient": "Woman, 19 (52 kg)",
   "setting": "JDWNRH",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "122",
    "BP": "102/64",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A pelvic abscess can burst and cause septic shock."
   },
   "objectives": [
    {
     "t": "Notice treatment failure",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the abscess",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Care for her and her partner",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>PID <b>worse at 4 days</b>, <b>vomiting tablets</b>, with a tender mass.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: pain, tablets kept down, metronidazole, pregnancy, partners, safety, IUD, bleeding",
       "a": "<b>Seen alone: vomited since day 2; metronidazole was not given; new partner 2 months ago; relationship is by choice; no IUD; period 3 weeks ago.</b>",
       "k": "key",
       "min": 1,
       "why": "She speaks freely only alone; missing anaerobic cover and vomiting explain the failure.",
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
       "t": "Belly, pelvic examination with consent and chaperone, right upper belly, hydration",
       "a": "<b>Lower belly guarding, worse on the left; tender 6 cm left mass; cervical movement tender; some right upper belly tenderness; dry.</b>",
       "k": "key",
       "min": 1,
       "why": "A mass means abscess; tenderness over the liver suggests spread to its surface.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test first",
       "tier": 1,
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "An ectopic pregnancy must be excluded in every woman with this pain.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, CBC, CRP; tests for gonorrhoea, chlamydia, HIV and syphilis",
       "tier": 1,
       "tat": 40,
       "a": "<b>6.5 cm thick-walled left tubo-ovarian collection; WBC 21,000; CRP 240; swabs sent; HIV and syphilis negative.</b>",
       "k": "key",
       "why": "It confirms the abscess; other sexually transmitted infections are checked together.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What now",
     "q": "What is happening?",
     "sec": "manage",
     "teach": "Admit if severe, abscess, pregnant, vomiting, or no response in 72 hours. A mass suggests abscess.",
     "options": [
      {
       "t": "Treatment failure with a tubo-ovarian abscess: admit",
       "ok": true,
       "why": "Four days, vomiting, fever and a mass are each a reason.",
       "ref": "PID chapter, admit criteria"
      },
      {
       "t": "Normal slow recovery",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "PID should be clearly better by 72 hours."
      },
      {
       "t": "Appendicitis for certain",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "The mass is on the left, and arises from the tube and ovary."
      },
      {
       "t": "Endometriosis",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It does not cause 39.2 °C and a white count of 21,000."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drugs",
     "q": "Which antibiotics now?",
     "sec": "drugs",
     "teach": "IV: ceftriaxone (1–2 g daily, STANDARD) + doxycycline 100 mg 12-hourly + metronidazole 500 mg 8–12-hourly; then oral doxycycline + metronidazole to 14 days at least. Outpatient failure here: no metronidazole.",
     "options": [
      {
       "t": "IV ceftriaxone with doxycycline and metronidazole",
       "ok": true,
       "why": "An abscess is full of anaerobes, so metronidazole matters.",
       "ref": "PID chapter, manage and drugs; IV dose STANDARD"
      },
      {
       "t": "The same tablets again",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "She vomits them, and they lack anaerobic cover."
      },
      {
       "t": "Metronidazole alone",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It misses gonorrhoea and chlamydia."
      },
      {
       "t": "Doxycycline 1 g twice daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain?",
     "q": "After 48 hours of IV treatment she is still 39 °C, and the mass is 7 cm. What next?",
     "sec": "complications",
     "teach": "No response in 48–72 h, or a large abscess: drain (image-guided or laparoscopy). Rupture = emergency surgery. (STANDARD)",
     "options": [
      {
       "t": "Drain it with ultrasound guidance or laparoscopy",
       "ok": true,
       "why": "A large abscess that does not respond needs drainage.",
       "ref": "PID chapter, complications; drainage STANDARD"
      },
      {
       "t": "Four more weeks of the same drugs",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Pus this size will not clear."
      },
      {
       "t": "Remove the uterus and both ovaries at 19",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would end her fertility when a drain is enough."
      },
      {
       "t": "Discharge with codeine",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It hides a coming rupture."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her mother",
     "q": "Her mother demands to know the diagnosis. What do you do?",
     "sec": "populations",
     "teach": "Confidential care: ask her alone what she wants shared. At 19 she is an adult. Do not lie; say that she can tell her.",
     "options": [
      {
       "t": "Ask her privately what she wants to share, and respect it",
       "ok": true,
       "why": "Trust is what brought the true story out.",
       "ref": "PID chapter, populations"
      },
      {
       "t": "Tell the mother everything",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This breaks confidentiality and may stop her from returning."
      },
      {
       "t": "Tell the mother that it is appendicitis",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "A lie can harm her care later."
      },
      {
       "t": "Refuse to treat until she tells",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Treatment cannot depend on this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before home",
     "multi": true,
     "q": "What completes her care? Select all.",
     "sec": "manage",
     "teach": "Partner treatment, abstain until both finished, condoms, contraception offer, HIV and syphilis repeat in the window period (STANDARD). Warn: ectopic risk → early scan in any pregnancy.",
     "options": [
      {
       "t": "Treat her partner; no sex until both have finished; condoms",
       "ok": true,
       "why": "Otherwise she will be infected again.",
       "ref": "PID chapter, management"
      },
      {
       "t": "Early scan in any future pregnancy",
       "ok": true,
       "why": "Tube damage raises her risk of ectopic pregnancy.",
       "ref": "PID chapter, complications"
      },
      {
       "t": "Tell her that she is infertile",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Many women conceive after PID."
      },
      {
       "t": "Blame her for the infection",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Shame keeps young people away from care."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>PID not better at 72 hours, vomiting or a mass: admit.</b></li><li>Pregnancy test first. Always include metronidazole.</li><li>Large abscess not settling: drain; keep her fertility.</li><li>See young people alone. Treat the partner.</li></ul>"
  });

  add({
   "id": "ectopic-iud-shoulder-pain-gastritis-shock",
   "chapter": "ectopic-preg",
   "chapterTitle": "Ectopic Pregnancy",
   "title": "She has a coil, so it cannot be",
   "teaser": "A 30-year-old mother of two from Samtse has belly pain and fainted in the toilet. She was given antacid for 'gastritis'. She has a copper coil, so no one did a pregnancy test. Her shoulder hurts when she lies down.",
   "specialty": "Obstetrics / Emergency",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Coil Does Not Exclude",
   "diagnosis": "Ruptured ectopic pregnancy with a coil in place",
   "patient": "Woman, 30 (55 kg)",
   "setting": "District hospital with surgeon",
   "vitals": {
    "BP": "82/48",
    "Pulse": "112",
    "SpO2": "98%",
    "Hb": "8.8 g/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She is bleeding into her belly."
   },
   "objectives": [
    {
     "t": "Think of pregnancy",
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
     "t": "Handle the stable case",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Fainting, belly pain and <b>shoulder-tip pain</b> with a <b>coil</b>; BP <b>82/48</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Last period, bleeding, coil strings, past PID, pain, faint, allergy, group",
       "a": "<b>Period 7 weeks ago, then spotting; coil for 3 years, strings felt last month; PID at 24; faint on standing; O negative.</b>",
       "k": "key",
       "min": 1,
       "why": "If pregnancy happens with a coil, it is more likely to be ectopic; past PID adds to the risk.",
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
       "t": "Belly, shoulder pain, pelvis gently, pallor, refill",
       "a": "<b>Belly tender with guarding; shoulder pain on lying; cervix very tender; pale; refill 4 s.</b>",
       "k": "key",
       "min": 1,
       "why": "Shoulder pain is blood under the diaphragm; repeated pelvic examination adds nothing now.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "Two minutes would have changed everything on the first visit.",
       "sec": "invest"
      },
      {
       "t": "Bedside ultrasound, Hb, cross-match",
       "tier": 1,
       "tat": 8,
       "a": "<b>Empty womb with the coil in place; free fluid up to the liver; Hb 8.8.</b>",
       "k": "key",
       "why": "An empty womb with free blood and a positive test is a ruptured ectopic; Hb falls late.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Pregnancy test in every woman of reproductive age with pain, bleeding or collapse, with or without contraception.",
     "options": [
      {
       "t": "Ruptured ectopic pregnancy",
       "ok": true,
       "why": "Positive test, empty womb and free blood.",
       "ref": "Ectopic pregnancy chapter, tests"
      },
      {
       "t": "Gastritis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Gastritis does not cause fainting and shoulder pain."
      },
      {
       "t": "Impossible with a coil",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A coil prevents most pregnancies, but those that occur are often ectopic."
      },
      {
       "t": "Perforated ulcer",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "The pregnancy test and scan explain it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next",
     "multi": true,
     "q": "What do you do in the next 10 minutes? Select all.",
     "sec": "manage",
     "teach": "Two large cannulas, IV fluid 20 mL/kg (1.1 L), then blood; cross-match; analgesia; theatre at once. Laparotomy if unstable. Resuscitation and surgery together.",
     "options": [
      {
       "t": "Two wide cannulas, fluid 1.1 litres, then blood",
       "ok": true,
       "why": "20 mL/kg × 55 kg, moving quickly to blood.",
       "ref": "Ectopic pregnancy chapter, ruptured"
      },
      {
       "t": "Theatre now for laparotomy",
       "ok": true,
       "why": "The bleeding will stop only when the tube is tied.",
       "ref": "Ectopic pregnancy chapter, ruptured"
      },
      {
       "t": "Methotrexate",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It is for stable, unruptured pregnancies only."
      },
      {
       "t": "Formal transvaginal scan in the X-ray department",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She could die in the corridor."
      },
      {
       "t": "Wait for BP to be normal before theatre",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It cannot become normal while she bleeds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At surgery",
     "q": "The left tube has burst, and the right one looks healthy. What does the surgeon do?",
     "sec": "manage",
     "teach": "Salpingectomy unless other risk factors for infertility (then salpingotomy considered). Remove the coil at the same time. Check group: O negative.",
     "options": [
      {
       "t": "Remove the damaged tube, wash out the blood, and remove the coil",
       "ok": true,
       "why": "The healthy tube keeps her fertility.",
       "ref": "Ectopic pregnancy chapter, management; coil removal STANDARD"
      },
      {
       "t": "Repair the burst tube",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Repair bleeds again and leaves tissue behind."
      },
      {
       "t": "Remove both tubes",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The right one is healthy."
      },
      {
       "t": "Close the belly and observe",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She would continue bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Anti-D",
     "q": "She is O negative and was 7 weeks pregnant. Does she need anti-D?",
     "sec": "manage",
     "teach": "Bhutan page (NICE, June 2026 update): no anti-D up to 11+6 weeks. From 12+0 to 12+6: at least 250 IU. (Older NICE advised it for surgical ectopic at any gestation: check your unit.)",
     "options": [
      {
       "t": "No: below 12 weeks it is not given by the current advice",
       "ok": true,
       "why": "The chapter follows the new NICE rule.",
       "ref": "Ectopic pregnancy chapter, management [2]"
      },
      {
       "t": "Yes, 1,500 IU monthly for a year",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "There is no reason for repeated doses."
      },
      {
       "t": "Yes, but only after the next pregnancy",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "This makes no sense for prevention."
      },
      {
       "t": "Give anti-D to her husband",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "It is given only to the mother."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stable case",
     "scene": "<p>Next: a stable, <b>pain-free</b> 26-year-old. The scan shows a 20 mm mass beside the ovary, no heartbeat; hCG 1,200. She lives 10 minutes away.</p>",
     "q": "What are her options?",
     "sec": "manage",
     "teach": "Methotrexate 50 mg/m² IM once if hCG < 1,500, mass < 35 mm, no heartbeat, no significant pain, and can return (hCG days 4 and 7). No folic acid, NSAIDs or alcohol. Expectant if hCG is low and falling.",
     "options": [
      {
       "t": "Methotrexate 50 mg/m² IM once, with hCG on days 4 and 7; or careful waiting if hCG is falling",
       "ok": true,
       "why": "She meets every condition, including easy return.",
       "ref": "Ectopic pregnancy chapter, stable; hCG limit STANDARD (NICE)"
      },
      {
       "t": "Emergency laparotomy",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "She is stable and pain-free."
      },
      {
       "t": "Methotrexate 500 mg/m²",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the dose, and it can be fatal."
      },
      {
       "t": "Methotrexate and folic acid for a month",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Folic acid cancels the drug."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain, bleeding or collapse in a woman: pregnancy test</b>, coil or not.</li><li>Shoulder-tip pain + fainting = ruptured ectopic → theatre.</li><li>Methotrexate only if stable, pain-free, small and able to return.</li><li>Next pregnancy: early scan.</li></ul>"
  });

  add({
   "id": "puerperal-day3-gentamicin-anuria-retained-tissue",
   "chapter": "puerperal-preg",
   "chapterTitle": "Puerperal (Maternal) Sepsis",
   "title": "Fever on the third day after birth",
   "teaser": "A 25-year-old woman gave birth at home in Zhemgang three days ago. She now has fever, a bad-smelling discharge and rigors. The BHU gave gentamicin and ampicillin yesterday. She is worse, very tender, and has passed no urine since this morning.",
   "specialty": "Obstetrics / Critical care",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What Is Left Inside?",
   "diagnosis": "Maternal sepsis from retained placental tissue, with septic shock",
   "patient": "Woman, 25 (50 kg), day 3 after birth",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.6 °C",
    "BP": "84/46",
    "Pulse": "136",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Group A streptococcus can kill a new mother within 12 to 24 hours."
   },
   "objectives": [
    {
     "t": "Find the source",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat shock and infection safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect mother and baby",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Day 3 after birth: <b>foul discharge</b>, rigors, <b>BP 84/46</b> and no urine.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, placenta, tears, waters, bleeding, breasts, urine, wounds, sore throat, baby",
       "a": "<b>Placenta 'came in pieces' after 50 minutes; waters broken 26 hours; heavy bleeding still; breasts soft; no burning urine; sister had a sore throat; baby feeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Pieces of placenta may be left; a sore throat in the family raises streptococcus.",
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
       "t": "Womb, discharge, tear, breasts, calves, chest, skin, consciousness",
       "a": "<b>Womb large and tender at the navel; smelly red discharge; small tear healing; breasts and calves normal; chest clear; no rash; slightly confused.</b>",
       "k": "key",
       "min": 1,
       "why": "A large tender womb with foul discharge is infection inside; the other sources are clear.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lactate, creatinine, CBC, clotting, blood and vaginal cultures",
       "tier": 1,
       "tat": 15,
       "a": "<b>Lactate 5.1; creatinine 2.6; WBC 28,000; platelets 88,000; cultures sent.</b>",
       "k": "key",
       "why": "Shock has injured her kidneys, so gentamicin is a danger.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the womb",
       "tier": 1,
       "tat": 20,
       "a": "<b>4 cm solid tissue with blood flow in the womb; no collection in the pelvis.</b>",
       "k": "key",
       "why": "Retained tissue feeds the infection.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why worse",
     "q": "Why is she getting worse on antibiotics?",
     "sec": "presentation",
     "teach": "Bulky uterus + heavy bleeding + foul lochia = retained products. Antibiotics cannot cure infected dead tissue.",
     "options": [
      {
       "t": "Retained placenta is infected, and anaerobes are not covered",
       "ok": true,
       "why": "Tissue in the womb, and no metronidazole yet.",
       "ref": "Puerperal sepsis chapter, presentation"
      },
      {
       "t": "The antibiotics need a week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She is in shock and cannot wait a week."
      },
      {
       "t": "It is a urine infection",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "There is no loin pain or burning urine."
      },
      {
       "t": "Milk fever",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Milk fever is brief, without shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotics",
     "q": "Which antibiotics now? She has passed no urine and creatinine is 2.6.",
     "sec": "manage",
     "teach": "Ampicillin 1–2 g IV 6-hourly + metronidazole 500 mg IV 8-hourly; gentamicin only with normal urine output. Here: replace with ceftriaxone 2 g (or pip-taz) + metronidazole, and add clindamycin if group A strep is suspected (STANDARD).",
     "options": [
      {
       "t": "Stop gentamicin; ceftriaxone 2 g with metronidazole 500 mg IV, and clindamycin for possible streptococcus",
       "ok": true,
       "why": "It covers everything without harming the kidneys.",
       "ref": "Puerperal sepsis chapter, antibiotics; replacements STANDARD"
      },
      {
       "t": "Gentamicin 5 mg/kg again",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is given only with normal urine output."
      },
      {
       "t": "Oral amoxicillin and metronidazole",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Tablets are too weak in shock."
      },
      {
       "t": "Antifungal pessaries",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This is a womb infection, not thrush."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tissue",
     "q": "When do you remove the tissue?",
     "sec": "manage",
     "teach": "After antibiotics have started and resuscitation is under way: gentle evacuation the same day. Do not wait for the fever to settle.",
     "options": [
      {
       "t": "Today, by gentle evacuation under ultrasound, once antibiotics and fluids are running",
       "ok": true,
       "why": "She will not recover while it stays inside.",
       "ref": "Puerperal sepsis chapter, source control"
      },
      {
       "t": "After 48 hours without fever",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "She may not live 48 hours."
      },
      {
       "t": "Let it pass by itself",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Infected tissue in shock must come out."
      },
      {
       "t": "Before any antibiotic",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Handling infected tissue spreads bacteria into the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Support",
     "multi": true,
     "q": "What else does she need now? Select all.",
     "sec": "manage",
     "teach": "Fluid boluses 300–500 mL with reassessment, noradrenaline for MAP < 65, catheter, blood if anaemic, ICU, baby with her, breastfeeding when able, clot prevention.",
     "options": [
      {
       "t": "Fluid boluses with reassessment, noradrenaline if MAP is under 65, urinary catheter, ICU transfer",
       "ok": true,
       "why": "This is septic shock, and needs intensive care.",
       "ref": "Puerperal sepsis chapter, support"
      },
      {
       "t": "Watch and examine the baby too",
       "ok": true,
       "why": "He may share the same bacteria.",
       "ref": "STANDARD (not in chapter): baby of a septic mother"
      },
      {
       "t": "Stop breastfeeding for a month",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "She can continue, or express milk, once able."
      },
      {
       "t": "Send her home after the evacuation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She is still in septic shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "She recovers. When do antibiotics stop?",
     "sec": "manage",
     "teach": "IV until fever-free for 48 hours; continuing oral antibiotics after this gives no benefit (unless bacteraemia, abscess or streptococcus: longer, by culture; STANDARD). Clean delivery, prevent next time.",
     "options": [
      {
       "t": "When fever-free for 48 hours, or longer if blood culture or streptococcus says so",
       "ok": true,
       "why": "This is the rule for womb infection.",
       "ref": "Puerperal sepsis chapter, antibiotics"
      },
      {
       "t": "One month of tablets",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "This gives no added benefit."
      },
      {
       "t": "At the first normal temperature",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It can come back within a day."
      },
      {
       "t": "Not before the baby is weaned",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "There is no reason for this."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Big tender womb + foul discharge + bleeding = something is left inside.</b></li><li>Evacuate the same day, after antibiotics start.</li><li>No gentamicin when urine has stopped. Always include metronidazole.</li><li>Fever after birth: look at womb, breasts, wound, urine, chest and calves.</li></ul>"
  });

  add({
   "id": "preterm-pprom-31w-tocolysis-coamoxiclav",
   "chapter": "pretermlabour-preg",
   "chapterTitle": "Preterm Labour & Preterm Rupture of Membranes",
   "title": "Waters gone at thirty-one weeks",
   "teaser": "A 28-year-old woman from Tsirang, 31 weeks pregnant, has leaked clear fluid since last night. She has mild tightenings. The team plans repeated internal examinations, nifedipine for a week, and co-amoxiclav to protect the baby.",
   "specialty": "Obstetrics",
   "hue": 205,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hands Off, Steroids On",
   "diagnosis": "Preterm prelabour rupture of membranes at 31 weeks",
   "patient": "Woman, 28, 31 weeks pregnant (58 kg)",
   "setting": "District hospital without a neonatal unit",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "92",
    "BP": "112/70",
    "Fetal": "heart 144"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Infection and a birth here without a neonatal unit are both near."
   },
   "objectives": [
    {
     "t": "Confirm gently",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give what helps",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what to avoid",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Clear leak</b> at 31 weeks with a closed cervix; <b>no infection yet</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Leak, colour, smell, bleeding, fever, dates, early scan, urine, cord prolapse, past preterm",
       "a": "<b>Clear fluid soaking pads; no smell or bleeding; early scan agrees: 31 weeks; urine normal; past preterm birth at 34 weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "Dates decide everything; clear fluid without smell means no obvious infection.",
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
       "t": "Sterile speculum, no fingers; womb, fetal lie, temperature",
       "a": "<b>Pool of clear fluid; cervix looks closed; no cord; womb soft, not tender; baby breech.</b>",
       "k": "key",
       "min": 1,
       "why": "Pooling is proof; fingers carry bacteria upwards; breech raises the risk of cord prolapse.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CBC, CRP, urine culture, ultrasound, fetal heart tracing",
       "tier": 1,
       "tat": 40,
       "a": "<b>WBC 9,800; CRP 4; little fluid; breech; tracing normal.</b>",
       "k": "key",
       "why": "There is no infection now; this is the baseline for later days.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Proof",
     "q": "How do you confirm the diagnosis?",
     "sec": "presentation",
     "teach": "Sterile speculum: pooling = proof, no other test needed. IGFBP-1 or PAMG-1 only if no pooling. No nitrazine. Avoid digital examinations.",
     "options": [
      {
       "t": "Sterile speculum: pooling of fluid is enough",
       "ok": true,
       "why": "It is certain, and safe for the baby.",
       "ref": "Preterm labour chapter, presentation"
      },
      {
       "t": "Two fingers every 4 hours",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Each examination shortens the time to infection."
      },
      {
       "t": "Nitrazine paper",
       "ok": false,
       "harm": 15,
       "pit": "miss",
       "why": "It gives false positives, and is not recommended."
      },
      {
       "t": "Wait to see if the pad is wet tomorrow",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "She needs steroids and transfer today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Steroid",
     "q": "Which steroid course?",
     "sec": "manage",
     "teach": "Under 34 weeks, no infection: dexamethasone 6 mg IM 12-hourly × 4 doses. Start even if the course may not finish.",
     "options": [
      {
       "t": "Dexamethasone 6 mg IM 12-hourly for 4 doses, first dose now",
       "ok": true,
       "why": "It protects lungs and brain, even if birth comes early.",
       "ref": "Preterm labour chapter, management"
      },
      {
       "t": "Dexamethasone 60 mg IM",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "This is ten times the dose."
      },
      {
       "t": "Prednisolone tablets",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The placenta inactivates most of it."
      },
      {
       "t": "Only if labour starts",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "Then there may be no time for it to work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "Which antibiotic for her?",
     "sec": "manage",
     "teach": "PPROM: erythromycin 250 mg four times daily for up to 10 days (NICE), or the Bhutan standard ampicillin 2 g then 1 g 6-hourly. NEVER co-amoxiclav: more necrotising enterocolitis (ORACLE).",
     "options": [
      {
       "t": "Ampicillin 2 g IV then 1 g 6-hourly (Bhutan), or erythromycin 250 mg four times daily",
       "ok": true,
       "why": "Both delay infection and birth safely.",
       "ref": "Preterm labour chapter, PPROM"
      },
      {
       "t": "Co-amoxiclav",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It raises the risk of bowel necrosis in the baby."
      },
      {
       "t": "None until fever appears",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "Infection often starts before fever."
      },
      {
       "t": "Doxycycline",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "It is avoided in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nifedipine?",
     "multi": true,
     "q": "What else is right today? Select all.",
     "sec": "manage",
     "teach": "PPROM: no tocolysis. Under 34 weeks: transfer before birth to a comprehensive centre. Magnesium if birth expected within 24 h: offer at 24–29+6, consider at 30–33+6.",
     "options": [
      {
       "t": "Transfer her now, before birth, to a hospital with a neonatal unit",
       "ok": true,
       "why": "The mother is the best incubator for transport.",
       "ref": "Preterm labour chapter, transfer"
      },
      {
       "t": "Magnesium sulfate 4 g over 15 minutes, then 1 g/hour, if birth looks likely within 24 hours",
       "ok": true,
       "why": "At 31 weeks it is considered, to protect the baby's brain.",
       "ref": "Preterm labour chapter, magnesium"
      },
      {
       "t": "Nifedipine for a week",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "No tocolysis after the waters have broken."
      },
      {
       "t": "Labour ward here, and transfer the baby after",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "A small baby travels much worse than a mother."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day 5",
     "scene": "<p>On day 5 at the referral hospital she has <b>fever 38.4 °C, a tender womb</b>, pulse 118, and the baby's heart is 178.</p>",
     "q": "What now?",
     "sec": "manage",
     "teach": "Chorioamnionitis: antibiotics (Bhutan: ampicillin 1 g 8-hourly + metronidazole; add gentamicin, STANDARD) and deliver whatever the gestation. No more steroid or tocolysis.",
     "options": [
      {
       "t": "Chorioamnionitis: IV antibiotics and deliver now",
       "ok": true,
       "why": "The womb is infected, and both are safer apart.",
       "ref": "Preterm labour chapter, PPROM with infection"
      },
      {
       "t": "Change the antibiotic and wait to 34 weeks",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Infection kills both before 34 weeks."
      },
      {
       "t": "A second course of steroids and wait 48 hours",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Waiting in infection is dangerous."
      },
      {
       "t": "Paracetamol, and tracing again tomorrow",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This hides the fever and the danger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Leak before term: sterile speculum, no fingers.</b></li><li>Dexamethasone 6 mg × 4; ampicillin or erythromycin; <b>never co-amoxiclav</b>.</li><li>No tocolysis after membranes break. Transfer before birth.</li><li>Fever or tender womb: deliver, at any gestation.</li></ul>"
  });

  add({
   "id": "aph-33w-painless-praevia-accreta-vaginal-exam",
   "chapter": "aph-preg",
   "chapterTitle": "Antepartum Haemorrhage (APH)",
   "title": "No pain, just blood",
   "teaser": "A 34-year-old woman from Samdrup Jongkhar, 33 weeks pregnant, wakes in a pool of bright red blood with no pain. She has had two caesareans. She has no scan report. The midwife is putting on gloves 'to see how far along she is'.",
   "specialty": "Obstetrics",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Gloves Off",
   "diagnosis": "Placenta praevia with suspected placenta accreta",
   "patient": "Woman, 34, 33 weeks pregnant (60 kg)",
   "setting": "District hospital",
   "vitals": {
    "BP": "104/66",
    "Pulse": "112",
    "Loss": "about 600 mL",
    "Fetal": "heart 150"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One finger in the cervix could cause a torrential bleed."
   },
   "objectives": [
    {
     "t": "Do no harm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stabilise and locate",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan birth safely",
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
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Painless bright bleeding</b> at 33 weeks after <b>two caesareans</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Amount, colour, pain, movements, scans, injury, blood pressure, past surgery, group",
       "a": "<b>Bright blood, first episode; no pain; baby moving; last scan at 12 weeks; two caesareans; A negative; no injury.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless bright bleeding is praevia until proven otherwise; two scars raise the risk of accreta.",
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
       "t": "Womb tone, lie, fetal heart, speculum only after a scan, shock index",
       "a": "<b>Womb soft and not tender; baby lying across; shock index 112 ÷ 104 = 1.08; bleeding slowing.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft womb argues against abruption; a sideways baby fits a low placenta; the index says that she is unstable.",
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
       "a": "<b>Placenta covers the cervix and lies over the old scar; clear zone behind it lost, with many vessels; baby healthy.</b>",
       "k": "key",
       "why": "It covers the cervix, so vaginal birth is impossible; the lost clear zone suggests accreta.",
       "sec": "invest"
      },
      {
       "t": "Hb, group, cross-match 4 units, clotting",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 9.2; A negative; clotting normal.</b>",
       "k": "key",
       "why": "Blood must be ready before the next bleed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The gloves",
     "q": "The midwife is about to do an internal examination. What do you say?",
     "sec": "presentation",
     "teach": "No digital vaginal examination in APH until praevia is excluded by scan.",
     "options": [
      {
       "t": "Stop: no fingers until a scan shows where the placenta is",
       "ok": true,
       "why": "It could tear the placenta and cause massive bleeding.",
       "ref": "APH chapter, danger box"
      },
      {
       "t": "Go on, but gently",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Gentle fingers can also cause torrential bleeding."
      },
      {
       "t": "Go on, as she is in labour",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She has no pain and is not in labour."
      },
      {
       "t": "Only a rectal examination",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Pressure from the rectum can also cause bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "multi": true,
     "q": "What do you do first? Select all.",
     "sec": "manage",
     "teach": "Left tilt, oxygen, two large cannulas, fluids, catheter, blood; under 34 weeks: dexamethasone 6 mg × 4. Anti-D for Rh-negative (A negative; dose STANDARD by Kleihauer).",
     "options": [
      {
       "t": "Left tilt, two wide cannulas, fluid, cross-match blood",
       "ok": true,
       "why": "Her shock index is over 1.",
       "ref": "APH chapter, all women"
      },
      {
       "t": "Dexamethasone 6 mg IM 12-hourly for 4 doses",
       "ok": true,
       "why": "She is under 34 weeks, and birth may come within days.",
       "ref": "APH chapter, for the baby"
      },
      {
       "t": "Anti-D, as she is Rh negative",
       "ok": true,
       "why": "Blood from the baby may have entered hers.",
       "ref": "APH chapter, populations; dose STANDARD"
      },
      {
       "t": "Nifedipine and go home once it stops",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The next bleed may be fatal at home."
      },
      {
       "t": "Oxytocin to speed up birth",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A placenta over the cervix blocks the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bleeding stops",
     "q": "The bleeding stops, and she is stable. What now?",
     "sec": "manage",
     "teach": "Stopped: admit, continue to about 36+6 weeks if stable, iron, blood ready. Suspected accreta: deliver at a centre with senior surgeons, ICU and blood; earlier planned birth (35–36 weeks, STANDARD).",
     "options": [
      {
       "t": "Transfer now to a centre with senior surgeons, blood and ICU; stay admitted; plan birth at about 35–36 weeks",
       "ok": true,
       "why": "Accreta is the operation that needs the most blood.",
       "ref": "APH chapter, praevia and accreta; timing STANDARD"
      },
      {
       "t": "Discharge, and return in labour",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She may bleed to death on the road."
      },
      {
       "t": "Caesarean here tonight by the most junior doctor",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Stable accreta needs a planned, senior operation."
      },
      {
       "t": "Wait until 40 weeks",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Labour with praevia causes massive bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In theatre",
     "q": "At planned caesarean the placenta does not separate. What does the surgeon do?",
     "sec": "manage",
     "teach": "Accreta: do not pull. Leave it in place and do a caesarean hysterectomy (or a conservative plan in selected women). Massive transfusion ready.",
     "options": [
      {
       "t": "Leave it in place and proceed to hysterectomy, with blood running",
       "ok": true,
       "why": "Pulling causes massive bleeding within minutes.",
       "ref": "APH chapter, accreta; surgical steps STANDARD"
      },
      {
       "t": "Pull it off piece by piece",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This causes uncontrolled bleeding."
      },
      {
       "t": "Close the womb and hope",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It needs a considered plan, with consent beforehand."
      },
      {
       "t": "Extra oxytocin until it separates",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It has grown into the muscle, so it cannot separate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Painful",
     "scene": "<p>Next: a woman at 36 weeks with BP 164/104 has <b>constant pain, a womb hard as wood</b>, little blood outside, and no fetal heartbeat. Her blood does not clot in the tube.</p>",
     "q": "What is it, and what now?",
     "sec": "manage",
     "teach": "Severe abruption with concealed bleeding and DIC. Resuscitate, blood, plasma; amniotomy and vaginal birth, as the baby has died; treat pre-eclampsia. External loss underestimates.",
     "options": [
      {
       "t": "Abruption with clotting failure: blood and plasma, break the waters and deliver vaginally, treat her blood pressure",
       "ok": true,
       "why": "Most blood is hidden, and surgery without clotting is dangerous.",
       "ref": "APH chapter, abruption"
      },
      {
       "t": "Praevia; caesarean at once",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "A hard, painful womb is abruption."
      },
      {
       "t": "Little blood outside, so she is stable",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Two litres can be hidden behind the placenta."
      },
      {
       "t": "Wait for labour next week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Clotting failure worsens every hour."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bleeding after 24 weeks: no finger until the scan.</b></li><li>Painless bright = praevia. Painful hard womb = abruption, with hidden blood.</li><li>Praevia over a caesarean scar: think <b>accreta</b>; senior team, blood, do not pull.</li><li>Rh negative: anti-D. Under 34 weeks: dexamethasone.</li></ul>"
  });
})();
