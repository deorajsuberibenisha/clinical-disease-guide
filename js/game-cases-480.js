/* Clinical Quest cases, set 480 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: hidden causes behind common labels.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "cirrhosis-who-never-drank-33m",
   "chapter": "constrictive-pericarditis",
   "chapterTitle": "Constrictive pericarditis",
   "title": "A liver patient who never drank",
   "teaser": "A 33-year-old man has been treated for a scarred liver for a year. He has never drunk ara. His liver tests are almost normal. Nobody has looked at his neck.",
   "specialty": "Cardiology",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Neck",
   "diagnosis": "Constrictive pericarditis after tuberculosis",
   "patient": "Man, 33 years, 56 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Pulse": "104",
    "BP": "98/70",
    "SpO2": "96%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart is locked in a stiff shell that surgery could open."
   },
   "objectives": [
    {
     "t": "Examine the neck in every swollen belly",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the shell",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose tablets or surgery",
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
   "intro": "<p>For a year his <b>belly has been swollen</b>, and later his legs. He gets tired after ten steps. He was told that it is his <b>liver</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alcohol, hepatitis, TB, chest pain, radiation or heart surgery, breath, order of swelling, urine, treatment so far",
       "a": "<b>Never drank; hepatitis B and C negative; TB of the chest five years ago, stopped treatment after three months; belly swelled first, and then the legs; belly tapped six times.</b>",
       "k": "key",
       "min": 1,
       "why": "TB that was not fully treated, and a belly that swells before the legs, are the two clues.",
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
       "t": "Neck veins at rest and on breathing in, heart sounds, liver, belly, legs, liver signs, lungs",
       "a": "<b>Veins full up to the ear, and HIGHER on breathing in; extra knock early after the second sound; liver large and pulsing; much belly fluid; no liver signs on the skin; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Neck veins should fall on breathing in. If they rise, the heart cannot take more blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Liver tests, albumin, urine protein",
       "tier": 1,
       "tat": 25,
       "a": "<b>ALT 34; bilirubin 1.4 mg/dL; albumin 3.4 g/dL; no urine protein.</b>",
       "k": "key",
       "why": "A liver bad enough for this fluid would look worse. The kidneys are innocent too.",
       "sec": "invest"
      },
      {
       "t": "Echo",
       "tier": 1,
       "tat": 30,
       "a": "<b>Pump function normal; the wall between the ventricles bounces with each breath; the great vein is wide and does not collapse.</b>",
       "k": "key",
       "why": "A strong pump in a stiff shell.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest; blood CRP",
       "tier": 2,
       "tat": 40,
       "a": "<b>Chalk around the heart; CRP 4 mg/L.</b>",
       "k": "key",
       "why": "Chalk and a low CRP mean an old scar, not fresh inflammation.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The neck",
     "q": "Full neck veins that rise when he breathes in. Which organ is the cause?",
     "sec": "presentation",
     "teach": "In liver disease the neck veins are flat or normal. Full veins + belly fluid = heart or its sac. Echo.",
     "options": [
      {
       "t": "The heart, held in a stiff sac",
       "ok": true,
       "why": "The liver is only swollen with blood that cannot go forward.",
       "ref": "Constrictive pericarditis chapter, presentation and Bhutan note"
      },
      {
       "t": "The liver",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Neck veins are not full in pure liver disease."
      },
      {
       "t": "The kidneys",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "No protein is lost in the urine."
      },
      {
       "t": "The bowel",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not fill the neck veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Likely cause",
     "q": "What has most probably made the sac stiff?",
     "sec": "glance",
     "teach": "In countries with much TB: tuberculosis. Elsewhere: heart surgery, radiation, viruses. Look for active TB again.",
     "options": [
      {
       "t": "Tuberculosis, not fully treated five years ago",
       "ok": true,
       "why": "It is the commonest cause in countries like ours.",
       "ref": "Constrictive pericarditis chapter, glance"
      },
      {
       "t": "Salty food",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Salt adds fluid, but does not make a stiff sac."
      },
      {
       "t": "Hard work",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not scar the sac of the heart."
      },
      {
       "t": "The six belly taps",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The taps came after the disease, not before."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet or knife",
     "q": "Chalk, low CRP, tired after ten steps. What is the treatment?",
     "sec": "manage",
     "teach": "Fresh inflammation (high CRP, bright on MRI): anti-inflammatory drugs for 2–3 months, TB treatment. Old, chalky, severe: remove the sac, early, in an experienced centre abroad.",
     "options": [
      {
       "t": "Refer him for removal of the stiff sac",
       "ok": true,
       "why": "It can cure him. Late surgery is far more dangerous.",
       "ref": "Constrictive pericarditis chapter, manage and pearls"
      },
      {
       "t": "More belly taps for life",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "They leave the cause, and drain his protein."
      },
      {
       "t": "A liver transplant",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His liver is a victim, not the culprit."
      },
      {
       "t": "Anti-inflammatory tablets for years",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "An old chalky scar does not melt."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "What do you do while he waits? Select all.",
     "sec": "manage",
     "teach": "Careful furosemide and spironolactone, less salt. No strong slowing drugs: his output depends on the pulse (STANDARD). Test for active TB, and treat fully if present.",
     "options": [
      {
       "t": "Water tablets in small steps, and less salt",
       "ok": true,
       "why": "He needs relief, but still needs some filling.",
       "ref": "Constrictive pericarditis chapter, manage"
      },
      {
       "t": "Look for active TB, and complete the treatment if it is found",
       "ok": true,
       "why": "It may still be alive, and may infect others.",
       "ref": "Constrictive pericarditis chapter, manage and Bhutan note"
      },
      {
       "t": "Remove the label 'cirrhosis' from his papers, and tell him",
       "ok": true,
       "why": "The label has hidden the cure for a year.",
       "ref": "Constrictive pericarditis chapter, pearls"
      },
      {
       "t": "A beta-blocker to slow the pulse to 55",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His small heart can only help itself by beating faster."
      },
      {
       "t": "Large doses of diuretic until the legs are thin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "His pressure would collapse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "A new patient has TB fluid around the heart today. What prevents this shell?",
     "sec": "complications",
     "teach": "Full 6 months of TB treatment, prednisolone in selected patients, repeat echo and look at the neck for the first year (follow-up STANDARD).",
     "options": [
      {
       "t": "Full TB treatment, and looking at his neck and echo again in the coming months",
       "ok": true,
       "why": "Found early, a young scar can still soften.",
       "ref": "Constrictive pericarditis chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Three months of tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That is what happened to this man."
      },
      {
       "t": "Draining once, and no tablets",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The TB would go on and harden the sac."
      },
      {
       "t": "Nothing can prevent it",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Early and full treatment prevents many."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Swollen belly: look at the neck veins before you say 'liver'.</b></li><li>Veins that rise on breathing in = the heart cannot fill.</li><li>TB is the usual cause here.</li><li>Old chalky shell: surgery, early. It can cure.</li></ul>"
  });

  add({
   "id": "fast-then-nothing-76f",
   "chapter": "sick-sinus-syndrome",
   "chapterTitle": "Sick sinus syndrome (sinus node dysfunction)",
   "title": "Fast, then nothing",
   "teaser": "A 76-year-old woman faints without warning. In clinic her pulse was 140, so she got a tablet to slow it down. Since then she faints more often.",
   "specialty": "Cardiology",
   "hue": 345,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pace, Then Slow",
   "diagnosis": "Tired heart pacemaker with fast and slow spells (tachy-brady syndrome)",
   "patient": "Woman, 76 years, 50 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "38",
    "BP": "104/60",
    "SpO2": "96%",
    "Glucose": "108 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next pause may be long enough to break a hip, or not to end."
   },
   "objectives": [
    {
     "t": "Catch the rhythm with the symptom",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Remove what slows her",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Pace first, then treat the fast rhythm",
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
   "intro": "<p>She has <b>fainted five times in a month</b>. Between faints her <b>heart races</b> for hours.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Faint: warning, position, colour, how long; palpitations; injuries; all tablets with dates; thyroid; chest pain",
       "a": "<b>No warning; once while sitting; white for ten seconds, then red; palpitations end just before she faints; bruised face; bisoprolol for four weeks, donepezil for a year.</b>",
       "k": "key",
       "min": 1,
       "why": "Two of her tablets slow the heart. The faint comes at the moment when the fast rhythm stops.",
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
       "t": "Pulse for a full minute, pressure lying and standing, heart sounds, neck, brain signs, injuries",
       "a": "<b>38 a minute, with long gaps; no fall on standing; no murmur; brain signs normal; bruises on the cheek.</b>",
       "k": "key",
       "min": 1,
       "why": "Count for a full minute. Fifteen seconds would miss a gap.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Slow; no P waves for 3 seconds, then normal beats.</b>",
       "k": "key",
       "why": "The natural pacemaker is pausing.",
       "sec": "invest"
      },
      {
       "t": "Potassium, thyroid",
       "tier": 1,
       "tat": 25,
       "a": "<b>Potassium 4.4; TSH 2.1.</b>",
       "k": "key",
       "why": "High potassium or a slow thyroid could do this, and can be corrected.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG with a diary",
       "tier": 2,
       "tat": 60,
       "a": "<b>Atrial fibrillation at 148 for two hours, then a pause of 5.6 seconds: she wrote 'black before my eyes'.</b>",
       "k": "key",
       "why": "Symptom and rhythm at the same minute: that is proof.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Fast spells that end in long pauses with faints. What is this?",
     "sec": "glance",
     "teach": "The natural pacemaker is worn out: fast rhythm, and then a pause until it starts again. Proof = symptom and rhythm together.",
     "options": [
      {
       "t": "Her natural pacemaker is worn out, and restarts too late after each fast spell",
       "ok": true,
       "why": "The diary and the ECG match to the minute.",
       "ref": "Sick sinus chapter, glance and scenarios"
      },
      {
       "t": "Epilepsy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She was white, brief, and clear at once. The ECG shows the pause."
      },
      {
       "t": "Simple faints",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "They come with warning, and seldom while sitting."
      },
      {
       "t": "Low sugar",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Her glucose is 108 mg/dL."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "Which change do you make today?",
     "sec": "scenarios",
     "teach": "Stop bisoprolol. Review donepezil with the family doctor. Monitor in hospital, atropine and outside pacing at hand.",
     "options": [
      {
       "t": "Stop bisoprolol, look again at donepezil, and keep her on a monitor",
       "ok": true,
       "why": "Both slow the heart. This alone may stop some faints.",
       "ref": "Sick sinus chapter, glance and populations"
      },
      {
       "t": "Double bisoprolol, as her pulse was 140",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The next pause could be her last."
      },
      {
       "t": "Add diltiazem",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Two brakes on a failing engine."
      },
      {
       "t": "Send her home until the pacemaker date",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A pause of 5.6 seconds should not go home."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lasting help",
     "q": "After two days without the tablets she still has pauses. What does she need?",
     "sec": "glance",
     "teach": "A permanent pacemaker (two leads). Only THEN is it safe to slow the fast rhythm.",
     "options": [
      {
       "t": "A permanent pacemaker, and after it a tablet for the fast rhythm",
       "ok": true,
       "why": "The device holds the floor, and the tablet lowers the ceiling.",
       "ref": "Sick sinus chapter, glance and pearls"
      },
      {
       "t": "Atropine tablets for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "They do not work reliably, and confuse old people."
      },
      {
       "t": "Strong coffee",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It will not start a pausing heart."
      },
      {
       "t": "Bed rest for ever",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It weakens her, and pauses come in bed too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stroke",
     "q": "She also has atrial fibrillation. What else must be decided?",
     "sec": "pearls",
     "teach": "Stroke risk: age 75 or more, woman or man, counts by itself (CHA₂DS₂-VA 2 or more: treat). Apixaban, dose by age, weight, kidneys. A pacemaker does not prevent clots.",
     "options": [
      {
       "t": "A blood thinner such as apixaban, as her age alone gives a high stroke risk",
       "ok": true,
       "why": "It is often forgotten once the pacemaker is in.",
       "ref": "Sick sinus chapter, glance and pearls; score STANDARD"
      },
      {
       "t": "None: the pacemaker prevents strokes",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not touch the clots."
      },
      {
       "t": "Aspirin is enough",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It prevents too few strokes."
      },
      {
       "t": "None, because she falls",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Treat the cause of the falls. A stroke is worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Leave alone",
     "multi": true,
     "q": "Who does NOT need a pacemaker? Select all.",
     "sec": "scenarios",
     "teach": "Slow in sleep or in athletes, without symptoms: nothing. Slow because of drugs: stop them first.",
     "options": [
      {
       "t": "A healthy farmer with a pulse of 42 in deep sleep",
       "ok": true,
       "why": "It is normal, and has no symptoms.",
       "ref": "Sick sinus chapter, scenarios and glance"
      },
      {
       "t": "A runner with a pulse of 44, who feels well",
       "ok": true,
       "why": "A trained heart beats slowly.",
       "ref": "Sick sinus chapter, glance"
      },
      {
       "t": "A man who is slow on bisoprolol with diltiazem, before those are stopped",
       "ok": true,
       "why": "The tablets may be the whole cause.",
       "ref": "Sick sinus chapter, scenarios"
      },
      {
       "t": "This woman, as she is 76",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Age is no reason to refuse. She gains the most."
      },
      {
       "t": "A woman with 6-second pauses and faints, on no drugs",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She does need one, and soon."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Faint without warning: count the pulse for a full minute, ECG, and all tablets.</b></li><li>Prove it: symptom and rhythm at the same minute.</li><li>Stop the drugs that slow. Pace, and only then slow the fast rhythm.</li><li>Do not forget the stroke risk.</li></ul>"
  });

  add({
   "id": "blue-herder-four-thousand-51m",
   "chapter": "cor-pulmonale",
   "chapterTitle": "Cor pulmonale (right heart failure from lung disease)",
   "title": "The blue man from the high pasture",
   "teaser": "A 51-year-old yak herder has lived at 4,000 metres all his life. His lips are blue-purple, his legs swell, and his head aches. His blood is thick as syrup.",
   "specialty": "Respiratory / Mountain medicine",
   "hue": 225,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Go Down",
   "diagnosis": "Right heart failure from chronic mountain sickness",
   "patient": "Man, 51 years, 60 kg",
   "setting": "Highland hospital, 3,700 metres",
   "vitals": {
    "SpO2": "74%",
    "Pulse": "96",
    "BP": "142/90",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His blood is too thick, and his right heart is failing."
   },
   "objectives": [
    {
     "t": "See the lungs' cost of low oxygen",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know that descent is medicine",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Relieve the heart gently",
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
   "intro": "<p>For two years he has had <b>headache, poor sleep and purple lips</b>. Now his <b>legs and belly are swollen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Height and years, headache, sleep, snoring, smoke, cough, chest pain, earlier descents, bleeding, one-sided leg swelling, sight",
       "a": "<b>Always at 4,000 m; headache and ringing ears; wakes gasping; yak-dung stove in a closed room; never smoked; felt 'ten years younger' for two weeks in Punakha.</b>",
       "k": "key",
       "min": 1,
       "why": "The two weeks in Punakha are the best test of all: he was better lower down.",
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
       "t": "Colour, fingers, neck veins, heart, lungs, liver, legs, eyes, mind",
       "a": "<b>Purple lips and red eyes; thick finger ends; neck veins full; loud second sound; lungs nearly clear; liver enlarged; both legs swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Full neck veins with clear lungs: the right heart fails, not the left.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Haemoglobin 23.1 g/dL; the rest normal.</b>",
       "k": "key",
       "why": "At 21 or more in men, with symptoms and long life at height, chronic mountain sickness (limit STANDARD).",
       "sec": "invest"
      },
      {
       "t": "ECG, echo",
       "tier": 1,
       "tat": 30,
       "a": "<b>Right heart large and thick; high pressure in the lung vessels; left heart normal.</b>",
       "k": "key",
       "why": "It proves where the problem lies.",
       "sec": "invest"
      },
      {
       "t": "Breathing test, chest X-ray",
       "tier": 2,
       "tat": 30,
       "a": "<b>Mild narrowing; wide lung vessels; no fibrosis.</b>",
       "k": "key",
       "why": "Smoke may add to it. Lung disease alone does not explain 23.1.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chain",
     "q": "How does thin air lead to swollen legs?",
     "sec": "glance",
     "teach": "Low oxygen → lung vessels tighten → high pressure → right heart fails → water in the legs. And: low oxygen → more red cells → thick blood.",
     "options": [
      {
       "t": "Low oxygen tightens the lung vessels, and the right heart wears out pushing against them",
       "ok": true,
       "why": "All signs follow from this one chain.",
       "ref": "Cor pulmonale chapter, glance"
      },
      {
       "t": "His kidneys have failed",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The full neck veins and echo show the heart."
      },
      {
       "t": "He eats too much salt",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It adds water, but does not make blood of 23.1."
      },
      {
       "t": "His left heart is weak",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The echo shows it to be normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Best medicine",
     "q": "What is the most effective treatment?",
     "sec": "scenarios",
     "teach": "Descend and live lower. Oxygen as a bridge. Blood-letting only as relief. Drugs if descent is impossible (acetazolamide, specialist, STANDARD).",
     "options": [
      {
       "t": "Move down to live at a lower height",
       "ok": true,
       "why": "Oxygen rises at once, and the blood thins over weeks.",
       "ref": "Cor pulmonale chapter, scenarios and Bhutan note"
      },
      {
       "t": "Iron tablets for his tiredness",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They make still more red cells."
      },
      {
       "t": "Climb higher to train",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Still less oxygen could kill him."
      },
      {
       "t": "A strong vessel-opening tablet for everyone",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can worsen the oxygen in lung disease."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "multi": true,
     "q": "What do you do today? Select all.",
     "sec": "manage",
     "teach": "Oxygen. Small doses of furosemide. Letting 300–500 mL of blood with fluid replacement if symptoms are severe (STANDARD). Stove outside. Plan the descent.",
     "options": [
      {
       "t": "Oxygen, now and at night",
       "ok": true,
       "why": "It opens the lung vessels.",
       "ref": "Cor pulmonale chapter, manage"
      },
      {
       "t": "A small dose of furosemide",
       "ok": true,
       "why": "Gently: the right heart needs filling.",
       "ref": "Cor pulmonale chapter, drugs and pearls"
      },
      {
       "t": "Let blood in a careful amount, replacing the fluid",
       "ok": true,
       "why": "It relieves the headache for some weeks.",
       "ref": "Cor pulmonale chapter, scenarios; volume STANDARD"
      },
      {
       "t": "Remove two litres of blood at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Losing so much at once could cause shock."
      },
      {
       "t": "Furosemide until he is dry",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His blood would get still thicker, and clot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He cannot move",
     "q": "He says, 'My animals and my family are up there.' What do you offer?",
     "sec": "scenarios",
     "teach": "Respect it. Winter lower, son takes the summer, home oxygen, stove with a chimney, check blood every 3 months, warning signs. A plan he can keep is better than an order.",
     "options": [
      {
       "t": "Look for a way together: lower in winter, help from the family, oxygen at night, a better stove, and checks",
       "ok": true,
       "why": "A plan he can keep is worth more than an order.",
       "ref": "Cor pulmonale chapter, Bhutan note; plan STANDARD"
      },
      {
       "t": "Tell him that he will die if he does not obey",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He would leave, and not come back."
      },
      {
       "t": "Do nothing, then",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is much between all and nothing."
      },
      {
       "t": "Sell his animals for him",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It is his life and his decision."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman of 66 in Thimphu has COPD, swollen legs and PaO₂ of 7.6 kPa when well. What prolongs her life?",
     "sec": "glance",
     "teach": "Long-term oxygen for at least 15 hours a day: PaO₂ 7.3 or less, or up to 8.0 kPa with swelling or a failing right heart. No smoking, no open fire near it.",
     "options": [
      {
       "t": "Oxygen at home for at least 15 hours a day",
       "ok": true,
       "why": "Fewer hours do not prolong life.",
       "ref": "Cor pulmonale chapter, glance and pearls"
      },
      {
       "t": "Oxygen for one hour in the evening",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "One hour a day helps too little."
      },
      {
       "t": "Oxygen only when breathless",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Life is prolonged by hours, not by relief."
      },
      {
       "t": "Oxygen beside the wood stove",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Oxygen beside a flame can set her on fire."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Purple lips, thick blood and headache at height: chronic mountain sickness.</b></li><li>Descent is the best medicine.</li><li>Full neck veins + clear lungs = right heart.</li><li>Home oxygen helps only from 15 hours a day.</li></ul>"
  });

  add({
   "id": "cannot-turn-in-bed-71f",
   "chapter": "polymyalgia-rheumatica",
   "chapterTitle": "Polymyalgia rheumatica",
   "title": "She cannot turn over in bed",
   "teaser": "Three weeks ago a 71-year-old woman was planting vegetables. Now her daughter must lift her out of bed. By noon she is better. 'It is age,' says everyone.",
   "specialty": "Rheumatology",
   "hue": 32,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Rethink in One Week",
   "diagnosis": "Polymyalgia rheumatica",
   "patient": "Woman, 71 years, 48 kg",
   "setting": "District hospital outpatient clinic",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "82",
    "BP": "136/78",
    "Glucose": "104 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A related disease can take her sight without warning."
   },
   "objectives": [
    {
     "t": "Recognise the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Exclude the imitators before steroid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the smallest dose that works, and lower it slowly",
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
   "intro": "<p>In three weeks both <b>shoulders and hips became so stiff</b> that she <b>cannot turn over in bed</b>. By noon it is better.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Where, how long stiff in the morning, strength, headache, jaw on chewing, sight, scalp, fever, weight, night pain, statin, small joints",
       "a": "<b>Both shoulders and thighs; stiff for two hours; no headache; jaw and sight fine; lost 2 kg; no night sweats; no statin; fingers not swollen.</b>",
       "k": "key",
       "min": 1,
       "why": "Always ask the four questions: headache, scalp, jaw, sight. They look for giant cell arteritis.",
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
       "t": "Lifting the arms, power when pain is allowed for, small joints, temples, nodes, breasts, spine",
       "a": "<b>Cannot lift her arms above the shoulders; power is good once pain is overcome; small joints normal; temple arteries soft with a pulse; no lumps.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain limits her, not weakness. True weakness would mean muscle disease.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ESR and CRP",
       "tier": 1,
       "tat": 20,
       "a": "<b>ESR 78 mm/h; CRP 46 mg/L.</b>",
       "k": "key",
       "why": "They are raised in nearly all. Normal values make you doubt.",
       "sec": "invest"
      },
      {
       "t": "Before steroid: blood count, calcium, creatinine, CK, TSH, rheumatoid factor, protein electrophoresis, urine",
       "tier": 1,
       "tat": 45,
       "a": "<b>Haemoglobin 10.9 g/dL; all others normal.</b>",
       "k": "key",
       "why": "Myeloma, thyroid, muscle disease and rheumatoid arthritis imitate it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pattern",
     "q": "Over 50, both shoulders and hips, two hours of stiffness, high ESR. What is it?",
     "sec": "glance",
     "teach": "Polymyalgia rheumatica: 50 or older, both shoulders, stiff for more than 45 minutes, raised ESR/CRP. Good power.",
     "options": [
      {
       "t": "Polymyalgia rheumatica",
       "ok": true,
       "why": "It begins within days or weeks, and is very treatable.",
       "ref": "PMR chapter, glance"
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Age does not steal a gardener's arms in three weeks."
      },
      {
       "t": "Worn shoulder joints",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They hurt on one side, later in the day, with a normal ESR."
      },
      {
       "t": "Muscle inflammation",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It gives true weakness and a high CK."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dose",
     "q": "The other tests are normal. What do you prescribe?",
     "sec": "manage",
     "teach": "Prednisolone 12.5–25 mg daily, for example 15 mg. Clear relief within days. Then to 10 mg over 4–8 weeks, then 1 mg less every 4 weeks.",
     "options": [
      {
       "t": "Prednisolone 15 mg every morning",
       "ok": true,
       "why": "The answer comes within days, and is part of the diagnosis.",
       "ref": "PMR chapter, glance and manage"
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That is for giant cell arteritis. Here it only harms."
      },
      {
       "t": "Prednisolone 15 mg for five days, and stop",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The stiffness would return at once."
      },
      {
       "t": "Diclofenac three times a day",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It helps little, and harms stomach and kidneys at 71."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No answer",
     "q": "Another man took 15 mg for a week, with no real benefit. What do you do?",
     "sec": "scenarios",
     "teach": "Rethink, do not raise: cancer, myeloma, rheumatoid arthritis, infection (heart valve), thyroid. PMR responds strikingly.",
     "options": [
      {
       "t": "Doubt the diagnosis, and search again for cancer, myeloma, infection and rheumatoid arthritis",
       "ok": true,
       "why": "True PMR gets better within days.",
       "ref": "PMR chapter, scenarios and Bhutan note"
      },
      {
       "t": "Double the dose again and again",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It hides the true disease."
      },
      {
       "t": "Tell him to be patient for three months",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "A cancer would have three more months."
      },
      {
       "t": "Stop, and call it age",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He still has a disease without a name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Emergency",
     "q": "In month 2 she has a new headache, and her jaw tires when chewing. What now?",
     "sec": "scenarios",
     "teach": "Giant cell arteritis: prednisolone 40–60 mg today (STANDARD), sight signs: 60 mg or IV. Then ultrasound or biopsy. Do not wait.",
     "options": [
      {
       "t": "Raise prednisolone to 40–60 mg today, and refer her urgently",
       "ok": true,
       "why": "Sight lost in this disease does not come back.",
       "ref": "PMR chapter, scenarios; dose STANDARD"
      },
      {
       "t": "Paracetamol, and see in two weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She could be blind by then."
      },
      {
       "t": "A dentist for the jaw",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The pain on chewing comes from starved muscles."
      },
      {
       "t": "Wait for the biopsy before treating",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The biopsy still shows it days later."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safe steroid",
     "multi": true,
     "q": "She will take steroid for a year or more. What protects her? Select all.",
     "sec": "manage",
     "teach": "Bone protection (calcium, vitamin D, alendronate), sugar and pressure checks, steroid card, never stop suddenly, more with illness, slow lowering.",
     "options": [
      {
       "t": "Bone protection from the first day",
       "ok": true,
       "why": "Bone loss is fastest in the first months.",
       "ref": "PMR chapter, manage and drugs"
      },
      {
       "t": "Check sugar and blood pressure",
       "ok": true,
       "why": "Steroid raises both of them silently.",
       "ref": "PMR chapter, manage"
      },
      {
       "t": "A steroid card: never stop suddenly",
       "ok": true,
       "why": "Her own glands fall asleep during treatment.",
       "ref": "PMR chapter, manage; adrenal warning STANDARD"
      },
      {
       "t": "Lower by 5 mg every week to zero",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Below 10 mg, go down by only 1 mg a month."
      },
      {
       "t": "Take it at bedtime with ara",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It spoils sleep, and harms the stomach."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Over 50, stiff shoulders and hips each morning, high ESR: think of PMR.</b></li><li>Blood tests for imitators first, then prednisolone 15 mg.</li><li>No clear relief in a week: rethink.</li><li>At every visit: headache? jaw? sight?</li></ul>"
  });

  add({
   "id": "after-the-hot-bath-64m",
   "chapter": "legionnaires-disease",
   "chapterTitle": "Legionnaires' disease (Legionella pneumonia)",
   "title": "Two guests from the same bath-house",
   "teaser": "A 64-year-old smoker has severe pneumonia, diarrhoea, and does not know where he is. Ceftriaxone has not helped for two days. Another guest of the same hotel is ill.",
   "specialty": "Respiratory / Public health",
   "hue": 185,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Find the Water",
   "diagnosis": "Legionnaires' disease",
   "patient": "Man, 64 years, 72 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.8 °C",
    "SpO2": "87%",
    "RR": "32",
    "Pulse": "88"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His antibiotic cannot reach a germ that lives inside his cells."
   },
   "objectives": [
    {
     "t": "Put the odd clues together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Cover without waiting for a test",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the next guests",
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
   "intro": "<p>A week after a hotel stay with <b>warm baths</b> he has <b>pneumonia, diarrhoea and confusion</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Cough, diarrhoea, travel, baths, showers, air conditioning, animals, others ill, smoking, medicines, TB",
       "a": "<b>Dry cough; watery stools five times a day; hotel with steam bath and warm pool nine days ago; another guest ill; 40 years of smoking; prednisolone for asthma; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "Water mist + smoker + steroid: the classic way in. It appears 2–10 days later (STANDARD).",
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
       "t": "Awareness, lungs, neck, belly, pulse against fever, skin",
       "a": "<b>Confused about place and time; crackles at the left base; neck free; belly soft; pulse only 88 at 39.8 °C; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "The pulse is too slow for this fever. It is a small clue, not a proof.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Dense left lower lobe, starting on the right.</b>",
       "k": "key",
       "why": "It gets worse in spite of treatment.",
       "sec": "invest"
      },
      {
       "t": "Sodium, liver tests, creatinine, CK",
       "tier": 1,
       "tat": 25,
       "a": "<b>Sodium 124; ALT 118; creatinine 1.7 mg/dL; CK 1,900 U/L.</b>",
       "k": "key",
       "why": "Low sodium with liver changes in pneumonia: one more clue.",
       "sec": "invest"
      },
      {
       "t": "Legionella test in urine; sputum PCR or culture",
       "tier": 1,
       "tat": 40,
       "a": "<b>Urine test negative; sputum sent to the reference laboratory.</b>",
       "k": "key",
       "why": "The urine test finds only one type. Negative does not exclude it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clues",
     "q": "Pneumonia with confusion, diarrhoea, low sodium, and no response to ceftriaxone. Which germ?",
     "sec": "glance",
     "teach": "Legionella: smoker, older, weak defence, travel, water mist + diarrhoea, confusion, sodium low, liver tests up. Ceftriaxone cannot work: the germ lives inside cells.",
     "options": [
      {
       "t": "Legionella",
       "ok": true,
       "why": "The clues are many, and the drug failed.",
       "ref": "Legionnaires chapter, glance"
      },
      {
       "t": "Pneumococcus that needs a higher dose",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It usually answers ceftriaxone within two days."
      },
      {
       "t": "Food poisoning",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Food poisoning does not fill a lung."
      },
      {
       "t": "A stroke",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not give 39.8 °C and a dense lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "The urine test is negative. What do you give?",
     "sec": "scenarios",
     "teach": "Levofloxacin 750 mg daily or azithromycin 500 mg daily, IV at first, now. Go on with ceftriaxone until pneumococcus is excluded. Lower levofloxacin dose with weak kidneys (STANDARD).",
     "options": [
      {
       "t": "Levofloxacin 750 mg or azithromycin 500 mg daily, today, in addition",
       "ok": true,
       "why": "Each day of delay costs lives. The test misses many.",
       "ref": "Legionnaires chapter, drugs, scenarios and pearls"
      },
      {
       "t": "Nothing: the test is negative",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It misses other types, and he is dying."
      },
      {
       "t": "Double the ceftriaxone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does not enter the cells."
      },
      {
       "t": "Azithromycin 5 g",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times the dose could disturb his heart rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One caution",
     "q": "His QTc is 505 ms, and potassium 3.1. What does that change?",
     "sec": "drugs",
     "teach": "Both drugs lengthen the QT. Correct potassium and magnesium, stop other QT drugs, repeat the ECG daily. Doxycycline is a possible substitute (STANDARD).",
     "options": [
      {
       "t": "Correct potassium and magnesium, repeat the ECG, and discuss doxycycline instead",
       "ok": true,
       "why": "He needs cover, but not a fatal rhythm.",
       "ref": "Legionnaires chapter, drugs; QT care STANDARD"
      },
      {
       "t": "Nothing: antibiotics do not touch the heart",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Both can set off torsades."
      },
      {
       "t": "Give both drugs together at full dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The danger to the rhythm adds up."
      },
      {
       "t": "Stop all treatment",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The pneumonia would kill him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Care",
     "multi": true,
     "q": "What else does he need in the first day? Select all.",
     "sec": "manage",
     "teach": "Oxygen, high-care bed, careful salt and fluid, kidney and muscle checks, steroid cover as he takes prednisolone (STANDARD).",
     "options": [
      {
       "t": "Oxygen, and a bed where he can be watched closely",
       "ok": true,
       "why": "87% with confusion is severe.",
       "ref": "Legionnaires chapter, manage and complications"
      },
      {
       "t": "Repeat sodium, and correct it slowly",
       "ok": true,
       "why": "It may be adding to his confusion.",
       "ref": "Legionnaires chapter, investigations; rate STANDARD"
      },
      {
       "t": "Extra steroid, because he takes prednisolone every day",
       "ok": true,
       "why": "His own glands cannot answer the stress.",
       "ref": "Legionnaires chapter; STANDARD"
      },
      {
       "t": "Isolate him, as he infects others by coughing",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It practically never spreads from person to person. STANDARD."
      },
      {
       "t": "Loperamide for the diarrhoea",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It adds nothing, and hides other causes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The hotel",
     "q": "The second guest is also confirmed. What do you do?",
     "sec": "scenarios",
     "teach": "Notify today. The bath is closed, water sampled, tanks heated above 60 °C and cleaned (STANDARD), all guests informed.",
     "options": [
      {
       "t": "Report both to public health today, so that the bath is closed and tested",
       "ok": true,
       "why": "Others are bathing in the same mist now.",
       "ref": "Legionnaires chapter, scenarios and Bhutan note"
      },
      {
       "t": "Say nothing, to protect the hotel",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The next guest could die."
      },
      {
       "t": "Post the hotel's name online",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Report it properly. Rumours help nobody."
      },
      {
       "t": "Wait for a third case",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Two from one place are already an outbreak."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pneumonia + diarrhoea + confusion + low sodium: cover Legionella today.</b></li><li>Ceftriaxone does not work against it.</li><li>A negative urine test does not exclude it.</li><li>Report it, and find the water.</li></ul>"
  });
})();
