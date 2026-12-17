/* Clinical Quest cases, set 71 (17 Dec 2026): RESIDENT band 4, set 1 (session 37d0f154): acute severe UC day-3 decision, viable neurocysticercosis in a vegetarian, antidepressant-associated mania, acute porphyria attack, post-TB bronchiectasis with new Pseudomonas.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    megacolon: {src: "images/toxic-megacolon-xr.jpg",cap: "Toxic megacolon: dilated, featureless transverse colon with loss of haustra",by: "Hellerhoff",lic: "CC BY-SA 4.0",page: "https://commons.wikimedia.org/wiki/File:Toxic_Megacolon_in_Ulcerative_Colitis.jpg"},
    ncc: {src: "images/ncc-ct.jpg",cap: "Neurocysticercosis on CT: cystic and calcified lesions (illustrative image)",by: "Innocent Lule Segamwenge",lic: "CC BY 4.0",page: "https://commons.wikimedia.org/wiki/File:Neurocysticercosis_brain_CT.jpg"},
    bronchCxr: {src: "images/bronchiectasis-cxr-ct.jpg",cap: "Bronchiectasis: thick-walled, dilated bronchi in both lower lobes on X-ray and CT (illustrative image)",by: "Hellerhoff",lic: "CC BY-SA 4.0",page: "https://commons.wikimedia.org/wiki/File:Bronchiektasen_67W_-_CR_pa_und_CT_-_001.jpg"}
  };

  /* ===================== 1. Acute severe ulcerative colitis: the day-3 decision ===================== */
  add({
    id: "asuc-day3-thimphu", chapter: "uc-adult", chapterTitle: "Ulcerative Colitis (UC) — Adults",
    title: "Nine bloody stools a day", teaser: "A 32-year-old has had bloody diarrhoea for eight weeks and two courses of metronidazole. Today her pulse is 104. The danger is not only the colitis but the doctor who waits.", specialty: "Gastroenterology", hue: 12, level: 3, diff: 4, band: 4,
    badge: "Day-Three Decider", diagnosis: "Acute severe ulcerative colitis (modified Truelove–Witts), failing IV steroids on day 3",
    patient: "Woman, 32 years, 50 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "104", Temp: "38.0 °C", BP: "112/72", Stools: "9 bloody/day" }, start: 60, target: 136,
    decay: { grace: 131, every: 10, drop: 3, why: "Acute severe colitis worsens with every hour of indecision." },
    objectives: [
      { t: "Exclude infection, then recognise acute severe colitis by Truelove–Witts", stages: [3, 4] },
      { t: "Write safe admission orders: IV steroid, enoxaparin, potassium, no anti-motility drugs", stages: [5, 6] },
      { t: "Apply the day-3 Travis rule and dose rescue therapy by weight", stages: [7, 8, 9] },
      { t: "Recognise toxic megacolon and plan long-term care", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "steroid-no-stool", t: "Starting steroids before stool tests have excluded amoebic and bacterial colitis." },
      { id: "no-lmwh", t: "Withholding enoxaparin because of rectal bleeding." },
      { id: "antimotility", t: "Giving loperamide, codeine or other anti-motility drugs in a flare." },
      { id: "wait", t: "Continuing IV steroids past day 3 when the Travis criteria are met." },
      { id: "steroid-maint", t: "Using prednisolone as maintenance treatment." }
    ],
    intro: "<p>A <b>32-year-old woman</b> has had <b>loose stools with blood and mucus for 8 weeks</b>, now <b>nine times a day</b>, with urgency and night-time stools. She has had <b>metronidazole twice</b> without lasting benefit. She looks pale and tired.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "How long, how often, at night?", a: "<b>8 weeks</b>; 9 bloody stools a day; <b>wakes at night</b> to pass stool; urgency.", k: "key", min: 1, why: "Bloody diarrhoea for more than 4–6 weeks with nocturnal stools suggests UC rather than infection or IBS.", sec: "presentation" },
        { t: "What has she taken?", a: "Metronidazole twice. <b>Loperamide from a pharmacy</b> for 3 days 'to stop the stools'.", k: "key", min: 1, why: "Loperamide in active colitis can precipitate toxic megacolon and must be stopped.", sec: "manage" },
        { t: "Recent antibiotics, hospital stay or ill contacts?", a: "Only the metronidazole; no admission; nobody else ill.", k: "ok", min: 1, why: "Recent antibiotics or admission raise the chance of C. difficile; contacts suggest bacterial dysentery.", sec: "ddx" },
        { t: "Family history and smoking", a: "An uncle had 'bowel trouble'. She has never smoked.", k: "ok", min: 1, why: "A family history of IBD raises the risk several-fold.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulse, temperature, postural BP", a: "<b>Pulse 104, 38.0 °C</b>; BP 112/72 lying, 100/66 standing.", k: "key", min: 1, why: "Tachycardia and fever are systemic signs that make the attack severe.", sec: "staging" },
        { t: "Abdomen", a: "Mildly tender left side; <b>not distended</b>; bowel sounds present.", k: "key", min: 1, why: "Distension, marked tenderness or absent bowel sounds would suggest megacolon or perforation.", sec: "presentation" },
        { t: "Eyes, skin and joints", a: "No red eye, no skin lesions, no joint swelling.", k: "ok", min: 1, why: "Extra-intestinal features (uveitis, pyoderma, arthritis) change management when present.", sec: "patho" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CBC, CRP, electrolytes, albumin", tier: 2, tat: 60, a: "<b>Hb 98 g/L</b>; platelets 480; <b>CRP 64</b>; <b>K 3.2 mmol/L</b>; albumin 28 g/L.", k: "key", why: "Hb under 105 and CRP over 30 are severe criteria; low potassium and albumin need correcting and predict a worse course.", sec: "invest" },
        { t: "Fresh stool ×3 for amoebae, culture, C. difficile", tier: 2, tat: 90, a: "<b>No amoebae, no pathogens, C. difficile negative.</b>", k: "key", why: "Infection must be excluded at every flare, above all amoebic colitis, which steroids can make fulminant.", sec: "invest" },
        { t: "Plain abdominal X-ray", tier: 2, tat: 30, a: "Transverse colon 4.5 cm; no free air.", k: "key", why: "The X-ray on admission screens for megacolon (5.5 cm or more) and perforation.", sec: "invest" },
        { t: "Flexible sigmoidoscopy with biopsies (including CMV)", tier: 3, tat: 120, a: "<b>Continuous friable, ulcerated mucosa from the anal verge</b>; biopsies: chronic crypt distortion; CMV negative.", k: "key", why: "Flexible sigmoidoscopy is safe in acute severe colitis and gives the diagnosis and CMV status.", sec: "invest" },
        { t: "Full colonoscopy to the caecum today", tier: 3, tat: 120, a: "The endoscopist declines: unsafe in acute severe colitis.", k: "harm", why: "Full colonoscopy in acute severe colitis risks perforation; use flexible sigmoidoscopy only.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Before steroids", q: "A colleague wants to start prednisolone in the OPD on the first day, before any stool result. What is right?", sec: "ddx",
        teach: "In Bhutan the first job is to exclude amoebic and bacterial dysentery: steroids given to amoebic colitis can kill. Send three fresh stool samples, culture and C. difficile before steroids.",
        options: [
          { t: "Send three fresh stool samples, culture and C. difficile first; steroids only once infection is excluded", ok: true, why: "Steroids given to amoebic colitis can cause fulminant colitis, so infection is excluded first.", ref: "BSG 2019" },
          { t: "Start prednisolone at once; stool tests can follow", ok: false, harm: 25, pit: "steroid-no-stool", why: "Starting steroids without stool tests risks fulminant amoebic colitis." },
          { t: "A third course of metronidazole instead of tests", ok: false, harm: 15, why: "Dysentery that keeps coming back is UC until proven otherwise; scope it rather than repeat antibiotics." },
          { t: "Loperamide to settle the stools, then review in a week", ok: false, harm: 25, pit: "antimotility", why: "Anti-motility drugs can precipitate toxic megacolon in colitis." }
        ] },
      { type: "choose", tag: "Severity", q: "Stools negative, biopsies show UC. Nine bloody stools a day, pulse 104, 38.0 °C, Hb 98 g/L, CRP 64. How severe is it?", sec: "staging",
        teach: "Modified Truelove–Witts: six or more bloody stools a day plus at least one of temperature over 37.8 °C, pulse over 90, Hb under 105 g/L or CRP over 30 mg/L = acute severe UC. Admit.",
        options: [
          { t: "Acute severe UC: admit under a physician and a surgeon from day 1", ok: true, why: "Six or more bloody stools plus fever, pulse over 90, Hb under 105 and CRP over 30 meet every severe criterion.", ref: "Truelove & Witts 1955" },
          { t: "Moderate UC: oral mesalazine at home", ok: false, harm: 25, why: "She meets the criteria for acute severe colitis, which needs admission and IV steroids." },
          { t: "Mild proctitis: mesalazine suppositories", ok: false, harm: 25, why: "Nine bloody stools with systemic signs is not mild proctitis." },
          { t: "Irritable bowel syndrome", ok: false, harm: 30, why: "Blood, nocturnal stools, fever and raised CRP exclude IBS." }
        ] },
      { type: "choose", tag: "Steroid", q: "She weighs 50 kg. Which steroid order?", sec: "manage",
        teach: "Acute severe UC: hydrocortisone 100 mg IV 6-hourly or methylprednisolone 60 mg IV daily. Higher doses give no extra benefit. Both are on the NEML.",
        options: [
          { t: "Hydrocortisone 100 mg IV 6-hourly (or methylprednisolone 60 mg IV daily)", ok: true, why: "This is the standard IV steroid dose for acute severe colitis; higher doses add nothing.", ref: "ECCO 2022" },
          { t: "Hydrocortisone 1,000 mg IV 6-hourly", ok: false, harm: 25, why: "A tenfold dose gives no extra benefit and adds steroid harm." },
          { t: "Oral prednisolone 40 mg and discharge", ok: false, harm: 25, why: "Acute severe colitis needs admission, IV steroids and a day-3 review." },
          { t: "Hydrocortisone 100 mg IV once a day", ok: false, harm: 15, why: "Once daily is a quarter of the dose: it is given 6-hourly." }
        ] },
      { type: "choose", tag: "Orders", multi: true, q: "What else goes on the admission chart? Select all that apply.", sec: "manage",
        teach: "Enoxaparin 40 mg SC daily (rectal bleeding is not a contraindication); potassium kept over 4 mmol/L and magnesium; stop opioids, loperamide, anticholinergics and NSAIDs; stool chart with daily CBC, CRP, electrolytes and albumin; surgeon from day 1. Antibiotics only if infection is suspected.",
        options: [
          { t: "Enoxaparin 40 mg SC daily", ok: true, why: "Active colitis triples the VTE risk and clots kill more than the bleeding; rectal bleeding is not a contraindication.", ref: "BSG 2019" },
          { t: "IV fluids with potassium to keep K over 4 mmol/L, and magnesium", ok: true, why: "Low potassium and magnesium are common and can precipitate megacolon.", ref: "Chapter" },
          { t: "Stop the loperamide; stool chart and daily CBC, CRP, electrolytes and albumin", ok: true, why: "Anti-motility drugs are stopped, and the stool chart and CRP are needed for the day-3 decision.", ref: "Chapter" },
          { t: "No enoxaparin: she is bleeding", ok: false, harm: 20, pit: "no-lmwh", why: "VTE is a major cause of death in flares; rectal bleeding does not contraindicate prophylaxis." },
          { t: "Codeine for the cramps", ok: false, harm: 20, pit: "antimotility", why: "Opioids can precipitate toxic megacolon." },
          { t: "Routine IV antibiotics for every flare", ok: false, harm: 10, why: "Antibiotics are given only if infection is suspected or before surgery." }
        ] },
      { type: "choose", tag: "Day 3", q: "Day 3 of IV hydrocortisone: 6 bloody stools in 24 hours, CRP 52. The ward team says 'she's a bit better; give it another week'.", sec: "manage",
        teach: "Travis criteria on day 3: more than 8 stools a day, or 3–8 stools with CRP over 45, predict about 85% colectomy in that admission. Start rescue therapy or plan surgery now; do not wait two weeks.",
        scene: "<p>Stool chart day 3: <b>6 stools</b>, all bloody. CRP <b>52</b>. Abdomen soft.</p>",
        options: [
          { t: "Travis positive: start rescue therapy or plan colectomy now, decided with the surgeon", ok: true, why: "3–8 stools with CRP over 45 on day 3 predicts about 85% colectomy, so rescue or surgery is started now.", ref: "Travis 1996" },
          { t: "Continue IV hydrocortisone for another 7 days", ok: false, harm: 25, pit: "wait", why: "The patient who is 'a bit better' on day 10 often goes to emergency surgery in worse condition." },
          { t: "Double the hydrocortisone to 200 mg 6-hourly", ok: false, harm: 15, why: "Higher steroid doses give no extra benefit." },
          { t: "Switch to oral prednisolone and send her home", ok: false, harm: 25, why: "She has failed IV steroids by the Travis rule; discharge risks a dangerous relapse." }
        ] },
      { type: "choose", tag: "Rescue dose", q: "The gastroenterologist chooses infliximab, obtained through the specialist from India. She weighs 50 kg. Which order?", sec: "drugs",
        teach: "Infliximab 5 mg/kg IV at 0, 2 and 6 weeks. 50 kg × 5 mg/kg = 250 mg. Screen for TB and hepatitis B first: latent TB is common in Bhutan. Infliximab is not on the NEML.",
        options: [
          { t: "Infliximab 250 mg IV (5 mg/kg), after a TB screen and hepatitis B tests", ok: true, why: "5 mg/kg × 50 kg = 250 mg; TB and hepatitis B must be screened because of reactivation.", ref: "ECCO 2022" },
          { t: "Infliximab 2,500 mg IV", ok: false, harm: 30, why: "This is a tenfold overdose (50 mg/kg)." },
          { t: "Infliximab 25 mg IV", ok: false, harm: 20, why: "This is a tenth of the dose (0.5 mg/kg) and will not rescue her." },
          { t: "Infliximab 250 mg without any TB or hepatitis B screening", ok: false, harm: 20, why: "Skipping the screen risks TB or hepatitis B reactivation." }
        ] },
      { type: "choose", tag: "No response", q: "A different patient: rescue infliximab was given, but by day 7 there is no response. What now?", sec: "manage",
        teach: "Assess rescue response by days 5–7; colectomy if no response. Emergency subtotal colectomy with end ileostomy, leaving the rectal stump; pouch or ileorectal anastomosis later. A timely colectomy cures the colitis and is not a failure.",
        options: [
          { t: "Emergency subtotal colectomy with end ileostomy, leaving the rectal stump", ok: true, why: "Failed rescue needs colectomy; delay raises the risk of death and complications.", ref: "ECCO surgical 2022" },
          { t: "Restorative proctocolectomy with an ileal pouch as the emergency operation", ok: false, harm: 15, why: "The pouch is done later in a specialist centre; the emergency operation is subtotal colectomy." },
          { t: "Continue and wait another 4 weeks", ok: false, harm: 25, pit: "wait", why: "Delayed surgery for acute severe colitis raises the risk of death and complications." },
          { t: "Add ciclosporin on top and wait", ok: false, harm: 20, why: "After a failed rescue the next step is colectomy, not another drug and more waiting." }
        ] },
      { type: "choose", tag: "Megacolon", q: "Another patient on IV steroids: stools fall from 10 to 3 a day, but her abdomen swells and her pulse rises to 124. The X-ray shows the transverse colon at 7 cm.", sec: "complications", img: IMG.megacolon,
        teach: "A falling stool count with a swelling abdomen is megacolon, not recovery. Toxic megacolon (colon 5.5 cm or more with toxicity): continue IV steroids, stop anti-motility drugs, correct potassium and magnesium, surgeon now, colectomy if not improving within 24–72 hours.",
        options: [
          { t: "Toxic megacolon: urgent surgical review, IV steroids, stop anti-motility drugs; colectomy if no improvement within 24–72 h", ok: true, why: "A colon of 5.5 cm or more with systemic toxicity is toxic megacolon, a surgical emergency.", ref: "Chapter" },
          { t: "She is improving: fewer stools, switch to oral prednisolone", ok: false, harm: 30, why: "Fewer stools with a swelling abdomen is megacolon, not recovery." },
          { t: "Colonoscopy to decompress the colon", ok: false, harm: 30, why: "Colonoscopy in severe colitis risks perforation." },
          { t: "Loperamide to keep the stools down", ok: false, harm: 30, pit: "antimotility", why: "Anti-motility drugs worsen megacolon." }
        ] },
      { type: "choose", tag: "Maintenance", q: "Our patient responded to infliximab. Before discharge, what is her maintenance plan?", sec: "manage",
        teach: "After response to infliximab or another biologic, continue the same agent (with or without a thiopurine) through the specialist. Steroids are never maintenance treatment.",
        options: [
          { t: "Continue infliximab (with or without azathioprine) through the specialist", ok: true, why: "Patients who respond to a biologic continue the same agent.", ref: "Chapter" },
          { t: "Prednisolone 10 mg daily for life", ok: false, harm: 20, pit: "steroid-maint", why: "Steroids are never maintenance treatment: bone loss, diabetes and infection." },
          { t: "Stop all treatment once she feels well", ok: false, harm: 20, why: "Stopping maintenance is the commonest cause of a flare." },
          { t: "Metronidazole every month to prevent flares", ok: false, harm: 10, why: "Antibiotics do not maintain remission in UC." }
        ] },
      { type: "choose", tag: "Long term", multi: true, q: "Her colitis is extensive. What else goes in her long-term plan? Select all that apply.", sec: "followup",
        teach: "Colonoscopy surveillance from 8 years after onset (yearly from diagnosis if PSC); vaccinate before immunosuppression (influenza, pneumococcal, hepatitis B; no live vaccines); avoid NSAIDs; calcium and vitamin D during any steroid course.",
        options: [
          { t: "Surveillance colonoscopy from 8 years after symptom onset", ok: true, why: "Cancer risk rises with duration and extent, so surveillance starts at 8 years.", ref: "BSG 2019" },
          { t: "Influenza, pneumococcal and hepatitis B vaccines; no live vaccines on immunosuppression", ok: true, why: "Immunosuppressed patients need inactivated vaccines and must avoid live ones.", ref: "Chapter" },
          { t: "Paracetamol rather than ibuprofen for pain", ok: true, why: "NSAIDs can provoke flares." },
          { t: "No colonoscopy unless she bleeds again", ok: false, harm: 15, why: "Surveillance finds dysplasia before symptoms; missing it misses cancer." },
          { t: "Stop prednisolone suddenly when she gets home", ok: false, harm: 15, why: "Prednisolone must be tapered, never stopped suddenly." }
        ] }
    ],
    debrief: "<ul><li>Stool ×3, culture and C. difficile before steroids: amoebic colitis given steroids can be fatal.</li><li>Truelove–Witts: ≥6 bloody stools + fever >37.8 °C, pulse >90, Hb <105 or CRP >30 → admit, hydrocortisone 100 mg IV 6-hourly.</li><li>Enoxaparin 40 mg daily despite bleeding; K over 4; no loperamide, opioids or NSAIDs.</li><li>Day 3 Travis: >8 stools, or 3–8 with CRP >45 → rescue (infliximab 5 mg/kg = 250 mg at 50 kg, after TB/HBV screen) or colectomy.</li><li>Falling stools with distension = megacolon. Colectomy is a cure, not a failure.</li><li>Maintain with the agent that worked; never steroids. Surveillance from 8 years.</li></ul>"
  });

  /* ===================== 2. Neurocysticercosis: viable cysts in a vegetarian ===================== */
  add({
    id: "ncc-vegetarian-samtse", chapter: "neurocysticercosis", chapterTitle: "Neurocysticercosis & Taeniasis — all ages",
    title: "She has never eaten pork", teaser: "A 22-year-old vegetarian has had months of left-hand jerking and now a generalised seizure. Her CT shows cysts with a dot inside. The order of the next three drugs matters more than the drugs themselves.", specialty: "Neurology", hue: 285, level: 3, diff: 4, band: 4,
    badge: "Steroid Before the Worm", diagnosis: "Viable parenchymal neurocysticercosis (2 cysts) with one calcified lesion",
    patient: "Woman, 22 years, 53 kg", setting: "National referral hospital, Thimphu (JDWNRH), referred from Samtse",
    vitals: { GCS: "15", Pulse: "84", BP: "116/74", Temp: "36.8 °C" }, start: 70, target: 138,
    decay: { grace: 133, every: 12, drop: 2, why: "Untreated seizures recur and the family loses trust." },
    objectives: [
      { t: "Image, examine the fundi and classify the form before treating", stages: [3, 4] },
      { t: "Give antiseizure medicine, steroid first, then weight-based albendazole", stages: [5, 6, 7] },
      { t: "Handle treatment reactions, raised pressure and pregnancy safely", stages: [8, 9, 10] },
      { t: "Treat the household carrier and plan follow-up", stages: [11, 12, 13] }
    ],
    pitfalls: [
      { id: "no-steroid", t: "Giving albendazole without a corticosteroid started first." },
      { id: "albendazole-icp", t: "Giving an antiparasitic drug while intracranial pressure is raised." },
      { id: "treat-calcified", t: "Treating calcified lesions alone with albendazole." },
      { id: "forget-family", t: "Not testing and treating the household tapeworm carrier." }
    ],
    intro: "<p>A <b>22-year-old woman from a village in Samtse</b> had her <b>first generalised seizure</b> at work. Her sister says that for months her <b>left hand has jerked</b> for a minute at a time. She is <b>vegetarian</b>. She is now awake and talking.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Describe the seizures", a: "<b>Left-hand jerking for months</b>, sometimes spreading; today a generalised seizure.", k: "key", min: 1, why: "Focal seizures, often first in adolescence or adulthood, are the commonest presentation of neurocysticercosis.", sec: "presentation" },
        { t: "Diet and household", a: "Vegetarian. <b>Her uncle at home keeps pigs and has passed 'white segments' in his stool.</b>", k: "key", min: 1, why: "Swallowing eggs from a tapeworm carrier gives cysticercosis, so vegetarians get it too.", sec: "glance" },
        { t: "Headache, vomiting, blurred vision", a: "Mild headache after the seizure; <b>no vomiting, no visual change</b>.", k: "key", min: 1, why: "Headache with vomiting and visual change suggests raised pressure, which changes treatment.", sec: "presentation" },
        { t: "Could she be pregnant?", a: "Last period 2 weeks ago; not pregnant as far as she knows.", k: "key", min: 1, why: "Albendazole is avoided in the first trimester, so pregnancy must be known before treatment.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS and neurological examination", a: "GCS 15; no focal weakness; normal speech.", k: "key", min: 1, why: "A baseline examination detects a focal deficit or reduced consciousness.", sec: "presentation" },
        { t: "Fundoscopy", a: "<b>No papilloedema; no cyst in the eye.</b>", k: "key", min: 1, why: "Fundoscopy before treatment detects raised pressure and eye cysts; treating an eye cyst with drugs can blind.", sec: "invest" },
        { t: "Skin and muscles", a: "No lumps under the skin.", k: "ok", min: 1, why: "Painless subcutaneous lumps can be cysticerci and support the diagnosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CT head", tier: 3, tat: 60, a: "<b>Two 10-mm cysts with a central dot</b> (right frontal, left parietal) and <b>one small calcification</b>; no hydrocephalus, no midline shift.", img: IMG.ncc, k: "key", why: "CT shows calcifications and cysts; the 'hole with a dot' is the scolex of a living cyst.", sec: "invest" },
        { t: "MRI brain", tier: 3, tat: 120, a: "Confirms 2 viable parenchymal cysts with scolex; <b>no ventricular or subarachnoid cysts</b>.", k: "key", why: "MRI shows living cysts and excludes ventricular and subarachnoid disease, which need specialist surgery.", sec: "invest" },
        { t: "Liver tests and blood count", tier: 2, tat: 60, a: "Normal.", k: "key", why: "A baseline is needed before albendazole.", sec: "invest" },
        { t: "Urine pregnancy test", tier: 1, tat: 10, a: "Negative.", k: "key", why: "Albendazole is delayed in the first trimester.", sec: "populations" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "HIV alters the differential (toxoplasmosis), though NCC is treated the same.", sec: "invest" },
        { t: "Crude-antigen cysticercus ELISA", tier: 2, tat: 90, a: "Weakly positive.", k: "low", why: "IDSA advises against crude-antigen ELISA; EITB is the confirmatory serology where available.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Cysts with a visible scolex are viable parenchymal cysts; small calcifications are dead parasites. Classify the form before treating: it decides whether antiparasitic drugs help or harm.",
        options: [
          { t: "Viable parenchymal neurocysticercosis (2 cysts) with one calcified lesion", ok: true, why: "Two cysts with a scolex are living cysts, and the calcification is an old dead one.", ref: "IDSA 2017" },
          { t: "Tuberculoma", ok: false, harm: 15, why: "Tuberculomas are usually over 2 cm, irregular, with shift; these small cysts have a scolex." },
          { t: "Cysticercal encephalitis", ok: false, harm: 15, why: "Encephalitis means many inflamed cysts with diffuse swelling; she has two cysts and no swelling." },
          { t: "Calcified neurocysticercosis only", ok: false, harm: 15, why: "Two cysts are still alive, so this is not calcified disease alone." }
        ] },
      { type: "choose", tag: "Before treating", q: "Before any antiparasitic drug, what must be true?", sec: "manage",
        teach: "No antiparasitic drug while intracranial pressure is raised (IDSA strong). Exclude raised ICP and hydrocephalus, examine the fundi for eye cysts, and treat hydrocephalus surgically first.",
        options: [
          { t: "No raised ICP or hydrocephalus and no eye cyst: confirmed by CT/MRI and fundoscopy", ok: true, why: "Killing cysts provokes inflammation; with raised pressure or an eye cyst that can cause herniation or blindness.", ref: "IDSA 2017" },
          { t: "Nothing: albendazole is safe in every form", ok: false, harm: 25, pit: "albendazole-icp", why: "Antiparasitic drugs are dangerous when pressure is raised and in eye cysts." },
          { t: "A lumbar puncture to confirm", ok: false, harm: 20, why: "The diagnosis is made by imaging; the checks needed are for raised pressure and eye cysts." },
          { t: "A positive crude-antigen ELISA", ok: false, harm: 10, why: "Crude-antigen ELISA is not recommended and does not make treatment safe." }
        ] },
      { type: "choose", tag: "Seizures", q: "What do you do about her seizures?", sec: "manage",
        teach: "Everyone with seizures gets an antiseizure medicine (carbamazepine, phenytoin, valproate or levetiracetam by availability, cost and interactions). Levetiracetam 250–500 mg twice daily, titrated, has few interactions.",
        options: [
          { t: "Start an antiseizure medicine now, e.g. levetiracetam 250–500 mg twice daily, titrated", ok: true, why: "Everyone with seizures from neurocysticercosis needs antiseizure medicine.", ref: "IDSA 2017" },
          { t: "No antiseizure medicine: albendazole will cure the seizures", ok: false, harm: 25, why: "Seizures continue during and after treatment, and the calcified lesion stays." },
          { t: "Levetiracetam 2,500–5,000 mg twice daily from day 1", ok: false, harm: 20, why: "This is ten times the starting dose; start at 250–500 mg twice daily and titrate." },
          { t: "Antiseizure medicine for 2 weeks only", ok: false, harm: 15, why: "With viable and calcified lesions it is continued for at least 2 years." }
        ] },
      { type: "choose", tag: "Steroid", q: "She weighs 53 kg. What steroid plan?", sec: "drugs",
        teach: "Start the corticosteroid before albendazole and continue it through treatment: prednisolone 1 mg/kg/day (often 40–60 mg in adults), or dexamethasone 0.1 mg/kg/day, then taper. Dying cysts inflame; the steroid limits seizures and oedema.",
        options: [
          { t: "Prednisolone about 50 mg daily (1 mg/kg), started 1–2 days before albendazole and continued through it, then tapered", ok: true, why: "1 mg/kg × 53 kg ≈ 50 mg; starting it first blunts the inflammation from dying cysts.", ref: "IDSA 2017" },
          { t: "No steroid; give it only if seizures increase", ok: false, harm: 20, pit: "no-steroid", why: "Without a steroid started first there are more seizures and more oedema." },
          { t: "Prednisolone 500 mg daily", ok: false, harm: 25, why: "This is a tenfold overdose." },
          { t: "Prednisolone started after the albendazole course ends", ok: false, harm: 20, pit: "no-steroid", why: "The steroid must cover the period when cysts are dying, so it starts first." }
        ] },
      { type: "choose", tag: "Albendazole", q: "Albendazole comes as 400 mg tablets. What dose for 53 kg with 2 viable cysts?", sec: "drugs",
        teach: "Albendazole 15 mg/kg/day in 2 doses with fatty food (max 1,200 mg/day) for 10–14 days for 1–2 viable cysts. 53 kg × 15 = 795 mg/day ≈ 400 mg twice daily. Praziquantel is added only for more than 2 cysts (not on NEML).",
        options: [
          { t: "Albendazole 400 mg twice daily with fatty food for 10–14 days", ok: true, why: "800 mg/day is about 15 mg/kg/day for 53 kg, within the 1,200 mg maximum.", ref: "IDSA 2017" },
          { t: "Albendazole 400 mg once only", ok: false, harm: 20, why: "A single dose treats gut worms, not brain cysts, which need 10–14 days." },
          { t: "Albendazole 4,000 mg twice daily", ok: false, harm: 30, why: "This is a tenfold overdose, far above the 1,200 mg/day maximum." },
          { t: "Albendazole plus praziquantel 50 mg/kg/day", ok: false, harm: 10, why: "The combination is for more than 2 viable cysts, and praziquantel is not on the NEML." }
        ] },
      { type: "choose", tag: "Day 4", q: "Day 4 of treatment: she has more headache and two brief focal seizures. GCS 15, fundi normal.", sec: "scenarios",
        teach: "More seizures and headache during albendazole are expected inflammation: continue the steroid, check for raised ICP, CT if worse.",
        options: [
          { t: "Expected inflammation: continue steroid and albendazole, check for raised ICP, CT if worse", ok: true, why: "Dying cysts inflame; the steroid continues and raised pressure is looked for.", ref: "Chapter" },
          { t: "Stop the steroid", ok: false, harm: 25, pit: "no-steroid", why: "Stopping the steroid now would worsen the inflammation." },
          { t: "Double the albendazole to finish faster", ok: false, harm: 20, why: "More drug kills cysts faster and increases the inflammation." },
          { t: "Stop the antiseizure medicine: it is not working", ok: false, harm: 25, why: "Seizures during treatment need the antiseizure medicine continued." }
        ] },
      { type: "choose", tag: "Encephalitis", q: "A different patient: a 14-year-old girl with headache, vomiting and papilloedema. CT shows many inflamed cysts with diffuse brain swelling.", sec: "manage",
        teach: "Cysticercal encephalitis: corticosteroids and ICP care (dexamethasone or mannitol); avoid antiparasitic drugs, which worsen oedema. Hydrocephalus needs urgent neurosurgery.",
        options: [
          { t: "Corticosteroids and ICP care; no antiparasitic drug", ok: true, why: "Antiparasitic drugs worsen the oedema of cysticercal encephalitis.", ref: "IDSA 2017" },
          { t: "Albendazole 15 mg/kg/day at once", ok: false, harm: 30, pit: "albendazole-icp", why: "Albendazole with raised pressure can cause herniation." },
          { t: "Albendazole plus praziquantel", ok: false, harm: 30, pit: "albendazole-icp", why: "Combination antiparasitic therapy would worsen brain swelling further." },
          { t: "Discharge with paracetamol", ok: false, harm: 30, why: "Papilloedema and diffuse swelling are an emergency." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "If her pregnancy test had shown 8 weeks, what would change?", sec: "populations",
        teach: "In pregnancy: control seizures; delay albendazole until after the first trimester or after delivery unless disease is severe.",
        options: [
          { t: "Control seizures; delay albendazole until after the first trimester or delivery unless severe", ok: true, why: "Albendazole is avoided in the first trimester.", ref: "Chapter" },
          { t: "Give albendazole now; pregnancy changes nothing", ok: false, harm: 20, why: "Albendazole is avoided in first-trimester pregnancy." },
          { t: "Stop the antiseizure medicine for the baby's sake", ok: false, harm: 25, why: "Uncontrolled seizures endanger mother and baby." },
          { t: "Advise termination", ok: false, harm: 25, why: "Neurocysticercosis is managed through pregnancy; termination is not indicated." }
        ] },
      { type: "choose", tag: "Household", multi: true, q: "Her uncle passes segments. What do you do for the household? Select all that apply.", sec: "manage",
        teach: "Stool for ova and parasites in household members; niclosamide 2 g chewed once for an adult carrier (Bhutan STG names niclosamide; 500 mg chewable on NEML); toilets, hand washing, pigs penned, pork cooked until no pink remains.",
        options: [
          { t: "Stool for ova and parasites for her uncle and the family", ok: true, why: "The carrier keeps spreading eggs until found and treated.", ref: "Bhutan STG 2024" },
          { t: "Niclosamide 2 g chewed once for an adult carrier", ok: true, why: "Niclosamide treats the intestinal tapeworm (adult dose 2 g, four 500 mg tablets).", ref: "Bhutan STG 2024 (drug); standard labelling (dose)" },
          { t: "Toilets, hand washing, pigs penned and pork cooked until no pink remains", ok: true, why: "Hygiene and cooking break the life cycle.", ref: "Bhutan STG 2024" },
          { t: "No action: she is vegetarian, so the family is not involved", ok: false, harm: 20, pit: "forget-family", why: "She swallowed eggs from a carrier; ongoing exposure continues if he is not treated." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How is she followed up?", sec: "followup",
        teach: "Repeat imaging every 6 months until cysts resolve; retreat if cysts persist at 6 months. Antiseizure medicine for at least 2 years with viable or calcified disease (WHO); the 6-month stopping rule applies only to a resolved single enhancing lesion.",
        options: [
          { t: "CT or MRI every 6 months until cysts resolve; antiseizure medicine for at least 2 years", ok: true, why: "Viable and calcified lesions need imaging follow-up and at least 2 years of antiseizure medicine.", ref: "WHO 2021" },
          { t: "Stop antiseizure medicine after 6 seizure-free months", ok: false, harm: 15, why: "The 6-month rule is for a resolved single enhancing lesion, not viable cysts with a calcification." },
          { t: "No further imaging", ok: false, harm: 15, why: "Persistent cysts at 6 months need retreatment." },
          { t: "Repeat albendazole every month for a year", ok: false, harm: 15, why: "Retreatment depends on imaging at 6 months, not a monthly routine." }
        ] },
      { type: "choose", tag: "Calcified", q: "A different patient: a 20-year-old man with seizures and only calcified lesions on CT.", sec: "manage",
        teach: "Calcified lesions only: no antiparasitic drug (no living parasite); antiseizure medicine for at least 2 years; steroids not routinely.",
        options: [
          { t: "Antiseizure medicine only, for at least 2 years; no albendazole", ok: true, why: "Calcifications contain no living parasite, so albendazole has no benefit.", ref: "IDSA 2017; WHO 2021" },
          { t: "Albendazole 15 mg/kg/day for 14 days", ok: false, harm: 15, pit: "treat-calcified", why: "Treating calcified lesions with albendazole has no benefit." },
          { t: "Long-term prednisolone", ok: false, harm: 15, why: "Steroids are not routine for calcified disease." },
          { t: "No treatment at all", ok: false, harm: 20, why: "His seizures need antiseizure medicine." }
        ] }
    ],
    debrief: "<ul><li>Eggs from a human carrier cause cysticercosis: vegetarians get it too.</li><li>Before treating: no raised ICP or hydrocephalus (CT/MRI) and no eye cyst (fundoscopy).</li><li>Antiseizure medicine for all; prednisolone 1 mg/kg (≈50 mg) started 1–2 days before albendazole.</li><li>Albendazole 15 mg/kg/day in 2 doses with fatty food, 10–14 days (53 kg → 400 mg twice daily); praziquantel only for more than 2 cysts.</li><li>Encephalitis or raised ICP: steroids, no antiparasitic. Calcified only: antiseizure medicine, no albendazole.</li><li>Test and treat the carrier (niclosamide 2 g); imaging 6-monthly; antiseizure medicine ≥2 years.</li></ul>"
  });

  /* ===================== 3. Bipolar disorder: mania after an antidepressant ===================== */
  add({
    id: "mania-fluoxetine-paro", chapter: "bipolar-adult", chapterTitle: "Bipolar disorder — adults",
    title: "Chosen by the deity", teaser: "A 27-year-old teacher treated for depression two months ago has not slept for six days, has spent her savings on gold and says she has been chosen. The antidepressant may be the spark.", specialty: "Psychiatry", hue: 330, level: 3, diff: 4, band: 4,
    badge: "Ask About the Highs", diagnosis: "Bipolar I disorder, current manic episode after fluoxetine given alone (second episode)",
    patient: "Woman, 27 years, 55 kg", setting: "National referral hospital emergency and psychiatry, Thimphu (JDWNRH), referred from Paro",
    vitals: { Pulse: "92", BP: "128/80", Temp: "36.9 °C", Sleep: "~2 h/night × 6 nights" }, start: 70, target: 77,
    decay: { grace: 72, every: 12, drop: 2, why: "Mania escalates: exhaustion, debt and danger grow by the hour." },
    objectives: [
      { t: "Recognise antidepressant-associated mania and exclude mimics", stages: [3, 4] },
      { t: "Manage agitation safely and start an antipsychotic at the right dose", stages: [5, 6, 7] },
      { t: "Choose long-term treatment that is safe for a young woman, for the right duration", stages: [8, 9] },
      { t: "Know lithium safety and relapse prevention", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "antidepressant", t: "Continuing an antidepressant alone, or giving amitriptyline, to a person with bipolar disorder." },
      { id: "valproate", t: "Choosing valproate for a woman who could become pregnant." },
      { id: "stop-early", t: "Stopping long-term treatment early because she is well." },
      { id: "lamotrigine-mania", t: "Using lamotrigine to treat mania." }
    ],
    intro: "<p>A <b>27-year-old teacher</b> is brought by her brother. She was started on <b>fluoxetine 20 mg for depression 2 months ago</b>. For <b>6 nights she has hardly slept</b>, talks non-stop, has <b>spent her savings on gold jewellery</b>, and says a deity has chosen her to lead her village. When her brother tried to take her purse she <b>threatened him</b>.</p>",
    stages: [
      { type: "history", q: "Take the history (from her and her brother).", hint: "Each step takes about 1 minute.", items: [
        { t: "Sleep, energy, spending, how long", a: "<b>6 days</b>: ~2 hours' sleep a night, endless plans, savings spent.", k: "key", min: 1, why: "Less need for sleep, more energy, risky spending for 4 days or more point to mania.", sec: "presentation" },
        { t: "Any similar period before?", a: "<b>Two years ago a week of no sleep and 'too many plans'</b>, then months of low mood.", k: "key", min: 1, why: "A past high makes this bipolar disorder, and the number of episodes sets the treatment duration.", sec: "glance" },
        { t: "Alcohol, cannabis, other drugs, steroids", a: "None.", k: "key", min: 1, why: "Stimulants, cannabis, steroids and alcohol withdrawal can cause mania.", sec: "ddx" },
        { t: "Current medicines", a: "<b>Fluoxetine 20 mg daily</b> for 2 months.", k: "key", min: 1, why: "An antidepressant given alone can tip a person with bipolar disorder into mania.", sec: "glance" },
        { t: "Pregnancy or recent childbirth?", a: "No; last period 3 weeks ago.", k: "ok", min: 1, why: "Postpartum onset is a perinatal emergency, and pregnancy changes drug choice.", sec: "populations" }
      ] },
      { type: "exam", q: "Assess her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mental state", a: "<b>Pressured speech, flight of ideas, grandiose religious ideas</b>; oriented in time and place.", k: "key", min: 1, why: "Flight of ideas and grandiosity with clear orientation fit mania rather than delirium.", sec: "presentation" },
        { t: "Risk: suicide, violence, exploitation, debt", a: "<b>Threatened her brother</b>; no suicidal ideas now; spent all savings.", k: "key", min: 1, why: "Risk to self and others decides the setting and urgency.", sec: "invest" },
        { t: "Physical: pulse, tremor, thyroid", a: "Pulse 92; no tremor; no goitre.", k: "ok", min: 1, why: "Tremor, tachycardia and goitre would suggest hyperthyroidism.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Glucose, CBC, TSH", tier: 2, tat: 60, a: "Normal.", k: "key", why: "These exclude metabolic and thyroid mimics.", sec: "invest" },
        { t: "Pregnancy test", tier: 1, tat: 10, a: "Negative.", k: "key", why: "A pregnancy test is needed in women before drug choice.", sec: "invest" },
        { t: "Weight, BP, HbA1c, lipids (antipsychotic baseline)", tier: 2, tat: 60, a: "55 kg; BP 128/80; HbA1c and lipids normal.", k: "key", why: "A baseline is needed before antipsychotics because of metabolic side effects.", sec: "invest" },
        { t: "Urine drug screen", tier: 2, tat: 30, a: "Negative.", k: "ok", why: "Substance-induced mania is excluded where the test is available.", sec: "invest" },
        { t: "Bipolar screening questionnaire to make the diagnosis", tier: 1, tat: 10, a: "Score high.", k: "low", why: "Questionnaires are not used to diagnose bipolar disorder; the history and mental state are.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Mania: elevated or irritable mood, less need for sleep, talkativeness, flight of ideas, risky spending, lasting 4 days or more; severe mania may have grandiose or religious delusions. With a past high and depression, this is bipolar I disorder, current episode mania.",
        options: [
          { t: "Bipolar I disorder, current manic episode, after fluoxetine given alone", ok: true, why: "Mania with a previous high and depression is bipolar disorder; the antidepressant may have triggered it.", ref: "NICE CG185" },
          { t: "Schizophrenia", ok: false, harm: 15, why: "Her psychosis comes with marked mood elevation in a discrete episode." },
          { t: "Hyperthyroidism", ok: false, harm: 15, why: "TSH is normal and there is no tremor or goitre." },
          { t: "Delirium", ok: false, harm: 15, why: "She is oriented with no medical illness or fluctuating consciousness." }
        ] },
      { type: "choose", tag: "First step", q: "What do you do with the fluoxetine and her sleep?", sec: "manage",
        teach: "Stop any antidepressant given alone and give an antipsychotic. Never give amitriptyline or fluoxetine alone to a person with bipolar disorder (STG warning). Lamotrigine is not used for mania.",
        options: [
          { t: "Stop fluoxetine and start an oral antipsychotic (risperidone)", ok: true, why: "The antidepressant is stopped and an antipsychotic treats mania.", ref: "Bhutan STG 2024" },
          { t: "Continue fluoxetine and add amitriptyline at night for sleep", ok: false, harm: 30, pit: "antidepressant", why: "The STG warns never to give amitriptyline in mania or bipolar disorder; antidepressants fuel mania." },
          { t: "Increase fluoxetine to 40 mg", ok: false, harm: 30, pit: "antidepressant", why: "More antidepressant worsens mania." },
          { t: "Lamotrigine to stabilise her mood", ok: false, harm: 20, pit: "lamotrigine-mania", why: "Lamotrigine is not used to treat mania." }
        ] },
      { type: "choose", tag: "Agitation", q: "She refuses tablets, throws a chair and threatens the nurse. Talking her down has failed. She does not drink alcohol.", sec: "manage",
        teach: "Psychiatric emergency protocol: de-escalate first, then haloperidol 10 mg IM (may repeat after 1 hour, maximum 3 doses a day) with promethazine 25–50 mg IM as adjunct. Not haloperidol in alcohol dependence: use diazepam.",
        options: [
          { t: "Haloperidol 10 mg IM with promethazine 25–50 mg IM; repeat after 1 hour if needed, maximum 3 doses a day", ok: true, why: "This is the STG emergency protocol once de-escalation has failed and she is not alcohol-dependent.", ref: "Bhutan STG 2024 §10.3" },
          { t: "Haloperidol 100 mg IM", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Haloperidol 10 mg IM every 15 minutes until she sleeps", ok: false, harm: 25, why: "Repeat doses are given after 1 hour, up to 3 a day." },
          { t: "Physical restraint for 12 hours without medicine", ok: false, harm: 20, why: "Prolonged restraint without treatment is unsafe; medication follows failed de-escalation." }
        ] },
      { type: "choose", tag: "Oral dose", q: "Next day she accepts tablets. How do you dose risperidone (2 mg tablets)?", sec: "drugs",
        teach: "Bhutan STG: risperidone 2–6 mg/day in 3 divided doses, increased by 2 mg every 3 days to a maximum of 12 mg/day. FDA usual range for mania is 1–6 mg/day; doses above 6 mg mostly add side effects.",
        options: [
          { t: "Start within 2–6 mg/day in divided doses; raise by 2 mg every 3 days only if needed", ok: true, why: "This follows the STG start and titration; above 6 mg/day mostly adds side effects.", ref: "Bhutan STG 2024; FDA label" },
          { t: "Risperidone 20 mg/day", ok: false, harm: 30, why: "This exceeds the 12 mg/day maximum." },
          { t: "Risperidone 0.2 mg/day", ok: false, harm: 15, why: "This is a tenth of the lowest starting dose and will not treat mania." },
          { t: "Risperidone 12 mg/day from day 1", ok: false, harm: 20, why: "12 mg is the maximum after titration, not the starting dose." }
        ] },
      { type: "choose", tag: "Day 3", q: "Day 3: her neck is twisted to one side and her eyes roll upward. She is frightened.", sec: "complications",
        teach: "Acute dystonia from antipsychotics: promethazine 25 mg IM or diazepam 10 mg IV, then trihexyphenidyl 2 mg three times daily for 1 week.",
        options: [
          { t: "Acute dystonia: promethazine 25 mg IM (or diazepam 10 mg IV), then trihexyphenidyl 2 mg three times daily for 1 week", ok: true, why: "This is the treatment for antipsychotic-induced acute dystonia.", ref: "Bhutan STG 2024 §10.3" },
          { t: "More haloperidol: she is agitated again", ok: false, harm: 25, why: "Haloperidol caused the dystonia; more worsens it." },
          { t: "It is attention-seeking; ignore it", ok: false, harm: 25, why: "Acute dystonia is a drug reaction that is painful and frightening and needs treatment." },
          { t: "Stop all medicine and send her home", ok: false, harm: 25, why: "Her mania still needs treatment; the dystonia is treated and the drug reviewed." }
        ] },
      { type: "choose", tag: "Long term", q: "She is calming on risperidone. Her family asks about valproate because a cousin takes it.", sec: "manage",
        teach: "Continue the antipsychotic that worked. Valproate is not for women or girls who could become pregnant (major birth defects and developmental harm); under 55, two specialists must agree. Carbamazepine (the NEML bipolar medicine) reduces hormonal contraception. Lithium is not on the NEML.",
        options: [
          { t: "Continue the antipsychotic that worked; avoid valproate because she could become pregnant", ok: true, why: "The drug that worked is continued, and valproate causes major birth defects.", ref: "NICE CG185" },
          { t: "Valproate as first choice", ok: false, harm: 25, pit: "valproate", why: "Valproate is avoided in women who could become pregnant." },
          { t: "Lithium bought in India without level monitoring", ok: false, harm: 25, why: "Lithium needs a reliable supply and level monitoring; it is not on the NEML." },
          { t: "Stop all medicine once she is calm", ok: false, harm: 25, pit: "stop-early", why: "Stopping early leads to high relapse rates." }
        ] },
      { type: "choose", tag: "Duration", q: "How long should she stay on treatment? (This is her second episode.)", sec: "manage",
        teach: "Bhutan STG: first episode at least 1 year; 2–3 episodes at least 5 years; more than 3 episodes life-long. Stopping: taper over at least 4 weeks and watch for relapse for 2 years.",
        options: [
          { t: "At least 5 years (2–3 episodes)", ok: true, why: "With two episodes the STG minimum is 5 years.", ref: "Bhutan STG 2024" },
          { t: "At least 1 year", ok: false, harm: 15, pit: "stop-early", why: "One year is the rule for a first episode; she has had two." },
          { t: "3 months, until she feels well", ok: false, harm: 25, pit: "stop-early", why: "Stopping after 3 months gives a high relapse rate." },
          { t: "Life-long from now", ok: false, harm: 5, why: "Life-long is the rule for more than 3 episodes; the minimum for her is 5 years." }
        ] },
      { type: "choose", tag: "Lithium toxicity", q: "A different patient on lithium from India has vomiting, diarrhoea, a coarse tremor and confusion.", sec: "scenarios",
        teach: "Suspect lithium toxicity: stop lithium, urgent lithium level and U&E, IV fluids, refer. NSAIDs raise lithium levels.",
        options: [
          { t: "Stop lithium, urgent lithium level and U&E, IV fluids, refer", ok: true, why: "Vomiting, diarrhoea, coarse tremor and confusion suggest lithium toxicity.", ref: "Chapter" },
          { t: "Ibuprofen and an antiemetic; continue lithium", ok: false, harm: 30, why: "NSAIDs raise lithium levels and lithium must be stopped." },
          { t: "Give an extra lithium dose: she vomited her tablets", ok: false, harm: 30, why: "These are signs of toxicity, not missed doses." },
          { t: "Gastroenteritis: oral rehydration at home", ok: false, harm: 25, why: "Coarse tremor and confusion with lithium must be treated as toxicity." }
        ] },
      { type: "choose", tag: "Lithium level", q: "If the referral centre starts lithium for her one day, what target level and monitoring?", sec: "manage",
        teach: "NICE: lithium level 0.6–0.8 mmol/L (0.8–1.0 for a 6-month trial after relapse); level 1 week after starting and after each change, every 3 months in year 1, then every 6 months; U&E, calcium, eGFR and thyroid every 6 months.",
        options: [
          { t: "0.6–0.8 mmol/L, with levels at 1 week, after each change, 3-monthly in year 1 then 6-monthly", ok: true, why: "This is the NICE target and monitoring schedule.", ref: "NICE CG185" },
          { t: "1.5–2.0 mmol/L", ok: false, harm: 25, why: "This is far above the target range and risks toxicity." },
          { t: "6–8 mmol/L", ok: false, harm: 30, why: "This is a tenfold error and would be lethal." },
          { t: "No levels needed if she feels fine", ok: false, harm: 25, why: "Lithium has a narrow range and needs regular levels." }
        ] },
      { type: "choose", tag: "Relapse plan", multi: true, q: "Before discharge, what do she and her family learn? Select all that apply.", sec: "manage",
        teach: "Psychoeducation for the person and family: early warning signs (less sleep, more talk, irritability, spending), sleep routine, no alcohol or drugs, adherence, crisis plan; help with debts and work. Never amitriptyline for insomnia.",
        options: [
          { t: "Early warning signs: less sleep, more talk, irritability, spending", ok: true, why: "Acting on early signs is the core of relapse prevention.", ref: "NICE CG185" },
          { t: "Regular sleep, no alcohol or drugs, keep taking the medicine", ok: true, why: "Sleep loss, substances and missed medicine trigger relapse." },
          { t: "A crisis plan and help with the debt", ok: true, why: "A crisis plan and practical help protect her and the family." },
          { t: "Amitriptyline if she cannot sleep", ok: false, harm: 20, pit: "antidepressant", why: "Amitriptyline can trigger mania; the STG warns against it in bipolar disorder." }
        ] }
    ],
    debrief: "<ul><li>Ask every depressed patient about past highs (4 days or more of overactivity or little sleep).</li><li>Mania: stop the antidepressant, give an antipsychotic (risperidone 2–6 mg/day, +2 mg every 3 days, max 12).</li><li>Failed de-escalation: haloperidol 10 mg IM + promethazine 25–50 mg IM, repeat after 1 h, max 3/day (diazepam if alcohol-dependent).</li><li>Acute dystonia: promethazine 25 mg IM, then trihexyphenidyl 2 mg TDS × 1 week.</li><li>No valproate in women who could become pregnant; no amitriptyline; no lamotrigine for mania.</li><li>Duration: 1st episode ≥1 year, 2–3 episodes ≥5 years, >3 life-long. Lithium 0.6–0.8 mmol/L; NSAIDs raise levels.</li></ul>"
  });

  /* ===================== 4. Acute porphyria attack ===================== */
  add({
    id: "porphyria-third-admission", chapter: "acute-porphyria", chapterTitle: "Porphyrias — Acute Attacks and Porphyria Cutanea Tarda",
    title: "Third admission, soft belly", teaser: "A 24-year-old's third admission with severe abdominal pain. The scans were normal twice. The abdomen is soft, the urine is dark and her arms are getting weak. The surgeon is asking about a laparotomy.", specialty: "Internal Medicine", hue: 350, level: 3, diff: 4, band: 4,
    badge: "Soft Belly, Loud Pain", diagnosis: "Acute porphyria attack (likely acute intermittent porphyria) triggered by trimethoprim and fasting, with weakness and hyponatraemia",
    patient: "Woman, 24 years, 50 kg", setting: "Regional referral hospital, Gelephu",
    vitals: { Pulse: "118", BP: "160/100", Temp: "37.0 °C", SpO2: "97%" }, start: 60, target: 137,
    decay: { grace: 132, every: 10, drop: 3, why: "Neurotoxic precursors keep damaging nerves until the attack is switched off." },
    objectives: [
      { t: "Recognise an acute attack and confirm it with urine PBG", stages: [3] },
      { t: "Switch off the attack: stop triggers, early heme by weight, safe carbohydrate", stages: [4, 5, 6] },
      { t: "Treat pain, seizures and weakness with safe drugs and close monitoring", stages: [7, 8, 9] },
      { t: "Prevent the next attack and recognise PCT", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "laparotomy", t: "Operating on severe pain with a soft abdomen before testing urine PBG." },
      { id: "wait-heme", t: "Waiting for weakness to spread before giving heme." },
      { id: "d5", t: "Giving large volumes of 5% dextrose (severe hyponatraemia)." },
      { id: "phenytoin", t: "Treating a seizure in an attack with phenytoin or a barbiturate." },
      { id: "hcq-full", t: "Full-dose hydroxychloroquine for porphyria cutanea tarda." }
    ],
    intro: "<p>A <b>24-year-old woman</b> has severe abdominal pain, vomiting and constipation for 2 days. This is her <b>third admission</b> this year; <b>two ultrasounds and a CT were normal</b>. She is crying with pain, but the surgeon finds a soft abdomen. The nurse shows you a <b>dark red-brown urine</b> sample.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain and previous episodes", a: "Severe, diffuse; <b>third episode</b>; earlier ones came <b>just before her periods</b>.", k: "key", min: 1, why: "Recurrent unexplained pain, often in the luteal phase, is typical of acute porphyria in women after puberty.", sec: "presentation" },
        { t: "New medicines, fasting, alcohol", a: "<b>Co-trimoxazole for a UTI 5 days ago</b>; <b>fasting to lose weight</b> for 2 weeks.", k: "key", min: 1, why: "Trimethoprim is a named trigger, and fasting switches on ALA synthase.", sec: "patho" },
        { t: "Urine colour", a: "<b>Red-brown since yesterday</b>; normal before.", k: "key", min: 1, why: "Red or red-brown urine not present before the attack is the cardinal urine sign.", sec: "presentation" },
        { t: "Family history", a: "An aunt had 'unexplained paralysis' after an operation.", k: "ok", min: 1, why: "Acute porphyrias are autosomal dominant with low penetrance.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Soft and non-tender</b> despite severe pain; no guarding; quiet bowel sounds.", k: "key", min: 1, why: "Pain out of proportion to a soft, non-tender abdomen is typical of an attack.", sec: "presentation" },
        { t: "Pulse and BP", a: "<b>Pulse 118, BP 160/100.</b>", k: "key", min: 1, why: "Tachycardia and hypertension are autonomic features of an attack.", sec: "presentation" },
        { t: "Power, reflexes, bulbar function", a: "<b>Proximal arm weakness 4/5</b>; reflexes reduced; swallow normal.", k: "key", min: 1, why: "Motor neuropathy can progress to tetraplegia and respiratory failure.", sec: "presentation" },
        { t: "Mental state", a: "Anxious; has not slept for 2 nights.", k: "ok", min: 1, why: "Insomnia, anxiety and agitation are common CNS features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Rapid urine PBG screen", tier: 2, tat: 20, a: "<b>Positive.</b>", k: "key", why: "A rapid urine PBG screen is the first test in unexplained severe abdominal pain with these features.", sec: "invest" },
        { t: "Quantitative urine PBG, ALA and creatinine (same random sample)", tier: 3, tat: 120, a: "<b>PBG and ALA both far above 10 mg/g creatinine.</b>", k: "key", why: "PBG and ALA over 10 mg/g creatinine on one random sample confirm an attack; no 24-h collection is needed.", sec: "invest" },
        { t: "Sodium, magnesium, renal and liver function", tier: 2, tat: 60, a: "<b>Na 126 mmol/L</b>; <b>Mg low</b>; creatinine normal.", k: "key", why: "Hyponatraemia and low magnesium are common and provoke seizures.", sec: "invest" },
        { t: "Lipase and ECG", tier: 2, tat: 60, a: "Lipase normal; sinus tachycardia.", k: "ok", why: "A minority develop pancreatitis; the ECG checks the tachycardia.", sec: "invest" },
        { t: "24-hour urine collection", tier: 2, tat: 120, a: "Started; result in 2 days.", k: "low", why: "A 24-hour collection is not needed; a random sample with creatinine is enough.", sec: "invest" },
        { t: "Repeat CT abdomen", tier: 3, tat: 90, a: "Normal again.", k: "low", why: "Two normal scans already; the urine test is what makes the diagnosis.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The surgeon offers a diagnostic laparotomy. What is the diagnosis?", sec: "presentation",
        teach: "Severe pain with a soft non-tender abdomen, vomiting, constipation, tachycardia, hypertension, red-brown urine and limb weakness in a young woman after a new drug or fasting = acute porphyria attack until urine PBG says otherwise. Surgery and fasting worsen the attack.",
        options: [
          { t: "Acute porphyria attack triggered by trimethoprim and fasting: no laparotomy", ok: true, why: "Positive PBG with PBG and ALA over 10 mg/g creatinine confirms an attack; surgery would worsen it.", ref: "Merck 2026" },
          { t: "Surgical acute abdomen: proceed to laparotomy", ok: false, harm: 30, pit: "laparotomy", why: "Surgery and fasting worsen the attack; the abdomen is soft and the urine test is positive." },
          { t: "Guillain–Barré syndrome", ok: false, harm: 15, why: "GBS lacks the abdominal pain and dark urine; PBG is positive." },
          { t: "Functional pain: discharge with reassurance", ok: false, harm: 30, why: "Weakness, hyponatraemia and positive PBG are a dangerous organic illness." }
        ] },
      { type: "choose", tag: "Switch it off", q: "She has weakness and a sodium of 126. What is the key treatment, and the dose for 50 kg?", sec: "manage",
        teach: "IV heme (hematin or heme arginate) 3–4 mg/kg once daily for 4 days, started immediately in severe attacks, electrolyte imbalance or any weakness. 50 kg × 3–4 mg/kg = 150–200 mg daily. Heme is not on the NEML: arrange it at once; give dextrose meanwhile.",
        options: [
          { t: "IV heme 150–200 mg once daily for 4 days (3–4 mg/kg), started now", ok: true, why: "Weakness and hyponatraemia mean heme at once; 3–4 mg/kg × 50 kg = 150–200 mg.", ref: "Merck 2026" },
          { t: "Dextrose only; give heme if the weakness reaches her legs", ok: false, harm: 25, pit: "wait-heme", why: "Delay means worse and slower nerve recovery; weakness is already an indication." },
          { t: "IV heme 1,500–2,000 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "A single dose of heme", ok: false, harm: 15, why: "Heme is given once daily for 4 days." }
        ] },
      { type: "choose", tag: "Triggers", q: "What about her medicines and diet?", sec: "manage",
        teach: "Stop every possible trigger and check each drug against a porphyria drug database (drugs-porphyria.org). Trimethoprim, barbiturates, phenytoin and progesterone are named triggers. No fasting.",
        options: [
          { t: "Stop co-trimoxazole, check every drug in a porphyria database, end the fast", ok: true, why: "Trimethoprim and fasting switch on ALA synthase and drive the attack.", ref: "Merck 2026" },
          { t: "Finish the co-trimoxazole course first", ok: false, harm: 25, why: "Trimethoprim is a named trigger and must be stopped." },
          { t: "Keep her nil by mouth for a possible operation", ok: false, harm: 25, why: "Fasting is a trigger; carbohydrate helps switch the attack off." },
          { t: "Start a progestogen pill to stop her periods", ok: false, harm: 25, why: "Progesterone and related steroids are named triggers." }
        ] },
      { type: "choose", tag: "Carbohydrate", q: "She is vomiting. How do you give carbohydrate while heme is arranged?", sec: "manage",
        teach: "Dextrose 300–500 g/day: orally if not vomiting; otherwise 3 L of 10% over 24 h (125 mL/h) via a central line = 300 g, or 1 L of 50% = 500 g, to avoid fluid overload and hyponatraemia. Avoid hypotonic fluids.",
        options: [
          { t: "10% dextrose 3 L over 24 h (125 mL/h) via a central line, or 50% dextrose 1 L", ok: true, why: "3 L of 10% gives 300 g and 1 L of 50% gives 500 g without a large free-water load.", ref: "Merck 2026" },
          { t: "5% dextrose 6 L over 24 hours", ok: false, harm: 30, pit: "d5", why: "Large volumes of 5% dextrose cause severe hyponatraemia, and her sodium is already 126." },
          { t: "10% dextrose 300 mL over 24 hours", ok: false, harm: 20, why: "300 mL of 10% is only 30 g, a tenth of the minimum." },
          { t: "No carbohydrate until the pain settles", ok: false, harm: 20, why: "Glucose switches ALA synthase off; withholding it prolongs the attack." }
        ] },
      { type: "choose", tag: "Pain", q: "She is screaming with pain and vomiting. What do you give?", sec: "drugs",
        teach: "Opioids (morphine) for pain and ondansetron for vomiting: non-porphyrinogenic drugs only. Check every other drug in the database.",
        options: [
          { t: "Morphine for pain and ondansetron for vomiting", ok: true, why: "These are listed as safe symptom treatments in an attack.", ref: "Merck 2026" },
          { t: "No opioids: this is her third admission, she is drug-seeking", ok: false, harm: 25, why: "The pain is real and severe; opioids are the treatment." },
          { t: "Phenobarbital to sedate her", ok: false, harm: 30, why: "Barbiturates are named triggers and fuel the attack." },
          { t: "No analgesia until the porphyrin lab confirms the type", ok: false, harm: 20, why: "Treatment is the same whatever the type; she needs analgesia now." }
        ] },
      { type: "choose", tag: "Seizure", q: "Day 2: she has a generalised seizure. Sodium is 124.", sec: "manage",
        teach: "Seizures in an attack: correct sodium and magnesium; levetiracetam appears safe. Many other antiseizure drugs, including phenytoin and barbiturates, worsen attacks.",
        options: [
          { t: "Correct sodium and magnesium; levetiracetam", ok: true, why: "Low sodium and magnesium provoke seizures, and levetiracetam appears safe.", ref: "Merck 2026" },
          { t: "Phenytoin loading", ok: false, harm: 30, pit: "phenytoin", why: "Phenytoin (a hydantoin) is a named trigger." },
          { t: "Phenobarbital", ok: false, harm: 30, pit: "phenytoin", why: "Barbiturates fuel the attack." },
          { t: "A bolus of 5% dextrose", ok: false, harm: 20, pit: "d5", why: "Hypotonic fluid lowers the sodium further." }
        ] },
      { type: "choose", tag: "Watch", q: "What monitoring does she need?", sec: "manage",
        teach: "Monitor heart rate, BP, fluid balance, electrolytes including magnesium, neurological status, bladder, muscle power, reflexes, respiratory function and SpO2 continuously. Bulbar involvement can cause respiratory failure: rising weakness or bulbar signs need a setting that can ventilate.",
        options: [
          { t: "Power, bulbar signs, respiratory function, SpO2, bladder, electrolytes; move to a unit that can ventilate if weakness rises or bulbar signs appear", ok: true, why: "Weakness can reach the bulbar and respiratory muscles.", ref: "Merck 2026" },
          { t: "Daily pulse and BP only", ok: false, harm: 20, why: "Neurological and respiratory decline would be missed." },
          { t: "Check power once a week", ok: false, harm: 20, why: "Weakness can progress to respiratory failure within days." },
          { t: "SpO2 alone; it will fall early", ok: false, harm: 15, why: "SpO2 alone misses falling power and respiratory function, which must be monitored directly." }
        ] },
      { type: "choose", tag: "Discharge", multi: true, q: "She recovers. What goes in her discharge plan? Select all that apply.", sec: "followup",
        teach: "Carrier card and medical alert; trigger list; high-carbohydrate diet, no crash diets or fasting; check every new drug; genetic testing offered to first-degree relatives; contraception planned with a specialist.",
        options: [
          { t: "Carrier card, medical alert and a trigger list", ok: true, why: "Every future prescriber must know.", ref: "Merck 2026" },
          { t: "No fasting or crash diets; regular carbohydrate", ok: true, why: "Fasting triggers attacks." },
          { t: "Genetic testing offered to first-degree relatives", ok: true, why: "Carrier relatives can then avoid triggers." },
          { t: "Any antibiotic is fine next time", ok: false, harm: 15, why: "Trimethoprim is a named trigger; every drug is checked." },
          { t: "Start a progestogen-only pill for contraception now", ok: false, harm: 15, why: "Progestogens may provoke attacks; contraception is planned with a specialist." }
        ] },
      { type: "choose", tag: "Recurrent", q: "A year later she has 4 attacks a year, each just before her period.", sec: "manage",
        teach: "Recurrent attacks in adults: givosiran 2.5 mg/kg SC monthly, or prophylactic heme before predictable attacks; premenstrual attacks: GnRH agonist plus low-dose oestrogen. Refractory disease: liver transplant.",
        options: [
          { t: "Specialist: givosiran 2.5 mg/kg SC monthly (125 mg at 50 kg) or prophylactic heme before her periods", ok: true, why: "These prevent recurrent attacks; 2.5 mg/kg × 50 kg = 125 mg.", ref: "Merck 2026" },
          { t: "A progestogen pill to stop her periods", ok: false, harm: 20, why: "Progestogens may worsen attacks." },
          { t: "Phenobarbital prophylaxis", ok: false, harm: 30, why: "Barbiturates trigger attacks." },
          { t: "Givosiran 25 mg/kg SC monthly", ok: false, harm: 25, why: "This is a tenfold overdose." }
        ] },
      { type: "choose", tag: "PCT", q: "A different patient: a 55-year-old heavy drinker with blisters, erosions and milia on the backs of his hands. Urine PBG is normal.", sec: "manage",
        teach: "Porphyria cutanea tarda: test hepatitis C, HIV, iron and ferritin; stop alcohol and smoking; phlebotomy or LOW-dose hydroxychloroquine 100–125 mg twice a week; higher doses damage the liver.",
        options: [
          { t: "PCT: test HCV, HIV, ferritin; stop alcohol; phlebotomy or hydroxychloroquine 100–125 mg twice a week", ok: true, why: "These treat PCT; low-dose hydroxychloroquine avoids liver damage.", ref: "Merck PCT 2025" },
          { t: "Hydroxychloroquine 200 mg twice daily", ok: false, harm: 25, pit: "hcq-full", why: "Full-dose hydroxychloroquine causes hepatitis and worse porphyria." },
          { t: "IV heme for 4 days", ok: false, harm: 15, why: "PCT has no acute attacks; heme is for acute porphyrias." },
          { t: "Ordinary UVB sunscreen is all he needs", ok: false, harm: 15, why: "Ordinary UVB sunscreens do not help; clothing and zinc or titanium creams do, alongside treatment." }
        ] }
    ],
    debrief: "<ul><li>Severe pain + soft abdomen + dark urine + tachycardia/hypertension + weakness → urine PBG before any laparotomy.</li><li>PBG and ALA >10 mg/g creatinine on a random sample confirm the attack.</li><li>IV heme 3–4 mg/kg daily × 4 days at once if severe, weak or hyponatraemic (50 kg → 150–200 mg); not on NEML.</li><li>Dextrose 300–500 g/day: 3 L of 10% via central line or 1 L of 50%; no large volumes of 5%.</li><li>Stop triggers (trimethoprim, fasting, progestogens); morphine, ondansetron; levetiracetam for seizures (no phenytoin or barbiturates).</li><li>Watch power, bulbar and respiratory function. PCT: low-dose HCQ 100–125 mg twice weekly.</li></ul>"
  });

  /* ===================== 5. Bronchiectasis after TB: a flare and new Pseudomonas ===================== */
  add({
    id: "bronchiectasis-posttb-mongar", chapter: "bronchiectasis-adult", chapterTitle: "Bronchiectasis — adults",
    title: "A cup of sputum every morning", teaser: "A 52-year-old farmer 'cured' of TB 15 years ago still coughs up a cup of sputum every morning. This is his fourth flare this year. Old TB lungs hide new TB, and short courses breed the next flare.", specialty: "Respiratory Medicine", hue: 195, level: 3, diff: 4, band: 4,
    badge: "Culture First, Fourteen Days", diagnosis: "Post-TB bronchiectasis exacerbation, with first growth of Pseudomonas aeruginosa and frequent exacerbations",
    patient: "Man, 52 years, 48 kg", setting: "Eastern regional referral hospital, Mongar",
    vitals: { Temp: "38.2 °C", RR: "24", SpO2: "93% (air)", Pulse: "102" }, start: 65, target: 136,
    decay: { grace: 131, every: 12, drop: 2, why: "Each untreated day of a flare damages more airway." },
    objectives: [
      { t: "Exclude TB and send sputum culture before antibiotics", stages: [3, 4] },
      { t: "Treat the flare for the right length and eradicate new Pseudomonas safely", stages: [5, 6, 7] },
      { t: "Prevent flares: cause bundle, severity, long-term antibiotic rules", stages: [8, 9, 10] },
      { t: "Set up daily stable-state care", stages: [11, 12] }
    ],
    pitfalls: [
      { id: "tb-missed", t: "Calling a new illness in an old-TB patient a bronchiectasis flare without sputum AFB / GeneXpert." },
      { id: "no-culture", t: "Starting antibiotics without sending sputum for culture." },
      { id: "short-course", t: "Short antibiotic courses for heavy sputum or Pseudomonas." },
      { id: "ntm", t: "Starting a long-term macrolide without a negative NTM culture." },
      { id: "dnase", t: "Using recombinant DNase in non-CF bronchiectasis." }
    ],
    intro: "<p>A <b>52-year-old farmer</b> was treated for <b>pulmonary TB 15 years ago</b>. Since then he has coughed up thick sputum every morning. For <b>5 days</b> the sputum has been <b>more, thicker and green</b>, and he is breathless with fever. He has been treated for 'pneumonia' <b>three times this year</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sputum and breathlessness now", a: "<b>5 days</b> of more, thicker, green sputum; more breathless; fever.", k: "key", min: 1, why: "A clear worsening of cough, sputum and breathlessness is an exacerbation needing a change in treatment.", sec: "presentation" },
        { t: "TB history; weight loss, night sweats, blood", a: "TB treated and completed 15 years ago. <b>No night sweats; weight stable</b>; no blood.", k: "key", min: 1, why: "New TB or relapse hides in old damage; weight loss and night sweats would raise suspicion.", sec: "populations" },
        { t: "Flares and treatment this year", a: "<b>3 flares this year</b>, each treated with 5 days of amoxicillin; <b>no sputum was ever sent</b>.", k: "key", min: 1, why: "Three or more flares a year prompts prevention, and later choices are blind without cultures.", sec: "manage" },
        { t: "Smoke exposure and medicines", a: "Ex-smoker; <b>wood stove</b> in the kitchen. Takes <b>deriphyllin SR 300 mg daily</b>.", k: "ok", min: 1, why: "Kitchen smoke worsens disease, and theophylline interacts with ciprofloxacin.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vital signs", a: "38.2 °C; RR 24; <b>SpO2 93% on air</b>; pulse 102.", k: "key", min: 1, why: "These set the severity and whether he needs admission.", sec: "manage" },
        { t: "Chest and hands", a: "<b>Coarse crackles at both bases</b>; <b>clubbing</b>; thin.", k: "key", min: 1, why: "Coarse crackles and clubbing fit established bronchiectasis.", sec: "presentation" },
        { t: "Signs of cor pulmonale", a: "JVP not raised; no ankle oedema.", k: "ok", min: 1, why: "Cor pulmonale marks advanced disease.", sec: "complications" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Sputum Gram stain and culture (before antibiotics)", tier: 2, tat: 120, a: "Sent. Result in 48–72 hours.", k: "key", why: "Sputum culture before antibiotics at every flare guides later treatment.", sec: "invest" },
        { t: "Sputum AFB and GeneXpert", tier: 2, tat: 120, a: "<b>Negative.</b>", k: "key", why: "Active TB must be excluded whenever symptoms change in an old-TB lung.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Tram-lines and ring shadows in both lower lobes</b>; no new cavity.", img: IMG.bronchCxr, k: "key", why: "The X-ray can suggest bronchiectasis and looks for new consolidation or a cavity.", sec: "invest" },
        { t: "CBC and CRP", tier: 2, tat: 60, a: "WBC 13.5; CRP 48.", k: "ok", why: "Supports infection and gives a baseline.", sec: "invest" },
        { t: "Thin-section CT chest today", tier: 3, tat: 120, a: "Radiology asks to defer until he is stable.", k: "low", why: "Thin-section CT confirms bronchiectasis but is done when the patient is clinically stable.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is going on?", sec: "ddx",
        teach: "In Bhutan bronchiectasis usually follows TB. When symptoms change, sputum AFB / GeneXpert excludes TB relapse before calling it a flare.",
        options: [
          { t: "Exacerbation of post-TB bronchiectasis (TB excluded by AFB and GeneXpert)", ok: true, why: "More, purulent sputum with breathlessness and fever, negative GeneXpert and bronchiectatic changes fit a flare.", ref: "BTS 2019" },
          { t: "TB relapse: restart TB treatment", ok: false, harm: 20, pit: "tb-missed", why: "AFB and GeneXpert are negative; TB treatment needs proof." },
          { t: "Lung abscess", ok: false, harm: 10, why: "No single cavity with a fluid level." },
          { t: "Lung cancer", ok: false, harm: 10, why: "No new haemoptysis or localised collapse; this is a flare." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "No previous culture exists. What antibiotic and for how long?", sec: "manage",
        teach: "Send sputum first. No previous culture: amoxicillin 500 mg three times daily (co-trimoxazole 960 mg twice daily if allergic) — STG. Duration: 14 days is standard for a moderate–severe flare with heavy sputum (BTS/ERS); the STG's 7–10 days suits a mild flare in mild disease.",
        options: [
          { t: "Sputum already sent; amoxicillin 500 mg three times daily for 14 days", ok: true, why: "Heavy sputum with fever and SpO2 93% is not a mild flare, so 14 days is standard.", ref: "BTS 2019; Bhutan STG 2024" },
          { t: "Amoxicillin 500 mg three times daily for 5 days", ok: false, harm: 15, pit: "short-course", why: "Five-day courses for heavy sputum relapse and breed resistance." },
          { t: "Amoxicillin 5 g three times daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Antibiotics without sending sputum, to save time", ok: false, harm: 15, pit: "no-culture", why: "Without culture, every later choice is blind." }
        ] },
      { type: "choose", tag: "Pseudomonas", q: "Day 3: no better. Sputum grows <b>Pseudomonas aeruginosa</b> for the first time, sensitive to ciprofloxacin.", sec: "manage",
        teach: "First (or new) growth of P. aeruginosa in a deteriorating patient: offer eradication with ciprofloxacin 500–750 mg twice daily for 2 weeks and repeat the culture. Second line: 2 weeks of IV anti-pseudomonal beta-lactam ± aminoglycoside, then 3 months of nebulised antibiotic. Always 14 days for Pseudomonas.",
        options: [
          { t: "Switch to ciprofloxacin 500–750 mg twice daily for 2 weeks (eradication) and repeat the culture", ok: true, why: "New Pseudomonas in a deteriorating patient is eradicated with 2 weeks of ciprofloxacin.", ref: "BTS 2019" },
          { t: "Continue amoxicillin: he only needs more time", ok: false, harm: 20, why: "Amoxicillin does not cover Pseudomonas and he is not improving." },
          { t: "Ciprofloxacin 500 mg twice daily for 5 days", ok: false, harm: 15, pit: "short-course", why: "Pseudomonas always needs 14 days." },
          { t: "Ciprofloxacin 5,000 mg twice daily", ok: false, harm: 30, why: "This is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Interaction", q: "He takes deriphyllin SR 300 mg daily. What do you do now that he is on ciprofloxacin?", sec: "drugs",
        teach: "Deriphyllin contains theophylline; ciprofloxacin and macrolides raise theophylline levels. Watch for toxicity and prefer an inhaled bronchodilator for breathlessness and before physiotherapy.",
        options: [
          { t: "Watch for theophylline toxicity (ciprofloxacin raises levels) and prefer an inhaled bronchodilator", ok: true, why: "Ciprofloxacin raises theophylline levels; inhaled salbutamol is the preferred bronchodilator.", ref: "Chapter" },
          { t: "Double the deriphyllin for his breathlessness", ok: false, harm: 25, why: "Levels are already rising with ciprofloxacin; doubling risks toxicity." },
          { t: "No issue: the two drugs do not interact", ok: false, harm: 15, why: "Ciprofloxacin raises theophylline levels." },
          { t: "Stop the ciprofloxacin to protect the deriphyllin", ok: false, harm: 20, why: "Pseudomonas eradication matters more; the bronchodilator is reviewed instead." }
        ] },
      { type: "choose", tag: "On the ward", q: "What airway care while he is admitted?", sec: "manage",
        teach: "Step up airway clearance: daily physiotherapy for admitted patients (active cycle of breathing or oscillating PEP), a short-acting bronchodilator before sessions. Never recombinant DNase in non-CF bronchiectasis; inhaled steroids are not routine.",
        options: [
          { t: "Daily physiotherapist-led airway clearance, with inhaled salbutamol before sessions", ok: true, why: "Clearing pooled mucus is the cheapest and most effective treatment.", ref: "BTS 2019; ERS 2017" },
          { t: "Bed rest; no physiotherapy until the fever settles", ok: false, harm: 15, why: "Admitted patients should see the physiotherapist daily." },
          { t: "Nebulised recombinant DNase", ok: false, harm: 20, pit: "dnase", why: "DNase is never used in non-CF bronchiectasis." },
          { t: "Routine inhaled corticosteroid", ok: false, harm: 10, why: "Inhaled steroids are only for coexisting asthma or COPD." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "At the referral centre, what cause tests make up the minimum bundle? Select all that apply.", sec: "invest",
        teach: "ERS minimum aetiology bundle: differential blood count, serum IgG, IgA and IgM, and tests for ABPA (total IgE, aspergillus-specific IgE or skin test); sputum culture including mycobacteria. Targeted CF, PCD and HIV tests as indicated.",
        options: [
          { t: "Full blood count with differential", ok: true, why: "Part of the minimum bundle.", ref: "ERS 2017" },
          { t: "Serum IgG, IgA and IgM", ok: true, why: "Immune deficiency is a treatable cause.", ref: "ERS 2017" },
          { t: "Total IgE and aspergillus-specific IgE", ok: true, why: "ABPA is a treatable cause.", ref: "ERS 2017" },
          { t: "Sweat test for everyone", ok: false, harm: 5, why: "CF testing is targeted: young onset, infertility, malabsorption, pancreatitis." },
          { t: "No tests: post-TB explains it", ok: false, harm: 10, why: "Even with a likely cause, the minimum bundle can find a second, treatable one." }
        ] },
      { type: "choose", tag: "FACED", q: "When stable: FEV1 45% predicted, age 52, no chronic Pseudomonas yet, 4 lobes on CT, mMRC grade III. FACED score?", sec: "staging",
        teach: "FACED: FEV1 <50% = 2; age >70 = 2; chronic P. aeruginosa = 1; more than 2 lobes = 1; mMRC III–IV = 1. 0–2 mild, 3–4 moderate, 5–7 severe. Here 2 + 0 + 0 + 1 + 1 = 4.",
        options: [
          { t: "4: moderate", ok: true, why: "FEV1 45% (2) + age 52 (0) + no chronic Pseudomonas (0) + 4 lobes (1) + mMRC III (1) = 4.", ref: "BTS 2019" },
          { t: "2: mild", ok: false, harm: 10, why: "FEV1 under 50% alone scores 2, and lobes and dyspnoea add 2 more." },
          { t: "6: severe", ok: false, harm: 10, why: "He scores 0 for age (52) and 0 for Pseudomonas, so the total is 4." },
          { t: "7: severe", ok: false, harm: 10, why: "7 needs age over 70 and chronic Pseudomonas, which he does not have." }
        ] },
      { type: "choose", tag: "Prevent flares", q: "Four flares this year despite good physiotherapy. What prevention?", sec: "manage",
        teach: "Three or more exacerbations a year: consider long-term antibiotics (specialist). No Pseudomonas: azithromycin or erythromycin; chronic Pseudomonas: inhaled colistin first. Before a macrolide: at least one negative NTM culture and caution with hearing loss or balance problems. Stay on one antibiotic rather than rotating monthly. Oral azithromycin is not on NEML; erythromycin is.",
        options: [
          { t: "Specialist long-term macrolide after at least one negative NTM culture and a hearing and balance check", ok: true, why: "Macrolides reduce flares, but NTM must be excluded first to avoid macrolide-resistant NTM.", ref: "BTS 2019; ERS 2017" },
          { t: "Start azithromycin today, no further tests", ok: false, harm: 20, pit: "ntm", why: "Without a negative NTM culture, macrolide-resistant NTM can result." },
          { t: "Rotate a different antibiotic every month", ok: false, harm: 15, why: "Stay on one antibiotic rather than rotating monthly." },
          { t: "Nothing more can be done", ok: false, harm: 15, why: "Long-term antibiotics are an option for three or more flares a year." }
        ] },
      { type: "choose", tag: "Stable care", multi: true, q: "What goes in his long-term plan? Select all that apply.", sec: "manage",
        teach: "Every patient: daily airway clearance, pulmonary rehabilitation and exercise (mMRC ≥1), stop smoke exposure (including kitchen smoke), good nutrition, annual influenza and pneumococcal vaccines, written self-management plan with early sputum culture at flares.",
        options: [
          { t: "Airway clearance every day (postural drainage twice daily if no physiotherapist)", ok: true, why: "Daily clearance breaks the vicious cycle.", ref: "Bhutan STG 2024" },
          { t: "Pulmonary rehabilitation and exercise", ok: true, why: "Recommended for anyone limited by breathlessness." },
          { t: "Annual influenza and pneumococcal vaccines", ok: true, why: "Vaccines reduce infective flares." },
          { t: "Better kitchen ventilation or a cleaner stove, and good nutrition", ok: true, why: "Avoiding kitchen smoke and good nutrition are part of STG care." },
          { t: "A written plan, but keep sputum tests only for admissions", ok: false, harm: 10, why: "Sputum culture is sent at each flare and at review, not only on admission." }
        ] },
      { type: "choose", tag: "Old TB", q: "A different patient with old TB and bronchiectasis has 3 weeks of new fever, night sweats and weight loss.", sec: "scenarios",
        teach: "Old TB with new fever and weight loss: sputum AFB / GeneXpert and mycobacterial culture before calling it a bronchiectasis flare. New TB, relapse or NTM can hide in old damage.",
        options: [
          { t: "Sputum AFB / GeneXpert and mycobacterial culture before calling it a flare", ok: true, why: "TB relapse or NTM can hide in old damage.", ref: "Chapter" },
          { t: "Another 14-day amoxicillin course", ok: false, harm: 20, pit: "tb-missed", why: "Weight loss and night sweats need TB excluded first." },
          { t: "Long-term azithromycin", ok: false, harm: 20, pit: "ntm", why: "Mycobacterial infection must be excluded before any macrolide." },
          { t: "Reassure: old TB scars cause fever", ok: false, harm: 20, pit: "tb-missed", why: "New fever and weight loss are not explained by old scars." }
        ] }
    ],
    debrief: "<ul><li>Old TB + change in symptoms → sputum AFB / GeneXpert every time.</li><li>Sputum culture before antibiotics at every flare.</li><li>Flare: amoxicillin 500 mg TDS (STG); 14 days unless the flare and disease are mild.</li><li>New Pseudomonas, deteriorating: ciprofloxacin 500–750 mg BD × 2 weeks, repeat culture; watch theophylline levels.</li><li>Minimum cause bundle: CBC differential, IgG/IgA/IgM, IgE + aspergillus. FACED 0–2 mild, 3–4 moderate, 5–7 severe.</li><li>≥3 flares/year: specialist macrolide after a negative NTM culture and hearing check; no DNase; daily airway clearance, rehab, vaccines.</li></ul>"
  });
})();
