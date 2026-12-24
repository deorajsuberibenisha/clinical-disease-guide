/* Clinical Quest cases, set 472 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: old infections, new rules.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "third-month-still-coughing-35m",
   "chapter": "drug-resistant-tb",
   "chapterTitle": "Drug-resistant tuberculosis (MDR/RR-TB)",
   "title": "The tablets are not working",
   "teaser": "A 35-year-old driver has swallowed his TB tablets every day for three months. A health worker has watched every dose. He still coughs, and is thinner than before.",
   "specialty": "Infectious disease",
   "hue": 15,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Never Add Just One",
   "diagnosis": "Rifampicin-resistant tuberculosis",
   "patient": "Man, 35 years, 49 kg",
   "setting": "Regional hospital TB clinic",
   "vitals": {
    "Temp": "38.1 °C",
    "Pulse": "98",
    "SpO2": "95%",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each extra week spreads a strain that the usual drugs cannot kill."
   },
   "objectives": [
    {
     "t": "Suspect resistance early",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose the whole regimen, never one drug",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch the heart, blood and nerves",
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
   "intro": "<p>After <b>three months of watched treatment</b> he still coughs, sweats, and has <b>lost another 2 kg</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Doses missed, past TB, contacts, vomiting, other illnesses, HIV, alcohol, heart, family fainting, who lives with him",
       "a": "<b>No dose missed; no earlier TB; a cousin was treated abroad for 'the strong TB'; no vomiting; HIV negative; no alcohol; no fainting; wife and two children at home.</b>",
       "k": "key",
       "min": 1,
       "why": "The cousin is the clue: resistance is mostly caught, not made by the patient.",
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
       "t": "Chest, nodes, weight, feet (feeling), vision and colours, liver",
       "a": "<b>Crackles at the right top; 49 kg; feeling and reflexes normal; reads and sees colours well; liver normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Record nerves and vision now. Some of the new drugs can harm both.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Xpert on sputum, then resistance tests for fluoroquinolones, and culture",
       "tier": 1,
       "tat": 45,
       "a": "<b>TB found; rifampicin resistance found; fluoroquinolone still works; culture pending.</b>",
       "k": "key",
       "why": "Rifampicin resistance alone is enough to change everything.",
       "sec": "invest"
      },
      {
       "t": "ECG, blood count, potassium, liver tests",
       "tier": 1,
       "tat": 20,
       "a": "<b>QTc 418 ms; haemoglobin 12.4 g/dL; platelets 260,000; potassium 4.1; liver normal.</b>",
       "k": "key",
       "why": "Two of the new drugs lengthen the QT. One can stop the bone marrow.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>A cavity at the top of the right lung.</b>",
       "k": "key",
       "why": "A cavity holds many germs, so he is very infectious.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why",
     "q": "Every dose was watched, and he is worse. What is the most likely reason?",
     "sec": "glance",
     "teach": "No improvement on well-taken tablets = test for resistance at once. Others to think of: missed doses, poor absorption, another germ (NTM), immune flare.",
     "options": [
      {
       "t": "The germ is resistant to the main drugs",
       "ok": true,
       "why": "Xpert proves it, and the cousin explains it.",
       "ref": "Drug-resistant TB chapter, presentation and glance"
      },
      {
       "t": "He hides the tablets",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A health worker watches each dose. Do not blame him."
      },
      {
       "t": "He needs more time: continue for six months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He would get worse and infect his children."
      },
      {
       "t": "It is only a cold",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three months, a cavity and weight loss are not a cold."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The trap",
     "q": "A colleague says, 'Just add levofloxacin to his present tablets.' What do you answer?",
     "sec": "pearls",
     "teach": "Never add one drug to a failing regimen: the germ soon resists that one too. Change the whole regimen, with the TB programme.",
     "options": [
      {
       "t": "No: one new drug alone would soon be lost as well",
       "ok": true,
       "why": "He needs a complete new combination.",
       "ref": "Drug-resistant TB chapter, pearls"
      },
      {
       "t": "Yes, it is the quickest way",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Within weeks he could lose this drug too."
      },
      {
       "t": "Yes, and stop everything else",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A single drug breeds resistance even faster."
      },
      {
       "t": "Double his present tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A resistant germ ignores a double dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Regimen",
     "q": "The fluoroquinolone still works, and he is not pregnant or a child. Which regimen is preferred?",
     "sec": "glance",
     "teach": "BPaLM for 6 months: bedaquiline + pretomanid + linezolid + moxifloxacin, all by mouth. 89% success in the trial. Quinolone-resistant: BPaL.",
     "options": [
      {
       "t": "BPaLM for six months, through the National TB Programme",
       "ok": true,
       "why": "All tablets, shorter, and successful in about nine of ten.",
       "ref": "Drug-resistant TB chapter, glance"
      },
      {
       "t": "Eighteen months of daily injections",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Injections can cause deafness, and are no longer the first choice."
      },
      {
       "t": "The same four drugs again, for eight months",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Rifampicin no longer kills his germ."
      },
      {
       "t": "Isoniazid alone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "One drug cannot cure active TB."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Side effects",
     "multi": true,
     "q": "What must be checked again and again during these six months? Select all.",
     "sec": "glance",
     "teach": "ECG for QTc (bedaquiline, moxifloxacin), blood count and nerves and vision (linezolid), liver, weight, sputum culture.",
     "options": [
      {
       "t": "The QTc on the ECG",
       "ok": true,
       "why": "Above 500 ms: hold those drugs, and correct potassium and magnesium.",
       "ref": "Drug-resistant TB chapter, scenarios"
      },
      {
       "t": "The blood count",
       "ok": true,
       "why": "Linezolid can stop the bone marrow.",
       "ref": "Drug-resistant TB chapter, glance and complications"
      },
      {
       "t": "Feeling in the feet, and vision",
       "ok": true,
       "why": "Tingling is the first sign of nerve damage by linezolid.",
       "ref": "Drug-resistant TB chapter, scenarios; vision STANDARD"
      },
      {
       "t": "Nothing, if he feels well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The first sign could be a fatal rhythm."
      },
      {
       "t": "Only the colour of his urine",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It tells you nothing about the heart, blood or nerves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Numb feet",
     "q": "In month 3 his toes tingle and burn. What do you do?",
     "sec": "scenarios",
     "teach": "Linezolid neuropathy: reduce or stop linezolid with the expert team, keep the other drugs. Waiting can make it permanent.",
     "options": [
      {
       "t": "Tell the expert team today, and reduce or stop linezolid",
       "ok": true,
       "why": "Early action often lets the nerves recover.",
       "ref": "Drug-resistant TB chapter, scenarios"
      },
      {
       "t": "Stop all the TB drugs",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The germ would grow back, stronger."
      },
      {
       "t": "Ignore it until month 6",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The pain may then stay for life."
      },
      {
       "t": "Give tight shoes and vitamins only",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The cause would continue."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No improvement on watched tablets: Xpert again, today.</b></li><li>Never add a single drug to a failing regimen.</li><li>BPaLM: six months, all by mouth.</li><li>ECG, blood count, nerves, liver. And test the family.</li></ul>"
  });

  add({
   "id": "foot-slaps-the-ground-46m",
   "chapter": "leprosy-reactions",
   "chapterTitle": "Leprosy reactions and neuritis",
   "title": "His foot slaps the ground",
   "teaser": "A 46-year-old man began tablets for pale, numb skin patches four months ago. Yesterday they turned red and swollen. This morning his left foot slaps the ground.",
   "specialty": "Dermatology / Neurology",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Save the Nerve",
   "diagnosis": "Type 1 leprosy reaction with nerve inflammation",
   "patient": "Man, 46 years, 60 kg",
   "setting": "District hospital skin clinic",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "80",
    "BP": "126/80",
    "Glucose": "102 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A nerve swells inside its sleeve, and may die within days."
   },
   "objectives": [
    {
     "t": "Recognise the reaction",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Save the nerve",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not stop the cure",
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
   "intro": "<p>His old skin patches are suddenly <b>red and swollen</b>, and his <b>left foot has dropped</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start of patches, tablets, pain in elbows or knees, weakness, eyes, fever, painful lumps, testicles, contacts",
       "a": "<b>Three patches; treatment for four months, never missed; pain behind the left knee for a week; no fever, lumps or red eye.</b>",
       "k": "key",
       "min": 1,
       "why": "The nerve that lifts the foot runs round the outside of the knee, exactly where it hurts.",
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
       "t": "Patches, nerves by touch, feeling with a thread, muscle power, eyes, feet",
       "a": "<b>Patches red and raised; the nerve below the left knee thick and very tender; cannot lift the left foot; feeling lost on the top of the foot; eyes close fully; a small burn on the heel.</b>",
       "k": "key",
       "min": 1,
       "why": "He did not know about the burn. Numb skin does not complain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose and blood pressure, before steroid",
       "tier": 1,
       "tat": 3,
       "a": "<b>102 mg/dL; 126/80.</b>",
       "k": "key",
       "why": "Steroids raise both, so know them first.",
       "sec": "invest"
      },
      {
       "t": "Stool for worms, chest X-ray, sputum if he coughs",
       "tier": 2,
       "tat": 45,
       "a": "<b>Roundworm eggs; X-ray clear.</b>",
       "k": "key",
       "why": "Treat worms and exclude TB before weeks of steroid. STANDARD.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Old patches turned red, and a foot dropped on treatment. What has happened?",
     "sec": "glance",
     "teach": "Type 1: old patches swell + nerve pain. Type 2 (ENL): new painful lumps + fever, often red eye or painful testicles. Neither means that the tablets failed.",
     "options": [
      {
       "t": "A type 1 reaction: his defence is attacking the germs inside the nerve",
       "ok": true,
       "why": "The patches and the nerve swelled together.",
       "ref": "Leprosy reactions chapter, glance"
      },
      {
       "t": "The treatment has failed",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Reactions are common on good treatment."
      },
      {
       "t": "An allergy to the tablets",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Allergy does not thicken one nerve."
      },
      {
       "t": "A stroke",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A stroke does not make patches red, nor a nerve tender."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Which treatment today, at 60 kg?",
     "sec": "glance",
     "teach": "Prednisolone about 0.5–1 mg/kg: for 60 kg = 30–60 mg daily, then slowly down over many weeks (about 20 weeks, STANDARD). Short courses rebound.",
     "options": [
      {
       "t": "Prednisolone 30–60 mg daily, lowered slowly over many weeks",
       "ok": true,
       "why": "It takes the pressure off the nerve before it dies.",
       "ref": "Leprosy reactions chapter, glance and pearls"
      },
      {
       "t": "Prednisolone 60 mg for five days only",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The nerve would swell again."
      },
      {
       "t": "Paracetamol, and review in a month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the foot may be lost for ever."
      },
      {
       "t": "Ciprofloxacin for skin infection",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "This is inflammation, not a new infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cure",
     "q": "He asks, 'Should I stop the leprosy tablets now?' What do you say?",
     "sec": "pearls",
     "teach": "Continue the multidrug treatment throughout. It cures the infection. The steroid protects the nerve. He needs both.",
     "options": [
      {
       "t": "No, take both: one kills the germ, and the other saves the nerve",
       "ok": true,
       "why": "Stopping would let the germ grow back.",
       "ref": "Leprosy reactions chapter, pearls"
      },
      {
       "t": "Yes, until the redness has gone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The infection could return."
      },
      {
       "t": "Yes, for ever",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He is not yet cured, and it would return."
      },
      {
       "t": "Take double",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It adds side effects, and does not calm the reaction."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Protect",
     "multi": true,
     "q": "What else protects him from disability? Select all.",
     "sec": "manage",
     "teach": "Splint and rest the foot, exercises later, look at the feet daily, soft shoes, test strength and feeling at every visit, eyes too.",
     "options": [
      {
       "t": "Splint the foot, and rest the nerve",
       "ok": true,
       "why": "It prevents falls and a stiff foot.",
       "ref": "Leprosy reactions chapter, glance and manage"
      },
      {
       "t": "Teach him to look at his feet every evening",
       "ok": true,
       "why": "His eyes must do the work of the lost feeling.",
       "ref": "Leprosy reactions chapter, glance"
      },
      {
       "t": "Test strength and feeling at every visit",
       "ok": true,
       "why": "Nerves can fail without any pain.",
       "ref": "Leprosy reactions chapter, pearls"
      },
      {
       "t": "Send him to live apart from his family",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "On treatment he does not spread it. This is cruel and wrong."
      },
      {
       "t": "Warm his numb feet at the fire",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That is how he got the burn."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A woman on the same treatment has fever, tender new lumps and one red, painful eye. What is most urgent?",
     "sec": "scenarios",
     "teach": "Type 2 (ENL) with iritis: eye specialist the same day. Prednisolone; clofazimine if it keeps returning. Thalidomide never in women who could be pregnant.",
     "options": [
      {
       "t": "Eye care today: the eye itself is inflamed",
       "ok": true,
       "why": "Iritis can blind within days.",
       "ref": "Leprosy reactions chapter, scenarios"
      },
      {
       "t": "Eye drops from the shop",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The wrong drops can cost her the eye."
      },
      {
       "t": "Thalidomide at once",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can destroy an unborn child, and needs strict control."
      },
      {
       "t": "Wait for her next monthly visit",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Her sight cannot wait a month."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red old patches with nerve pain or weakness: steroid today.</b></li><li>Slowly down over many weeks, never a few days.</li><li>Never stop the leprosy tablets.</li><li>Red eye with painful lumps: eye doctor the same day.</li></ul>"
  });

  add({
   "id": "swollen-belly-not-pregnant-24f",
   "chapter": "abdominal-tuberculosis",
   "chapterTitle": "Abdominal tuberculosis",
   "title": "Everyone asks if she is pregnant",
   "teaser": "A 24-year-old weaver's belly has been growing for two months, while her arms have become thin. The pregnancy test is negative. A clinic wrote 'ovarian cancer?'",
   "specialty": "Infectious disease / Medicine",
   "hue": 45,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Not Every Marker Is Cancer",
   "diagnosis": "Tuberculosis of the belly lining",
   "patient": "Woman, 24 years, 42 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "96",
    "BP": "102/66",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "The wrong label could cost her womb, ovaries and months of life."
   },
   "objectives": [
    {
     "t": "Read the belly fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the likely cause, but prove it",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise when bowel is in danger",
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
   "intro": "<p>Two months of a <b>growing belly</b>, evening fever and <b>weight loss</b>. A tumour marker is high, and she is terrified.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, sweats, periods, bowels, vomiting, cough, contact, alcohol, liver disease, HIV, family cancer",
       "a": "<b>Evening fever; night sweats; periods stopped three months ago; cramps after meals; grandmother coughs for months; no alcohol or jaundice; no family cancer.</b>",
       "k": "key",
       "min": 1,
       "why": "A coughing grandmother at home is a strong clue.",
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
       "t": "Belly, liver signs, legs, nodes, chest, pelvis",
       "a": "<b>Tight belly with moving fluid, doughy to touch; no liver signs; legs normal; small node in the neck; no pelvic lump.</b>",
       "k": "key",
       "min": 1,
       "why": "Fluid in the belly without signs of liver disease needs a needle, not a guess.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Belly fluid: cells, protein, albumin gap, ADA, Xpert, culture, cancer cells",
       "tier": 1,
       "tat": 45,
       "a": "<b>Lymphocytes 85%; albumin gap (SAAG) 0.6 g/dL; ADA 62; Xpert negative; no cancer cells.</b>",
       "k": "key",
       "why": "A gap under 1.1 means that the fluid does not come from liver pressure.",
       "sec": "invest"
      },
      {
       "t": "CT of the belly",
       "tier": 2,
       "tat": 40,
       "a": "<b>Fluid, thick inner lining, soft nodes with dead centres; ovaries normal.</b>",
       "k": "key",
       "why": "Nodes with dead centres favour TB.",
       "sec": "invest"
      },
      {
       "t": "Tumour marker CA-125",
       "tier": 2,
       "tat": 60,
       "a": "<b>410 (normal below 35).</b>",
       "k": "key",
       "why": "It rises whenever the belly lining is irritated. It does not prove cancer.",
       "sec": "invest"
      },
      {
       "t": "HIV test and chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>HIV negative; old scar at the left top.</b>",
       "k": "key",
       "why": "Test HIV in every case of TB.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name it",
     "q": "Fluid with lymphocytes, ADA 62, low albumin gap, normal ovaries. What is likely?",
     "sec": "scenarios",
     "teach": "Young + fever + lymphocytes + ADA above 36–40 + SAAG below 1.1 = TB until proved otherwise. In cirrhosis ADA is less reliable.",
     "options": [
      {
       "t": "TB of the belly lining",
       "ok": true,
       "why": "Every piece fits, and it is curable.",
       "ref": "Abdominal TB chapter, glance and scenarios"
      },
      {
       "t": "Ovarian cancer: the marker proves it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "TB raises the same marker, and her ovaries are normal."
      },
      {
       "t": "Cirrhosis",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The albumin gap would be 1.1 or more."
      },
      {
       "t": "Pregnancy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The test is negative, and CT shows fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next step",
     "q": "Xpert is negative. The team argues between treatment and an operation. What is best?",
     "sec": "manage",
     "teach": "Fluid grows TB in only 25–36%. Send samples first, then treat. If doubt remains: small-camera look (laparoscopy) with biopsy, not removal of organs.",
     "options": [
      {
       "t": "Take all the samples, start TB treatment, and use a camera with biopsy if doubt remains",
       "ok": true,
       "why": "A biopsy is the best proof, through a tiny cut.",
       "ref": "Abdominal TB chapter, glance, manage and scenarios"
      },
      {
       "t": "Remove the womb and ovaries",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would destroy her fertility for a disease that tablets cure."
      },
      {
       "t": "Steroids for possible Crohn's disease",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "TB would spread through her body."
      },
      {
       "t": "Wait eight weeks for the culture",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It is often negative, and she grows weaker."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets",
     "q": "How long does she need treatment, at 42 kg?",
     "sec": "manage",
     "teach": "2 months of four drugs + 4 months of two = 6 months, by weight band, with pyridoxine. Review at 2–3 months: no better = rethink (Crohn's, resistance).",
     "options": [
      {
       "t": "Six months, by weight band, with a proper review after 2–3 months",
       "ok": true,
       "why": "Fluid and weight should improve by then.",
       "ref": "Abdominal TB chapter, manage"
      },
      {
       "t": "Two weeks",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "TB returns after short treatment, and may resist the drugs."
      },
      {
       "t": "Until the belly is flat",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The germs are still there when the fluid has gone."
      },
      {
       "t": "For life",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It is curable in six months, not lifelong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden pain",
     "q": "In week 3 she has cramps, green vomit, no stool or wind, and a tight belly. What now?",
     "sec": "complications",
     "teach": "Bowel blockage. X-ray or CT, stomach tube, fluid, surgeon. Many narrowings open with tablets. Surgery for perforation, dead bowel or no improvement.",
     "options": [
      {
       "t": "Admit: nothing by mouth, stomach tube, fluid, scan, and call the surgeon",
       "ok": true,
       "why": "A narrowed piece of bowel has closed.",
       "ref": "Abdominal TB chapter, complications and manage"
      },
      {
       "t": "Stop the TB tablets for good",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They are the cure. Pause only while she cannot swallow."
      },
      {
       "t": "A strong laxative",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It pushes against a blocked bowel, and may burst it."
      },
      {
       "t": "Tell her that it is gas",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Green vomit and no wind are an emergency."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home",
     "multi": true,
     "q": "What must be done for her family and future? Select all.",
     "sec": "glance",
     "teach": "Test the coughing grandmother first. Notify the TB programme. Explain about fertility and return of periods with weight. Liver warning signs.",
     "options": [
      {
       "t": "Test the grandmother's sputum this week",
       "ok": true,
       "why": "She may be the source, and infect others.",
       "ref": "Abdominal TB chapter; contact tracing STANDARD"
      },
      {
       "t": "Tell her clearly: this is not cancer, and it is curable",
       "ok": true,
       "why": "Fear has already cost her weeks of sleep.",
       "ref": "Abdominal TB chapter, scenarios"
      },
      {
       "t": "Come back at once with yellow eyes, vomiting or no stool",
       "ok": true,
       "why": "Liver injury and blocked bowel are the two dangers.",
       "ref": "Abdominal TB chapter, complications"
      },
      {
       "t": "Remove her from the household",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "TB of the belly alone does not spread by living together."
      },
      {
       "t": "Repeat the tumour marker every week",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It only feeds fear and does not guide treatment."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Belly fluid with fever and weight loss: tap it before you name it.</b></li><li>SAAG below 1.1 + lymphocytes + high ADA = think TB.</li><li>CA-125 rises in TB too.</li><li>No steroid before TB is excluded.</li></ul>"
  });

  add({
   "id": "red-stool-then-no-urine-3m",
   "chapter": "shigellosis",
   "chapterTitle": "Shigellosis (bacillary dysentery)",
   "title": "The nappy has been dry since morning",
   "teaser": "A three-year-old boy had fever and bloody stools for five days. The stools are better. His mother is worried that he is pale and has not wet a nappy today.",
   "specialty": "Paediatrics",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch the Urine",
   "diagnosis": "Shigella dysentery with haemolytic uraemic syndrome",
   "patient": "Boy, 3 years, 13 kg",
   "setting": "District hospital in the monsoon",
   "vitals": {
    "Pulse": "138",
    "BP": "116/78",
    "Temp": "37.6 °C",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His kidneys are closing down, just when everyone thinks he is better."
   },
   "objectives": [
    {
     "t": "Treat dysentery well",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the danger after the diarrhoea",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Give the right amount of fluid",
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
   "intro": "<p>After <b>five days of bloody diarrhoea</b> he is <b>pale and sleepy</b>, with a <b>dry nappy since morning</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stools, blood, fever, fits, vomiting, drink, urine, medicines, others ill, water, raw meat",
       "a": "<b>Up to 12 small stools a day with blood and slime; one fit on day 2; drinks well now; last urine 14 hours ago; a shop syrup 'to stop the stools' for two days; his sister has it too.</b>",
       "k": "key",
       "min": 1,
       "why": "Syrups that stop the bowel trap the germs and poison inside.",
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
       "t": "Wetness, colour, swelling, belly, skin spots, awareness, blood pressure",
       "a": "<b>Mouth moist, skin springs back; very pale; slightly puffy eyes; tiny red spots on the legs; belly soft; sleepy but rousable.</b>",
       "k": "key",
       "min": 1,
       "why": "He is not dry. So a dry nappy means kidney trouble, not thirst.",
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
       "tat": 20,
       "a": "<b>Haemoglobin 7.1 g/dL; platelets 38,000; broken red cells on the film.</b>",
       "k": "key",
       "why": "Low platelets with broken red cells and no urine: this is HUS.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium, sodium",
       "tier": 1,
       "tat": 25,
       "a": "<b>Creatinine 2.9 mg/dL; potassium 6.0; sodium 130.</b>",
       "k": "key",
       "why": "A three-year-old should be about 0.3. The kidneys are failing.",
       "sec": "invest"
      },
      {
       "t": "Stool culture",
       "tier": 2,
       "tat": 60,
       "a": "<b>Shigella, sensitive to azithromycin and ceftriaxone; resistant to ciprofloxacin.</b>",
       "k": "key",
       "why": "Culture tells you the antibiotic, and warns the village.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Earlier",
     "q": "On day 1 of bloody stools with fever, what was the right treatment?",
     "sec": "glance",
     "teach": "ORS, zinc for 10–14 days (STANDARD), feeding, and an antibiotic by local resistance: azithromycin or ciprofloxacin; ceftriaxone if severe. No drugs that stop the bowel.",
     "options": [
      {
       "t": "ORS, zinc, food, and an antibiotic that works locally",
       "ok": true,
       "why": "Fever with blood and slime needs an antibiotic, and simple watery diarrhoea does not.",
       "ref": "Shigellosis chapter, glance and manage"
      },
      {
       "t": "Loperamide syrup",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The bowel can swell and burst, with the poison inside."
      },
      {
       "t": "No food for three days",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Starving weakens the bowel and the child."
      },
      {
       "t": "Only water",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It has no salt or sugar, and can bring on fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Pale, few platelets, broken red cells, no urine. What has happened?",
     "sec": "scenarios",
     "teach": "HUS: poison from the germ breaks red cells, uses up platelets and blocks the kidney. Typically when the diarrhoea improves.",
     "options": [
      {
       "t": "HUS: the poison has damaged his blood and kidneys",
       "ok": true,
       "why": "All three signs are here: pale, few platelets, failing kidneys.",
       "ref": "Shigellosis chapter, scenarios and complications"
      },
      {
       "t": "He is only dry: more ORS quickly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His mouth is moist and his eyes are puffy."
      },
      {
       "t": "Worms",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Worms do not stop the urine."
      },
      {
       "t": "He is better: send him home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could die in two days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "How do you give fluid to a child who is not dry and makes no urine?",
     "sec": "scenarios",
     "teach": "Only what he loses: urine + stool + the invisible loss (about 400 mL/m² a day; 13 kg ≈ 0.57 m² ≈ 230 mL. STANDARD). No potassium. Weigh him daily.",
     "options": [
      {
       "t": "Only what he loses: about 230 mL a day plus urine and stools, with no potassium",
       "ok": true,
       "why": "More would fill his lungs, as it cannot leave.",
       "ref": "Shigellosis chapter, scenarios; volume STANDARD"
      },
      {
       "t": "20 mL/kg quickly, again and again",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That is for shock. He would drown in it."
      },
      {
       "t": "No fluid at all",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He still loses water by breathing and through the skin."
      },
      {
       "t": "Coconut water and banana",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Both are rich in potassium, and his is 6.0."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Transfer",
     "multi": true,
     "q": "What do you do before and during transfer? Select all.",
     "sec": "scenarios",
     "teach": "Call the dialysis centre now. ECG and treat potassium. Blood only if very low or unwell, slowly. No platelets unless he bleeds (STANDARD). Watch BP and fits.",
     "options": [
      {
       "t": "Call the hospital with dialysis now",
       "ok": true,
       "why": "Many need it for some days, and most recover.",
       "ref": "Shigellosis chapter, scenarios; dialysis STANDARD"
      },
      {
       "t": "ECG, and calcium gluconate ready",
       "ok": true,
       "why": "Potassium of 6.0 can still rise on the road.",
       "ref": "Shigellosis chapter; STANDARD"
      },
      {
       "t": "Measure pressure and awareness often",
       "ok": true,
       "why": "High pressure and low sodium cause fits.",
       "ref": "Shigellosis chapter, complications; STANDARD"
      },
      {
       "t": "Platelets, because the number is low",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They can feed the tiny clots."
      },
      {
       "t": "Ibuprofen for the belly pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It harms the kidneys further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The village",
     "q": "Six more children in the hamlet have bloody stools. What do you do?",
     "sec": "glance",
     "teach": "Notify, send stool samples, boil water, soap, latrines, ORS points. Food handlers stay off work. Treat bloody diarrhoea, and look at their urine.",
     "options": [
      {
       "t": "Report it, test stools, make the water safe, and treat each child",
       "ok": true,
       "why": "It takes only a few germs to spread it from hand to hand.",
       "ref": "Shigellosis chapter, glance and Bhutan note"
      },
      {
       "t": "Give ciprofloxacin to every house as a precaution",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "This strain resists it, and mass use breeds more resistance."
      },
      {
       "t": "Wait until the monsoon ends",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Children would die before then."
      },
      {
       "t": "Close the school, and tell nobody why",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Families need to know how to protect themselves."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After bloody diarrhoea, watch the urine and the colour of the child.</b></li><li>Pale + few platelets + no urine = HUS.</li><li>Not dry and no urine: replace losses only.</li><li>Never a syrup that stops the bowel.</li></ul>"
  });

  add({
   "id": "better-then-worse-38m",
   "chapter": "hiv-tb-coinfection",
   "chapterTitle": "HIV–TB coinfection: integrated care",
   "title": "Better, then suddenly worse",
   "teaser": "A 38-year-old man began treatment for two infections. He gained weight and went back to work. In week 6 his neck swells and the fever returns.",
   "specialty": "Infectious disease",
   "hue": 170,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Waking Defence",
   "diagnosis": "HIV with TB, then an immune flare after starting treatment",
   "patient": "Man, 38 years, 50 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "39.0 °C",
    "Pulse": "110",
    "SpO2": "96%",
    "BP": "114/72"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If the wrong treatment is stopped, both infections win."
   },
   "objectives": [
    {
     "t": "Start both treatments in the right order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Adjust the dose that clashes",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the flare",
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
   "intro": "<p>Six weeks ago he learnt that he has <b>two infections</b>. He improved. Now he has <b>fever and swollen glands</b> again.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "First illness, dates of each treatment, missed doses, new drugs, headache, vomiting, breath, diarrhoea",
       "a": "<b>Cough and 9 kg loss; CD4 was 40; TB tablets for six weeks; HIV tablets for four weeks; no dose missed; cotrimoxazole daily; no headache.</b>",
       "k": "key",
       "min": 1,
       "why": "Four weeks after HIV treatment began is the classic time for a flare.",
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
       "t": "Nodes, chest, neck stiffness, belly, eyes, skin",
       "a": "<b>Large tender soft nodes on both sides of the neck; chest clearer than before; neck moves freely; liver normal; no rash.</b>",
       "k": "key",
       "min": 1,
       "why": "The chest is better while the nodes are worse. That speaks against failure.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CD4 and viral load",
       "tier": 2,
       "tat": 60,
       "a": "<b>CD4 40 → 148; viral load 220,000 → 310.</b>",
       "k": "key",
       "why": "His defence is waking up, and it has found the TB.",
       "sec": "invest"
      },
      {
       "t": "Fluid from the node: Xpert and culture",
       "tier": 1,
       "tat": 45,
       "a": "<b>TB found, no rifampicin resistance.</b>",
       "k": "key",
       "why": "Always exclude resistance before you call it a flare.",
       "sec": "invest"
      },
      {
       "t": "Blood for cryptococcus, blood cultures, X-ray",
       "tier": 1,
       "tat": 45,
       "a": "<b>All negative; X-ray improved.</b>",
       "k": "key",
       "why": "Another infection could hide behind the same fever.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "Go back to the first day: TB found, CD4 40, no meningitis. In which order do you start?",
     "sec": "glance",
     "teach": "TB treatment first, now. HIV treatment within 2 weeks. (TB meningitis: 4–8 weeks.) Cotrimoxazole for all.",
     "options": [
      {
       "t": "TB tablets now, and HIV tablets within two weeks",
       "ok": true,
       "why": "Waiting longer costs lives when the defence is this low.",
       "ref": "HIV–TB chapter, glance and scenarios"
      },
      {
       "t": "HIV tablets now, TB tablets in six months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The TB would kill him first."
      },
      {
       "t": "TB tablets now, HIV tablets after six months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "With CD4 40, many would die in between."
      },
      {
       "t": "Neither, until the culture is back",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could be dead by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clash",
     "q": "He takes TLD once daily, which contains dolutegravir 50 mg. What changes with rifampicin?",
     "sec": "scenarios",
     "teach": "Rifampicin makes the liver clear dolutegravir faster. Dolutegravir 50 mg twice daily: TLD plus an extra 50 mg 12 hours later.",
     "options": [
      {
       "t": "Add dolutegravir 50 mg, 12 hours after the TLD tablet",
       "ok": true,
       "why": "It keeps the level high enough all day.",
       "ref": "HIV–TB chapter, glance and scenarios"
      },
      {
       "t": "Nothing changes",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The level falls, and HIV becomes resistant."
      },
      {
       "t": "Stop rifampicin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is the most important TB drug."
      },
      {
       "t": "Take TLD every other day",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The virus would return within weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "Fever and nodes four weeks after HIV treatment, with CD4 rising. What is it?",
     "sec": "scenarios",
     "teach": "IRIS: the recovering defence attacks germs. First exclude resistance, missed doses, and another infection.",
     "options": [
      {
       "t": "An immune flare (IRIS)",
       "ok": true,
       "why": "CD4 is up, the virus is down, the chest is better.",
       "ref": "HIV–TB chapter, scenarios"
      },
      {
       "t": "The TB treatment has failed",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Xpert shows no resistance, and the lungs improved."
      },
      {
       "t": "The HIV tablets do not work",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The virus fell from 220,000 to 310."
      },
      {
       "t": "Lymphoma, certainly",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It must be thought of, but the node holds TB."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you do with his treatment?",
     "sec": "scenarios",
     "teach": "Continue both. Prednisolone for a severe flare (1.5 mg/kg × 50 = 75 mg for 2 weeks, then half: STANDARD). Draw off pus with a needle; do not cut.",
     "options": [
      {
       "t": "Continue both treatments, and give a course of prednisolone",
       "ok": true,
       "why": "The steroid calms the flare, and the tablets go on curing.",
       "ref": "HIV–TB chapter, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Stop the HIV tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His defence would fall again, and resistance could follow."
      },
      {
       "t": "Stop the TB tablets",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The TB would spread through his body."
      },
      {
       "t": "Cut the nodes open widely",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "A wound with TB may drain for months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For everyone",
     "multi": true,
     "q": "Which rules belong in every clinic? Select all.",
     "sec": "glance",
     "teach": "HIV test for every TB patient. TB questions at every HIV visit. Urine LAM + Xpert when CD4 is low. Preventive TB treatment when TB is excluded.",
     "options": [
      {
       "t": "Offer an HIV test to every person with TB",
       "ok": true,
       "why": "One finding changes both treatments.",
       "ref": "HIV–TB chapter, glance"
      },
      {
       "t": "Ask about cough, fever, sweats and weight at every HIV visit",
       "ok": true,
       "why": "TB is the main killer of people with HIV.",
       "ref": "HIV–TB chapter, glance; questions STANDARD"
      },
      {
       "t": "Give preventive TB treatment when active TB is excluded",
       "ok": true,
       "why": "It prevents many illnesses and deaths.",
       "ref": "HIV–TB chapter, glance"
      },
      {
       "t": "Tell the employer, for safety",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It breaks his trust and the law of confidence."
      },
      {
       "t": "Test only people who 'look at risk'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "You would miss many, and insult others."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>TB treatment first, HIV treatment within two weeks (meningitis 4–8 weeks).</b></li><li>With rifampicin: dolutegravir twice daily.</li><li>Worse after 2–8 weeks, with CD4 rising: think of IRIS.</li><li>Continue both treatments.</li></ul>"
  });
})();
