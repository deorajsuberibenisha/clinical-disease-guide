/* Clinical Quest cases, set 439 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: mind and brain.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "depression-farmer-pesticide-amitriptyline-high-once",
   "chapter": "depression-adult",
   "chapterTitle": "Depression and Suicide Risk",
   "title": "Body pains, and a bottle in the shed",
   "teaser": "A 41-year-old farmer from Chhukha has come four times with body pain and poor sleep. Today his wife says that he has stopped working and has given away his bow. The clinic is about to give him two months of amitriptyline for sleep.",
   "specialty": "Psychiatry",
   "hue": 230,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask the Question",
   "diagnosis": "Severe depression with high suicide risk",
   "patient": "Man, 41",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "74",
    "BP": "122/78",
    "Weight": "−6 kg",
    "Sleep": "wakes at 3 am"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He has a plan and the means at home."
   },
   "objectives": [
    {
     "t": "Uncover the depression and the risk",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep him safe",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat correctly",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or the danger."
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
   "intro": "<p>Repeated body pains, early waking, and a <b>prized possession given away</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mood, interest, guilt, sleep, debts, alcohol; suicide thoughts, plan and means; past highs",
       "a": "<b>Low for 2 months; feels a burden; debt; drinks nightly; 'I plan to drink the pesticide in the shed'; no past spell of high energy.</b>",
       "k": "key",
       "min": 1,
       "why": "Asking directly does not plant the idea; a plan with a means is high risk; no past highs argues against bipolar disorder.",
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
       "t": "Appearance, speech, voices, thyroid, pallor, withdrawal",
       "a": "<b>Slow, tearful, avoids eyes; no voices or false beliefs; no goitre or pallor; no tremor.</b>",
       "k": "key",
       "min": 1,
       "why": "No psychosis or withdrawal today; no signs of hypothyroidism or anaemia.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "TSH, Hb, glucose, liver tests",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal except GGT 96.</b>",
       "k": "key",
       "why": "No test diagnoses depression; these exclude mimics, and GGT fits his drinking.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Risk",
     "q": "How do you judge his suicide risk?",
     "sec": "presentation",
     "teach": "Plan + available means + hopelessness + alcohol + giving things away = high risk. Ask in private, calmly. Asking does not increase suicide.",
     "options": [
      {
       "t": "High: he has a plan, the means and hopelessness",
       "ok": true,
       "why": "He could act on this plan tonight.",
       "ref": "Depression chapter, section C"
      },
      {
       "t": "Low: he came to hospital by himself",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Many people visit a health worker shortly before suicide."
      },
      {
       "t": "Unknown: asking more could give him the idea",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Asking opens the way to help, and does not plant the idea."
      },
      {
       "t": "Low: he only has body pains",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Pain is how his depression first showed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "manage",
     "teach": "High risk: stay with him, emergency referral with an escort, safety plan, remove means (pesticide, rope, medicines), family involved, 112.",
     "options": [
      {
       "t": "Do not leave him alone; urgent psychiatric referral with an escort",
       "ok": true,
       "why": "High risk is an emergency, like chest pain.",
       "ref": "Depression chapter, section C"
      },
      {
       "t": "Ask the family to remove the pesticide, rope and medicines today",
       "ok": true,
       "why": "Taking away the means saves lives.",
       "ref": "Depression chapter, section C"
      },
      {
       "t": "Write a safety plan with him: warning signs, people to call, 112",
       "ok": true,
       "why": "It gives him steps for the worst moments.",
       "ref": "Depression chapter, section C"
      },
      {
       "t": "Make him promise not to do it, and send him home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A promise does not protect him."
      },
      {
       "t": "Tell him to be strong for his children",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "This deepens guilt and closes the conversation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "Which medicine, and how much supply?",
     "sec": "drugs",
     "teach": "Fluoxetine 20 mg each morning after food: safer in overdose. Amitriptyline is toxic in overdose: only small supplies, and only if suicide risk is low.",
     "options": [
      {
       "t": "Fluoxetine 20 mg each morning, small supplies kept by his wife",
       "ok": true,
       "why": "It is first choice and much safer in overdose.",
       "ref": "Depression chapter, sections B and C"
      },
      {
       "t": "Amitriptyline 75 mg at night, 2 months' supply",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "That supply is a lethal means."
      },
      {
       "t": "Diazepam every night",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It worsens low mood, and is risky with alcohol."
      },
      {
       "t": "Fluoxetine 200 mg",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One week",
     "q": "After 10 days he says, 'It does not work.' What do you say?",
     "sec": "manage",
     "teach": "Side effects come before benefit. Improvement starts at 2–4 weeks, full effect at 6–8. Review risk; continue at least 6 months after recovery. Energy may return before mood, so watch risk early.",
     "options": [
      {
       "t": "Benefit starts at 2–4 weeks; continue, re-check suicide risk, start small daily activities, cut alcohol",
       "ok": true,
       "why": "This is the expected timing, and early weeks need close watching.",
       "ref": "Depression chapter, sections A and B"
      },
      {
       "t": "Stop it, as it has failed",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Ten days is too early to judge."
      },
      {
       "t": "Add amitriptyline today",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It interacts with fluoxetine and is dangerous for him."
      },
      {
       "t": "Double the dose every week",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The dose is reviewed at 2–4 weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sister",
     "scene": "<p>His sister, 26, is depressed too. Last year she had <b>two weeks of hardly sleeping, spending wildly and talking non-stop</b>.</p>",
     "q": "What changes?",
     "sec": "ddx",
     "teach": "Past mania or hypomania = bipolar depression. An antidepressant alone can trigger mania. Refer to psychiatry.",
     "options": [
      {
       "t": "Suspect bipolar disorder; no antidepressant alone; refer to psychiatry",
       "ok": true,
       "why": "An antidepressant could push her into mania.",
       "ref": "Depression chapter, differential"
      },
      {
       "t": "Same fluoxetine prescription",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This could trigger mania."
      },
      {
       "t": "She is simply an excitable person",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Two weeks without needing sleep is an episode of illness."
      },
      {
       "t": "Valproate for a woman of 26",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Valproate is avoided in women who could become pregnant."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Ask about suicide directly</b>, and ask about a plan and means.</li><li>High risk: never alone; escort; remove pesticide, rope and tablets.</li><li>Fluoxetine 20 mg. <b>No large supply of amitriptyline.</b> Effect starts at 2–4 weeks.</li><li>Past highs = bipolar: no antidepressant alone.</li></ul>"
  });

  add({
   "id": "panic-29-er-fourth-visit-wpw-svt-hidden",
   "chapter": "anxiety-adult",
   "chapterTitle": "Anxiety and panic — adults",
   "title": "Her fourth panic attack this month",
   "teaser": "A 29-year-old bank clerk in Thimphu comes to the ER for the fourth time with a pounding heart. The staff know her: 'It's panic, give diazepam.' She says that this one is different, 'as if someone flicked a switch', and began while she was washing dishes.",
   "specialty": "Emergency / Psychiatry",
   "hue": 270,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Switch On, Switch Off",
   "diagnosis": "Supraventricular tachycardia mislabelled as panic, with co-existing panic disorder",
   "patient": "Woman, 29 (55 kg)",
   "setting": "Emergency department",
   "vitals": {
    "Pulse": "196 regular",
    "BP": "108/70",
    "SpO2": "99%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A label is about to replace an ECG."
   },
   "objectives": [
    {
     "t": "Do not accept the label",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat what is there",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the real anxiety well",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or the danger."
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
   "intro": "<p>Labelled as panic; today a <b>sudden switch-like start</b> and a regular pulse of <b>196</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, offset, triggers, faint, thyroid symptoms, caffeine, drugs, worry between attacks, mood",
       "a": "<b>Today: instant on, no fear first. Earlier three: slow build in crowds, fear of dying, tingling, over in 15 minutes; avoids buses; 6 coffees a day; no suicidal thoughts.</b>",
       "k": "key",
       "min": 1,
       "why": "Two different patterns mean two conditions; caffeine worsens both.",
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
       "t": "Pulse, thyroid, tremor, heart, anaemia, perfusion",
       "a": "<b>Regular 196; warm hands; no goitre or tremor; no murmur; not pale.</b>",
       "k": "key",
       "min": 1,
       "why": "A rate of 196 at rest is above what anxiety causes at 29; no signs of thyrotoxicosis or shock.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now, during symptoms",
       "tier": 1,
       "tat": 3,
       "a": "<b>Narrow regular tachycardia at 196, no visible P waves.</b>",
       "k": "key",
       "why": "An ECG during symptoms is the only way to prove an arrhythmia.",
       "sec": "invest"
      },
      {
       "t": "TSH, Hb, potassium",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "These are done once to exclude physical drivers.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "What is happening today?",
     "sec": "ddx",
     "teach": "SVT: abrupt onset and offset, very fast regular pulse, ECG during symptoms. Panic: builds over minutes, usually below 160 (STANDARD).",
     "options": [
      {
       "t": "Supraventricular tachycardia",
       "ok": true,
       "why": "Instant start, 196 and regular, narrow on ECG.",
       "ref": "Anxiety chapter, differential"
      },
      {
       "t": "Another panic attack",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The label is old, and the ECG is new."
      },
      {
       "t": "Thyrotoxicosis",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "TSH is normal, and she has no goitre or tremor."
      },
      {
       "t": "Atrial fibrillation",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Atrial fibrillation is irregular."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "BP is 108/70 and she is alert. What first?",
     "sec": "ddx",
     "teach": "Stable SVT (STANDARD): modified Valsalva (15 s strain, then flat with legs raised), then adenosine 6 mg rapid IV push, then 12 mg, with monitoring. Shock if unstable.",
     "options": [
      {
       "t": "Modified Valsalva, then adenosine 6 mg rapid IV if it fails",
       "ok": true,
       "why": "She is stable, and this ends most attacks.",
       "ref": "STANDARD (not in chapter): SVT management"
      },
      {
       "t": "Diazepam 10 mg IV",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It treats the label and leaves the rhythm."
      },
      {
       "t": "Shock at once",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Shock is for unstable patients."
      },
      {
       "t": "Adenosine 60 mg",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the first dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Panic too",
     "multi": true,
     "q": "SVT stops. She still fears crowds and avoids buses. How do you treat her panic? Select all.",
     "sec": "manage",
     "teach": "Explain the body's alarm; slow breathing; cut caffeine; gradually face feared places; CBT where available; fluoxetine 20 mg (some start at 10 mg).",
     "options": [
      {
       "t": "Explain the alarm system, teach slow breathing, cut caffeine",
       "ok": true,
       "why": "Understanding the symptoms lowers the fear of them.",
       "ref": "Anxiety chapter, section 1"
      },
      {
       "t": "Gradually return to buses and crowds, with therapy if available",
       "ok": true,
       "why": "Avoidance keeps the fear alive.",
       "ref": "Anxiety chapter, section 1"
      },
      {
       "t": "Offer fluoxetine 20 mg daily, or 10 mg at first",
       "ok": true,
       "why": "It treats panic disorder and does not cause dependence.",
       "ref": "Anxiety chapter, section 2"
      },
      {
       "t": "Diazepam daily for 3 months",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is not for panic disorder and causes dependence."
      },
      {
       "t": "Repeat an echo and a CT every visit",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Repeated tests increase fear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Safety",
     "q": "She is 29 and starts fluoxetine. When do you review her, and why?",
     "sec": "manage",
     "teach": "Under 30: warn of a small rise in suicidal thinking; see within 1 week, then weekly for the first month. Do not stop suddenly.",
     "options": [
      {
       "t": "Within 1 week, then weekly for a month: suicidal thoughts and early jitteriness",
       "ok": true,
       "why": "Under 30 the early risk is small but real.",
       "ref": "Anxiety chapter, section 3"
      },
      {
       "t": "In 6 months",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "This misses the riskiest weeks."
      },
      {
       "t": "Only if she asks",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "People with worsening thoughts often do not ask."
      },
      {
       "t": "No warning, so she does not worry",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "She needs to know, so she can call early."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Older man",
     "scene": "<p>Next: a <b>63-year-old</b> smoker with diabetes has his <b>first ever 'panic attack'</b>: sweating, breathless and tight in the chest while climbing stairs.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "New anxiety in later life: look for physical illness first. Exertional chest tightness with risk factors: ECG within 10 minutes and troponin.",
     "options": [
      {
       "t": "ECG within 10 minutes and troponin; treat as acute coronary syndrome until excluded",
       "ok": true,
       "why": "First 'panic' at 63 on exertion is heart disease until proven otherwise.",
       "ref": "Anxiety chapter, differential and populations; timing STANDARD"
      },
      {
       "t": "Breathing exercises and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could have a heart attack at home."
      },
      {
       "t": "Diazepam and review",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "This delays the ECG that he needs now."
      },
      {
       "t": "Fluoxetine",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is no treatment for blocked coronary arteries."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Switch-like start + pulse near 200 = ECG now</b>, whatever the old label.</li><li>Panic builds over minutes and passes; SVT snaps on and off.</li><li>Panic: explain, breathe, face it, fluoxetine. No daily diazepam.</li><li>First 'panic' after 60: think heart.</li></ul>"
  });

  add({
   "id": "epilepsy-jme-carbamazepine-worse-planning-baby",
   "chapter": "epilepsy-adult",
   "chapterTitle": "Seizures, Epilepsy & Status Epilepticus — Adults",
   "title": "The more tablets, the more jerks",
   "teaser": "A 22-year-old woman from Trongsa has had three convulsions, all soon after waking. Since starting carbamazepine, her morning arm jerks are worse and she drops her cup. The new plan is valproate. She marries next month and wants children.",
   "specialty": "Neurology",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Flying Cup",
   "diagnosis": "Juvenile myoclonic epilepsy worsened by carbamazepine",
   "patient": "Woman, 22 (52 kg)",
   "setting": "Medical clinic",
   "vitals": {
    "Pulse": "78",
    "BP": "110/70",
    "GCS": "15",
    "Glucose": "94 mg/dL"
   },
   "start": 55,
   "target": 126,
   "decay": {
    "grace": 126,
    "every": 5,
    "drop": 3,
    "why": "The wrong drug causes seizures; the next choice could harm a baby."
   },
   "objectives": [
    {
     "t": "Name the epilepsy type",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the right drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan pregnancy and safety",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or the danger."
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
   "intro": "<p>Morning <b>jerks</b> and convulsions, <b>worse on carbamazepine</b>; plans a pregnancy.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Seizure details, jerks, staring, triggers, sleep, alcohol, family, contraception, pregnancy",
       "a": "<b>Jerks for 5 years after waking; convulsions after late nights; no warning; aunt has epilepsy; takes the combined pill.</b>",
       "k": "key",
       "min": 1,
       "why": "Jerks after waking and with lost sleep are the clue; carbamazepine makes the pill unreliable.",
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
       "t": "Neurology, skin nodules, tongue, fundi",
       "a": "<b>Normal; brief shoulder jerks seen; no nodules; old bite on the side of the tongue.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination fits a generalised genetic epilepsy; no nodules makes cysticercosis less likely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "EEG",
       "tier": 2,
       "tat": 120,
       "a": "<b>4–6 Hz generalised polyspike-and-wave discharges.</b>",
       "k": "key",
       "why": "This pattern supports juvenile myoclonic epilepsy.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test, sodium, liver tests, CBC",
       "tier": 1,
       "tat": 40,
       "a": "<b>Pregnancy test negative; sodium 137; others normal.</b>",
       "k": "key",
       "why": "Pregnancy decides the drug, and carbamazepine can lower sodium.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why worse",
     "q": "Why is she worse on carbamazepine?",
     "sec": "manage",
     "teach": "Carbamazepine and phenytoin worsen myoclonic and absence seizures. They suit focal epilepsy.",
     "options": [
      {
       "t": "She has juvenile myoclonic epilepsy, and carbamazepine makes myoclonus worse",
       "ok": true,
       "why": "Morning jerks, normal examination and the EEG agree.",
       "ref": "Epilepsy chapter, section D"
      },
      {
       "t": "The dose is too low",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "A higher dose would increase the jerks."
      },
      {
       "t": "She is not taking the tablets",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "Jerks increased after she started them."
      },
      {
       "t": "She has focal epilepsy from a brain tapeworm",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "EEG is generalised, and the examination is normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "New drug",
     "q": "Which drug instead? She wants children soon.",
     "sec": "manage",
     "teach": "JME: levetiracetam in women who could become pregnant. Valproate: about 10% malformations and up to 40% developmental problems. Lamotrigine can worsen myoclonus.",
     "options": [
      {
       "t": "Levetiracetam: start 500 mg twice daily, then taper off carbamazepine",
       "ok": true,
       "why": "It controls myoclonus with low pregnancy risk.",
       "ref": "Epilepsy chapter, sections D and populations"
      },
      {
       "t": "Valproate 500 mg twice daily",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It works, but it can badly harm a baby."
      },
      {
       "t": "Phenytoin 300 mg daily",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "Phenytoin also worsens myoclonus."
      },
      {
       "t": "Stop all drugs until after the wedding",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Uncontrolled convulsions can kill."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before pregnancy",
     "multi": true,
     "q": "She plans a baby within the year. What belongs in the plan? Select all.",
     "sec": "populations",
     "teach": "Folic acid 5 mg daily from before conception through the first trimester. Do not stop medicines suddenly. Reliable contraception until ready: carbamazepine weakens the pill.",
     "options": [
      {
       "t": "Folic acid 5 mg daily from now through the first trimester",
       "ok": true,
       "why": "It must be started before conception.",
       "ref": "Epilepsy chapter, populations"
      },
      {
       "t": "Use a copper IUD or depot until seizures are controlled",
       "ok": true,
       "why": "Carbamazepine makes her pill unreliable.",
       "ref": "Epilepsy chapter, populations"
      },
      {
       "t": "Never stop the tablets if she finds she is pregnant; come at once",
       "ok": true,
       "why": "Convulsions harm both mother and baby.",
       "ref": "Epilepsy chapter, pregnancy"
      },
      {
       "t": "Advise her never to have children",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Most women with epilepsy have healthy babies."
      },
      {
       "t": "Folic acid 0.5 mg only from 20 weeks",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is too little and far too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First aid",
     "q": "What do you teach her family to do in a convulsion?",
     "sec": "manage",
     "teach": "Time it, move danger away, cushion the head, nothing in the mouth, recovery position after. Get help if over 5 minutes, repeated, injured or pregnant.",
     "options": [
      {
       "t": "Time it, keep her away from fire and water, nothing in the mouth, turn her on her side after; get help over 5 minutes",
       "ok": true,
       "why": "This is safe and complete.",
       "ref": "Epilepsy chapter, section A"
      },
      {
       "t": "Put a spoon between her teeth",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It breaks teeth and blocks the airway."
      },
      {
       "t": "Hold her arms and legs still",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "Holding causes fractures and does not stop it."
      },
      {
       "t": "Pour water in her mouth to wake her",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "She could choke on the water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Status",
     "scene": "<p>Months later she is brought in, <b>convulsing for 20 minutes</b>. She is 34 weeks pregnant with BP <b>172/112</b>. Diazepam 10 mg has been given twice. Glucose is normal.</p>",
     "q": "What do you give?",
     "sec": "manage",
     "teach": "Pregnant or postpartum with high BP: treat as eclampsia: magnesium sulfate 4 g IV then maintenance, plus BP control and obstetric team. Epilepsy does not exclude eclampsia.",
     "options": [
      {
       "t": "Magnesium sulfate 4 g IV and maintenance, control BP, call obstetrics; second-line levetiracetam if it continues",
       "ok": true,
       "why": "BP 172/112 at 34 weeks means eclampsia until excluded.",
       "ref": "Epilepsy chapter, section B"
      },
      {
       "t": "A third and fourth dose of diazepam",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "More than two doses stops breathing without stopping seizures."
      },
      {
       "t": "Valproate 40 mg/kg",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It is avoided in pregnancy, and misses eclampsia."
      },
      {
       "t": "It is her epilepsy; watch",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "After 20 minutes the brain and baby are at risk."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Jerks after waking + worse on carbamazepine = JME.</b></li><li>A woman who may conceive: levetiracetam, not valproate.</li><li>Folic acid 5 mg before conception. Never stop tablets suddenly.</li><li>Convulsion late in pregnancy with high BP: <b>magnesium</b>, even with known epilepsy.</li></ul>"
  });

  add({
   "id": "headache-ergot-daily-migraine-aura-pill-moh",
   "chapter": "headache-adult",
   "chapterTitle": "Headache and migraine — adults",
   "title": "A tablet every day for her head",
   "teaser": "A 34-year-old teacher from Wangdue has had migraines with zigzag lights since she was 18. For four months her head has ached every day. She takes combined painkillers or ergotamine on 25 days a month, and she wants 'something stronger'. She also takes the combined pill and has asthma.",
   "specialty": "Neurology",
   "hue": 310,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Cure Is the Cause",
   "diagnosis": "Medication overuse headache on migraine with aura",
   "patient": "Woman, 34 (58 kg)",
   "setting": "Medical OPD",
   "vitals": {
    "BP": "126/80",
    "Pulse": "76",
    "Temp": "36.7 °C",
    "BMI": "23"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each extra tablet feeds the headache, and the pill raises her stroke risk."
   },
   "objectives": [
    {
     "t": "Exclude danger",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Break the cycle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent safely",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or the danger."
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
   "intro": "<p><b>Daily headache</b> while taking painkillers on <b>25 days a month</b>; aura; on the pill.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Onset, aura, red flags, tablets per month, contraception, asthma, mood, cold fingers",
       "a": "<b>Zigzags for 20 minutes, both eyes, then one-sided throbbing; no sudden onset, fever or weakness; tablets 25 days a month; fingers cold on ergotamine; mood low, no suicidal thoughts.</b>",
       "k": "key",
       "min": 1,
       "why": "A typical aura without red flags needs no scan; the number of tablet days makes the diagnosis; cold fingers warn of ergotism.",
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
       "t": "Blood pressure, fundi, neurology, neck, temples, pulses",
       "a": "<b>All normal; discs sharp; pulses present.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal discs argue against raised pressure; pulses are intact despite ergotamine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Hb and pregnancy test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 12.6; pregnancy test negative.</b>",
       "k": "key",
       "why": "Pregnancy decides which preventives are safe.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Diagnosis",
     "q": "Why does her head ache every day now?",
     "sec": "complications",
     "teach": "Medication overuse: headache on ≥ 15 days a month with regular use for over 3 months: ergots, triptans, opioids or combinations ≥ 10 days; simple painkillers ≥ 15 days (NICE).",
     "options": [
      {
       "t": "Medication overuse headache on top of migraine",
       "ok": true,
       "why": "Twenty-five tablet days a month for 4 months.",
       "ref": "Headache chapter, complications; day counts STANDARD (NICE)"
      },
      {
       "t": "Brain tumour; urgent MRI",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "There are no red flags, and discs and examination are normal."
      },
      {
       "t": "Her migraine needs an opioid",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Opioids are not used in migraine and worsen overuse."
      },
      {
       "t": "Sinusitis",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "She has no fever, discharge or facial tenderness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop",
     "multi": true,
     "q": "How do you break the cycle? Select all.",
     "sec": "manage",
     "teach": "Stop overused painkillers (abruptly for simple drugs, triptans and ergots) for at least a month; headache worsens for days to 2 weeks first; diary; support. No ergots or opioids for migraine.",
     "options": [
      {
       "t": "Stop the ergotamine and painkillers now, and warn that it gets worse before it gets better",
       "ok": true,
       "why": "Knowing this helps her through the first two weeks.",
       "ref": "Headache chapter; withdrawal details STANDARD (NICE)"
      },
      {
       "t": "Keep a headache and tablet diary, and review in 2–4 weeks",
       "ok": true,
       "why": "It shows recovery and prevents relapse.",
       "ref": "Headache chapter, management; interval STANDARD"
      },
      {
       "t": "Switch to codeine for a month",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Codeine causes medication overuse headache itself."
      },
      {
       "t": "Take ergotamine only every second day",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "That still exceeds the limit and risks ergotism."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pill",
     "q": "She takes the combined pill and has migraine with aura. Your advice?",
     "sec": "populations",
     "teach": "Migraine with aura: do not offer combined hormonal contraception (stroke risk). Use a progestogen-only method or a copper IUD.",
     "options": [
      {
       "t": "Change to a progestogen-only method or a copper IUD",
       "ok": true,
       "why": "Aura plus oestrogen raises the risk of stroke.",
       "ref": "Headache chapter, populations"
      },
      {
       "t": "Continue the pill; it is unrelated",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "The aura makes it unsafe."
      },
      {
       "t": "Take the pill without breaks",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "The oestrogen risk remains."
      },
      {
       "t": "Stop it and use nothing",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "She could have an unplanned pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevention",
     "q": "Which preventive suits her? She has asthma.",
     "sec": "manage",
     "teach": "Propranolol is avoided in asthma. Topiramate needs highly effective contraception. Amitriptyline at night suits her (10–75 mg; chapter marks the dose as not verified); check mood and supply small amounts.",
     "options": [
      {
       "t": "Amitriptyline 10 mg at night, increased slowly, in small supplies",
       "ok": true,
       "why": "It is safe in asthma, and she has no suicidal thoughts.",
       "ref": "Headache chapter, prevention; dose range not verified in chapter"
      },
      {
       "t": "Propranolol 80 mg daily",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It can trigger severe bronchospasm."
      },
      {
       "t": "Topiramate with condoms only",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It harms the fetus and needs highly effective contraception."
      },
      {
       "t": "Gabapentin",
       "ok": false,
       "harm": 20,
       "pit": "drug",
       "why": "NICE says that it should not be offered."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next headache",
     "scene": "<p>Next: a 45-year-old man had a headache that reached <b>10/10 within one minute</b> while lifting a log. His neck is stiff. He has felt better since a painkiller.</p>",
     "q": "What do you do?",
     "sec": "ddx",
     "teach": "Thunderclap headache: urgent CT; the most sensitive time is within 6 hours. If CT is negative and later: lumbar puncture after 12 hours (STANDARD). Relief with painkillers does not exclude a bleed.",
     "options": [
      {
       "t": "Urgent CT head for subarachnoid haemorrhage, with lumbar puncture if CT is negative",
       "ok": true,
       "why": "Peak within a minute, exertion and a stiff neck.",
       "ref": "Headache chapter, red flags; LP timing STANDARD"
      },
      {
       "t": "Send him home, as the painkiller worked",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Relief does not exclude a bleed, and a second one often kills."
      },
      {
       "t": "Sumatriptan",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "It narrows arteries in a possible brain haemorrhage."
      },
      {
       "t": "CT next month",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "Rebleeding is likeliest in the first days."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tablets on 10–15 days a month cause headache.</b> Stop them; it worsens, then clears.</li><li>No ergots or opioids for migraine.</li><li><b>Aura = no combined pill.</b> Asthma = no propranolol.</li><li>Peak within minutes: CT today, even if a painkiller helped.</li></ul>"
  });

  add({
   "id": "bells-forehead-spared-vs-ear-vesicles",
   "chapter": "bells-palsy-adult",
   "chapterTitle": "Bell's palsy",
   "title": "A crooked smile, but which kind?",
   "teaser": "A 47-year-old shopkeeper in Paro woke with the right side of his face drooping. The team is split: 'stroke' or 'Bell's palsy'. He has terrible pain in his right ear. A traditional healer suggests that he keeps his eye open to 'exercise' it.",
   "specialty": "Neurology / ENT",
   "hue": 65,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Forehead, Look in the Ear",
   "diagnosis": "Ramsay Hunt syndrome (zoster of the facial nerve)",
   "patient": "Man, 47 (72 kg)",
   "setting": "District hospital, Paro",
   "vitals": {
    "BP": "138/86",
    "Pulse": "82",
    "Glucose": "118 mg/dL",
    "Temp": "37.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The right drug works best within 72 hours, and his cornea is drying."
   },
   "objectives": [
    {
     "t": "Separate the three causes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat nerve and eye",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Follow up properly",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or the danger."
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
   "intro": "<p>One-sided facial droop with <b>severe ear pain</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of onset, ear pain, rash, hearing, vertigo, limbs, speech, diabetes, tick or rash",
       "a": "<b>Began yesterday; ear pain for 3 days first; ringing and dizziness; no limb weakness or speech problem; chickenpox as a child.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain before weakness with hearing or balance symptoms suggests zoster, not simple Bell's palsy.",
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
       "t": "Forehead, eye closure, ear canal and palate, cornea, other nerves, limbs",
       "a": "<b>Right forehead smooth; eye closes incompletely; small blisters in the ear canal and on the palate; cornea clear; limbs normal.</b>",
       "k": "key",
       "min": 1,
       "why": "A smooth forehead means that the nerve is affected, not the brain; blisters make it Ramsay Hunt.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose; no routine scan",
       "tier": 1,
       "tat": 2,
       "a": "<b>118 mg/dL.</b>",
       "k": "key",
       "why": "Glucose is checked before steroids; a typical nerve palsy needs no scan.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stroke?",
     "q": "Is this a stroke?",
     "sec": "ddx",
     "teach": "Forehead involved = lower motor neuron (nerve). Forehead spared = upper motor neuron (stroke).",
     "options": [
      {
       "t": "No: the forehead is weak too, and the limbs and speech are normal",
       "ok": true,
       "why": "The forehead has nerve supply from both sides of the brain.",
       "ref": "Bell's palsy chapter, presentation"
      },
      {
       "t": "Yes: give aspirin and scan now",
       "ok": false,
       "harm": 25,
       "pit": "miss",
       "why": "The pattern is that of the facial nerve."
      },
      {
       "t": "Yes: thrombolyse",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He would risk a brain bleed for no benefit."
      },
      {
       "t": "Cannot tell without MRI",
       "ok": false,
       "harm": 20,
       "pit": "miss",
       "why": "The forehead answers this at the bedside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bell's?",
     "q": "Then is it ordinary Bell's palsy?",
     "sec": "ddx",
     "teach": "Vesicles in the ear or mouth = Ramsay Hunt (zoster). Severe ear pain, hearing loss and vertigo support it. Otoscopy in every patient.",
     "options": [
      {
       "t": "No: blisters in the ear and palate make it Ramsay Hunt syndrome",
       "ok": true,
       "why": "Zoster needs an antiviral at zoster dose.",
       "ref": "Bell's palsy chapter, differential"
      },
      {
       "t": "Yes: steroid only",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This would leave the virus untreated."
      },
      {
       "t": "Yes: no treatment, as it recovers",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Ramsay Hunt recovers worse without treatment."
      },
      {
       "t": "Otitis externa; ear drops",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Ear drops do not explain a facial palsy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Which treatment?",
     "sec": "manage",
     "teach": "Ramsay Hunt: aciclovir 800 mg five times daily for 7–10 days plus prednisolone, and ENT referral. Bell's palsy: prednisolone 50 mg daily × 10 days within 72 h; never antiviral alone.",
     "options": [
      {
       "t": "Aciclovir 800 mg five times daily for 7–10 days with prednisolone, and ENT referral",
       "ok": true,
       "why": "This is the zoster dose with a steroid.",
       "ref": "Bell's palsy chapter, section 2"
      },
      {
       "t": "Aciclovir 400 mg five times daily alone",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is half the zoster dose, and has no steroid."
      },
      {
       "t": "Ceftriaxone",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "This is a virus, not a bacterium."
      },
      {
       "t": "Aciclovir 8 g five times daily",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "This is ten times the dose and can damage the kidneys."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Eye",
     "multi": true,
     "q": "What does his eye need? Select all.",
     "sec": "manage",
     "teach": "Drops often by day, ointment at night, close and tape the lid for sleep, glasses outdoors. Pain, redness or blurred vision: same-day eye review.",
     "options": [
      {
       "t": "Lubricant drops through the day and ointment at night",
       "ok": true,
       "why": "An open eye dries and ulcerates.",
       "ref": "Bell's palsy chapter, section 3"
      },
      {
       "t": "Close the lid and tape it for sleep, and glasses outdoors",
       "ok": true,
       "why": "Night is when the cornea is most exposed.",
       "ref": "Bell's palsy chapter, section 3"
      },
      {
       "t": "Come the same day for pain, redness or blurred vision",
       "ok": true,
       "why": "These mean corneal damage.",
       "ref": "Bell's palsy chapter, section 3"
      },
      {
       "t": "Keep the eye open to exercise it",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "This is what causes an ulcer."
      },
      {
       "t": "Steroid eye drops as a precaution",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "They can worsen a herpes infection of the cornea."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four months on",
     "scene": "<p>Another patient had 'Bell's palsy' that came on <b>slowly over 6 weeks</b> and has shown <b>no recovery at 4 months</b>.</p>",
     "q": "What now?",
     "sec": "ddx",
     "teach": "Gradual onset, or no recovery at all by 3–4 months: suspect a tumour. MRI with contrast and ENT or neurology.",
     "options": [
      {
       "t": "MRI with contrast and specialist referral for a tumour of the nerve or parotid",
       "ok": true,
       "why": "Bell's palsy comes on within 72 hours and begins to recover.",
       "ref": "Bell's palsy chapter, differential and tests"
      },
      {
       "t": "Another steroid course",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It would hide a growing tumour for longer."
      },
      {
       "t": "Reassure: some take a year",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "No recovery at all by 4 months is a red flag."
      },
      {
       "t": "Electrical stimulation and wait",
       "ok": false,
       "harm": 40,
       "pit": "delay",
       "why": "This delays the scan that he needs."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Forehead weak = nerve. Forehead spared = stroke.</b></li><li><b>Look in the ear</b> and mouth: blisters = Ramsay Hunt → aciclovir 800 mg × 5 + steroid.</li><li>Bell's: prednisolone 50 mg × 10 days within 72 h. Always protect the eye.</li><li>Slow onset or no recovery at 3–4 months: MRI.</li></ul>"
  });
})();
