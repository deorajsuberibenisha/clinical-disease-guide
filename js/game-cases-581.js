/* Clinical Quest cases, set 581 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "breathless-when-she-bends-over-49f",
   "chapter": "cardiac-tumours",
   "chapterTitle": "Cardiac tumours and masses",
   "title": "Breathless when she bends over",
   "teaser": "In the evenings she faints when she bends down to the stove. When she lies on her left side she can't breathe; on the right, she's fine. Her husband has moved the bed because of it. The doctors have found 'something rheumatic' and prescribed injections. You listen while she sits, then while she lies. The heart's making a different noise each time.",
   "specialty": "Heart",
   "hue": 348,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hears the Plop",
   "diagnosis": "Left atrial myxoma",
   "patient": "Woman, 49 years, 53 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "92",
    "BP": "106/70",
    "SpO2": "96%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In the left chamber of the heart a soft ball's swinging on a stalk. If it falls into the valve, the door's shut: she faints. If a crumb breaks off, it travels into the brain. And because the body tries to fight it, she has fever and weight loss as if she had an infection. Three stories, one ball. And it can be taken out, in one afternoon, for good."
   },
   "objectives": [
    {
     "t": "Recognise a complaint that changes with position",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell ball, clot and germs apart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Send her quickly, and know which medicine doesn't help",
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
   "intro": "<p><b>Attacks of breathlessness and two faints, depending on position, for five months.</b> <b>6 kg lost, slight fever, sore joints.</b> Last week the left hand was numb for twenty minutes.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "POSITION: which one helps, which harms?; faints: warning, exertion; LEFT HAND: speech, sight (crumb in the brain!); FEVER, weight, sweat, joints; rheumatic fever as a child; teeth, injections (infection of the valve); fingers cold/blue; leg swelling; breast cancer, skin mole; FAMILY: heart tumour, dark spots on the lips (Carney); clot, pill; coughs blood",
       "a": "<b>Left side: can't breathe; right side or upright: gone at once; left hand numb and clumsy for 20 minutes; no throat infections, teeth good; nobody in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "A valve that's too narrow doesn't get wider when she turns over. A ball does.",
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
       "t": "LISTEN sitting, lying, on the left side: noise changes?; extra dull 'PLOP' after the second sound; loud first sound; pulse regular?; neck veins, lungs, legs; ALL pulses, fingertips, nails (crumbs, splinters); nerves; fundus; spleen; skin: dark spots; breast",
       "a": "<b>Lying on the left: rumbling and a dull 'plop'; sitting: almost quiet; pulse regular; two small painful spots on a toe; lips without spots.</b>",
       "k": "key",
       "min": 1,
       "why": "The noise goes when she sits up. That's the finding that costs nothing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound, TODAY",
       "tier": 1,
       "tat": 20,
       "a": "<b>Ball of 5 cm on a stalk at the wall between the atria, falls into the valve with each beat; valve itself fine.</b>",
       "k": "key",
       "why": "Stalk at the wall between the atria: typical myxoma. A clot usually sits at the back in a big, trembling atrium.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 92, normal.</b>",
       "k": "key",
       "why": "Regular. With a clot you'd rather expect atrial fibrillation.",
       "sec": "invest"
      },
      {
       "t": "3 blood cultures, although she's had injections",
       "tier": 1,
       "tat": 7200,
       "a": "<b>Empty after 5 days.</b>",
       "k": "key",
       "why": "Fever + noise + crumbs: valve infection must be asked. After penicillin injections empty bottles prove little; the clean valve speaks against it.",
       "sec": "invest"
      },
      {
       "t": "Blood count, ESR, CRP",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 10.2; ESR 78; CRP 46.</b>",
       "k": "key",
       "why": "The ball gives off a messenger (IL-6): fever, thin, sore joints, all from there.",
       "sec": "invest"
      },
      {
       "t": "MRI of the head",
       "tier": 2,
       "tat": 60,
       "a": "<b>Two tiny fresh strokes on the right.</b>",
       "k": "key",
       "why": "The numb hand was a warning shot. Important for the time of the operation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "q": "Left bad, right good, noise changes. What are you thinking of, and what first?",
     "sec": "glance",
     "teach": "POSITION-dependent breathlessness/faint + changing noise = BALL in the atrium (myxoma): TRIAD: BLOCKS + CRUMBS + FEVER/thin. Women 30–60, left atrium 75–80%, stalk at the septum. MISTAKEN for: narrow mitral valve, valve infection, vasculitis, epilepsy, 'nerves'. ULTRASOUND today. ALL masses: CLOT + daughters commoner than own tumours.",
     "options": [
      {
       "t": "A ball in the left atrium: heart ultrasound today, not next month",
       "ok": true,
       "why": "The husband who moved the bed had made the diagnosis.",
       "ref": "Cardiac tumours chapter, glance (left atrial myxoma causes emboli, obstruction, constitutional symptoms)"
      },
      {
       "t": "Rheumatic valve: continue penicillin injections",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The valve itself is quite innocent."
      },
      {
       "t": "Anxiety attacks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They don't ask which side she's lying on."
      },
      {
       "t": "Epilepsy: valproate",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She faints when bending, and wakes clear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ball, clot or germs?",
     "q": "The houseman: 'Then thin her blood, and it'll dissolve.' What do you say?",
     "sec": "ddx",
     "teach": "CLOT: atrial fibrillation, big atrium, dead heart wall, back wall/ear, no contrast on MRI: THIN the blood. MYXOMA: stalk at the septum, moves, takes up contrast: BLOOD THINNER DOESN'T HELP (crumbs are tumour). GERMS: on the VALVE, cultures, valve leaks. FIBROELASTOMA: small, on the valve, waves, STROKE. MALIGNANT: right, broad, fluid with blood.",
     "options": [
      {
       "t": "'It isn't a clot: it hangs on a stalk at the wall, the pulse is regular. Tumour doesn't dissolve. It has to be cut out'",
       "ok": true,
       "why": "A week of heparin would be a week lost.",
       "ref": "Cardiac tumours chapter, bt note (anticoagulation does not treat a myxoma), subtitle (CMR separates thrombus from tumour)"
      },
      {
       "t": "'Yes, heparin and warfarin for three months'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Three months of crumbs in the brain."
      },
      {
       "t": "'Thrombolysis tonight'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Fresh strokes, and nothing to dissolve."
      },
      {
       "t": "'Six weeks of antibiotics first'",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Three cultures are empty, the valve's fine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How quickly?",
     "multi": true,
     "q": "The heart surgeon sits abroad. What do you arrange, and what applies until then? Select all that apply.",
     "sec": "manage",
     "teach": "OPERATION within DAYS: sudden death 8–10% while waiting, stroke in 1 of 3. REFERRAL today, accompanied, right side/half sitting, oxygen; ULTRASOUND film along. NOT lying flat/left. NO strain. WATER tablets carefully: empty heart = valve shuts sooner. FRESH stroke small: soon after all; big/bleeding: wait 2–4 weeks. > 40–50: coronary vessels looked at first.",
     "options": [
      {
       "t": "Referral by phone today, operation within days, somebody travels with her",
       "ok": true,
       "why": "The ball doesn't keep to waiting lists.",
       "ref": "Cardiac tumours chapter, subtitle (prompt surgical excision: embolic and obstruction risk), bt note (referral abroad)"
      },
      {
       "t": "She lies on her right or half sitting, never flat on the left",
       "ok": true,
       "why": "The right place for the bed costs nothing.",
       "ref": "Positional obstruction STANDARD; Cardiac tumours chapter, presentation (syncope)"
      },
      {
       "t": "Written on the paper: what to do if she collapses: turn her over, sit her up",
       "ok": true,
       "why": "The ball falls back out of the door.",
       "ref": "Positional obstruction STANDARD"
      },
      {
       "t": "Furosemide 80 mg twice daily, so that she breathes better",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "An empty chamber lets the ball fall into the door even sooner."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "q": "The ball's out, with its root. She feels fifteen years younger. What still has to be done?",
     "sec": "followup",
     "teach": "SAMPLE: benign? RECURRENCE 1–3% (family: 10–20%): ULTRASOUND yearly. FAMILY: < 40, several balls, dark LIP spots, thyroid, hormone lumps = CARNEY: examine parents, siblings, children. RHYTHM: fibrillation after the operation: ECG. INJECTIONS (penicillin) STOP: not rheumatic. ANAEMIA, ESR normalise by themselves in weeks. DRIVING, work after 6–8 weeks.",
     "options": [
      {
       "t": "Ultrasound once a year, stop the penicillin injections, and ask about the family",
       "ok": true,
       "why": "The wrong label also has to be taken off the file.",
       "ref": "Cardiac tumours chapter, subtitle (excellent prognosis; annual echo for recurrence); Carney STANDARD"
      },
      {
       "t": "Chemotherapy to be safe",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The sample said it was benign."
      },
      {
       "t": "Warfarin for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Regular pulse, no artificial valve."
      },
      {
       "t": "Nothing, it's gone",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "In a few it grows again, quietly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other masses",
     "q": "Four ultrasound reports, all 'mass in the heart'. Which one needs a blood thinner and no surgeon?",
     "sec": "scenarios",
     "teach": "DEAD wall after INFARCTION, still at the tip: CLOT: WARFARIN 3 months, ultrasound again. VALVE waving + fever + germs: ANTIBIOTIC. SMALL on the aortic valve + stroke: FIBROELASTOMA: cut out. RIGHT atrium, broad, blood in the sac: ANGIOSARCOMA. LUNG/breast cancer + fluid round the heart: daughters: drain. BABY, several + light skin spots: RHABDOMYOMA: shrinks by itself.",
     "options": [
      {
       "t": "Man, 63, front wall infarction two weeks ago, still lump at the tip where nothing moves",
       "ok": true,
       "why": "Clot: warfarin, look again after three months.",
       "ref": "Cardiac tumours chapter, subtitle (thrombus: anticoagulation); LV thrombus STANDARD (AHA 2022)"
      },
      {
       "t": "Man, 45, stroke, 1.2 cm waving on the aortic valve, no fever",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Fibroelastoma: that's for the surgeon."
      },
      {
       "t": "Woman, 30, fever, waving on a leaking valve, staphylococci",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Valve infection: antibiotics."
      },
      {
       "t": "Baby, several lumps, light skin spots",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Rhabdomyomas: look for tuberous sclerosis, and wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hears the plop.</b></li><li>Breathlessness or faint that depends on position, and a noise that changes: ultrasound today.</li><li>Block, crumbs, fever with weight loss: the three voices of a myxoma.</li><li>Blood thinners don't dissolve a tumour. Operation within days.</li><li>Afterwards an ultrasound once a year, and take the wrong label off the file.</li></ul>"
  });

  add({
   "id": "nine-times-itp-23f",
   "chapter": "inherited-platelet-disorders",
   "chapterTitle": "Inherited platelet function disorders (Glanzmann, Bernard–Soulier)",
   "title": "Nine times cortisone",
   "teaser": "Since she was three, her file has said 'ITP'. Nine courses of cortisone, and her spleen's gone too. The platelets stayed at 45. Now she's getting married, and is afraid of the first night. You ask for the glass slide, not the number. Under the microscope lie platelets as big as red cells. The machine had simply not counted them.",
   "specialty": "Blood",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks Instead of Counting",
   "diagnosis": "Bernard–Soulier syndrome (inherited giant platelets)",
   "patient": "Woman, 23 years, 50 kg",
   "setting": "Blood clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "88",
    "BP": "112/70",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The machine counts what's small and calls it a platelet. If something's too big, it calls it a red cell. So a number arises that's too low, and a diagnosis that nobody doubts. Yet the question was easy: since when? An illness of the defence comes one day. An inherited one was already there with the first milk tooth."
   },
   "objectives": [
    {
     "t": "Doubt an ITP that never answered",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read a blood film for platelet size",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan bleeding, periods and births ahead",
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
   "intro": "<p><b>Nosebleeds, bruises and heavy periods since childhood; platelets always 40–50.</b> <b>'ITP' for twenty years, spleen removed at 14, no treatment ever helped.</b> Wedding in two months.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when: navel, milk teeth, vaccination, first period?; EVER normal platelets?; which treatment helped?; NOSE > 10 min; TEETH/operation bleeding; PERIODS: days, pads, clots; PARENTS related, siblings, dead babies; hearing, kidney, cataract (MYH9); light skin/hair + bleeding (Hermansky–Pudlak); medicines: aspirin, ibuprofen, herbs; vaccines (no spleen!); transfusions so far",
       "a": "<b>Bled for two days with the first tooth; never above 55; cortisone 'nothing at all'; parents are cousins; twelve platelet bags so far; no vaccines after the spleen.</b>",
       "k": "key",
       "min": 1,
       "why": "First tooth, cousins, no answer: three knocks on the door of heredity. And without a spleen she's unprotected!",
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
       "t": "SKIN: small dots, bruises where; mouth, nose; joints (deep bleeding = clotting illness); pale; skin/eye colour; hearing; round face (cortisone), stripes; scar on the belly; height; blood pressure",
       "a": "<b>Bruises on the shins, dots at the gums; joints fine; pale; stretch marks, 1.49 m tall.</b>",
       "k": "key",
       "min": 1,
       "why": "1.49 m and stripes: that's what twenty years of a wrong diagnosis look like.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "BLOOD FILM, look yourself",
       "tier": 1,
       "tat": 20,
       "a": "<b>Platelets few, but GIANT, some as large as red cells.</b>",
       "k": "key",
       "why": "The diagnosis for the price of a drop of dye.",
       "sec": "invest"
      },
      {
       "t": "Machine: platelets; counted by hand",
       "tier": 1,
       "tat": 30,
       "a": "<b>46,000; by hand 78,000.</b>",
       "k": "key",
       "why": "A third was simply not recognised by the machine.",
       "sec": "invest"
      },
      {
       "t": "PT, APTT, fibrinogen",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Mucous membrane bleeding with normal clotting: platelet or von Willebrand.",
       "sec": "invest"
      },
      {
       "t": "Von Willebrand factor",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "The most common inherited bleeding illness. Must be ruled out.",
       "sec": "invest"
      },
      {
       "t": "Surface test: GPIb (CD42b), abroad",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Missing.</b>",
       "k": "key",
       "why": "The hook with which platelets hold on to the wall. Without it they slip by.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "ITP?",
     "q": "Since the first tooth, never normal, nine courses without effect, giant platelets. What do you think?",
     "sec": "glance",
     "teach": "ITP = comes ONE day, before that normal, answers to CORTISONE/immunoglobulin, platelets normal to slightly big. DOUBT: since CHILDHOOD, family, never answered, bleeds MORE than the number explains, GIANT ones. BERNARD–SOULIER: giant, few, GPIb. GLANZMANN: number + size NORMAL, bleeds a lot, GPIIb/IIIa. MYH9: giant + deaf + kidney. ALWAYS FILM (also clumps in EDTA!).",
     "options": [
      {
       "t": "Not ITP, but inherited: Bernard–Soulier. No more cortisone",
       "ok": true,
       "why": "A drop of dye against twenty years.",
       "ref": "Platelet disorders chapter, glance (giant platelets: Bernard–Soulier, often misdiagnosed as ITP), subtitle"
      },
      {
       "t": "Stubborn ITP: stronger medicines (rituximab)",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The defence isn't to blame."
      },
      {
       "t": "Haemophilia",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The clotting's normal, and joints don't bleed."
      },
      {
       "t": "Leukaemia",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "For twenty years, with white cells like these?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What's missing in her file",
     "q": "Before you talk about the wedding: what's the most dangerous gap?",
     "sec": "pearls",
     "teach": "WITHOUT a SPLEEN since 14, never vaccinated: BLOOD POISONING: PNEUMOCOCCUS, MENINGOCOCCUS, HIB, flu: TODAY, thin needle under the skin/muscle with 10 min pressure; PENICILLIN + travel dose AMOXICILLIN for fever. HEPATITIS B, HIV, C after 12 bags: test. BONES after cortisone. IRON. ID CARD: 'No aspirin, ibuprofen, injection into muscle; no spleen.'",
     "options": [
      {
       "t": "She has no spleen and no vaccines: vaccinate, penicillin, a dose for fever, and a card",
       "ok": true,
       "why": "The operation was wrong. Its danger is real.",
       "ref": "Asplenia care STANDARD (BSH); Platelet disorders chapter, subtitle (medical alert, avoid IM injections)"
      },
      {
       "t": "A bone marrow test",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It wouldn't tell you anything new."
      },
      {
       "t": "Platelets today, because it's 46,000",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "She isn't bleeding. And every bag can make antibodies."
      },
      {
       "t": "Nothing, she's healthy at the moment",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She's safe only until the first fever."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Periods and wedding",
     "multi": true,
     "q": "She bleeds for nine days each month, Hb 8.4, ferritin 4. What do you offer her? Select all that apply.",
     "sec": "manage",
     "teach": "PERIODS: TRANEXAMIC ACID 1 g × 3–4 on heavy days; HORMONES: pill without a break or hormone COIL; the wedding week without bleeding: plan 6–8 weeks before. IRON: 60 mg/day or infusion. FIRST NIGHT: small bleeding possible: talk, lubricant, pressure, tranexamic acid at hand. NOT: aspirin, ibuprofen → PARACETAMOL. TEETH: tranexamic mouthwash.",
     "options": [
      {
       "t": "The pill without a break, started now, so that no period falls in the wedding week",
       "ok": true,
       "why": "She laughed for the first time.",
       "ref": "Platelet disorders chapter, manage (hormonal control of menorrhagia)"
      },
      {
       "t": "Tranexamic acid 1 g three times a day on heavy days, and iron",
       "ok": true,
       "why": "The clot that forms should at least last.",
       "ref": "Platelet disorders chapter, glance (tranexamic acid), subtitle (iron supplementation)"
      },
      {
       "t": "An open word about the first night: little bleeding is possible, pressure and patience, tranexamic acid in the drawer",
       "ok": true,
       "why": "That was the question she'd come with.",
       "ref": "Sexual health counselling STANDARD; Platelet disorders chapter, manage"
      },
      {
       "t": "Ibuprofen for the period pain",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It takes away the last strength from the platelets."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two years later: pregnant",
     "q": "Week 12. What has to be planned before anybody talks about labour?",
     "sec": "populations",
     "teach": "BIRTH in a big hospital, plan in week 28–34 with blood bank + anaesthetist. NO needle in the BACK (spinal bleeding). BIRTH: tranexamic acid 1 g, OXYTOCIN, platelets HLA-matched ready, factor VIIa if possible; bleeding can come up to 6 WEEKS later. BABY: ANTIBODIES of the mother (after transfusions) can destroy his platelets: test; no vacuum/forceps. PARTNER test (cousin?).",
     "options": [
      {
       "t": "Birth at JDWNRH with a written plan: no needle in the back, tranexamic acid, matching platelets ready, watch for six weeks",
       "ok": true,
       "why": "The good birth begins in week 28 on paper.",
       "ref": "Platelet disorders chapter, subtitle (planned care for delivery; antibodies can cross the placenta), glance"
      },
      {
       "t": "A home birth, that's gentler",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If she bleeds, she bleeds there."
      },
      {
       "t": "Cortisone from week 34, so that the platelets rise",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They don't rise from that. Not even the tenth time."
      },
      {
       "t": "Advise ending the pregnancy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With a plan, most go well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight, emergency",
     "q": "In the emergency room: boy, 7, Glanzmann disease known, nose bleeding for two hours, platelets 260,000. The houseman: 'Number's normal, so nothing dangerous.' What do you do?",
     "sec": "scenarios",
     "teach": "NUMBER normal, FUNCTION zero. NOSE: sit forward, squeeze soft part 15 min; TRANEXAMIC ACID 15–25 mg/kg by mouth (22 kg: ~400 mg) + gauze soaked in it; dissolvable packing, NO burning on both sides. NOT stopping: FACTOR VIIa 90 µg/kg every 2–3 h (≥ 3 doses) or PLATELETS (matched). HAEMOGLOBIN: swallows blood, pale, pulse. CARD.",
     "options": [
      {
       "t": "'His are many, but they don't stick': pressure, tranexamic acid by mouth and on gauze, blood count, and platelets or factor VIIa ready if it doesn't stop",
       "ok": true,
       "why": "260,000 bricks without mortar.",
       "ref": "Platelet disorders chapter, subtitle (GT: normal count, tranexamic acid, rFVIIa with or without platelets)"
      },
      {
       "t": "'Quite right, home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd bleed all night, into his stomach."
      },
      {
       "t": "'Vitamin K'",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It helps clotting factors, not platelets."
      },
      {
       "t": "'Factor VIII'",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "That's the medicine for haemophilia A."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks instead of counting.</b></li><li>'ITP' since childhood that never answered to anything: look at the film.</li><li>Giant platelets: Bernard–Soulier. Normal number and still bleeding: Glanzmann.</li><li>No spleen: vaccines, penicillin, an emergency dose for fever.</li><li>Tranexamic acid, hormones, iron, never aspirin or ibuprofen. And plan the birth on paper.</li></ul>"
  });

  add({
   "id": "the-lump-that-beats-58f",
   "chapter": "head-neck-paraganglioma",
   "chapterTitle": "Head and neck paraganglioma (carotid body, glomus tumours)",
   "title": "The lump that beats",
   "teaser": "She comes from Laya, 3,800 metres high, and has had a lump at the angle of her jaw for six years. 'It lives,' she says, and lays your finger on it. It really does beat. You can push it from front to back, but not up and down. The needle for the sample's lying ready, unpacked, on the tray.",
   "specialty": "Neck and vessels",
   "hue": 228,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Puts the Needle Back",
   "diagnosis": "Carotid body tumour (paraganglioma), high-altitude type",
   "patient": "Woman, 58 years, 56 kg",
   "setting": "ENT clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "78",
    "BP": "134/82",
    "SpO2": "92%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "At the fork of the neck artery sits a nose the size of a grain of rice: it smells oxygen in the blood. If the air's thin for a whole life, it works overtime and sometimes grows. What's fed by the artery's full of blood. Whoever sticks a needle into it doesn't get an answer but a fountain. That's why the most important thing you do with your hand today is: put something back."
   },
   "objectives": [
    {
     "t": "Recognise a lump that must never be pricked",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for hormones, for a second one, and for the gene",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose between watching, cutting and radiation",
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
   "intro": "<p><b>Painless lump on the right side of the neck, slowly growing for six years, now 3.5 cm.</b> <b>Voice slightly hoarse since the winter.</b> Has lived at 3,800 m all her life.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, growth; pain; beating, NOISE in the ear in time with the pulse; hoarse, swallowing, choking, tongue crooked, shoulder; HEADACHE, SWEATING, racing HEART in attacks (hormones); faint on pressure; ALTITUDE, years; lung/heart illness; FAMILY: lumps in the neck, high pressure, sudden death; other side?; TB, weight, fever; smoking",
       "a": "<b>No attacks; ear doesn't hum; hoarse for four months; her father and his sister 'had the same, everybody up there knows it'.</b>",
       "k": "key",
       "min": 1,
       "why": "Altitude AND family: both can be true. The gene test decides, not the guess.",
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
       "t": "MOVE it: sideways YES, up–down NO?; beats: itself or passed on?; listen: hum; gets smaller on pressure?; both sides; TONGUE straight, palate, voice, shoulder, small pupil; EARDRUM: red, beating?; throat: wall pushed in?; nodes; pressure lying; thyroid",
       "a": "<b>Moves sideways, not vertically; hums; tongue straight; right vocal cord stands still; left side free; eardrums normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Held by the artery like a bead on a thread. And the voice nerve's already affected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound with colour",
       "tier": 1,
       "tat": 20,
       "a": "<b>3.5 cm, full of blood, spreads the fork of the artery like a V.</b>",
       "k": "key",
       "why": "Spread V + full of blood = paraganglioma. No sample needed.",
       "sec": "invest"
      },
      {
       "t": "MRI/CT of the vessels, neck to skull, both sides",
       "tier": 2,
       "tat": 60,
       "a": "<b>Surrounds the inner artery about halfway; a second small one of 8 mm on the left.</b>",
       "k": "key",
       "why": "Halfway round: Shamblin 2. On the left a second: rather hereditary.",
       "sec": "invest"
      },
      {
       "t": "Metanephrines in blood or 24-h urine",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Rarely do these produce hormones, but if so, an anaesthetic without preparation would be deadly.",
       "sec": "invest"
      },
      {
       "t": "Gene test SDH (abroad)",
       "tier": 3,
       "tat": 30240,
       "a": "<b>SDHD changed.</b>",
       "k": "key",
       "why": "Up to two thirds have it. That changes the check-ups for the whole family.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 17.6.</b>",
       "k": "key",
       "why": "The altitude writes along, in the blood too.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle on the tray",
     "q": "The houseman has already put on gloves. 'A quick sample?' What do you say?",
     "sec": "glance",
     "teach": "BEFORE each NECK sample 3 questions: BEATS/hums? MOVES only sideways? ULTRASOUND with colour done? YES = NO NEEDLE: bleeding, stroke, hormone storm. OTHERS not to be pricked blindly: aneurysm, vessel tangle, submandibular in a teenager. OK to prick (after ultrasound): node, thyroid, TB: GeneXpert. PICTURE makes the diagnosis here.",
     "options": [
      {
       "t": "'Put it back. It beats, and moves only sideways: that's a vessel tumour. Ultrasound with colour first'",
       "ok": true,
       "why": "He put it back very carefully.",
       "ref": "Head and neck paraganglioma chapter, glance (do not biopsy; moves sideways not vertically)"
      },
      {
       "t": "'Yes, but with a thin one'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The thin one makes a thinner fountain."
      },
      {
       "t": "'Yes, it's probably TB'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A TB node doesn't beat under the finger."
      },
      {
       "t": "'Cut it open under local anaesthetic'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At the fork of the artery to the brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What before any plan?",
     "multi": true,
     "q": "The picture's clear. What must be known before someone talks about an operation? Select all that apply.",
     "sec": "invest",
     "teach": "1. HORMONES: metanephrines (+ methoxytyramine); high: ALPHA-blocker 10–14 days before, NEVER beta first. 2. SECOND: both sides, skull base, chest, belly. 3. GENE: SDHx for EVERYONE. 4. NERVES: vocal cord, tongue, swallowing: written BEFORE. 5. VESSELS: does the other artery supply the brain (Willis)? BOTH sides operated = both vocal cords/pressure control lost!",
     "options": [
      {
       "t": "Metanephrines: does it make adrenaline?",
       "ok": true,
       "why": "Otherwise the pressure explodes during the operation.",
       "ref": "Head and neck paraganglioma chapter, glance (MRI/CTA and metanephrines)"
      },
      {
       "t": "Pictures of both sides, down to the belly",
       "ok": true,
       "why": "One on the left has already been found.",
       "ref": "Head and neck paraganglioma chapter, invest (functional imaging), subtitle (lifelong surveillance)"
      },
      {
       "t": "Gene test, for her, not only when there's a family",
       "ok": true,
       "why": "Her aunt would've been grateful.",
       "ref": "Head and neck paraganglioma chapter, glance (offer SDH testing to every patient)"
      },
      {
       "t": "Colonoscopy",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It doesn't belong to this illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cut, radiate, watch?",
     "q": "58, right 3.5 cm halfway round the artery, vocal cord still; left 8 mm. What do you suggest?",
     "sec": "conflicts",
     "teach": "SMALL, young, GROWING, one side: OPERATION (vessel surgeon; blood; nerve damage 20%; stroke 1–3%). AROUND the artery (Shamblin 3), skull base, OLD, both sides: RADIATION: stops growth in 9 of 10. NO complaints, slow (1 mm/year), old: WATCH: MRI yearly. BOTH sides: NEVER both nerves: right has already lost a cord: left: watch/radiate. SHE decides.",
     "options": [
      {
       "t": "Talk in the team: right operation or radiation at an experienced centre, left watch with a yearly MRI, never risk both sides",
       "ok": true,
       "why": "She needs one vocal cord for telling stories.",
       "ref": "Head and neck paraganglioma chapter, subtitle (watchful waiting often appropriate; surgery for growing carotid tumours; radiotherapy), conflicts"
      },
      {
       "t": "Operate both sides in one session",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Both cords still: she'd suffocate."
      },
      {
       "t": "Chemotherapy",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hardly works here, and it's nearly always benign."
      },
      {
       "t": "Ignore it: it's been there six years",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "The voice is already paying."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the valley",
     "q": "She asks: 'Should I move down?' And: 'Does everybody up there have to be examined?' What do you answer?",
     "sec": "patho",
     "teach": "ALTITUDE > 2,500–3,000 m for decades: ~10 × more often; mostly WOMEN, one-sided, slow, benign. MOVING down: hardly shrinks what's there. HOME matters. FAMILY with the gene: from ~8–10 years: pressure + metanephrines yearly, MRI every 2–3 years; SDHD: ill only if it came from the FATHER, as with her! HER children: 1 in 2 carries it, but hardly ever falls ill. VILLAGE: health worker: 'Neck lump that beats: no needle, no massage: send in.'",
     "options": [
      {
       "t": "'You may stay at home. But your brothers and sisters should be tested, and the health worker should know: a lump that beats isn't pricked'",
       "ok": true,
       "why": "Three weeks later the health worker sent a photo of a neck.",
       "ref": "Head and neck paraganglioma chapter, bt note (higher rates at high altitude), patho (chronic hypoxia), subtitle"
      },
      {
       "t": "'Yes, move down, then it'll go'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It won't, and she'd lose her home."
      },
      {
       "t": "'It comes from the yak butter'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "From thin air, and a gene."
      },
      {
       "t": "'CT for the whole village'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A finger and an ear are enough to start."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The red ear",
     "q": "Another woman, 50: a hum in the left ear in time with her pulse, hearing less. Behind the eardrum it's red and beating. The nurse offers to 'open the eardrum, it's an infection'. What do you do?",
     "sec": "presentation",
     "teach": "HUM in time with the PULSE + RED behind the drum = GLOMUS tumour of the ear: NEVER cut/suck/sample: bleeding. CT + MRI skull base; nerves IX–XII; metanephrines, gene. OTHER pulse hums: narrow neck artery, high brain PRESSURE (young, overweight: fundus!), anaemia, thyroid, fistula. INFECTION: pain, fever, bulging yellowish.",
     "options": [
      {
       "t": "Stop her: no cut. CT and MRI of the ear and skull base: a paraganglioma can also sit there",
       "ok": true,
       "why": "The same family, one floor higher.",
       "ref": "Head and neck paraganglioma chapter, glance (red pulsatile mass behind the eardrum with pulsatile tinnitus), ddx"
      },
      {
       "t": "Open the drum, pus out",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There's no pus. There's blood under pressure."
      },
      {
       "t": "Ear drops with an antibiotic",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "No pain, no fever, and it beats."
      },
      {
       "t": "A hearing aid",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then she hears the hum even better."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Puts the needle back.</b></li><li>A neck lump that beats and moves only sideways: ultrasound with colour, never a needle.</li><li>Before any operation: metanephrines, both sides, gene test, vocal cords.</li><li>Watch, radiate or cut: never risk the nerves on both sides.</li><li>Life at high altitude makes it more common. Test the family.</li></ul>"
  });

  add({
   "id": "the-strawberry-in-the-nose-16m",
   "chapter": "rhinosporidiosis",
   "chapterTitle": "Rhinosporidiosis",
   "title": "The strawberry in the nose",
   "teaser": "He sneezes, and the handkerchief's red. In his left nostril sits something that looks like a strawberry: red, bumpy, with tiny white dots like seeds. His friends have bet on whether you can eat it. He's sixteen, a buffalo herder near the border, and every afternoon he bathes in the same pond as the animals.",
   "specialty": "Nose and infection",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Knows the White Dots",
   "diagnosis": "Rhinosporidiosis of the nose",
   "patient": "Boy, 16 years, 48 kg",
   "setting": "ENT clinic, Central Regional Referral Hospital, Gelephu",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "86",
    "BP": "108/66",
    "SpO2": "99%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In a boy of sixteen a bleeding thing in the nose has two possible names, and between them lies a chasm. One's a tumour of vessels, which can bleed to death if you snip at it. The other's a creature from the pond. The difference lies in where it grows, in little white dots, and in a picture taken before the scissors."
   },
   "objectives": [
    {
     "t": "Separate the pond creature from the vessel tumour before touching it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove it so that it doesn't come back",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the source, and the others",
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
   "intro": "<p><b>Left nostril blocked for eight months, bleeds easily.</b> <b>Something red's growing in it.</b> No pain, no fever.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SIDE, since when, grows; BLEEDING: a little when sneezing or a torrent?; POND, river sand, animals, how often; others with the same; EYE watering/lump on the eye; skin lumps; eats with it: swallows wrong; smell; weight, fever, night sweat; bleeding illness; aspirin; cheek swollen, face numb, hearing less (tumour); earlier removed?",
       "a": "<b>Drops when sneezing, never a torrent; pond for years; an older cousin was 'operated on twice, came back'; cheek, eye and hearing normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Drops, pond, cousin: three points for the strawberry. A vessel tumour announces itself with a torrent.",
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
       "t": "Lamp + mirror/camera: WHERE does it grow (partition, floor = pond; far BACK at the side = vessel tumour!); surface: STRAWBERRY with WHITE dots?; stalk; other side; throat behind the palate; eyes, inner lids; cheek, bite; ear; nodes; skin; DON'T pull",
       "a": "<b>Grows with a stalk from the front partition, strawberry-red, white dots, bleeds on touching; throat behind free; a tiny red lump at the left lower lid.</b>",
       "k": "key",
       "min": 1,
       "why": "White dots are the seed capsules. And one is also sitting in the eye: always look there.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast (before each sample in a boy of 10–25 with a bleeding nose mass)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Lump of 2 cm at the front, glows moderately; back of the nose and the bone hole there normal.</b>",
       "k": "key",
       "why": "The hole at the back (sphenopalatine) isn't widened: no vessel tumour. NOW it may be touched.",
       "sec": "invest"
      },
      {
       "t": "Smear from the surface",
       "tier": 1,
       "tat": 30,
       "a": "<b>Round capsules with thousands of spores.</b>",
       "k": "key",
       "why": "The answer in half an hour, from one swab.",
       "sec": "invest"
      },
      {
       "t": "The whole lump under the microscope",
       "tier": 1,
       "tat": 7200,
       "a": "<b>Large capsules up to 0.3 mm in all stages.</b>",
       "k": "key",
       "why": "Can't be grown in a dish: the microscope is the only proof.",
       "sec": "invest"
      },
      {
       "t": "Blood count, bleeding time, clotting",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 12.8; normal.</b>",
       "k": "key",
       "why": "It'll bleed during the operation. Better to know that beforehand.",
       "sec": "invest"
      },
      {
       "t": "G6PD",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "The medicine afterwards (dapsone) destroys red cells if it's missing.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before you touch it",
     "q": "A boy, 16, bleeding lump in the nose. The scissors are lying there. What comes first?",
     "sec": "invest",
     "teach": "BOY 10–25 + one side blocked + bleeding = VESSEL tumour (angiofibroma) until the opposite's proven: far BACK, smooth, pushes cheek/eye: SAMPLE = bleeding to DEATH: CT/MRI first. STRAWBERRY + white dots + pond + front: rhinosporidiosis. OTHERS: polyp (pale, grey, doesn't bleed), haemangioma (pregnancy), foreign body (small child, stinks), cancer, TB, vasculitis.",
     "options": [
      {
       "t": "Find out where it grows: camera, then CT with contrast, before anyone cuts",
       "ok": true,
       "why": "A picture is cheaper than ten bags of blood.",
       "ref": "Rhinosporidiosis chapter, invest (avoid biopsy of angiofibroma: imaging first in adolescent males), ddx"
      },
      {
       "t": "Snip off a bit, quickly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "If it were the other one, he'd bleed to death in the chair."
      },
      {
       "t": "Pull it out with a wire loop without anaesthetic",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Spores and blood everywhere, and it comes back."
      },
      {
       "t": "Cortisone nose spray for six weeks",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "It helps polyps, not strawberries."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which medicine?",
     "q": "His father wants tablets instead of an operation: 'It's an infection, isn't it?' What do you say?",
     "sec": "manage",
     "teach": "TABLETS alone DON'T help. OPERATION: remove COMPLETELY under camera, whole, and BURN the root (cautery/coblation); collect spores (suction, throat packed: otherwise seeds itself). BLEEDING: adrenaline swabs, tranexamic acid. EYE lump: eye doctor in the SAME sitting. NOT a fungus tablet: useless. RECURRENCE 10–20%+.",
     "options": [
      {
       "t": "'Tablets alone don't touch it. It has to come out whole, and its root has to be burnt, also the little one in the eye'",
       "ok": true,
       "why": "The cousin's root had been left behind. Twice.",
       "ref": "Rhinosporidiosis chapter, glance (wide excision with cautery of the base), subtitle (medical therapy alone is ineffective)"
      },
      {
       "t": "'Fluconazole for three months'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It isn't a proper fungus."
      },
      {
       "t": "'Amoxicillin for ten days'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It isn't a bacterium either."
      },
      {
       "t": "'Just cut off what's sticking out'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The rest grows again within months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that it doesn't return",
     "multi": true,
     "q": "The operation went well. What lowers the risk of it coming back? Select all that apply.",
     "sec": "followup",
     "teach": "DAPSONE 100 mg/day ~6 MONTHS (custom in India; evidence limited): BEFORE: G6PD; blood count week 1, 2, 4, then monthly; BLUE lips, breathless, pale (methaemoglobin, haemolysis), FEVER + sore throat, RASH: STOP. CAMERA: 1, 3, 6, 12 months, then yearly: tiny ones burnt at once. POND: no longer. NOT catching: school yes.",
     "options": [
      {
       "t": "Dapsone 100 mg a day for about half a year, as his G6PD is normal, with regular blood counts",
       "ok": true,
       "why": "It prevents the capsules from ripening.",
       "ref": "Rhinosporidiosis chapter, subtitle (dapsone 100 mg/day for about 6 months), drugs (check G6PD), conflicts"
      },
      {
       "t": "Look with the camera after one, three, six and twelve months",
       "ok": true,
       "why": "A pinhead is burnt off in a second.",
       "ref": "Rhinosporidiosis chapter, glance (follow up endoscopically because recurrence is common)"
      },
      {
       "t": "No more bathing in the standing pond",
       "ok": true,
       "why": "Otherwise the next seed is already waiting.",
       "ref": "Rhinosporidiosis chapter, subtitle (prevention: avoid bathing in stagnant ponds)"
      },
      {
       "t": "Keep him away from school so that he doesn't infect anyone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It doesn't pass from person to person."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blue lips",
     "q": "In the third week of dapsone he comes: grey-blue lips, breathless on running, 88% on the finger, lungs clear. What's going on?",
     "sec": "complications",
     "teach": "DAPSONE: METHAEMOGLOBIN: blue-grey, clip ~85–90%, blood CHOCOLATE-brown, oxygen doesn't help. + HAEMOLYSIS: Hb falls 1–2, dark urine. STOP. MILD (< 20%, well): wait, vitamin C. > 20–30%/breathless: METHYLENE BLUE 1 mg/kg = 48 mg i.v. over 5 min (G6PD normal!). ALSO: DAPSONE SYNDROME week 3–8: fever, rash, nodes, liver: stop for ever.",
     "options": [
      {
       "t": "Dapsone has changed the blood pigment: stop it, measure methaemoglobin, methylene blue 48 mg if it's high or he's short of breath",
       "ok": true,
       "why": "The blood in the tube looked like chocolate.",
       "ref": "Methaemoglobinaemia care STANDARD; Rhinosporidiosis chapter, drugs (dapsone); Cyanosis chapter, subtitle"
      },
      {
       "t": "Pneumonia: antibiotic",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "His lungs are clear and he has no fever."
      },
      {
       "t": "Double the dose, the body must get used to it",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would suffocate with full lungs."
      },
      {
       "t": "He's just running too little",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nobody gets to 88% through laziness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the pond",
     "q": "Four herders, forty buffaloes, one pond. What do you do for the others?",
     "sec": "overview",
     "teach": "LOOK into the noses + eyes of those who bathe there: 1 lamp, 1 minute each. EXPLAIN: standing water with animals; RUNNING water or a bucket/shower instead. HEALTH worker: photo 'strawberry with white dots' → send in, DON'T pull. LIVESTOCK office: animals get it too. REPORT unusual cluster to the DHO. ALSO in ponds: leptospirosis, schistosoma (elsewhere), ear infections.",
     "options": [
      {
       "t": "With the health worker and a lamp into every nose and eye, and agree on another place to bathe",
       "ok": true,
       "why": "The second strawberry was as small as a lentil. Two minutes' work.",
       "ref": "Rhinosporidiosis chapter, subtitle (linked to bathing in stagnant ponds), bt note (southern districts bordering India)"
      },
      {
       "t": "Pour bleach into the pond",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It kills the fish and the buffaloes' water, not the source."
      },
      {
       "t": "Dapsone for all four as prevention",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A strong tablet for healthy people."
      },
      {
       "t": "Nothing, it's rare",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At this pond it isn't rare at all."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knows the white dots.</b></li><li>A boy with a bleeding lump in the nose: picture first, then the knife. It could be a vessel tumour.</li><li>Strawberry with white dots, at the front, and a pond in the story: rhinosporidiosis. Look in the eyes too.</li><li>Remove it whole and burn the root. Tablets alone don't help.</li><li>Dapsone only after G6PD. Blue lips under it: stop. And look into the friends' noses.</li></ul>"
  });

  add({
   "id": "the-belt-that-kept-growing-54m",
   "chapter": "appendiceal-neoplasms",
   "chapterTitle": "Appendiceal neoplasms (mucinous neoplasms, pseudomyxoma peritonei, appendiceal NET)",
   "title": "The belt that kept growing",
   "teaser": "He's made three new holes in his belt in a year, outwards. His arms have got thinner. 'You're drinking too much beer,' said the first. 'Liver,' said the second, and stuck in a needle. Nothing came out. In the syringe hung a drop like egg white that didn't want to fall.",
   "specialty": "Surgery",
   "hue": 60,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watches the Drop",
   "diagnosis": "Jelly belly (pseudomyxoma peritonei) from a tumour of the appendix",
   "patient": "Man, 54 years, 68 kg",
   "setting": "Surgical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "84",
    "BP": "122/78",
    "SpO2": "97%",
    "RR": "18"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In the appendix, a dead-end tube, there sometimes sits a small slime factory. It fills the tube till it bursts, it hurts for a few days, somebody gives antibiotics, and everything's fine. Only the slime's outside now, and goes on working quietly. Four years later the belly's full. The best moment to stop this was a date nobody kept: the check-up six weeks later."
   },
   "objectives": [
    {
     "t": "Recognise a belly full of something that won't flow",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the few centres and the one operation that can cure it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Follow up every appendix, also the one that stayed in",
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
   "intro": "<p><b>Belly growing for a year, arms thin, soon full.</b> <b>Appendix 'inflamed' four years ago, healed with antibiotics.</b> The needle for the belly water found nothing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, EAT how much, full quickly; vomiting, stool, wind (gut stuck?); WEIGHT with belly/without; ara, hepatitis, liver family; TB contact, fever; APPENDIX/operations: REPORT?; hernia new?; women: ovaries; bowel cancer in the family; breath; legs; navel",
       "a": "<b>Pain at the lower right for a week in 2022, antibiotics, 'come back in six weeks': didn't go; new groin hernia since the summer; no ara, no TB.</b>",
       "k": "key",
       "min": 1,
       "why": "'Come back in six weeks.' On the calendar there, a small tumour was still a small tumour.",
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
       "t": "Belly: TAP: does the dullness WANDER when he turns (water) or stay (jelly)?; WAVE; lumps; LIVER signs: spider marks, yellow, spleen; navel; GROIN hernia: jelly inside?; nodes above the collarbone; finger in the rectum: firm shelf; heart, neck veins",
       "a": "<b>Tight, dull everywhere, hardly wanders; no liver signs; hernia full of something soft; a firm shelf in front of the rectum.</b>",
       "k": "key",
       "min": 1,
       "why": "Water runs. This one doesn't. And the liver's innocent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast",
       "tier": 1,
       "tat": 60,
       "a": "<b>Liver edge scalloped like a biscuit; belly full of thick material; lime in the wall of a 4 cm thick appendix; gut pushed together in the middle.</b>",
       "k": "key",
       "why": "Water flows round the liver. Jelly presses dents into it. The scalloped edge proves it.",
       "sec": "invest"
      },
      {
       "t": "Needle with ultrasound: thick needle, not a thin one",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Jelly; few harmless-looking cells.</b>",
       "k": "key",
       "why": "Whoever finds 'nothing' in a full belly should take a thicker needle and think.",
       "sec": "invest"
      },
      {
       "t": "CEA, CA 19-9, CA 125",
       "tier": 1,
       "tat": 1440,
       "a": "<b>38; 210; 96.</b>",
       "k": "key",
       "why": "High: helps to predict and check later. CA 125 isn't only ovary.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Swelling at the mouth of the appendix, otherwise clean.</b>",
       "k": "key",
       "why": "A second tumour in the bowel is found in some. Look before a big operation.",
       "sec": "invest"
      },
      {
       "t": "Albumin, prealbumin, blood count",
       "tier": 1,
       "tat": 1440,
       "a": "<b>2.9; low; 11.0.</b>",
       "k": "key",
       "why": "Nine hours in theatre need reserves. Begin to feed today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dry needle",
     "q": "Full belly, nothing in the syringe but a drop like egg white. What do you think of?",
     "sec": "ddx",
     "teach": "BIG belly: FAT, WATER (liver, heart, TB, cancer), GAS, STOOL, BLADDER, BABY, TUMOUR, JELLY. JELLY: dry needle, dullness doesn't wander, liver edge SCALLOPED, new HERNIA, thin arms. SOURCE: APPENDIX (also in women with 'ovarian tumour' both sides!). WATER clear: ascites albumin difference (> 1.1 liver). ARA question honest, not accusing.",
     "options": [
      {
       "t": "Jelly: a slime-making tumour, usually from the appendix: CT",
       "ok": true,
       "why": "The drop that didn't fall was the finding.",
       "ref": "Appendiceal neoplasms chapter, glance (pseudomyxoma), presentation (abdominal distension)"
      },
      {
       "t": "The needle was bad: try again in the same place",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The third dry needle would hit the gut."
      },
      {
       "t": "Liver cirrhosis: spironolactone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No spider marks, and jelly doesn't get flushed out."
      },
      {
       "t": "TB tablets on suspicion",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "TB water flows and has lymphocytes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which operation?",
     "q": "A colleague wants to 'open up and scoop it out'. What do you suggest?",
     "sec": "manage",
     "teach": "SCOOPING out: comes back, each time stuck harder: 3rd operation impossible. BEST: CENTRE: remove ALL affected lining + appendix ± organs (6–10 h) + HOT chemotherapy in the belly (HIPEC 41–43 °C, 60–90 min). LOW-grade: 10 years: ~60–80% alive. REFERRAL at once BEFORE any operation; whole CT + slides. NOT possible: relief by scooping, food, pain. GUT stuck: call the centre.",
     "options": [
      {
       "t": "Don't open him here. Refer to a centre abroad that removes everything and rinses with hot chemotherapy",
       "ok": true,
       "why": "The first operation is the best chance. It mustn't be wasted.",
       "ref": "Appendiceal neoplasms chapter, glance (cytoreduction + HIPEC for pseudomyxoma), bt note (referral abroad)"
      },
      {
       "t": "Scoop it out here, repeat every year",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After the second time everything's stuck together."
      },
      {
       "t": "Only chemotherapy into the vein",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hardly reaches the jelly."
      },
      {
       "t": "Nothing, it's incurable",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "More than half are alive after ten years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Seven weeks of waiting",
     "multi": true,
     "q": "The operation is in seven weeks. What do you do so that he survives it well? Select all that apply.",
     "sec": "followup",
     "teach": "PREHAB: PROTEIN 1.5 g/kg = 68 × 1.5 ≈ 100 g/day, small meals + night snack, drinks; WALK + stairs daily, breathing trainer; smoking stop; Hb/iron. VACCINES (spleen often out!): pneumococcus, meningococcus, Hib ≥ 2 weeks before. CLOTS: move, ENOXAPARIN if bedbound. HERNIA stuck/vomiting: come. MONEY, companion, papers; talk about STOMA, risk (1–3% die).",
     "options": [
      {
       "t": "Small protein-rich meals six times a day, about 100 g of protein",
       "ok": true,
       "why": "Reserves are built before the storm.",
       "ref": "Prehabilitation STANDARD (ERAS, ESPEN); Appendiceal neoplasms chapter, manage"
      },
      {
       "t": "Vaccinate now against pneumococcus, meningococcus and Hib, as the spleen may have to go",
       "ok": true,
       "why": "Two weeks beforehand they work best.",
       "ref": "Asplenia vaccination STANDARD; Appendiceal neoplasms chapter, manage (cytoreduction)"
      },
      {
       "t": "Climb stairs and do breathing exercises every day",
       "ok": true,
       "why": "Whoever walks before walks after.",
       "ref": "Prehabilitation STANDARD (ERAS)"
      },
      {
       "t": "Water tablets, so that the belly gets smaller",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The jelly doesn't care, and the kidney suffers."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The paper",
     "q": "The same week: a woman of 29, appendix out ten days ago, healed. The report arrives: 'Neuroendocrine tumour, 0.9 cm, at the tip, edge clear.' The secretary wants to file it. What do you do?",
     "sec": "glance",
     "teach": "EVERY appendix → LAB, EVERY report READ + tell. NET ≤ 1 cm, tip, edge clear: HEALED: no check-ups. 1–2 cm: look at depth (> 3 mm into the fat), grade: team. > 2 cm, base, edge, grade 2+: right part of the bowel. SLIME tumour (LAMN) whole, not burst: CT/markers for 5 years; BURST: centre. CANCER: bowel operation. WRITE result into the discharge letter.",
     "options": [
      {
       "t": "Ring her: 'A small tumour was found by chance, and removed completely. With this size and place you're healed'",
       "ok": true,
       "why": "A call that takes away fear, instead of a paper that makes it in ten years.",
       "ref": "Appendiceal neoplasms chapter, glance (small completely excised NETs usually need nothing more), bt note (all specimens for histology)"
      },
      {
       "t": "File it, she's well after all",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One day she'll read 'tumour' and be alone with it."
      },
      {
       "t": "Half the bowel out at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 0.9 cm that'd be far too much."
      },
      {
       "t": "Chemotherapy",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She has already been healed by the knife."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The appendix that stayed",
     "q": "Man, 51: burst appendix, calmed with antibiotics and a drain. 'Come back if it hurts.' What are you adding?",
     "sec": "pearls",
     "teach": "OVER 40 + burst/abscess treated WITHOUT operation: TUMOUR behind it in ~10–17% (instead of 1%): CT/COLONOSCOPY after 6–8 WEEKS + take it OUT (or watch closely). APPENDIX > 1.5 cm wide on the CT or lime in the wall: slime tumour: remove WHOLE, don't burst it, bag. APPOINTMENT with a date, phone number, reminder.",
     "options": [
      {
       "t": "A fixed date in six weeks: colonoscopy, a new CT, and removing the appendix, because a tumour can be hiding behind it at his age",
       "ok": true,
       "why": "For the man with the belt this date never came.",
       "ref": "Appendiceal neoplasms chapter, presentation (appendicitis-like), subtitle; interval appendicectomy over 40 STANDARD (WSES)"
      },
      {
       "t": "Nothing, it's healed",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's exactly what they said in 2022."
      },
      {
       "t": "Antibiotics for three months",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The germ isn't the question any more."
      },
      {
       "t": "CEA every month instead of a picture",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "At the start it's often normal."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Watches the drop.</b></li><li>Full belly, dry needle, a drop like egg white: jelly, usually from the appendix.</li><li>On the CT the liver's edge is dented. Water doesn't do that.</li><li>Don't scoop it out here. A centre that removes everything and rinses with hot chemotherapy can heal it.</li><li>Every appendix goes to the laboratory. Over 40 after a burst one: a date in six weeks.</li></ul>"
  });
})();
