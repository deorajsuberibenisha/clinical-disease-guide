/* Clinical Quest cases, set 571 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-boy-with-the-small-thumb-7m",
   "chapter": "inherited-bone-marrow-failure",
   "chapterTitle": "Inherited bone marrow failure syndromes",
   "title": "The boy with the small thumb",
   "teaser": "Pale, blue spots, nose bleeds. The marrow is empty. 'Aplastic anaemia,' says the report, 'cause unknown.' The boy is building a tower out of medicine cups, skilfully, with four fingers. His left thumb is tiny. The mother says, 'Oh, he was born like that. It's got nothing to do with the blood.'",
   "specialty": "Children and blood",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks at the Hand",
   "diagnosis": "Fanconi anaemia (inherited marrow failure)",
   "patient": "Boy, 7 years, 18 kg, 108 cm",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "118",
    "BP": "92/54",
    "SpO2": "98%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "When the marrow of a child is empty, there are two possibilities: something has destroyed it, or it was never built to last. The answer isn't in the marrow. It's in the thumb, in the skin, in his height. And it decides whether the usual treatment heals him or kills him."
   },
   "objectives": [
    {
     "t": "Read an empty marrow by looking at the body",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give blood without spoiling the later transplant",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know why normal doses are deadly here",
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
   "intro": "<p><b>Pale and tired for months, blue spots for three weeks, nose bleed for an hour today.</b> <b>Smallest in class, born with a small left thumb.</b> Never seriously ill before.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when pale, blue, fever, infections; bone pain (leukaemia); MEDICINES, pesticides, hepatitis in the last months; born small?, malformations, operations; growth; school; ears, kidneys; FAMILY: blood illness, early cancer, dead children, PARENTS RELATED?; siblings healthy?; blood given before, from whom?",
       "a": "<b>No fever, no bone pain, no poison; born at term with 2.3 kg; parents are cousins; a sister of 4, healthy; no blood yet; an uncle has already come to donate.</b>",
       "k": "key",
       "min": 1,
       "why": "Cousins, small, thumb: three hints of a gene. And the uncle must be politely sent home.",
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
       "t": "Height, weight, head (curve); hands: THUMBS, forearm; skin: COFFEE-coloured and pale spots; eyes small; ears; heart murmur; testicles; spleen, nodes (large = leukaemia); gums, tongue: white patches; nails; bleeding, fever",
       "a": "<b>Height far below the lowest line; left thumb small and loose; five coffee-coloured spots; no spleen, no nodes; gums ooze a little.</b>",
       "k": "key",
       "min": 1,
       "why": "No spleen and no nodes: rather empty than overrun.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, film, reticulocytes",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 5.9; neutrophils 900; platelets 14,000; MCV 104; hardly any young cells.</b>",
       "k": "key",
       "why": "All three rows down, and the red cells are LARGE. No blasts.",
       "sec": "invest"
      },
      {
       "t": "Bone marrow with a small bone sample",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Almost empty, only fat; no leukaemia cells.</b>",
       "k": "key",
       "why": "It shows THAT it's empty, never WHY.",
       "sec": "invest"
      },
      {
       "t": "Chromosome breakage test (with DEB) from blood",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Many breaks: positive (laboratory abroad).</b>",
       "k": "key",
       "why": "His cells can't repair their genes. That IS Fanconi. BEFORE the first transfusion is best.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the kidneys, heart",
       "tier": 1,
       "tat": 20,
       "a": "<b>Only one kidney, normal size; heart normal.</b>",
       "k": "key",
       "why": "Important for every medicine from now on.",
       "sec": "invest"
      },
      {
       "t": "B12, folate, hepatitis, HIV",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal or negative.</b>",
       "k": "key",
       "why": "B12 also makes large cells and empty blood, and would be easy to heal.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Acquired or born?",
     "q": "Empty marrow. What makes you think of an inherited cause?",
     "sec": "presentation",
     "teach": "BODY + empty blood = INHERITED until tested: THUMB/forearm, SHORT, coffee spots, one kidney, small eyes = FANCONI. NAILS split + net-like skin + white tongue = telomeres. Fatty stool + neutrophils = Shwachman. BABY, only red cells missing = Diamond-Blackfan. A THIRD of Fanconi look NORMAL: every child with empty marrow gets the breakage test.",
     "options": [
      {
       "t": "Thumb, height, coffee-coloured spots, one kidney: that's Fanconi anaemia until the test says no",
       "ok": true,
       "why": "The hand explains the blood.",
       "ref": "Marrow failure chapter, glance (FA: thumbs, DEB), subtitle, scenarios (child 7, absent thumb)"
      },
      {
       "t": "Nothing: small thumbs are common",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not with an empty marrow."
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "No blasts in blood or marrow, no spleen."
      },
      {
       "t": "Lack of iron",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then the red cells would be small and the platelets normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The uncle",
     "q": "The uncle, the father and two cousins want to donate blood: 'Family blood is the best!' What do you say?",
     "sec": "pearls",
     "teach": "BLOOD from RELATIVES can prime his defence against the future MARROW donor from the family: rejected. ALSO: relatives' white cells can attack him. THEREFORE: STRANGERS' blood, IRRADIATED, white cells filtered, as LITTLE as possible. Hb < 7 or complaints: 10–15 ml/kg = 18 × 10 = 180 ml over 4 h. PLATELETS < 10,000 or bleeding.",
     "options": [
      {
       "t": "'Thank you. But please not for him: he may need marrow from the family later. Give for other children, he gets a stranger's'",
       "ok": true,
       "why": "So four donors stay, and the transplant stays possible.",
       "ref": "Marrow failure chapter, pearls (family-donor transfusions: sensitisation), bt note, subtitle"
      },
      {
       "t": "'Very good, the fresher the better'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It could cost him the only cure."
      },
      {
       "t": "'He doesn't need any blood'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Hb 5.9, pulse 118, bleeding: yes, he does."
      },
      {
       "t": "'Give a litre at once'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "For 18 kg that would be fatal to the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "Nose bleeding for an hour, platelets 14,000, Hb 5.9. What do you do tonight? Select all that apply.",
     "sec": "manage",
     "teach": "NOSE: sit forward, press for 10–15 min, gauze with TRANEXAMIC ACID. PLATELETS 10–15 ml/kg (≈ 1 unit per 10 kg). TRANEXAMIC ACID 15 mg/kg = 270 mg × 3 (not with blood in the urine). RED cells slowly. FEVER ≥ 38: antibiotic within 1 HOUR. NO injections into the muscle, NO aspirin/ibuprofen, soft toothbrush. FEW X-rays/CT.",
     "options": [
      {
       "t": "Platelets, because he's bleeding with 14,000",
       "ok": true,
       "why": "He needs them because he bleeds, not because of the number alone.",
       "ref": "Marrow failure chapter, manage (supportive); thresholds STANDARD"
      },
      {
       "t": "Red cells, irradiated and filtered, 180 ml over four hours",
       "ok": true,
       "why": "Slowly, his heart has been working hard for months.",
       "ref": "Marrow failure chapter, subtitle (irradiated, leucodepleted)"
      },
      {
       "t": "Sit him forward, press the nose, gauze with tranexamic acid",
       "ok": true,
       "why": "The cheapest helpers work first.",
       "ref": "Tranexamic acid and nosebleed care STANDARD"
      },
      {
       "t": "Diclofenac injection into the thigh for the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A big bleed in the muscle and weak platelets."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The only cure",
     "q": "His healthy sister fits perfectly as a donor. What must happen before that?",
     "sec": "scenarios",
     "teach": "HEALING of the marrow: only TRANSPLANT, best < 10 years, before many transfusions, before leukaemia. SISTER: BREAKAGE TEST FIRST! She could have it too and not show it (25%). PREPARATION: his cells can't repair: normal chemo/radiation KILLS: greatly REDUCED doses in a centre that knows Fanconi. BRIDGE: androgens (danazol).",
     "options": [
      {
       "t": "Test the sister for the same illness first, and choose a centre that uses reduced doses",
       "ok": true,
       "why": "Two sentences that decide over his life.",
       "ref": "Marrow failure chapter, subtitle (reduced-intensity conditioning; sibling testing), pearls (standard conditioning in FA)"
      },
      {
       "t": "Transplant at once with the usual preparation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The usual chemo would kill him."
      },
      {
       "t": "No need to test the sister, she's healthy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So was he, until six months ago."
      },
      {
       "t": "Cortisone first for a year",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hardly helps in Fanconi, and time is lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "Five years later the marrow is healthy. The mother: 'Now it's all over, isn't it?' What do you say?",
     "sec": "followup",
     "teach": "MARROW new, but SKIN, MOUTH, throat, genitals still have the old genes: CANCER from 15–20 on: hundredfold. MOUTH look every 6 MONTHS, throat with camera from 10, girls: womb early. HPV VACCINE from 9. NEVER smoke, chew DOMA, drink. SUN cream. X-rays only if necessary. WHITE patch > 2 weeks: sample. GENE advice for the parents.",
     "options": [
      {
       "t": "'The blood is healed. The rest of his body remains delicate: look into his mouth every six months, HPV vaccine, never doma, never smoke'",
       "ok": true,
       "why": "Whoever knows it finds the cancer when it's as big as a lentil.",
       "ref": "Marrow failure chapter, subtitle (head and neck examination, HPV vaccination, avoid smoking, alcohol), pearls (no SCC surveillance)"
      },
      {
       "t": "'Yes, he's like everyone else'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He isn't. And doma would be especially dangerous for him."
      },
      {
       "t": "'A CT of the whole body every year'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Radiation is exactly what his cells can't repair."
      },
      {
       "t": "'He should avoid other children'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "His defence works. He should go to school."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks at the hand.</b></li><li>Empty marrow in a child: look at thumbs, height, skin and kidneys. Every child gets the breakage test.</li><li>No blood from relatives if a transplant is possible.</li><li>Normal chemotherapy kills in Fanconi. Test the sibling before donating.</li><li>After the cure: look into the mouth all his life, HPV vaccine, no doma, no tobacco.</li></ul>"
  });

  add({
   "id": "the-navel-that-wont-dry-12d",
   "chapter": "rare-bleeding-disorders",
   "chapterTitle": "Rare inherited coagulation factor deficiencies",
   "title": "The navel that won't dry",
   "teaser": "The cord fell off on day eight. Since then it's been bleeding: not much, not fast, simply without end. The clotting tests are normal, all of them, twice. 'Then there's nothing wrong with the clotting,' says the laboratory. The grandmother says quietly, 'It was like that with the first one too.'",
   "specialty": "Newborn and blood",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doubts the Normal Test",
   "diagnosis": "Factor XIII deficiency (clots that don't hold)",
   "patient": "Girl, 12 days old, 3.3 kg",
   "setting": "Newborn ward, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "158",
    "BP": "68/40",
    "SpO2": "97%",
    "RR": "44"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The usual tests watch how quickly a clot forms. Then they switch the stopwatch off. Nobody asks whether the clot still holds tomorrow. One factor is responsible only for that: it nails the net together. If it's missing, all the numbers are perfect, and the child bleeds."
   },
   "objectives": [
    {
     "t": "Know what the normal clotting test doesn't see",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right thing from a blood bank without factor concentrates",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the head for a lifetime",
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
   "intro": "<p><b>Oozing from the navel for four days, in spite of a stitch and powder.</b> <b>Vitamin K was given at birth.</b> Drinks well. First child of the parents died at three weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; from where else: skin, stool, after the vaccination; VITAMIN K given (when, how)?; birth (vacuum?); drinks, vomits, cries shrilly, sleepy, FIT (brain bleed!); mother: medicines (phenytoin, rifampicin), bleeding, MISCARRIAGES; siblings who died: how?; PARENTS RELATED?",
       "a": "<b>Vitamin K 1 mg into the muscle documented; the brother also bled from the navel and died at three weeks 'of a fit'; two miscarriages; grandparents are siblings.</b>",
       "k": "key",
       "min": 1,
       "why": "A bleeding navel, then a fit: that wasn't epilepsy. That was a brain bleed.",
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
       "t": "Awake, fontanelle: BULGING?, pupils, tone; pale; navel: red, pus (infection), bleeding slowly; skin: blue spots, injection places; belly; head: swelling; breathing; HEAD circumference",
       "a": "<b>Pink, awake, fontanelle soft, head 35 cm; navel clean, dark blood seeps; a coin-sized bruise at the injection place.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft fontanelle: now there's still time to protect the head.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Clotting: PT, APTT, fibrinogen, platelets",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal, twice.</b>",
       "k": "key",
       "why": "They end when the clot is born. The nail is missing afterwards.",
       "sec": "invest"
      },
      {
       "t": "Clot in urea solution (5 molar), left overnight",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Dissolves within 30 minutes (normal: stays over 24 hours).</b>",
       "k": "key",
       "why": "A cheap test that every laboratory can do. A nailed clot lasts.",
       "sec": "invest"
      },
      {
       "t": "Factor XIII measured",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Under 1% (laboratory abroad).</b>",
       "k": "key",
       "why": "It confirms. Under 5% brain bleeds threaten.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the head through the fontanelle",
       "tier": 1,
       "tat": 15,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "In a third with this illness it bleeds into the brain once. Look now and with every sign.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 13.1.</b>",
       "k": "key",
       "why": "Little lost yet. But 3.3 kg only have about 280 ml of blood.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "All normal",
     "q": "PT, APTT, fibrinogen and platelets are normal. What do you think of?",
     "sec": "glance",
     "teach": "NAVEL bleeding for days + ALL tests NORMAL = FACTOR XIII until proven otherwise. PT only: factor VII. APTT only: VIII, IX, XI. BOTH: vitamin K, liver, V, X, II, fibrinogen. NORMAL also: platelet FUNCTION, von Willebrand, vessels (Ehlers-Danlos), mistreatment. LATE bleeding (24–36 h after a cut) = XIII.",
     "options": [
      {
       "t": "Of factor XIII: it nails the clot together, and no routine test measures it",
       "ok": true,
       "why": "Navel + normal tests: this one combination should be learnt by heart.",
       "ref": "Rare bleeding chapter, glance (umbilical bleeding with normal tests), qbank, bt note"
      },
      {
       "t": "Of nothing: normal is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The navel has been disagreeing for four days."
      },
      {
       "t": "Of haemophilia",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then the APTT would be long, and she'd be a boy."
      },
      {
       "t": "Of an infection of the navel",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would be red, stinking and warm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you have?",
     "q": "Factor XIII concentrate isn't available in the country. What do you give her today?",
     "sec": "manage",
     "teach": "CRYOPRECIPITATE contains XIII: 1 bag per 5–10 kg: for 3.3 kg ONE bag (~15–20 ml). OR fresh PLASMA 10–15 ml/kg = 33–50 ml. XIII stays 9–14 DAYS: ONE dose is enough. LITTLE is enough: 5% stops bleeding. ON the navel: pressure, tranexamic acid. NO more vitamin K, no knife, NO injections into muscle.",
     "options": [
      {
       "t": "One bag of cryoprecipitate, or 35 to 50 ml of fresh plasma, plus pressure with tranexamic acid",
       "ok": true,
       "why": "By the evening it's dry. For the first time in four days.",
       "ref": "Rare bleeding chapter, subtitle (cryoprecipitate for FXIII), bt note, scenarios (umbilical stump bleeding)"
      },
      {
       "t": "Vitamin K again, 10 mg",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She had it, and it doesn't make this factor. Ten times too much."
      },
      {
       "t": "Another, deeper stitch",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Every prick is another hole that doesn't close."
      },
      {
       "t": "A transfusion of 300 ml of whole blood",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's more than all her own blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dry. And now?",
     "q": "The navel is dry. The parents want to go home. What must happen before?",
     "sec": "followup",
     "teach": "SEVERE XIII deficiency: 1 in 3 bleeds into the BRAIN: PREVENTION FOR LIFE, every 4 WEEKS: concentrate 10–40 units/kg (abroad/register); otherwise CRYO or plasma 10 ml/kg. FIXED next date. LETTER: 'even slight HEAD injury: FIRST factor, THEN CT'. VACCINES: thin needle, under the skin, press 5 min. HAEMOPHILIA register.",
     "options": [
      {
       "t": "A dose every four weeks for life, with a fixed appointment, a letter and a telephone number",
       "ok": true,
       "why": "This prevents what happened to her brother.",
       "ref": "Rare bleeding chapter, subtitle (monthly prophylaxis, risk of ICH), pearls (no prophylaxis severe FXIII)"
      },
      {
       "t": "Nothing, she's dry",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The next bleed may be in the head."
      },
      {
       "t": "Plasma every day",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The factor lasts for weeks. Too much fluid harms."
      },
      {
       "t": "Never vaccinate",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Vaccinate: thin needle, press for a long time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wobbly baby",
     "q": "At ten months she falls off the bed. She cries, then she's cheerful again. It's 21:00. The CT is two hours away. What do you say on the phone?",
     "sec": "complications",
     "teach": "FACTOR FIRST, then drive, then CT. WAITING for signs is dangerous: XIII bleeds LATE, 1–2 DAYS after the fall. SIGNS: vomiting, sleepy, fontanelle bulging, fit. CRYO/plasma at the nearest hospital within 1 h. CT even without signs if the head was struck. OBSERVE 48 h. NO ibuprofen.",
     "options": [
      {
       "t": "'Go to the nearest hospital now: plasma or cryoprecipitate first, then the CT. Take the letter with you'",
       "ok": true,
       "why": "Three quarters of an hour can be worth a life.",
       "ref": "Rare bleeding chapter, complications (ICH); 'factor first' STANDARD (WFH)"
      },
      {
       "t": "'She's cheerful, come tomorrow'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She doesn't bleed today. She bleeds tomorrow."
      },
      {
       "t": "'First the CT, then we'll see'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Two hours without protection, for a picture."
      },
      {
       "t": "'Give paracetamol and wake her every two hours'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Without the factor nobody may wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "What else do you talk about with the parents? Select all that apply.",
     "sec": "populations",
     "teach": "RECESSIVE: each child 25%: at the next birth: CORD blood for the clot test, PLASMA ready, no vacuum. MOTHER: her two miscarriages: carrier usually isn't the reason; a woman WITH the illness loses almost every pregnancy without the factor: SHE needs it from the start later. RELATED marriage: explain, don't blame. GRIEF for the first child.",
     "options": [
      {
       "t": "At the next pregnancy test the cord blood straight away, no vacuum, plasma ready",
       "ok": true,
       "why": "So it begins with protection, not with bleeding.",
       "ref": "Rare bleeding chapter, populations (neonates), subtitle (carrier and family testing)"
      },
      {
       "t": "Tell them that this girl will need the factor from the first day of a pregnancy one day",
       "ok": true,
       "why": "Otherwise she'd lose every child.",
       "ref": "Rare bleeding chapter, subtitle (miscarriage risk in FXIII), populations"
      },
      {
       "t": "Say clearly that nobody is to blame for the brother's death, and give the grief some time",
       "ok": true,
       "why": "The illness finally has a name, and it isn't 'your fault'.",
       "ref": "Bereavement care STANDARD; Rare bleeding chapter, overview"
      },
      {
       "t": "Advise them to divorce, because they're related",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It heals no one and destroys a family."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doubts the normal test.</b></li><li>A navel that oozes for days with normal clotting tests: factor XIII.</li><li>The clot in urea solution is a cheap test for it.</li><li>Cryoprecipitate or fresh plasma stops it. One dose lasts for weeks.</li><li>Prevention every four weeks, for life. Head struck: factor first, then the picture.</li></ul>"
  });

  add({
   "id": "second-stone-at-five-5f",
   "chapter": "primary-hyperoxaluria",
   "chapterTitle": "Primary hyperoxaluria",
   "title": "The second stone at five",
   "teaser": "Other children bring shells. She brings a matchbox: inside is her second kidney stone. 'Drink more and no milk,' they were told after the first one. The mother has kept to it strictly. And in doing so, without knowing it, she's done exactly the wrong thing.",
   "specialty": "Children and kidney",
   "hue": 62,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Has the Stone Tested",
   "diagnosis": "Primary hyperoxaluria type 1 (the liver makes too much oxalate)",
   "patient": "Girl, 5 years, 17 kg, 106 cm",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "98",
    "BP": "104/64",
    "SpO2": "98%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A kidney stone in an adult is common. In a child it's a question to be answered. Because sometimes the kidney isn't the culprit, only the place where it lands: the liver makes a poison that turns to sand in the kidney. And whoever then changes only the kidney will lose the new one as well."
   },
   "objectives": [
    {
     "t": "Examine every child's stone",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the pattern behind it, and begin at once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Avoid three common wrong pieces of advice",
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
   "intro": "<p><b>Passed a second stone after two days of belly pain.</b> <b>First stone at three. No milk since then.</b> A cousin lost his kidneys at 14; the transplanted kidney 'broke' within a year.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How many stones, at what age; blood in the urine, infections, fever; DRINKING per day; milk, spinach, nuts; belly: chronic diarrhoea, short gut (oxalate from the gut); vitamin C/D in high doses; growth; FAMILY: stones as a child, dialysis, transplant lost quickly; parents related?",
       "a": "<b>Two stones in two years; drinks three glasses a day; no diarrhoea; no vitamins; cousin: 'sand' found in the new kidney; parents from the same small village.</b>",
       "k": "key",
       "min": 1,
       "why": "'Sand in the new kidney' is the most important sentence: the source is in the liver.",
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
       "t": "Height, weight, pressure (by age!); pale; flanks, belly; bones painful?; eyes: back of the eye; skin; genitals; collect the stone!",
       "a": "<b>Grows normally; 104/64 normal; right flank slightly tender; the matchbox: light brown, rough like a mulberry.</b>",
       "k": "key",
       "min": 1,
       "why": "The matchbox is worth more than a CT. Send it off.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stone in the laboratory",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Pure calcium oxalate (monohydrate).</b>",
       "k": "key",
       "why": "Pure oxalate in a child: look for the inherited cause.",
       "sec": "invest"
      },
      {
       "t": "Urine over 24 hours: oxalate",
       "tier": 2,
       "tat": 2880,
       "a": "<b>1.6 mmol per 1.73 m² (normal under 0.5).</b>",
       "k": "key",
       "why": "Over 0.8–1.0: usually inherited. Diet doesn't make this much.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood gases, calcium, uric acid",
       "tier": 1,
       "tat": 60,
       "a": "<b>0.5 (eGFR about 88 by height: 0.413 × 106 ÷ 0.5); all normal.</b>",
       "k": "key",
       "why": "The kidney still works. Now is the time in which one can gain everything.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of both kidneys",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bright specks in the marrow of both kidneys, a 5 mm stone on the left, no blockage.</b>",
       "k": "key",
       "why": "Lime in both kidneys: not bad luck in one place, but a cause for both.",
       "sec": "invest"
      },
      {
       "t": "Gene test (AGXT), glycolate in the urine",
       "tier": 3,
       "tat": 30240,
       "a": "<b>Glycolate high; gene change found.</b>",
       "k": "key",
       "why": "Type 1. The gene also tells whether vitamin B6 works.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Just a stone?",
     "q": "Second stone at five, specks in both kidneys. What do you do that wasn't done at the first one?",
     "sec": "pearls",
     "teach": "EVERY CHILD with a stone: STONE to the lab, 24-h URINE (oxalate, calcium, citrate, cystine, uric acid) or two spot samples, blood gases, ultrasound, FAMILY. AT ONCE think of inherited: < 5–10 years, both sides, lime, pure oxalate, kidney weak, relatives. NOT: 'she drank too little'.",
     "options": [
      {
       "t": "Send the stone to the laboratory, collect the urine for oxalate, ask about the family",
       "ok": true,
       "why": "In a child a stone is a question, not a verdict.",
       "ref": "Hyperoxaluria chapter, pearls (no metabolic work-up in child stones), scenarios (5-year-old), bt note"
      },
      {
       "t": "Only smash the stone again",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Without the cause the third comes soon."
      },
      {
       "t": "A CT every six months",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Radiation, and no answer to the question why."
      },
      {
       "t": "'It'll grow out'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The kidneys are being lost on the way there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No milk?",
     "q": "The mother has left out milk and cheese for two years. What do you tell her?",
     "sec": "ddx",
     "teach": "CALCIUM in FOOD binds OXALATE in the GUT: NORMAL milk (700–1,000 mg calcium a day) PROTECTS. NO MILK = MORE oxalate + soft bones. HERE oxalate comes from the LIVER: a diet hardly helps, but don't overdo SPINACH, nuts, chocolate. NO vitamin C tablets (become oxalate). SALT little. WATER, day and night.",
     "options": [
      {
       "t": "'Please give her milk and cheese again. The calcium in it catches oxalate in the gut. You couldn't have known'",
       "ok": true,
       "why": "The apology is part of it: someone gave her the wrong advice.",
       "ref": "Hyperoxaluria chapter, ddx (dietary, enteric); normal calcium intake STANDARD (consensus 2023)"
      },
      {
       "t": "'Well done, go on like that'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Her bones need it, and the oxalate rises."
      },
      {
       "t": "'Calcium tablets on an empty stomach in the evening'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Without food they catch nothing and only make the urine full of calcium."
      },
      {
       "t": "'Vitamin C 1 g a day protects the kidneys'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The body turns it into oxalate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Begin",
     "multi": true,
     "q": "What do you start today, even before the gene arrives? Select all that apply.",
     "sec": "manage",
     "teach": "WATER 2–3 LITRES per m²: √(106 × 17 ÷ 3,600) = 0.71 m² → 1.4–2.1 litres a DAY, also at NIGHT (tube if needed). VITAMIN B6 (pyridoxine) 5 mg/kg = 85 mg daily: trial for ≥ 3 MONTHS, 1 in 3 answers. CITRATE 0.1–0.15 g/kg in portions. VOMITING/diarrhoea: drip the SAME day. THEN: LUMASIRAN (switches off the liver enzyme), if obtainable.",
     "options": [
      {
       "t": "Drink 1.5 to 2 litres spread over day and night, with a glass at bedtime and another in the night",
       "ok": true,
       "why": "Thinned sand doesn't stick.",
       "ref": "Hyperoxaluria chapter, subtitle (2–3 L/m²/day), bt note"
      },
      {
       "t": "Vitamin B6, 85 mg a day, then measure oxalate again after three months",
       "ok": true,
       "why": "In one in three it repairs the enzyme in the liver.",
       "ref": "Hyperoxaluria chapter, bt note (pyridoxine can be started locally), pearls (stopping B6 before genotype); 5 mg/kg STANDARD"
      },
      {
       "t": "Potassium citrate, divided over the day",
       "ok": true,
       "why": "It keeps the crystals apart.",
       "ref": "Hyperoxaluria chapter, manage (citrate)"
      },
      {
       "t": "Vitamin B6, 850 mg a day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Ten times too much harms the nerves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gastroenteritis",
     "q": "Four months later: vomiting and diarrhoea since the morning, she keeps nothing down. The night nurse says, 'ORS and wait.' What do you say?",
     "sec": "complications",
     "teach": "DRY for ONE DAY can cost this child her KIDNEY for good: oxalate falls out as a solid. DRIP early: maintenance × 1.5: (10 × 100 + 7 × 50) = 1,350 → about 2,000 ml in 24 h, with sugar + salt; creatinine, URINE per hour. NO ibuprofen, no contrast. LETTER in the bag. KIDNEY failing: DIALYSIS early and often: blood oxalate.",
     "options": [
      {
       "t": "'For her this is an emergency: a drip tonight, about two litres in 24 hours, and check the creatinine'",
       "ok": true,
       "why": "For others ORS is right. For her it's a race.",
       "ref": "Hyperoxaluria chapter, subtitle (high fluid intake), complications (ESKD, oxalosis); emergency plan STANDARD"
      },
      {
       "t": "ORS in sips and come tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By tomorrow the sand is set."
      },
      {
       "t": "Ibuprofen for the belly pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It chokes the kidney off as well."
      },
      {
       "t": "Stop the vitamin and citrate and wait",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Water is what's missing, and every hour counts."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cousin",
     "q": "The cousin, 15, is to get a second kidney, this time from his father. What do you ask before?",
     "sec": "scenarios",
     "teach": "FACTORY = LIVER. NEW kidney alone fills with sand within months. TYPE 1: LIVER + KIDNEY, or LUMASIRAN first and then the kidney. ANY transplant that fails fast with crystals: test oxalate + gene. FATHER as donor: carrier: test. UNTIL then: intensive dialysis (daily). SIBLINGS of the girl: urine + gene.",
     "options": [
      {
       "t": "'Has anyone measured his oxalate? If he has the same as she does, the second kidney will also fail as long as the liver isn't treated'",
       "ok": true,
       "why": "One question saves the father's kidney.",
       "ref": "Hyperoxaluria chapter, pearls (kidney-only transplant in PH1), scenarios (graft failure with crystals), subtitle"
      },
      {
       "t": "'Good luck, fathers are the best donors'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "And in a year both have one kidney less."
      },
      {
       "t": "'Then no transplant at all'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With the right plan he can live a long life."
      },
      {
       "t": "'He should drink more'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He has no kidneys that could flush."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Has the stone tested.</b></li><li>Every kidney stone in a child: laboratory, 24-hour urine, family.</li><li>Pure oxalate, lime in both kidneys, relatives with dialysis: primary hyperoxaluria.</li><li>Give milk, no vitamin C. Water day and night, vitamin B6 for at least three months.</li><li>With vomiting a drip the same day. A new kidney alone isn't enough: the liver is the factory.</li></ul>"
  });

  add({
   "id": "white-spots-on-the-picture-67m",
   "chapter": "cerebral-small-vessel-disease",
   "chapterTitle": "Cerebral small vessel disease (white matter hyperintensities)",
   "title": "White spots on the picture",
   "teaser": "He only wanted to know where his headaches came from. The headaches are gone, but he's had a sheet of paper for two weeks: 'multiple white matter lesions'. He hasn't slept since. He's made his will. And from a private doctor he's got three blood thinners.",
   "specialty": "Brain and vessels",
   "hue": 218,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treats the Person, Not the Picture",
   "diagnosis": "Small vessel disease of the brain from high blood pressure",
   "patient": "Man, 67 years, 73 kg",
   "setting": "Medical outpatient, Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "166/92",
    "SpO2": "96%",
    "RR": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "White spots are like grey hair of the brain. A few are normal at his age. Many are a letter from his blood pressure. The letter doesn't say: 'You're dying.' It says: 'You still have time, but please begin today.' Blood thinners aren't an answer to this letter."
   },
   "objectives": [
    {
     "t": "Explain a chance finding without lying and without frightening",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know what helps, and what harms",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise when white spots mean something else",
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
   "intro": "<p><b>MRI finding by chance: many white spots and one small old hole.</b> <b>Frightened; walks with smaller steps than before, says his wife.</b> High pressure for twelve years, 'not always' treated.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHY the MRI?; ever suddenly weak, speech, seeing gone (stroke, mini-stroke)?; WALKING: small steps, falls; URINE: must run; thinking: slower, planning, money; mood; PRESSURE at home, tablets really?; sugar, tobacco, ara, salt; irregular heartbeat; FAMILY: strokes < 60, dementia, MIGRAINE with aura (CADASIL); bleeding",
       "a": "<b>Never a sudden loss; small steps for a year, two stumbles; runs to the toilet; accounts take longer; amlodipine 'when I have a headache'; four cups of suja.</b>",
       "k": "key",
       "min": 1,
       "why": "Nothing sudden. But walking, bladder and slowness: the trio of the small vessels.",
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
       "t": "Pressure lying and standing; pulse regular?; WALK: 4 m by the clock, turning; stand up 5 times; strength, reflexes; clock drawing, list of animals in a minute; mood questions; neck; heart; eyes",
       "a": "<b>166/92, standing 158/90; pulse regular; 4 m in 6.5 seconds, small steps, turns in five steps; 9 animals in a minute; clock right but slow; sad because of the finding.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 0.8 m a second (his is 0.6) says: danger of falling. That can be trained.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the MRI yourself (or with the radiologist)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Spots flowing together around the chambers and in the depth: grade 2 of 3; one old hole of 8 mm; three tiny bleeds in the DEPTH.</b>",
       "k": "key",
       "why": "Deep and symmetrical: blood pressure. Tiny bleeds: each blood thinner makes them more dangerous.",
       "sec": "invest"
      },
      {
       "t": "Pressure for a week at home, twice in the morning and evening",
       "tier": 1,
       "tat": 10080,
       "a": "<b>Average 161/90.</b>",
       "k": "key",
       "why": "Confirmed. Not just the fear of the white coat.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, LDL, kidney, urine",
       "tier": 1,
       "tat": 1440,
       "a": "<b>6.0%; 138; 1.1; traces of protein.</b>",
       "k": "key",
       "why": "The same small vessels sit in the kidney.",
       "sec": "invest"
      },
      {
       "t": "ECG, longer if the pulse is irregular",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm, normal.</b>",
       "k": "key",
       "why": "Atrial fibrillation would be a real reason for a blood thinner.",
       "sec": "invest"
      },
      {
       "t": "B12, thyroid",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Slow thinking and walking have treatable cousins.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The letter",
     "q": "'Doctor, how long do I have?' How do you explain the picture to him?",
     "sec": "overview",
     "teach": "SAY: 'grey hair of the brain'. HALF of all at 65 have some. HIS: more than usual: risk of STROKE and forgetting about 2–3 times higher, but it can be INFLUENCED. SHOW the picture. ASK what he's afraid of. NO word like 'brain shrinkage' without explaining. SLEEP, mood. NEXT date in 2–4 weeks.",
     "options": [
      {
       "t": "'You aren't dying of this. The picture shows that the pressure has been too high for years. And that's exactly what we can change from today'",
       "ok": true,
       "why": "He slept through that night for the first time in two weeks.",
       "ref": "Small vessel chapter, scenarios (patient anxious after report), glance"
      },
      {
       "t": "'It's nothing, forget the paper'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's a warning. Whoever hides it robs him of time."
      },
      {
       "t": "'Those are many small strokes, it's too late'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He's had none that he felt, and it isn't too late."
      },
      {
       "t": "'That's dementia'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He's slower but manages his day. That isn't dementia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three thinners",
     "q": "He's taking aspirin, clopidogrel and ginkgo 'against the spots'. What do you do?",
     "sec": "pearls",
     "teach": "ASPIRIN only after a real STROKE/mini-stroke, stent, infarction. FOR SPOTS: no benefit, more BLEEDING (stomach, brain: tiny bleeds!). TWO thinners: never long term here. GINKGO: no benefit, bleeds more. IRREGULAR heartbeat: thinner YES, despite spots (weigh up with many bleeds at the EDGE). STATIN: by heart risk, not by spots.",
     "options": [
      {
       "t": "Stop all three: he's never had a stroke, and with tiny bleeds they're more dangerous than useful",
       "ok": true,
       "why": "Sometimes the best medicine is a crossed-out line.",
       "ref": "Small vessel chapter, pearls (starting aspirin for WMH), drugs (antiplatelet only after stroke/TIA), scenarios"
      },
      {
       "t": "Leave aspirin and clopidogrel, stop only ginkgo",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The two bleed most of all."
      },
      {
       "t": "Change to warfarin",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Without atrial fibrillation: only danger."
      },
      {
       "t": "Leave them, he feels safer",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Safer, until he vomits blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What really helps",
     "multi": true,
     "q": "What is the treatment for the white spots? Select all that apply.",
     "sec": "manage",
     "teach": "PRESSURE: < 130/80 if tolerated, SLOWLY over weeks, measure STANDING: the best brake. AMLODIPINE 5 mg + (losartan 50) every DAY. SALT < 5 g: suja unsalted. WALKING 30 min, balance 2–3 × a week. TOBACCO, doma, ara. SUGAR. STATIN by risk. SLEEP, snoring. HEARING, company, learning. MOOD.",
     "options": [
      {
       "t": "Amlodipine 5 mg and losartan 50 mg, EVERY day, goal below 130/80 within weeks, also measured standing",
       "ok": true,
       "why": "No other medicine slows it down so clearly.",
       "ref": "Small vessel chapter, glance (BP control), manage, bt note"
      },
      {
       "t": "Suja with half the salt, then without",
       "ok": true,
       "why": "Four cups a day are up to half of all his salt.",
       "ref": "Small vessel chapter, bt note (salt: suja)"
      },
      {
       "t": "Walk briskly for half an hour each day, and practise balance twice a week",
       "ok": true,
       "why": "It protects walking, mood and memory at the same time.",
       "ref": "Small vessel chapter, subtitle (activity), glance; fall prevention STANDARD"
      },
      {
       "t": "Pressure below 110 as quickly as possible",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Narrow vessels then get too little: dizzy, falls, stroke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not every spot",
     "q": "Three other MRI reports with the same words. In whom do you look for something else?",
     "sec": "scenarios",
     "teach": "< 50 + MIGRAINE with aura + father stroke/dementia early + spots at the TEMPLE poles = CADASIL (NOTCH3): gene, no smoking!, careful with triptans. YOUNG woman, spots EGG-shaped, at right angles to the chamber, eye pain = MS. BLEEDS at the EDGE + old = amyloid: no thinner. FEVER, weeks, weak defence = PML. HEADACHE, ESR up = inflammation.",
     "options": [
      {
       "t": "Woman, 41, never high pressure, migraine with flashes, father had his first stroke at 48",
       "ok": true,
       "why": "Think of the inherited form CADASIL. Her children should know, too.",
       "ref": "Small vessel chapter, scenarios (age 40, migraine: CADASIL), qbank, pearls (missing CADASIL)"
      },
      {
       "t": "Man, 78, pressure for thirty years, some spots, well",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It's the usual. Treat the pressure."
      },
      {
       "t": "Woman, 70, diabetes, two small spots",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Within the normal range for her age."
      },
      {
       "t": "In none, white spots are always age",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not at 41 with normal blood pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A year later",
     "q": "128/76, walks 4 m in 4.5 seconds, sleeps, sings in the choir. He'd like an MRI every year. What do you say?",
     "sec": "followup",
     "teach": "NO routine repeat MRI: changes nothing in the treatment. MEASURE instead: PRESSURE at home, walking time, 'how do the accounts go?', mood, falls, bladder. YEARLY: thinking test, sugar, kidney, LDL. NEW + sudden: face, arm, speech: FAST: hospital within MINUTES. DRIVING, will, wishes: talk in good time.",
     "options": [
      {
       "t": "'We'd rather measure your walking, your pressure and your thinking. They tell us more. And with a drooping face, a weak arm or slurred speech, come at once'",
       "ok": true,
       "why": "The goal is a good life, not a clean picture.",
       "ref": "Small vessel chapter, followup (BP and cognition reviews), presentation; stroke warning STANDARD"
      },
      {
       "t": "'Yes, every year, to be safe'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Each new spot would cost him two weeks of sleep."
      },
      {
       "t": "'Everything's fine, stop the tablets'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They're the reason why everything's fine."
      },
      {
       "t": "'Now aspirin after all, just in case'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Still no stroke, still tiny bleeds."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Treats the person, not the picture.</b></li><li>White spots are a letter from the blood pressure. They don't mean dying or dementia.</li><li>Pressure below 130/80, slowly and every day. Less salt, walking, no tobacco.</li><li>No aspirin just because of spots. Only after a stroke.</li><li>Young, migraine, father with an early stroke: think of CADASIL.</li></ul>"
  });

  add({
   "id": "a-cancer-that-antibiotics-heal-58m",
   "chapter": "marginal-zone-lymphoma",
   "chapterTitle": "Marginal zone lymphoma (MALT, splenic, nodal)",
   "title": "A cancer that antibiotics heal",
   "teaser": "'Lymphoma of the stomach' says the report. The surgeon has drawn on the board what is to be taken out: everything. The family has already sold a car. Then the pathologist phones and asks a question that sounds almost silly: 'Tell me, has anyone looked for the bacteria?'",
   "specialty": "Stomach and blood",
   "hue": 92,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Heals With Two Weeks",
   "diagnosis": "Stomach lymphoma driven by Helicobacter pylori (gastric MALT lymphoma)",
   "patient": "Man, 58 years, 65 kg",
   "setting": "Stomach and bowel clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "76",
    "BP": "126/78",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A germ has been living in his stomach since childhood. For fifty years his defence cells have been fighting it, and at some point some of them forgot how to stop. They live only as long as the enemy lives. Take the enemy away, and in most people the cancer goes to sleep for good."
   },
   "objectives": [
    {
     "t": "Know the one cancer that begins with antibiotics",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Be patient when controlling",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the exceptions in which it isn't enough",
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
   "intro": "<p><b>Pressure in the upper belly for eight months, a little nausea, 2 kg lost.</b> <b>Gastroscopy: red, thickened folds and a flat ulcer.</b> No fever, no night sweats.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain, full early, vomiting, black stool, blood; weight; fever, night sweat; stomach tablets (hide the germ!), ANTIBIOTICS in the last 4 weeks, ibuprofen; earlier Helicobacter treatment (which?); family: stomach cancer; dry eyes/mouth, swollen glands (Sjögren); thyroid; hepatitis C; penicillin allergy",
       "a": "<b>Omeprazole for three months; never treated for the germ; father had stomach cancer; no allergy; had clarithromycin for his lungs last winter.</b>",
       "k": "key",
       "min": 1,
       "why": "Omeprazole can make the test falsely negative. Clarithromycin last winter: the germ may have learnt.",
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
       "t": "Weight, pale; nodes: neck, armpit, groin; spleen, liver; upper belly: lump; eyes, tear and salivary glands; thyroid; stool colour",
       "a": "<b>No nodes, no spleen; slight pressure pain in the upper belly; stool brown.</b>",
       "k": "key",
       "min": 1,
       "why": "Everything points to the stomach alone. That's the best stage.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Many tissue samples (at least 10) from the folds, ulcer and healthy places",
       "tier": 2,
       "tat": 7200,
       "a": "<b>MALT lymphoma, small cells, slow; no large cells.</b>",
       "k": "key",
       "why": "Large cells would be another illness, with chemotherapy.",
       "sec": "invest"
      },
      {
       "t": "Helicobacter: in the tissue; and stool or breath test",
       "tier": 1,
       "tat": 20160,
       "a": "<b>Tissue: negative (under omeprazole). Stool, two weeks after stopping: POSITIVE.</b>",
       "k": "key",
       "why": "One negative test under omeprazole counts for nothing. The pathologist's question saved him.",
       "sec": "invest"
      },
      {
       "t": "Gene change t(11;18) in the tissue",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not found.</b>",
       "k": "key",
       "why": "If present, antibiotics rarely help: radiation.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound from inside, CT of neck to pelvis",
       "tier": 3,
       "tat": 2880,
       "a": "<b>Only the upper layers of the stomach wall; no nodes.</b>",
       "k": "key",
       "why": "Shallow and alone: the chances are over 75%.",
       "sec": "invest"
      },
      {
       "t": "Blood count, LDH, hepatitis B, C, HIV",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Hb 12.7; normal; all negative.</b>",
       "k": "key",
       "why": "Hepatitis C can drive a sister of this lymphoma in the spleen.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Take out the stomach?",
     "q": "The operation is planned for Thursday. What do you tell the family?",
     "sec": "glance",
     "teach": "GASTRIC MALT, stage I, small cells, HELICOBACTER +: ANTIBIOTICS FIRST: 60–90% healed, lasting. OPERATION: no longer first choice, only for a hole/unstoppable bleeding. HELICOBACTER really negative: try anyway (up to 1 in 4), then radiation. LARGE cells: R-CHOP. SAME idea: hepatitis C + spleen, eye glands, Sjögren.",
     "options": [
      {
       "t": "'Cancel it. This kind of lymphoma is healed in most people with two weeks of antibiotics. The stomach stays'",
       "ok": true,
       "why": "The family thought they had misheard.",
       "ref": "MZL chapter, glance (eradicate H. pylori first), scenarios (HP+ stage I), qbank"
      },
      {
       "t": "'Thursday is good, the sooner the better'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd lose his whole stomach for nothing."
      },
      {
       "t": "'Chemotherapy first, then the operation'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Neither is needed when antibiotics can heal it."
      },
      {
       "t": "'The Helicobacter test was negative, so no'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Under omeprazole it is easily falsely negative."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two weeks",
     "q": "He had clarithromycin last winter. What do you prescribe against the germ?",
     "sec": "drugs",
     "teach": "14 DAYS. HAD clarithromycin or resistance > 15%: NOT again. BISMUTH four: OMEPRAZOLE 20–40 mg × 2 + BISMUTH × 4 + METRONIDAZOLE 400–500 mg × 3 + TETRACYCLINE 500 mg × 4 (not doxycycline). OTHERWISE: omeprazole × 2 + AMOXICILLIN 1 g × 2 + clarithromycin 500 mg × 2. NO alcohol. EXPLAIN: black stool, metal taste. ALL tablets.",
     "options": [
      {
       "t": "Fourteen days of omeprazole, bismuth, metronidazole and tetracycline, with a clear plan on paper",
       "ok": true,
       "why": "The first attempt has the best chance. Don't waste it.",
       "ref": "MZL chapter, drugs (eradication per local resistance); regimen STANDARD (Maastricht VI, ACG 2024)"
      },
      {
       "t": "Clarithromycin again, with amoxicillin, for seven days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It probably no longer works, and seven days are too short."
      },
      {
       "t": "Only amoxicillin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "One alone fails almost always."
      },
      {
       "t": "Omeprazole alone for a year",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It calms the stomach and feeds the lymphoma."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is it gone?",
     "q": "Six weeks later he feels very well. What do you check, and when?",
     "sec": "followup",
     "teach": "GERM: BREATH or STOOL test ≥ 4 WEEKS after antibiotics, ≥ 2 WEEKS without omeprazole. STILL there: another regimen. LYMPHOMA: gastroscopy + samples after 3 MONTHS, then every 3–6 months until gone, then yearly. HEALING takes 3–12, up to 24 MONTHS: don't be impatient! WIFE and children: test, too.",
     "options": [
      {
       "t": "Now the stool test without omeprazole, and at three months a gastroscopy with samples",
       "ok": true,
       "why": "First make sure the enemy's gone. Then the cells follow.",
       "ref": "MZL chapter, scenarios (endoscopy 3 months), followup, pearls (early re-treatment)"
      },
      {
       "t": "Nothing, he feels well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He also felt fairly well before."
      },
      {
       "t": "A blood test for Helicobacter antibodies",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It stays positive for years, even when the germ's dead."
      },
      {
       "t": "CT every month",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The CT doesn't see the thin layer in the stomach."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Still there",
     "q": "Three months: germ gone, folds flatter, but the samples still show lymphoma cells. The son: 'It hasn't worked! Chemo!' What do you say?",
     "sec": "pearls",
     "teach": "CELLS need longer than the germ: WAIT if it's getting BETTER and he's well: up to 12 (24) MONTHS, gastroscopy every 3–6. WAITING no longer: GROWS, large cells, bleeding, nodes, t(11;18). THEN: RADIATION of the stomach 24–30 Gy: > 90% healed. RITUXIMAB. NO operation.",
     "options": [
      {
       "t": "'It's working: it's getting smaller. The cells take up to a year to disappear. We'll look again in three months'",
       "ok": true,
       "why": "Patience is a treatment here, not negligence.",
       "ref": "MZL chapter, pearls (early re-treatment: slow response, wait months), scenarios (persistent after eradication)"
      },
      {
       "t": "'Then chemotherapy from Monday'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A heavy hammer for something that's already going."
      },
      {
       "t": "'Then the stomach after all'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It would be taken out in the middle of healing."
      },
      {
       "t": "'Antibiotics for a whole year'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The germ is dead. More doesn't kill it any deader."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The relatives of this cancer",
     "multi": true,
     "q": "Four other patients. Which decisions are right? Select all that apply.",
     "sec": "populations",
     "teach": "SJÖGREN + ONE parotid gland firm and growing: SAMPLE: lymphoma risk × 10–40. HEPATITIS C + large SPLEEN + hairy lymphocytes: treat the VIRUS: lymphoma goes. EYE: salmon-pink patch on the conjunctiva: sample; radiation. THYROID Hashimoto + grows in weeks: large cells/lymphoma: sample NOW. STOMACH, black stool, LARGE cells: R-CHOP.",
     "options": [
      {
       "t": "Woman, 55, dry eyes and mouth, left salivary gland firm for four months: tissue sample",
       "ok": true,
       "why": "A gland that stays big is no longer an inflammation.",
       "ref": "MZL chapter, populations (Sjögren: persistent parotid swelling needs biopsy)"
      },
      {
       "t": "Man, 61, hepatitis C, large spleen, lymphoma in the blood: tablets against the virus first",
       "ok": true,
       "why": "The same trick: take away the enemy.",
       "ref": "MZL chapter, populations (HCV: antivirals can induce remission), manage"
      },
      {
       "t": "Woman, 48, salmon-coloured patch in the eye for months: sample, then usually a little radiation",
       "ok": true,
       "why": "It's painless and is called 'allergy' for a year.",
       "ref": "MZL chapter, subtitle (ocular adnexa; localised non-gastric MALT: radiotherapy)"
      },
      {
       "t": "Man, 66, lymphoma of the stomach with LARGE cells, black stool: only antibiotics",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's the fast sister. She needs chemotherapy now."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Heals with two weeks.</b></li><li>Stomach lymphoma of the MALT type with Helicobacter: antibiotics first, not a knife.</li><li>Omeprazole hides the germ. Test two weeks after stopping it.</li><li>Check that the germ is gone, then be patient: the cells take up to a year.</li><li>Doesn't it go, or a t(11;18): radiation. Large cells: chemotherapy.</li></ul>"
  });
})();
