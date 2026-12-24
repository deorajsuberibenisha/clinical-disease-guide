/* Clinical Quest cases, set 496 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: before you prescribe again.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "hot-red-foot-no-pain-54m",
   "chapter": "charcot-neuroarthropathy",
   "chapterTitle": "Charcot neuro-osteoarthropathy (Charcot foot)",
   "title": "He walked in on it",
   "teaser": "A 54-year-old man with diabetes has a hot, red, swollen foot. It hardly hurts, so he walked four kilometres to get here. He is about to get his third antibiotic.",
   "specialty": "Diabetes / Orthopaedics",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Cast, Not Capsules",
   "diagnosis": "Foot bones breaking without pain (active Charcot foot)",
   "patient": "Man, 54 years, 78 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Glucose": "214 mg/dL",
    "Pulse": "80",
    "BP": "142/86"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With each step the arch of his foot is breaking a little more."
   },
   "objectives": [
    {
     "t": "Compare the two feet",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the weight off today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when he may walk again",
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
   "intro": "<p>His left foot has been <b>hot, red and swollen for five weeks</b>. Two courses of antibiotics <b>changed nothing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, blow or twist, pain, fever, wound, feeling, diabetes and control, earlier ulcer, gout, standing work, other foot, antibiotics",
       "a": "<b>Stumbled on a step six weeks ago; pain 2 of 10; no fever or wound; soles numb for three years; HbA1c 10%; sells vegetables standing.</b>",
       "k": "key",
       "min": 1,
       "why": "A small twist is enough when nobody feels the warning.",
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
       "t": "Skin between the toes and on the sole, warmth of BOTH feet, feeling with a thread, pulses, shape, lift the leg for five minutes",
       "a": "<b>Skin closed everywhere; left 4.1 °C warmer; no feeling on the sole; strong pulses; arch flatter; redness FADES on lifting.</b>",
       "k": "key",
       "min": 1,
       "why": "More than 2 °C warmer: active. Redness that fades on lifting is not an infection.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP, white cells",
       "tier": 1,
       "tat": 20,
       "a": "<b>CRP 6; white cells 7,200.</b>",
       "k": "key",
       "why": "After five weeks of infection they would be high.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the foot, standing",
       "tier": 1,
       "tat": 15,
       "a": "<b>Small breaks in the middle of the foot, bones slightly shifted.</b>",
       "k": "key",
       "why": "In the first weeks it may be normal: this must not calm you.",
       "sec": "invest"
      },
      {
       "t": "MRI, if the X-ray is normal",
       "tier": 3,
       "tat": 45,
       "a": "<b>Not needed here.</b>",
       "k": "key",
       "why": "It finds the early stage.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Hot, red, closed skin, no feeling, CRP normal. What is it, until proved otherwise?",
     "sec": "glance",
     "teach": "Diabetes with numb feet + hot foot + closed skin = Charcot. Wound + high CRP: infection. Very painful + big toe: gout. Calf swollen: clot.",
     "options": [
      {
       "t": "An active Charcot foot: bones break because he does not feel them",
       "ok": true,
       "why": "Everything fits: warmth, numbness, closed skin.",
       "ref": "Charcot chapter, glance and scenarios"
      },
      {
       "t": "Skin infection: a stronger antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Two have failed, and CRP is normal."
      },
      {
       "t": "Gout",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Gout would hurt terribly, and this hardly hurts."
      },
      {
       "t": "A sprain that will pass",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "After five weeks with 4 °C it is none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What is the treatment?",
     "sec": "manage",
     "teach": "A cast up to below the knee that cannot be removed (total contact cast), change after 3 days, then weekly (STANDARD), as little walking as possible. 3–6 months or more.",
     "options": [
      {
       "t": "A close-fitting cast up to the knee that he cannot take off, today",
       "ok": true,
       "why": "Taking off the weight is the only thing that saves the foot.",
       "ref": "Charcot chapter, glance and manage; change schedule STANDARD"
      },
      {
       "t": "Antibiotics IV for two weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "They do not mend bones, and he goes on walking."
      },
      {
       "t": "An elastic bandage, and take care",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He does not feel when he does harm."
      },
      {
       "t": "Surgery tomorrow",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "In the hot stage bones do not hold screws."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A tablet?",
     "q": "He asks for a bone tablet instead of the cast. What do you say?",
     "sec": "glance",
     "teach": "Bisphosphonates do not help here (advice against them). Sugar: improve slowly. Vitamin D if lacking (STANDARD).",
     "options": [
      {
       "t": "'There is no tablet for it. Only rest in the cast lets the bones heal'",
       "ok": true,
       "why": "Clear words prevent a deformed foot.",
       "ref": "Charcot chapter, glance and drugs"
      },
      {
       "t": "Alendronate for a year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It brings no benefit here."
      },
      {
       "t": "High-dose steroid",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It weakens bone, and raises his sugar."
      },
      {
       "t": "Colchicine",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It treats gout, which he does not have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "After eight weeks the foot looks slim. He wants the cast off for the festival. How do you decide?",
     "sec": "scenarios",
     "teach": "Off only when: no swelling, under 2 °C difference on several visits, X-ray stable. Then boot, then made shoes. Too early: it breaks again.",
     "options": [
      {
       "t": "Measure both feet: off only if the difference stays under 2 °C and the X-ray is stable, and then a boot",
       "ok": true,
       "why": "The thermometer decides, not the festival.",
       "ref": "Charcot chapter, glance, scenarios and pearls"
      },
      {
       "t": "Off, as it looks good",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Looks deceive. The bone is still soft."
      },
      {
       "t": "Off for a week only",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A week of dancing can destroy the arch."
      },
      {
       "t": "Two more years, without measuring",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Bones and muscles would waste."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "What do you teach him for life? Select all.",
     "sec": "pearls",
     "teach": "Look and feel every evening (back of the hand, or a family member), wide shoes, check shoes for stones, never barefoot, sugar, foot check every 1–3 months. Other foot can follow.",
     "options": [
      {
       "t": "'Compare the warmth of both feet every evening'",
       "ok": true,
       "why": "It is the only alarm he still has.",
       "ref": "Charcot chapter, Bhutan note"
      },
      {
       "t": "'Hot or swollen: take the weight off and come the same day'",
       "ok": true,
       "why": "Hours in the cast save months.",
       "ref": "Charcot chapter, Bhutan note and glance"
      },
      {
       "t": "'Special shoes, never barefoot'",
       "ok": true,
       "why": "The changed foot gets ulcers easily.",
       "ref": "Charcot chapter, manage; barefoot STANDARD"
      },
      {
       "t": "'If it does not hurt, all is well'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "For him this sentence is dangerous."
      },
      {
       "t": "'Warm your feet at the stove'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would not feel the burn."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Diabetes, numb feet, hot red foot, closed skin: Charcot, not infection.</b></li><li>Compare the warmth: more than 2 °C.</li><li>A cast the same day. No bone tablet, no antibiotic.</li><li>Off only when both feet are equally warm.</li></ul>"
  });

  add({
   "id": "new-knee-that-never-was-good-67f",
   "chapter": "prosthetic-joint-infection",
   "chapterTitle": "Prosthetic joint infection (PJI)",
   "title": "The knee that was never good",
   "teaser": "Since her operation 14 months ago a 67-year-old woman's new knee has hurt every day. Three times she got ten days of antibiotics. Three times it was better, and then worse.",
   "specialty": "Orthopaedics / Infectious disease",
   "hue": 196,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle Before Tablet",
   "diagnosis": "Infection around an artificial knee",
   "patient": "Woman, 67 years, 61 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.0 °C",
    "Pulse": "80",
    "BP": "134/78",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Germs live on the metal under a film that tablets cannot get through."
   },
   "objectives": [
    {
     "t": "Stop the antibiotic, then take fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell early from late",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan as a team",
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
   "intro": "<p>Her <b>artificial knee hurts even at rest</b>, and is stiff. A <b>fourth antibiotic</b> lies ready.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain since when, ever free of it, wound after surgery, discharge, fever, antibiotics, teeth, skin, urine, diabetes, joint disease, fall",
       "a": "<b>Never free of pain; the wound had wept for two weeks; each antibiotic helped for days; last tablet two days ago; diabetes; no fall.</b>",
       "k": "key",
       "min": 1,
       "why": "Never free of pain + a weeping wound: infection until proved otherwise.",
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
       "t": "Scar, small hole, warmth, fluid, movement, skin, teeth, other joints",
       "a": "<b>Warm; some fluid; a pinhead-sized opening on the scar that wets her trousers; bends to 70°.</b>",
       "k": "key",
       "min": 1,
       "why": "A channel down to the joint proves the infection already.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CRP, ESR",
       "tier": 1,
       "tat": 20,
       "a": "<b>CRP 34; ESR 68.</b>",
       "k": "key",
       "why": "A year after surgery both should be normal.",
       "sec": "invest"
      },
      {
       "t": "X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>A dark line between bone and cement.</b>",
       "k": "key",
       "why": "Loose: by germs, or by wear.",
       "sec": "invest"
      },
      {
       "t": "Joint fluid, after two weeks WITHOUT antibiotics: cells, share of neutrophils, culture for 14 days",
       "tier": 1,
       "tat": 30,
       "a": "<b>14,000 cells, 88% neutrophils; Staphylococcus epidermidis.</b>",
       "k": "key",
       "why": "Around metal 3,000 are already too many (limit STANDARD).",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fourth packet",
     "q": "The fourth antibiotic is ready. What do you do?",
     "sec": "pearls",
     "teach": "Not septic: no antibiotic for 2 weeks (STANDARD), then a clean needle in the operating theatre. Septic: cultures at once and treat.",
     "options": [
      {
       "t": "Do not give it, and take fluid from the joint after a pause without antibiotics",
       "ok": true,
       "why": "Each packet hides the germ, and lets it learn.",
       "ref": "Prosthetic joint chapter, glance, scenarios and pearls"
      },
      {
       "t": "Give it for six weeks instead of ten days",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Tablets alone do not get through the film."
      },
      {
       "t": "Give two at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hides the germ even better."
      },
      {
       "t": "Painkillers and patience",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The bone is dissolving meanwhile."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Septic?",
     "q": "In which case would you give antibiotics at once, before planning?",
     "sec": "scenarios",
     "teach": "Fever + low pressure/confusion: blood cultures, quick needle if possible, vancomycin + Gram-negative drug within the hour, wash out the joint urgently.",
     "options": [
      {
       "t": "If she were in septic shock: cultures first, then antibiotics within the hour, and an urgent wash-out",
       "ok": true,
       "why": "Then her life goes before the name of the germ.",
       "ref": "Prosthetic joint chapter, Bhutan note and scenarios"
      },
      {
       "t": "If she asked for it firmly",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A firm wish is no reason for an antibiotic."
      },
      {
       "t": "If CRP were 34",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has been so for months: no hurry."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In shock it would be deadly to wait."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Early or late",
     "q": "14 months, loose, with a channel. What does the surgeon do?",
     "sec": "glance",
     "teach": "Early (weeks after surgery, or under 3 weeks of signs after spread by blood) and firm: wash out, change the plastic, keep metal (DAIR). Late or loose: all out, in one or two stages.",
     "options": [
      {
       "t": "Remove the joint, clean, and put in a new one, often in two operations",
       "ok": true,
       "why": "Loose metal with a film cannot be saved.",
       "ref": "Prosthetic joint chapter, glance, manage and pearls"
      },
      {
       "t": "Only wash it out",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It works in the first weeks, not after 14 months."
      },
      {
       "t": "Close the small hole",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The pus would seek another way."
      },
      {
       "t": "Amputate at once",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is the very last step."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rifampicin",
     "multi": true,
     "q": "In an early infection the metal stays. Which rules hold for the antibiotics? Select all.",
     "sec": "drugs",
     "teach": "IV first 2–6 weeks, then tablets, about 12 weeks. Staphylococcus + metal kept: rifampicin added, never alone, only when the wound is dry (STANDARD). It weakens warfarin, the pill, gliclazide.",
     "options": [
      {
       "t": "Rifampicin only together with a second drug",
       "ok": true,
       "why": "Alone the germ becomes resistant within days.",
       "ref": "Prosthetic joint chapter, manage and pearls"
      },
      {
       "t": "About twelve weeks in all",
       "ok": true,
       "why": "The film on the metal needs time to be cleared.",
       "ref": "Prosthetic joint chapter, manage"
      },
      {
       "t": "Check all her other tablets",
       "ok": true,
       "why": "Rifampicin weakens many of them.",
       "ref": "Prosthetic joint chapter, drugs; STANDARD"
      },
      {
       "t": "Stop when the pain has gone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would return for the fourth time."
      },
      {
       "t": "Rifampicin alone, as it is strong",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Used alone, the drug is lost within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "What protects the next person with a new knee?",
     "sec": "presentation",
     "teach": "Before: sugar, teeth, skin healthy, no smoking. Cefazolin within the hour before the cut. After: a weeping wound beyond a few days goes back to the SURGEON, not to a packet of tablets.",
     "options": [
      {
       "t": "A wound that still weeps after some days goes back to the surgeon the same day",
       "ok": true,
       "why": "In the first weeks the joint could have been saved.",
       "ref": "Prosthetic joint chapter, Bhutan note and presentation; cefazolin timing STANDARD"
      },
      {
       "t": "Tablets for each weeping wound",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "This is exactly how this story began."
      },
      {
       "t": "Antibiotics for a year after each operation",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It breeds resistant germs."
      },
      {
       "t": "No artificial joints any more",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For most they are a blessing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A painful artificial joint: no antibiotic before the needle.</b></li><li>Except in shock: cultures and antibiotics at once.</li><li>Early: wash and keep. Late or loose: take out.</li><li>Rifampicin never alone. A weeping wound: to the surgeon.</li></ul>"
  });

  add({
   "id": "handkerchief-always-wet-35f",
   "chapter": "csf-rhinorrhoea",
   "chapterTitle": "CSF rhinorrhoea (cerebrospinal fluid leak from the nose)",
   "title": "Only the left nostril",
   "teaser": "A 35-year-old woman's left nostril has been dripping for seven months, like a tap. She has had four allergy sprays. This is her second meningitis within a year.",
   "specialty": "ENT / Neurosurgery",
   "hue": 204,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Side Drips",
   "diagnosis": "Leak of brain fluid through the nose",
   "patient": "Woman, 35 years, 92 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.0 °C",
    "Pulse": "112",
    "BP": "126/80",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Where brain fluid gets out, germs get in."
   },
   "objectives": [
    {
     "t": "Treat the meningitis first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the leak",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close it, and ask why it opened",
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
   "intro": "<p>She has <b>fever, severe headache and a stiff neck, for the second time this year</b>. She holds a <b>wet handkerchief</b> to her nose.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which side, when bending, taste, itching and sneezing, blow to the head, surgery, headache before, sight, whooshing in the ears, weight, first meningitis, vaccines",
       "a": "<b>Left only; more on bending; salty; no itching or sneezing; no blow; for two years headache in the morning and whooshing in the ears; weight up 20 kg; pneumococcus in March.</b>",
       "k": "key",
       "min": 1,
       "why": "No blow, but overweight, headache and whooshing: the pressure in her head was too high and broke the thin bone.",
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
       "t": "Neck, awareness, skin, nose while bending forward, back of the eye, ears, nerves",
       "a": "<b>Stiff neck; clear; no spots; clear drops from the LEFT on bending; optic discs slightly blurred; ears normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Allergy drips on both sides, and does not follow gravity.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures, then spinal fluid after a CT",
       "tier": 1,
       "tat": 30,
       "a": "<b>Pneumococcus.</b>",
       "k": "key",
       "why": "Antibiotics within the hour, not after the CT.",
       "sec": "invest"
      },
      {
       "t": "Nose fluid: beta-2 transferrin (sent abroad)",
       "tier": 2,
       "tat": 20,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "It exists only in brain fluid. Glucose on a strip deceives.",
       "sec": "invest"
      },
      {
       "t": "Thin-slice CT of the skull base, MRI",
       "tier": 2,
       "tat": 40,
       "a": "<b>3 mm gap in the left roof of the nose; empty-looking pituitary bed.</b>",
       "k": "key",
       "why": "The gap, and a second sign of long high pressure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "Fever, stiff neck, headache. What comes first?",
     "sec": "drugs",
     "teach": "Ceftriaxone 2 g + vancomycin, dexamethasone 10 mg with or before the first dose (STANDARD), within the hour. The leak comes after.",
     "options": [
      {
       "t": "Treat the meningitis within the hour: ceftriaxone with dexamethasone",
       "ok": true,
       "why": "The gap can wait two weeks. The germ cannot.",
       "ref": "CSF rhinorrhoea chapter, drugs; doses STANDARD"
      },
      {
       "t": "First the CT of the nose",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It costs the hour that decides."
      },
      {
       "t": "A fifth nose spray",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She has meningitis, and a spray does nothing."
      },
      {
       "t": "Close the gap tonight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One does not operate in fresh pus without need."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hint",
     "q": "What should have been a warning seven months ago?",
     "sec": "glance",
     "teach": "One side + clear as water + more on bending + salty + no itching = brain fluid, not allergy.",
     "options": [
      {
       "t": "Clear drops on ONE side only, more on bending",
       "ok": true,
       "why": "Allergy does not choose a nostril.",
       "ref": "CSF rhinorrhoea chapter, glance and pearls"
      },
      {
       "t": "That she is 35",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her age says nothing about a leak."
      },
      {
       "t": "That sprays helped a little",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They did not help at all."
      },
      {
       "t": "That it was winter",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It has dripped for seven months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until it is closed",
     "multi": true,
     "q": "What does she do until the operation? Select all.",
     "sec": "glance",
     "teach": "Head up 30°, no blowing, sneeze with an open mouth, no straining (stool softener), nothing into the nose (no tube, no CPAP: STANDARD), pneumococcal vaccine, fever: come at once.",
     "options": [
      {
       "t": "Do not blow the nose, and do not strain",
       "ok": true,
       "why": "Pressure pushes air and germs upwards.",
       "ref": "CSF rhinorrhoea chapter, glance and drugs"
      },
      {
       "t": "Keep the head raised, also at night",
       "ok": true,
       "why": "It lowers the flow through the gap.",
       "ref": "CSF rhinorrhoea chapter, glance"
      },
      {
       "t": "Get the pneumococcal vaccine",
       "ok": true,
       "why": "It protects from exactly this germ.",
       "ref": "CSF rhinorrhoea chapter, glance and drugs"
      },
      {
       "t": "Antibiotics every day as protection",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They breed resistant germs, and do not protect."
      },
      {
       "t": "Plug the nose tightly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It dams germs up at the gap."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Close",
     "q": "Meningitis is healed. Does the gap close by itself?",
     "sec": "scenarios",
     "teach": "After a blow: most within 7–10 days with rest; longer: operate. Without a blow: hardly ever: repair through the nose.",
     "options": [
      {
       "t": "Hardly: without a blow it needs repair, usually through the nose",
       "ok": true,
       "why": "After two meningitis attacks waiting is dangerous.",
       "ref": "CSF rhinorrhoea chapter, glance, manage and scenarios"
      },
      {
       "t": "Yes, wait another year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The third meningitis could be deadly."
      },
      {
       "t": "Yes, with iron tablets",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Iron tablets do not close a gap in bone."
      },
      {
       "t": "It must be opened wider",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would let in more germs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "The gap is closed. What must also be treated, or it will open again?",
     "sec": "pearls",
     "teach": "High pressure (92 kg, headache, whooshing, blurred discs): weight, acetazolamide, eye checks, opening pressure measured later.",
     "options": [
      {
       "t": "The high pressure in her head: lose weight, acetazolamide, and eye checks",
       "ok": true,
       "why": "The pressure made the hole, and would make a new one.",
       "ref": "CSF rhinorrhoea chapter, scenarios, drugs and pearls"
      },
      {
       "t": "Nothing more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Repairs fail when pressure stays high."
      },
      {
       "t": "Her allergy",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She has no allergy that needs treatment."
      },
      {
       "t": "Low blood pressure",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Her blood pressure is normal."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Clear drops from ONE nostril: brain fluid until proved otherwise.</b></li><li>Second meningitis: look for the gap.</li><li>Head up, no blowing, vaccine. Then repair.</li><li>Treat high pressure, or it opens again.</li></ul>"
  });

  add({
   "id": "curtain-over-one-eye-64m",
   "chapter": "carotid-artery-stenosis",
   "chapterTitle": "Carotid artery stenosis",
   "title": "A curtain for five minutes",
   "teaser": "Five days ago a grey curtain came down over a 64-year-old man's right eye. It lifted after five minutes. An eye doctor gave him new glasses.",
   "specialty": "Stroke medicine / Vascular surgery",
   "hue": 248,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Fourteen Days",
   "diagnosis": "Narrow neck artery that sends clots to the eye",
   "patient": "Man, 64 years, 65 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "162/92",
    "Pulse": "76, regular",
    "Glucose": "146 mg/dL",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two warnings in five days. The third may be a stroke that stays."
   },
   "objectives": [
    {
     "t": "Read the warning",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Begin with tablets within the hour",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bring him to surgery in time",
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
   "intro": "<p>His <b>right eye went dark for five minutes</b>, without pain. Yesterday his <b>left hand was clumsy for ten minutes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Eye: one or both, curtain, pain, how long; hand, speech, heartbeat, headache at the temple, jaw, smoking, pressure, sugar, earlier strokes, blood thinner",
       "a": "<b>One eye, like a curtain from above; no pain; no headache or jaw pain; hand on the other side; smoked for 40 years; pressure never treated; no palpitations.</b>",
       "k": "key",
       "min": 1,
       "why": "Right eye + left hand = the right neck artery. Jaw pain or temple headache would mean another disease that needs steroid.",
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
       "t": "Both eyes, back of the eye, arms, speech, face, walk, pulse, heart, neck",
       "a": "<b>Sight normal; tiny shiny crystal in a vessel of the right eye; nerves normal; pulse regular; no sound over the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "No sound does not exclude it: a nearly closed artery is silent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the neck arteries, today",
       "tier": 1,
       "tat": 20,
       "a": "<b>Right 80%, left 30%.</b>",
       "k": "key",
       "why": "It must not be 'next month'.",
       "sec": "invest"
      },
      {
       "t": "MRI or CT of the brain",
       "tier": 1,
       "tat": 30,
       "a": "<b>Two small fresh spots on the right.</b>",
       "k": "key",
       "why": "The two 'warnings' have already left marks.",
       "sec": "invest"
      },
      {
       "t": "ECG, and longer recording",
       "tier": 1,
       "tat": 5,
       "a": "<b>Regular.</b>",
       "k": "key",
       "why": "Irregular would mean another drug.",
       "sec": "invest"
      },
      {
       "t": "CT of the arteries",
       "tier": 2,
       "tat": 30,
       "a": "<b>Confirms 80%.</b>",
       "k": "key",
       "why": "Two methods before a knife.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The warning",
     "q": "One eye dark for five minutes, then the opposite hand clumsy. What does it mean?",
     "sec": "presentation",
     "teach": "Same eye + opposite hand: carotid artery. Both eyes: heart or back of the brain. The risk is highest in the first days.",
     "options": [
      {
       "t": "Clots from the right neck artery: a stroke may follow within days",
       "ok": true,
       "why": "The eye hangs on the same artery as the brain.",
       "ref": "Carotid stenosis chapter, presentation and glance"
      },
      {
       "t": "He needs new glasses",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Glasses do not lift curtains."
      },
      {
       "t": "Migraine at 64, for the first time",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "At this age it is a clot, until proved otherwise."
      },
      {
       "t": "It has passed, so it is over",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is the announcement of a stroke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Within the hour",
     "multi": true,
     "q": "What do you start today, before any surgery? Select all.",
     "sec": "manage",
     "teach": "Bleeding excluded: aspirin 300 mg + clopidogrel 300 mg, then 75 + 75 mg for some weeks (STANDARD; ask the surgeon). Atorvastatin 80 mg. Pressure gently. Stop smoking.",
     "options": [
      {
       "t": "Aspirin and clopidogrel, after bleeding is excluded",
       "ok": true,
       "why": "They halve the danger of the next days.",
       "ref": "Carotid stenosis chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Atorvastatin 80 mg",
       "ok": true,
       "why": "It calms the rough spot in the artery.",
       "ref": "Carotid stenosis chapter, manage and drugs; dose STANDARD"
      },
      {
       "t": "Stop smoking today, with help",
       "ok": true,
       "why": "It is the strongest thing he can do himself.",
       "ref": "Carotid stenosis chapter, manage"
      },
      {
       "t": "Pressure down to 110 tonight",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Behind 80% the brain needs pressure."
      },
      {
       "t": "Warfarin",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The pulse is regular: it brings only more bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fourteen days",
     "q": "80% and signs. How soon must he be operated on?",
     "sec": "glance",
     "teach": "Symptoms + 50–99%: surgery within 14 days of the first sign. Now it is day 5: phone abroad today.",
     "options": [
      {
       "t": "Within 14 days of the first sign: call and refer today",
       "ok": true,
       "why": "Afterwards the benefit melts away with each week.",
       "ref": "Carotid stenosis chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "In three months, when he is calm",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Most strokes come in the first two weeks."
      },
      {
       "t": "Never: tablets are enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At 80% with signs surgery prevents many more strokes."
      },
      {
       "t": "Both sides at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The left with 30% needs none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "q": "Which of these people does NOT need surgery on the artery?",
     "sec": "scenarios",
     "teach": "Completely closed: no more clots come through, surgery does not help. Under 50%: tablets. No signs and 60% or more: usually tablets, surgery only with high-risk signs.",
     "options": [
      {
       "t": "A man whose artery is COMPLETELY closed",
       "ok": true,
       "why": "There is nothing left to open. Tablets protect him.",
       "ref": "Carotid stenosis chapter, scenarios and manage"
      },
      {
       "t": "A woman with speech loss for ten minutes, and 75%",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She needs it within 14 days."
      },
      {
       "t": "A man with weak hand yesterday, and 60%",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "From 50% with signs it is worth it."
      },
      {
       "t": "A man with a small stroke, and 90%",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He is in the greatest danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After surgery",
     "q": "Two days after surgery he has a severe headache on the right, pressure 198, then a fit. What is it?",
     "sec": "manage",
     "teach": "Too much blood after years of too little (hyperperfusion, STANDARD): lower pressure at once (labetalol) under 140, CT for bleeding, stop the fit.",
     "options": [
      {
       "t": "Too much blood pressure in vessels that are not used to it: lower it at once, and do a CT",
       "ok": true,
       "why": "Otherwise the brain bleeds.",
       "ref": "Carotid stenosis chapter; STANDARD"
      },
      {
       "t": "Migraine: a tablet and sleep",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With 198 and a fit it could be fatal."
      },
      {
       "t": "The artery has closed: raise the pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Higher pressure would cause a bleed."
      },
      {
       "t": "Pain of the wound",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It lies in the neck, not in the head."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A curtain over one eye for minutes: an emergency, like a stroke.</b></li><li>Neck ultrasound and tablets the same day.</li><li>50–99% with signs: surgery within 14 days.</li><li>Completely closed: no surgery.</li></ul>"
  });

  add({
   "id": "sores-at-thirty-five-weeks-24f",
   "chapter": "genital-herpes",
   "chapterTitle": "Genital herpes (anogenital HSV infection)",
   "title": "Five weeks before the birth",
   "teaser": "A 24-year-old woman is 35 weeks pregnant. She has painful blisters, for the first time, and has not been able to pass urine since morning. She whispers, 'Please do not tell anyone.'",
   "specialty": "Obstetrics / Infectious disease",
   "hue": 308,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Timing Counts",
   "diagnosis": "First genital herpes, late in pregnancy",
   "patient": "Woman, 24 years, 58 kg, 35 weeks pregnant",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "38.2 °C",
    "Pulse": "98",
    "BP": "114/72",
    "Baby's heart": "146"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "For her it is painful. For a newborn without protection it can be deadly."
   },
   "objectives": [
    {
     "t": "Treat her today, with respect",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find out whether it is the first time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan the birth",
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
   "intro": "<p>For three days she has had <b>burning blisters and fever</b>. Urine <b>burns so much that nothing comes</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: first time ever, partner's sores, tingling, urine, headache, light, contractions, waters, syphilis and HIV tests in pregnancy, allergies, violence",
       "a": "<b>Never before; her husband sometimes has 'a small sore'; no urine for 9 hours; no headache; no contractions; HIV and syphilis negative at 12 weeks; feels safe at home.</b>",
       "k": "key",
       "min": 1,
       "why": "First time and late: her body has had no time to give the baby antibodies.",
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
       "t": "With consent, a woman beside her: skin, nodes, bladder, neck stiffness, baby",
       "a": "<b>Groups of small blisters and ulcers on both sides, very tender; nodes sore; bladder up to the navel; neck free; baby lively.</b>",
       "k": "key",
       "min": 1,
       "why": "Painless, single and hard would be syphilis.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Swab from the base of a blister: herpes PCR with type",
       "tier": 1,
       "tat": 20,
       "a": "<b>HSV-2.</b>",
       "k": "key",
       "why": "Begin treatment without waiting for it.",
       "sec": "invest"
      },
      {
       "t": "Blood: HSV antibodies",
       "tier": 2,
       "tat": 40,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "PCR positive + antibodies negative = truly the first time.",
       "sec": "invest"
      },
      {
       "t": "Syphilis and HIV AGAIN, chlamydia, gonorrhoea",
       "tier": 1,
       "tat": 20,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "The test at 12 weeks no longer counts.",
       "sec": "invest"
      },
      {
       "t": "Bladder scan",
       "tier": 1,
       "tat": 3,
       "a": "<b>640 mL.</b>",
       "k": "key",
       "why": "So full a bladder must be emptied now.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "What does she need within the hour?",
     "sec": "manage",
     "teach": "Empty the bladder (thin catheter, or through the belly if too painful). Numbing gel, paracetamol, salt-water baths, pass urine in warm water. A room of her own.",
     "options": [
      {
       "t": "Empty the bladder, numbing gel and paracetamol, and a private room",
       "ok": true,
       "why": "640 mL hurt more than anything else, and harm the bladder.",
       "ref": "Genital herpes chapter, presentation, manage and pearls"
      },
      {
       "t": "Drink three litres first",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The bladder is already overfull."
      },
      {
       "t": "Call her husband in, to explain it to him",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She asked for silence, and decides herself."
      },
      {
       "t": "Wait for the swab",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "She is in pain now, and the swab takes days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "Which treatment, at 35 weeks?",
     "sec": "glance",
     "teach": "Aciclovir 400 mg × 3 for 5 days or more; safe in pregnancy. Then GO ON with 400 mg × 3 until birth (from 32 weeks). Kidneys fine, drink.",
     "options": [
      {
       "t": "Aciclovir 400 mg three times a day, and go on until the birth",
       "ok": true,
       "why": "It heals her, and reduces virus at the time of birth.",
       "ref": "Genital herpes chapter, glance, manage and scenarios"
      },
      {
       "t": "No drug, because of the pregnancy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is well tried in pregnancy, and the virus is the danger."
      },
      {
       "t": "Only a cream",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A cream hardly works against this virus."
      },
      {
       "t": "Penicillin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It treats syphilis, which she does not have."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The birth",
     "q": "First infection at 35 weeks. How should the baby be born?",
     "sec": "glance",
     "teach": "First episode in the last 3 months: caesarean (risk to the baby 40%, STANDARD). Old herpes returning: usually normal birth; sores at labour: discuss (risk 0–3%, STANDARD).",
     "options": [
      {
       "t": "By planned caesarean, and at once if labour starts or the waters break",
       "ok": true,
       "why": "The baby has no antibodies from her yet.",
       "ref": "Genital herpes chapter, glance, manage and scenarios"
      },
      {
       "t": "Normally, as with everyone",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "About four in ten babies would catch it."
      },
      {
       "t": "Normally, with forceps",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Small wounds open the door for the virus."
      },
      {
       "t": "Today, at 35 weeks",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Without labour the baby gains by waiting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another mother",
     "q": "Another mother has had herpes for years, eight times a year. Now 20 weeks, no sores. What is right?",
     "sec": "scenarios",
     "teach": "Baby has her antibodies. Aciclovir from 32 weeks (22 if risk of early birth), look for sores at labour, normal birth planned.",
     "options": [
      {
       "t": "Reassure her, aciclovir from week 32, and plan a normal birth",
       "ok": true,
       "why": "The baby is protected by her antibodies.",
       "ref": "Genital herpes chapter, glance and manage"
      },
      {
       "t": "A caesarean for sure",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "For old herpes without sores it is not needed."
      },
      {
       "t": "End the pregnancy",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There is no reason at all."
      },
      {
       "t": "No breastfeeding afterwards",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It is allowed if there is no sore on the breast."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The newborn",
     "multi": true,
     "q": "Despite everything: a baby is sleepy and drinks badly on day 9. The mother had sores. What do you do? Select all.",
     "sec": "populations",
     "teach": "IV aciclovir 20 mg/kg every 8 h (60 mg/kg/day, STANDARD) for 14–21 days, at suspicion. Swabs of eyes, mouth, skin, blood and spinal fluid PCR, liver. Blisters are often MISSING.",
     "options": [
      {
       "t": "Aciclovir into the vein at once",
       "ok": true,
       "why": "Each hour protects the brain.",
       "ref": "Genital herpes chapter, populations; dose STANDARD"
      },
      {
       "t": "Swabs, blood and spinal fluid for herpes",
       "ok": true,
       "why": "The proof comes later, treatment now.",
       "ref": "Genital herpes chapter, populations; STANDARD"
      },
      {
       "t": "Antibiotics as well, until bacteria are excluded",
       "ok": true,
       "why": "Both look the same on day 9.",
       "ref": "Genital herpes chapter; STANDARD"
      },
      {
       "t": "Wait until blisters appear",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In many babies they never appear."
      },
      {
       "t": "Drops by mouth at home",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Drops by mouth are far too weak for this."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>First herpes late in pregnancy: aciclovir until birth, and a caesarean.</b></li><li>Old herpes: aciclovir from week 32, usually a normal birth.</li><li>Test for syphilis and HIV again. Ask about urine.</li><li>Sleepy newborn: aciclovir IV, even without blisters.</li></ul>"
  });
})();
