/* Clinical Quest cases, set 72 (17 Dec 2026): RESIDENT band 4, set 2 (session 37d0f154): Crohn disease versus intestinal TB, obstructive HCM, syphilis at antenatal booking, PAD with acute limb ischaemia, severe C. difficile.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    serp: {src: "images/cd-serpiginous-ulcer.jpg",cap: "Deep serpiginous ulcer with normal surrounding mucosa: typical of Crohn's disease (illustrative image)",by: "Jiri Pekhart (Wikimedia Commons uploader)",lic: "CC BY-SA 3.0",page: "https://commons.wikimedia.org/wiki/File:CD_serpiginous_ulcer.jpg"},
    palms: {src: "images/syphilis-palms.jpg",cap: "Secondary syphilis: round reddish-brown scaly macules on the palms",by: "CDC / Robert Sumpter (PHIL 6809)",lic: "Public domain",page: "https://commons.wikimedia.org/wiki/File:Secondary_Syphilis_on_palms_CDC_6809_lores.rsh.jpg"},
    abi: {src: "images/abi-test.jpg",cap: "Measuring the ankle–brachial index with cuffs and a Doppler probe",by: "National Heart, Lung, and Blood Institute",lic: "Public domain",page: "https://commons.wikimedia.org/wiki/File:Pad_abi.jpg"},
    gangrene: {src: "images/gangrene-foot.jpg",cap: "Dry gangrene of the toes: chronic limb-threatening ischaemia",by: "James Heilman, MD",lic: "CC BY-SA 3.0",page: "https://commons.wikimedia.org/wiki/File:GangreneFoot.JPG"}
  };

  /* ===================== 1. Crohn's disease versus intestinal TB ===================== */
  add({
    id: "crohns-not-tb-trashigang", chapter: "crohns-adult", chapterTitle: "Crohn's Disease — Adults (and Intestinal TB versus Crohn's)",
    title: "TB or Crohn's?", teaser: "A 24-year-old has lost 7 kg with right-sided pain and two perianal abscesses. In South Asia the great mimic is intestinal TB. Steroids for undiagnosed TB can kill; months of ATT for worsening Crohn's can too.", specialty: "Gastroenterology", hue: 25, level: 3, diff: 4, band: 4,
    badge: "Biopsy for Both", diagnosis: "Ileocolonic Crohn's disease with perianal disease (intestinal TB excluded)",
    patient: "Woman, 24 years, 45 kg", setting: "National referral hospital, Thimphu (JDWNRH), referred from Trashigang",
    vitals: { Pulse: "92", Temp: "37.3 °C", BP: "108/68", Weight: "45 kg (−7 kg)" }, start: 70, target: 139,
    decay: { grace: 134, every: 12, drop: 2, why: "Uncontrolled transmural inflammation moves towards stricture and fistula." },
    objectives: [
      { t: "Separate Crohn's disease from intestinal TB before any steroid", stages: [3, 4] },
      { t: "Induce and maintain remission with the right drugs and doses", stages: [5, 6, 7, 8] },
      { t: "Drain sepsis before immunosuppression", stages: [9, 10] },
      { t: "Run an ATT trial and a biologic safely", stages: [11, 12, 13] }
    ],
    pitfalls: [
      { id: "steroid-tb", t: "Giving steroids before TB has been excluded." },
      { id: "steroid-abscess", t: "Giving steroids before an abscess is drained." },
      { id: "5asa", t: "Using 5-ASA for Crohn's disease." },
      { id: "att-no-scope", t: "Calling it TB because symptoms improve on ATT, without a repeat colonoscopy." },
      { id: "smoking", t: "Not addressing smoking." }
    ],
    intro: "<p>A <b>24-year-old woman</b> has had <b>right lower abdominal pain</b>, three or four <b>non-bloody</b> loose stools a day and <b>7 kg weight loss over 8 months</b>. She had <b>two perianal abscesses drained</b> in the past year.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, stools, weight", a: "RIF pain worse after meals; 3–4 loose stools a day, no blood; <b>7 kg lost</b>.", k: "key", min: 1, why: "Right iliac fossa pain, diarrhoea and weight loss fit ileocaecal disease, Crohn's or TB.", sec: "presentation" },
        { t: "Perianal problems", a: "<b>Two perianal abscesses</b> drained this year.", k: "key", min: 1, why: "Perianal disease favours Crohn's disease over TB.", sec: "ddx" },
        { t: "Fever, night sweats, TB contact", a: "<b>No fever or night sweats; no TB contact.</b>", k: "key", min: 1, why: "Fever, night sweats, ascites and contact favour TB.", sec: "ddx" },
        { t: "Smoking and painkillers", a: "<b>Smokes about 10 cigarettes a day</b>; occasional ibuprofen.", k: "key", min: 1, why: "Smoking doubles relapse and surgery; NSAIDs cause flares.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "Tender fullness in the right iliac fossa; no guarding; no ascites.", k: "key", min: 1, why: "A tender mass can be inflamed bowel or an abscess, which must be excluded.", sec: "presentation" },
        { t: "Perianal area", a: "Healed scars and a skin tag; <b>no current abscess</b>.", k: "key", min: 1, why: "Perianal tags, fissures and fistulas point to Crohn's; an abscess needs drainage first.", sec: "presentation" },
        { t: "Mouth, eyes, joints", a: "Two aphthous mouth ulcers.", k: "ok", min: 1, why: "Mouth ulcers and extra-intestinal features favour Crohn's.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CBC, CRP, albumin", tier: 2, tat: 60, a: "<b>Hb 98 g/L, CRP 38, albumin 30 g/L.</b>", k: "key", why: "Activity, anaemia and nutrition.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Normal.</b>", k: "key", why: "Active or healed pulmonary TB (about a third of intestinal TB) favours TB.", sec: "invest" },
        { t: "Stool microscopy, culture, C. difficile", tier: 2, tat: 90, a: "Negative.", k: "key", why: "Infection is excluded.", sec: "invest" },
        { t: "Ileocolonoscopy: biopsies for histology AND AFB, GeneXpert, culture", tier: 3, tat: 120, a: "<b>Longitudinal ulcers</b> in the terminal ileum, patchy aphthae in the colon; <b>small non-caseating granulomas</b>; AFB and GeneXpert negative.", img: IMG.serp, k: "key", why: "In Bhutan every ileocaecal biopsy goes for AFB, GeneXpert and culture as well as histology.", sec: "pearls" },
        { t: "CT enterography", tier: 3, tat: 120, a: "<b>20 cm</b> thickened terminal ileum with a <b>comb sign</b>; <b>no node of 1 cm or more, no necrotic nodes</b>; no abscess.", k: "key", why: "Necrotic nodes are almost exclusive to TB; a long segment and comb sign favour Crohn's; an abscess must be excluded.", sec: "ddx" },
        { t: "IGRA", tier: 3, tat: 120, a: "Negative.", k: "ok", why: "Supportive only; a negative IGRA mildly favours Crohn's.", sec: "ddx" }
      ] },
      { type: "choose", tag: "TB or CD?", q: "How do you weigh intestinal TB against Crohn's?", sec: "ddx",
        teach: "No single test separates them except proof of TB. Perianal disease, longitudinal ulcers, a long segment, a comb sign and no large or necrotic nodes strongly favour Crohn's. An ATT trial is only for cases still uncertain after the full work-up.",
        options: [
          { t: "Crohn's strongly favoured: treat as Crohn's disease", ok: true, why: "Perianal disease, longitudinal ulcers, a long segment, comb sign and no necrotic nodes all point to Crohn's.", ref: "Kedia 2019" },
          { t: "Intestinal TB: start 2HRZE/4HR", ok: false, harm: 20, why: "Nothing proves TB, and every feature favours Crohn's; months of ATT delay treatment." },
          { t: "Still uncertain: ATT trial", ok: false, harm: 10, why: "An ATT trial is for genuine uncertainty; here the features strongly favour Crohn's." },
          { t: "Ulcerative colitis", ok: false, harm: 15, why: "Ileal disease, skip lesions and perianal disease are not UC." }
        ] },
      { type: "choose", tag: "Before steroids", q: "Before her first steroid dose, what must already be done?", sec: "manage",
        teach: "Exclude TB (biopsy for AFB, GeneXpert, culture; chest X-ray) and exclude an abscess (CT) before any steroid. Patients must not buy steroids from the pharmacy on their own.",
        options: [
          { t: "TB tests on biopsies and chest X-ray, and CT showing no abscess", ok: true, why: "Steroids given to TB cause dissemination, and to an abscess they mask sepsis.", ref: "BSG 2019" },
          { t: "Nothing: she is clearly Crohn's from the history", ok: false, harm: 25, pit: "steroid-tb", why: "Steroids without excluding TB risk disseminated TB." },
          { t: "A Mantoux test alone", ok: false, harm: 15, why: "Mantoux or IGRA is only supportive; biopsy tests and imaging are needed." },
          { t: "Two weeks of ATT first, just in case", ok: false, harm: 15, why: "Empirical ATT without a plan delays treatment and confuses the picture." }
        ] },
      { type: "choose", tag: "Induce", q: "Moderate disease (CRP 38, albumin 30, weight loss). How do you induce remission?", sec: "manage",
        teach: "Moderate–severe: prednisolone 40 mg daily, reduced by 5 mg a week over 8 weeks, with calcium and vitamin D. Budesonide 9 mg is for mild ileocaecal disease (not on NEML). 5-ASA does not work in Crohn's.",
        options: [
          { t: "Prednisolone 40 mg daily, reduced by 5 mg a week over 8 weeks, with calcium and vitamin D", ok: true, why: "This is the induction regimen for moderate disease once TB and abscess are excluded.", ref: "BSG 2019" },
          { t: "Mesalazine 4 g daily", ok: false, harm: 15, pit: "5asa", why: "5-ASA does not work in Crohn's disease." },
          { t: "Prednisolone 400 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Prednisolone 40 mg daily with no end date", ok: false, harm: 20, why: "Steroids are tapered over 8 weeks and are never maintenance." }
        ] },
      { type: "choose", tag: "Smoking", q: "She asks what she herself can do.", sec: "glance",
        teach: "Stopping smoking is the single most effective thing the patient can do: smoking doubles relapse and surgery rates. Avoid NSAIDs; use paracetamol.",
        options: [
          { t: "Stop smoking: it doubles relapse and surgery; use paracetamol, not ibuprofen", ok: true, why: "Stopping smoking is as powerful as a strong medicine, and NSAIDs provoke flares.", ref: "BSG 2019" },
          { t: "Cut down to 5 cigarettes a day", ok: false, harm: 15, pit: "smoking", why: "Stopping completely is the aim; smoking doubles relapse and surgery." },
          { t: "Nothing: it is all up to the medicines", ok: false, harm: 15, pit: "smoking", why: "Stopping smoking is the most effective thing she can do." },
          { t: "Ibuprofen for the pain is fine", ok: false, harm: 10, why: "NSAIDs provoke Crohn's flares; paracetamol is the safer painkiller." }
        ] },
      { type: "choose", tag: "Maintain", q: "She is under 30 with perianal disease (high-risk). She weighs 45 kg. Which maintenance plan?", sec: "manage",
        teach: "High-risk features (diagnosis under 30, perianal disease, early steroids) justify early immunomodulator or biologic. Azathioprine 2–2.5 mg/kg/day: 45 kg → 90–113 mg/day. Check TPMT/NUDT15; CBC and LFTs weekly for 4 weeks, then 3-monthly. Steroids and 5-ASA are not maintenance drugs.",
        options: [
          { t: "Azathioprine about 100 mg daily after TPMT/NUDT15, with CBC and LFTs weekly for 4 weeks then 3-monthly", ok: true, why: "2–2.5 mg/kg × 45 kg = 90–113 mg; thiopurines need blood monitoring for myelosuppression.", ref: "BSG 2019" },
          { t: "Azathioprine 1,000 mg daily", ok: false, harm: 30, why: "This is about tenfold the dose and would cause severe myelosuppression." },
          { t: "Prednisolone 10 mg daily long term", ok: false, harm: 20, why: "Steroids are not maintenance drugs in Crohn's." },
          { t: "Mesalazine 2 g daily", ok: false, harm: 15, pit: "5asa", why: "5-ASA is not a maintenance drug in Crohn's." }
        ] },
      { type: "choose", tag: "Week 3", q: "Three weeks into azathioprine she phones with fever and a sore throat.", sec: "followup",
        teach: "Fever or sore throat on azathioprine: come the same day for a CBC — myelosuppression (neutropenia) is a known toxicity.",
        options: [
          { t: "See her the same day for a CBC to look for neutropenia", ok: true, why: "Fever or sore throat on a thiopurine can mean myelosuppression.", ref: "Chapter" },
          { t: "Amoxicillin by phone and continue azathioprine", ok: false, harm: 25, why: "Neutropenia must be excluded first; it can be life-threatening." },
          { t: "Double the azathioprine to control the disease", ok: false, harm: 25, why: "More drug worsens possible myelosuppression." },
          { t: "Ignore it: a cold", ok: false, harm: 20, why: "Fever on azathioprine needs a blood count the same day." }
        ] },
      { type: "choose", tag: "Perianal", q: "A different Crohn's patient has a hot, painful perianal swelling.", sec: "manage",
        teach: "Perianal abscess: incision and drainage the same day; examination under anaesthesia; avoid fistulotomy that cuts the sphincter. Fistula: MRI pelvis, loose seton, ciprofloxacin or metronidazole, anti-TNF.",
        options: [
          { t: "Incision and drainage the same day; EUA; no sphincter-cutting fistulotomy", ok: true, why: "Pus must be drained, and fistulotomy through the sphincter risks incontinence.", ref: "Chapter" },
          { t: "Oral antibiotics and review in 2 weeks", ok: false, harm: 20, why: "An abscess needs drainage the same day." },
          { t: "IV hydrocortisone", ok: false, harm: 25, pit: "steroid-abscess", why: "Steroids mask sepsis; drain first." },
          { t: "Fistulotomy laying open the whole tract", ok: false, harm: 20, why: "Cutting the sphincter in complex Crohn's fistulas causes incontinence." }
        ] },
      { type: "choose", tag: "Abscess", q: "Another patient: fever, rigors and a tender right iliac fossa mass. CT shows a 4 cm abscess next to the ileum.", sec: "manage",
        teach: "Intra-abdominal abscess: antibiotics (ciprofloxacin + metronidazole, or ceftriaxone + metronidazole) and percutaneous or surgical drainage BEFORE steroids or anti-TNF.",
        options: [
          { t: "Ciprofloxacin + metronidazole and drainage, before any steroid or anti-TNF", ok: true, why: "Sepsis is controlled first; steroids mask it and impair healing.", ref: "Chapter" },
          { t: "IV hydrocortisone 100 mg 6-hourly now", ok: false, harm: 30, pit: "steroid-abscess", why: "Steroids before draining an abscess mask sepsis." },
          { t: "Start infliximab", ok: false, harm: 30, why: "Anti-TNF with undrained sepsis is dangerous." },
          { t: "Mesalazine and observe", ok: false, harm: 20, pit: "5asa", why: "5-ASA does not work, and the abscess needs drainage." }
        ] },
      { type: "choose", tag: "ATT trial", q: "A different patient had an uncertain picture and started an ATT trial. At 2 months she feels better.", sec: "ddx",
        teach: "ATT trial: 2HRZE, no steroids. Some Crohn's patients feel better too, so symptoms are not enough. Repeat colonoscopy at 2–6 months: healed ulcers support TB (complete 6 months); persistent ulcers mean Crohn's — stop ATT.",
        options: [
          { t: "Repeat colonoscopy: healed ulcers support TB; persistent ulcers mean Crohn's", ok: true, why: "Mucosal healing, not symptoms, is how the trial is judged.", ref: "Kedia 2019" },
          { t: "She feels better: TB confirmed, no more tests", ok: false, harm: 20, pit: "att-no-scope", why: "Some Crohn's patients feel better on ATT too." },
          { t: "Add prednisolone to speed things up", ok: false, harm: 25, pit: "steroid-tb", why: "No steroids during an ATT trial." },
          { t: "Stop ATT now: she is better", ok: false, harm: 20, why: "If this is TB she needs the full course; the scope decides." }
        ] },
      { type: "choose", tag: "Biologic", q: "Later our patient needs infliximab, and her repeat IGRA is now positive. She weighs 45 kg.", sec: "scenarios",
        teach: "Latent TB before a biologic: TB preventive therapy and start the biologic after at least 3–4 weeks. Infliximab 5 mg/kg at weeks 0, 2, 6: 45 kg → 225 mg. Screen hepatitis B too.",
        options: [
          { t: "TB preventive therapy, then infliximab 225 mg (5 mg/kg) after at least 3–4 weeks", ok: true, why: "Anti-TNF reactivates TB; 5 mg/kg × 45 kg = 225 mg.", ref: "Chapter" },
          { t: "Infliximab 2,250 mg today", ok: false, harm: 30, why: "This is a tenfold overdose, given without treating latent TB." },
          { t: "Infliximab 225 mg today; IGRA does not matter", ok: false, harm: 25, why: "Latent TB must be treated first." },
          { t: "Never use a biologic in Bhutan", ok: false, harm: 10, why: "Biologics are used through specialists after TB and hepatitis B screening." }
        ] },
      { type: "choose", tag: "Everyone", multi: true, q: "What else is in her care plan? Select all that apply.", sec: "manage",
        teach: "Nutrition and iron (IV iron sucrose if Hb under 100 g/L); vaccinate before immunosuppression; screen latent TB and hepatitis B; avoid NSAIDs and long-term opioids; never pharmacy steroids.",
        options: [
          { t: "IV iron sucrose (Hb 98 g/L) and dietitian support", ok: true, why: "IV iron is preferred if Hb is under 100 g/L.", ref: "Chapter" },
          { t: "Vaccines and hepatitis B screening before immunosuppression", ok: true, why: "Reactivation and infection risk rise on immunosuppression." },
          { t: "Never buy steroids from the pharmacy on her own", ok: true, why: "Unsupervised steroids are dangerous if this is TB." },
          { t: "Regular codeine for chronic pain", ok: false, harm: 15, why: "Opioids are avoided for chronic pain in Crohn's." }
        ] }
    ],
    debrief: "<ul><li>Every ileocaecal biopsy: histology + AFB, GeneXpert, culture. CT: necrotic nodes = TB; long segment, comb sign = Crohn's.</li><li>Exclude TB and abscess before steroids. Drain sepsis first.</li><li>Moderate disease: prednisolone 40 mg, −5 mg/week over 8 weeks. 5-ASA does not work.</li><li>Maintain: azathioprine 2–2.5 mg/kg (45 kg ≈ 100 mg) with CBC/LFT weekly × 4 then 3-monthly; fever = same-day CBC.</li><li>ATT trial is judged by repeat colonoscopy, not symptoms.</li><li>Latent TB before infliximab: TPT, then 5 mg/kg after ≥3–4 weeks. Stop smoking.</li></ul>"
  });

  /* ===================== 2. Hypertrophic cardiomyopathy: fainting on the football field ===================== */
  add({
    id: "hcm-football-faint", chapter: "cardiomyopathy-adult", chapterTitle: "Cardiomyopathy — Adults",
    title: "He fainted while running", teaser: "A 19-year-old collapsed during a football match and came round within a minute. His brother died suddenly at 22. The triage nurse is reaching for a nitrate spray for his chest pain.", specialty: "Cardiology", hue: 355, level: 3, diff: 4, band: 4,
    badge: "No Nitrate for the Septum", diagnosis: "Obstructive hypertrophic cardiomyopathy with exertional syncope and high sudden-death risk",
    patient: "Man, 19 years", setting: "Regional referral hospital, Gelephu",
    vitals: { Pulse: "78", BP: "118/72", SpO2: "98%", Rhythm: "sinus" }, start: 70, target: 135,
    decay: { grace: 130, every: 12, drop: 2, why: "Each untreated hour leaves him exposed to another collapse." },
    objectives: [
      { t: "Recognise obstructive HCM and its warning signs", stages: [3] },
      { t: "Avoid what worsens obstruction and treat symptoms correctly", stages: [4, 5, 6] },
      { t: "Assess sudden-death risk, screen the family and manage AF", stages: [7, 8, 9] },
      { t: "Manage dilated and peripartum cardiomyopathy", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "nitrate", t: "Giving nitrates or other vasodilators in obstructive HCM." },
      { id: "diuretic-hcm", t: "Giving high-dose diuretics or allowing dehydration in obstructive HCM." },
      { id: "no-family", t: "Not screening first-degree relatives." },
      { id: "ace-preg", t: "Giving an ACE inhibitor, ARB, ARNI, MRA or SGLT2 inhibitor in pregnancy." }
    ],
    intro: "<p>A <b>19-year-old student</b> collapsed while sprinting in a football match and <b>came round within a minute</b>. He has had <b>chest tightness and breathlessness on exertion</b> for a year. He is now well at rest.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "What happened during the faint?", a: "<b>Collapsed while sprinting</b>; no warning; no jerking; recovered in a minute.", k: "key", min: 1, why: "Fainting on exertion is a sudden-death warning sign in HCM.", sec: "presentation" },
        { t: "Family history", a: "<b>His brother died suddenly at 22</b> while playing archery.", k: "key", min: 1, why: "A family history of sudden death points to inherited cardiomyopathy.", sec: "glance" },
        { t: "Exertional symptoms", a: "Chest tightness and breathlessness on running, settling with rest.", k: "key", min: 1, why: "Exertional breathlessness and angina-like pain with normal coronaries are typical of HCM.", sec: "presentation" },
        { t: "Drugs, alcohol, dehydration", a: "No drugs; little alcohol; it was a hot afternoon.", k: "ok", min: 1, why: "Heat, dehydration and alcohol worsen obstruction.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart sounds lying and standing", a: "<b>Ejection systolic murmur that gets louder on standing and with Valsalva.</b>", k: "key", min: 1, why: "A murmur that increases on standing or Valsalva suggests outflow obstruction in HCM.", sec: "presentation" },
        { t: "Signs of heart failure", a: "JVP normal; clear chest; no oedema.", k: "ok", min: 1, why: "Heart failure would change treatment.", sec: "presentation" },
        { t: "BP in both arms", a: "118/72 both arms.", k: "low", why: "Not the key finding here; the murmur and echo are.", min: 1, sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "<b>LVH with deep T-wave inversion.</b>", k: "key", why: "LVH with deep T inversion suggests HCM.", sec: "invest" },
        { t: "Echocardiogram", tier: 3, tat: 60, a: "<b>Asymmetric septal thickening 24 mm</b>; LV outflow gradient <b>70 mmHg</b> on provocation; normal EF.", k: "key", why: "Echo shows the wall thickness and outflow gradient.", sec: "invest" },
        { t: "Holter monitor", tier: 3, tat: 120, a: "<b>Runs of non-sustained ventricular tachycardia.</b>", k: "key", why: "Holter monitoring is used for palpitations or syncope; VT adds to sudden-death risk.", sec: "invest" },
        { t: "Hb, TSH, creatinine", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Anaemia and thyroid disease are excluded.", sec: "invest" },
        { t: "Urgent coronary angiogram", tier: 3, tat: 120, a: "Not available; not indicated.", k: "low", why: "Coronary assessment is for possible ischaemia; this young man's picture is HCM.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "HCM: unexplained LV wall thickening, often asymmetric septal, with or without outflow obstruction; genetic. Exclude hypertension and athlete's heart. Exertional syncope and family sudden death are warning signs.",
        options: [
          { t: "Obstructive hypertrophic cardiomyopathy with exertional syncope", ok: true, why: "Asymmetric septal thickening with an outflow gradient and a dynamic murmur is obstructive HCM.", ref: "Merck 2026" },
          { t: "Athlete's heart", ok: false, harm: 20, why: "Athlete's heart does not cause a 24 mm asymmetric septum with a 70 mmHg gradient and VT." },
          { t: "Simple faint from heat", ok: false, harm: 25, why: "Fainting during exertion with this echo is a sudden-death warning, not a simple faint." },
          { t: "Epilepsy", ok: false, harm: 15, why: "No jerking or post-ictal phase; the heart explains it." }
        ] },
      { type: "choose", tag: "Chest pain", q: "His chest tightens again. The nurse offers a nitrate spray.", sec: "manage",
        teach: "In obstructive HCM the gradient rises with anything that reduces filling or vascular tone: dehydration, diuretics, vasodilators (nitrates, dihydropyridines), heat, alcohol and large meals. Avoid them.",
        options: [
          { t: "No nitrate: vasodilators raise the outflow gradient and can cause collapse", ok: true, why: "Nitrates reduce filling and tone, worsening obstruction.", ref: "Merck 2026" },
          { t: "Nitrate spray under the tongue", ok: false, harm: 30, pit: "nitrate", why: "Nitrates in obstructive HCM can cause collapse." },
          { t: "Amlodipine for the chest pain", ok: false, harm: 25, pit: "nitrate", why: "Dihydropyridines are vasodilators and worsen obstruction." },
          { t: "Furosemide 80 mg IV", ok: false, harm: 25, pit: "diuretic-hcm", why: "High-dose diuretics reduce filling and worsen obstruction." }
        ] },
      { type: "choose", tag: "Symptoms", q: "Which drug treats his symptoms?", sec: "manage",
        teach: "HCM symptoms: a beta-blocker (metoprolol or bisoprolol) or verapamil/diltiazem. Avoid verapamil with severe rest breathlessness, low BP, a gradient of 100 mmHg or more, or in children.",
        options: [
          { t: "A beta-blocker such as bisoprolol or metoprolol", ok: true, why: "Beta-blockers are first-line for symptoms in HCM.", ref: "Merck 2026" },
          { t: "Nifedipine", ok: false, harm: 25, pit: "nitrate", why: "Nifedipine is a dihydropyridine vasodilator that worsens obstruction." },
          { t: "Hydralazine", ok: false, harm: 25, pit: "nitrate", why: "Vasodilators worsen outflow obstruction." },
          { t: "High-dose furosemide", ok: false, harm: 20, pit: "diuretic-hcm", why: "Diuretics reduce filling and worsen obstruction." }
        ] },
      { type: "choose", tag: "Collapse", q: "A different HCM patient was given a nitrate for 'angina' at a clinic and has collapsed with low BP.", sec: "scenarios",
        teach: "HCM collapse after nitrates: lie flat, raise the legs, IV fluid, stop vasodilators; specialist vasopressor choice.",
        options: [
          { t: "Lie flat, raise the legs, IV fluid, stop the vasodilator", ok: true, why: "Restoring filling reduces the gradient.", ref: "Chapter" },
          { t: "A second nitrate dose", ok: false, harm: 30, pit: "nitrate", why: "More nitrate worsens the obstruction." },
          { t: "Furosemide for 'heart failure'", ok: false, harm: 30, pit: "diuretic-hcm", why: "Diuretics drop filling further." },
          { t: "Sit him upright to help breathing", ok: false, harm: 20, why: "Lying flat with legs raised restores filling." }
        ] },
      { type: "choose", tag: "Risk", q: "Exertional syncope, a brother with sudden death, a 24 mm septum and NSVT. What next?", sec: "manage",
        teach: "Sudden-death risk assessment: fainting, family history of sudden death, very thick wall and ventricular tachycardia → ICD referral. Gradient ≥50 mmHg with symptoms despite drugs → specialist (myosin inhibitors, disopyramide, septal myectomy or alcohol ablation).",
        options: [
          { t: "Refer for ICD assessment (devices are done abroad)", ok: true, why: "He has several sudden-death risk markers.", ref: "Merck 2026" },
          { t: "Reassure: he is young and fit", ok: false, harm: 30, why: "Several risk markers point to a high sudden-death risk." },
          { t: "Beta-blocker only; no further assessment", ok: false, harm: 20, why: "Drugs treat symptoms; the sudden-death risk needs ICD assessment." },
          { t: "Amiodarone instead of referral", ok: false, harm: 15, why: "The chapter's step for high sudden-death risk is ICD referral." }
        ] },
      { type: "choose", tag: "Family", q: "He has two younger sisters and his parents.", sec: "manage",
        teach: "Offer first-degree relatives history, examination, ECG and echo, and genetic testing if a variant is known.",
        options: [
          { t: "ECG and echo (with history and examination) for parents and sisters", ok: true, why: "HCM is inherited; relatives may carry sudden-death risk.", ref: "Merck 2026" },
          { t: "No screening unless they have symptoms", ok: false, harm: 20, pit: "no-family", why: "Relatives are often symptom-free until a sudden event." },
          { t: "Screen only the males", ok: false, harm: 15, pit: "no-family", why: "All first-degree relatives are offered screening." },
          { t: "A chest X-ray for each", ok: false, harm: 10, why: "ECG and echo detect HCM; an X-ray does not." }
        ] },
      { type: "choose", tag: "AF", q: "Years later he develops AF with a fast rate and becomes breathless.", sec: "manage",
        teach: "AF is poorly tolerated in HCM: restore or control the rhythm and anticoagulate.",
        options: [
          { t: "Restore or control the rhythm and anticoagulate", ok: true, why: "AF is poorly tolerated in HCM and carries clot risk.", ref: "Merck 2026" },
          { t: "Leave it: AF is benign", ok: false, harm: 25, why: "AF is poorly tolerated in HCM." },
          { t: "Furosemide and nitrates for the breathlessness", ok: false, harm: 25, pit: "nitrate", why: "Vasodilators and diuretics worsen obstruction." },
          { t: "Rate control but no anticoagulation", ok: false, harm: 20, why: "Anticoagulation is part of AF management in HCM." }
        ] },
      { type: "choose", tag: "Dilated", q: "A different patient: 45-year-old who drinks a bottle of ara a day; breathless, oedematous, pulse 110 irregular; echo: dilated LV, EF 25%.", sec: "manage",
        teach: "Alcohol-related dilated cardiomyopathy with AF: stop alcohol completely (thiamine), diuretic, heart-failure drugs (beta-blocker after decongestion, ARNI/ACEi/ARB, MRA, SGLT2 inhibitor), rate control and anticoagulation; repeat echo after 3–6 months — function often improves with abstinence.",
        options: [
          { t: "Stop alcohol completely with thiamine; diuretic; heart-failure drugs; rate control and anticoagulation; repeat echo in 3–6 months", ok: true, why: "Removing the cause plus full heart-failure treatment can reverse alcohol cardiomyopathy.", ref: "Merck 2026" },
          { t: "Cut down to two drinks a day", ok: false, harm: 20, why: "Complete abstinence is what allows recovery." },
          { t: "Verapamil for rate control", ok: false, harm: 25, why: "Verapamil and diltiazem are not used in reduced EF." },
          { t: "Diuretic alone; no other drugs", ok: false, harm: 20, why: "Reduced EF needs the full set of heart-failure drugs as tolerated." }
        ] },
      { type: "choose", tag: "ICD in DCM", q: "His team asks whether he needs an ICD now, at diagnosis.", sec: "manage",
        teach: "Refer for ICD if EF stays ≤35% with symptoms despite at least 3 months of treatment; CRT if also a wide QRS with LBBB. In alcohol cardiomyopathy function often improves with abstinence.",
        options: [
          { t: "Not yet: reassess EF after at least 3 months of treatment and abstinence; ICD if still ≤35% with symptoms", ok: true, why: "Device decisions wait for 3 months of optimal treatment, and EF may recover.", ref: "Merck 2026" },
          { t: "ICD at once because EF is 25%", ok: false, harm: 15, why: "EF often improves with treatment and abstinence; reassess at 3 months." },
          { t: "Never: devices are not for alcohol-related disease", ok: false, harm: 15, why: "If EF stays ≤35% despite treatment he meets device criteria." },
          { t: "CRT for everyone with EF under 40%", ok: false, harm: 10, why: "CRT is for EF ≤35% with a wide QRS and LBBB." }
        ] },
      { type: "choose", tag: "Peripartum", q: "A different patient: breathless at 36 weeks of pregnancy; echo shows EF 30% with no other cause.", sec: "manage",
        teach: "Peripartum cardiomyopathy in pregnancy: avoid ACE inhibitors, ARB, ARNI, MRA and SGLT2 inhibitors (teratogenic); use a beta-blocker, hydralazine with nitrate, and diuretic for congestion; deliver with the obstetric–cardiology team; anticoagulate if severe LV dysfunction.",
        options: [
          { t: "Beta-blocker, hydralazine with nitrate, diuretic for congestion; no ACE inhibitor, ARB, ARNI, MRA or SGLT2 inhibitor", ok: true, why: "These drugs are safe in pregnancy; the others are teratogenic.", ref: "Merck 2026" },
          { t: "Enalapril and spironolactone now", ok: false, harm: 30, pit: "ace-preg", why: "ACE inhibitors and MRAs cause fetal harm." },
          { t: "Dapagliflozin", ok: false, harm: 25, pit: "ace-preg", why: "SGLT2 inhibitors are avoided in pregnancy." },
          { t: "Reassure: breathlessness is normal at 36 weeks", ok: false, harm: 25, why: "EF 30% is peripartum cardiomyopathy and needs treatment and a delivery plan." }
        ] }
    ],
    debrief: "<ul><li>Exertional syncope + family sudden death + dynamic murmur → ECG, echo, Holter: HCM.</li><li>Obstructive HCM: no nitrates, dihydropyridines, high-dose diuretics or dehydration; beta-blocker for symptoms.</li><li>Collapse after nitrate: lie flat, legs up, IV fluid.</li><li>Risk markers (syncope, family SCD, very thick wall, VT) → ICD referral; screen first-degree relatives with ECG and echo; AF → rhythm/rate control + anticoagulation.</li><li>Alcohol DCM: stop alcohol + thiamine, HF drugs, reassess EF at 3–6 months before an ICD.</li><li>PPCM in pregnancy: beta-blocker, hydralazine–nitrate, diuretic; no ACEi/ARB/ARNI/MRA/SGLT2i.</li></ul>"
  });

  /* ===================== 3. Syphilis found at antenatal booking ===================== */
  add({
    id: "syphilis-anc-30wk", chapter: "syphilis", chapterTitle: "Syphilis",
    title: "Reactive at thirty weeks", teaser: "A woman who booked late has a reactive dual HIV–syphilis rapid test at 30 weeks. She has no sores and no record of any earlier test. Two lives depend on the number of injections.", specialty: "Obstetrics & Infectious Disease", hue: 300, level: 3, diff: 4, band: 4,
    badge: "Three Weekly Doses", diagnosis: "Latent syphilis of unknown duration in pregnancy (30 weeks); partner with recent primary syphilis",
    patient: "Woman, 26 years, 30 weeks pregnant", setting: "Regional referral hospital ANC, Gelephu",
    vitals: { Pulse: "84", BP: "112/70", Temp: "36.8 °C", Fundus: "30 cm" }, start: 70, target: 78,
    decay: { grace: 73, every: 12, drop: 2, why: "Every week untreated the treponemes keep crossing the placenta." },
    objectives: [
      { t: "Interpret the serology and stage the infection", stages: [3] },
      { t: "Give the right penicillin regimen and handle the Jarisch–Herxheimer reaction", stages: [4, 5] },
      { t: "Treat the partner and protect the newborn", stages: [6, 7] },
      { t: "Follow up correctly and manage allergy, eye disease and treatment failure", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "single-dose", t: "One dose for latent syphilis of unknown duration." },
      { id: "erythro-preg", t: "Erythromycin or azithromycin in pregnancy." },
      { id: "tpha-cure", t: "Using the treponemal test to judge cure." },
      { id: "jhr-allergy", t: "Calling a Jarisch–Herxheimer reaction a penicillin allergy." },
      { id: "no-partner", t: "Not treating the partner." }
    ],
    intro: "<p>A <b>26-year-old</b> books for antenatal care at <b>30 weeks</b>. Her <b>dual HIV–syphilis rapid test</b> shows the syphilis line. She feels well.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Any previous syphilis test or treatment?", a: "<b>None</b>; this is her first antenatal visit.", k: "key", min: 1, why: "Without a treatment record a positive treponemal test is treated.", sec: "invest" },
        { t: "Sores, rash, hair loss", a: "<b>None noticed</b> in the past year.", k: "key", min: 1, why: "Sores or a palm–sole rash would mean early syphilis.", sec: "presentation" },
        { t: "Partner", a: "Husband is a truck driver; he had a <b>painless sore on the penis 2 months ago</b> that healed.", k: "key", min: 1, why: "A painless sore that heals is typical of a primary chancre; partners need treatment.", sec: "manage" },
        { t: "Allergies", a: "No known drug allergy.", k: "key", min: 1, why: "Penicillin allergy in pregnancy means desensitisation, not another drug.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, palms, soles, mouth, genitals", a: "<b>No lesions.</b>", k: "key", min: 1, why: "No signs makes this latent syphilis.", sec: "presentation" },
        { t: "Eye, ear and neurological symptoms", a: "<b>None.</b>", k: "key", min: 1, why: "Eye, ear or neurological signs at any stage need IV penicillin.", sec: "patho" },
        { t: "Fundal height", a: "30 cm.", k: "ok", min: 1, why: "Fundal height fits the dates.", sec: "populations" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "RPR with titre", tier: 2, tat: 60, a: "<b>Reactive 1:16.</b>", k: "key", why: "The non-treponemal titre shows activity and is used for follow-up.", sec: "invest" },
        { t: "TPHA (treponemal)", tier: 2, tat: 60, a: "<b>Positive.</b>", k: "key", why: "The treponemal test confirms the diagnosis.", sec: "invest" },
        { t: "HIV and hepatitis B tests", tier: 1, tat: 30, a: "Both negative.", k: "key", why: "Every patient with syphilis is tested for HIV and hepatitis B.", sec: "invest" },
        { t: "Obstetric ultrasound", tier: 2, tat: 60, a: "Normal growth; no hydrops; normal liquor.", k: "key", why: "Ultrasound is advised when syphilis is diagnosed after 20 weeks.", sec: "populations" },
        { t: "Lumbar puncture", tier: 3, tat: 120, a: "Not done — no neurological, eye or ear signs.", k: "low", why: "CSF is for neurological, eye or ear signs or treatment failure.", sec: "invest" }
      ] },
      { type: "choose", tag: "Interpret", q: "RPR 1:16, TPHA positive, no lesions, no record of treatment. What is it?", sec: "invest",
        teach: "RPR + and treponemal + = syphilis (current or past; history and titre decide). With no signs and no treatment record, and onset unknown, this is latent syphilis of unknown duration.",
        options: [
          { t: "Latent syphilis of unknown duration: treat", ok: true, why: "Both tests positive with no signs and no treatment record is latent syphilis, and the onset is unknown.", ref: "Merck 2025" },
          { t: "False-positive RPR from pregnancy", ok: false, harm: 25, why: "A false positive has a negative treponemal test; hers is positive." },
          { t: "Old treated infection: no action", ok: false, harm: 30, why: "She has no record of treatment and a titre of 1:16." },
          { t: "Secondary syphilis", ok: false, harm: 10, why: "She has no rash, mucous patches or systemic features." }
        ] },
      { type: "choose", tag: "Regimen", q: "Which treatment?", sec: "manage",
        teach: "Late latent or unknown-duration syphilis: benzathine penicillin 2.4 million units IM weekly for 3 weeks (1.2 MU into each buttock; STG asks for a test dose). In pregnancy: penicillin only — erythromycin does not treat the fetus.",
        options: [
          { t: "Benzathine penicillin 2.4 MU IM (1.2 MU each buttock) weekly for 3 weeks", ok: true, why: "Unknown-duration latent syphilis needs three weekly doses.", ref: "Bhutan STG 2024; Merck 2025" },
          { t: "Benzathine penicillin 2.4 MU IM once", ok: false, harm: 20, pit: "single-dose", why: "A single dose undertreats latent syphilis of unknown duration." },
          { t: "Benzathine penicillin 24 MU IM weekly for 3 weeks", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Erythromycin 500 mg four times daily for 14 days", ok: false, harm: 30, pit: "erythro-preg", why: "Erythromycin does not cure the fetus." }
        ] },
      { type: "choose", tag: "8 hours later", q: "Eight hours after the first injection she has fever, rigors, headache and some tightenings.", sec: "manage",
        teach: "Jarisch–Herxheimer reaction (fever, rigors, headache 6–12 h after the first dose): paracetamol and reassurance; it is not allergy. In pregnancy it may cause preterm contractions — monitor.",
        options: [
          { t: "Jarisch–Herxheimer reaction: paracetamol, reassurance, monitor the contractions; continue penicillin", ok: true, why: "JHR is expected after the first dose and is not an allergy; it can provoke contractions.", ref: "Merck 2025" },
          { t: "Penicillin allergy: stop penicillin and switch to erythromycin", ok: false, harm: 30, pit: "jhr-allergy", why: "JHR is not allergy, and erythromycin does not treat the fetus." },
          { t: "Adrenaline IM for anaphylaxis", ok: false, harm: 15, pit: "jhr-allergy", why: "There is no airway, BP or skin picture of anaphylaxis; this is JHR." },
          { t: "Label her penicillin-allergic for life", ok: false, harm: 25, pit: "jhr-allergy", why: "That would deny her future penicillin." }
        ] },
      { type: "choose", tag: "Partner", q: "Her husband comes. His RPR result will take a day.", sec: "manage",
        teach: "Sexual contacts within 90 days of early syphilis: treat presumptively even if tests are negative. His healed painless sore 2 months ago is likely a primary chancre: early syphilis → benzathine 2.4 MU IM once; test for HIV.",
        options: [
          { t: "Treat him today: benzathine penicillin 2.4 MU IM once, and test for HIV", ok: true, why: "Contacts of early syphilis are treated presumptively; his sore was likely primary syphilis.", ref: "Merck 2025" },
          { t: "Wait for his RPR before treating", ok: false, harm: 20, pit: "no-partner", why: "Contacts are treated presumptively even if tests are negative." },
          { t: "No need: only pregnant women are treated", ok: false, harm: 30, pit: "no-partner", why: "Untreated partners reinfect her." },
          { t: "Azithromycin 2 g once", ok: false, harm: 15, why: "Azithromycin resistance is common; penicillin is used." }
        ] },
      { type: "choose", tag: "Newborn", q: "A different mother was never treated. Her baby, 3 kg, has snuffles, a palm rash and a large liver. What dose of aqueous benzylpenicillin?", sec: "drugs",
        teach: "Congenital syphilis with an abnormal exam: aqueous benzylpenicillin 50,000 units/kg per dose IV 12-hourly in the first week, then 8-hourly, for 10 days in total (CDC 2021). 3 kg × 50,000 = 150,000 units. Also CBC, LFT, CSF, long-bone X-ray and RPR compared with the mother's.",
        options: [
          { t: "150,000 units IV 12-hourly in week 1, then 8-hourly, 10 days in total", ok: true, why: "50,000 units/kg × 3 kg = 150,000 units per dose.", ref: "CDC 2021" },
          { t: "1,500,000 units IV 12-hourly", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Benzathine 50,000 units/kg IM once", ok: false, harm: 25, why: "An infant with clinical congenital syphilis needs 10 days of IV aqueous penicillin." },
          { t: "Treat only if the baby's RPR is higher than the mother's", ok: false, harm: 25, why: "This baby has clinical signs and an untreated mother: treat now." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How do you judge that her treatment worked?", sec: "followup",
        teach: "RPR at 6 and 12 months (then yearly until negative): a 4-fold fall (1:16 → 1:4 or lower) is a response. The treponemal test usually stays positive for life. A sustained 4-fold rise = reinfection or failure.",
        options: [
          { t: "RPR at 6 and 12 months: a fall from 1:16 to 1:4 or lower", ok: true, why: "A 4-fold fall in RPR titre shows response.", ref: "Merck 2025" },
          { t: "Repeat TPHA: it should turn negative", ok: false, harm: 20, pit: "tpha-cure", why: "Treponemal tests stay positive for life." },
          { t: "No follow-up needed after 3 doses", ok: false, harm: 20, why: "Titres are followed to confirm cure and detect reinfection." },
          { t: "RPR 1:8 at 12 months is a cure", ok: false, harm: 15, why: "1:16 to 1:8 is only a 2-fold fall; a 4-fold fall is needed." }
        ] },
      { type: "choose", tag: "Allergy", q: "A different pregnant woman with syphilis had anaphylaxis to penicillin as a child.", sec: "populations",
        teach: "Pregnancy with penicillin allergy: admit and desensitise, then give penicillin. Erythromycin does not treat the fetus; doxycycline is not used in pregnancy.",
        options: [
          { t: "Refer for penicillin desensitisation, then penicillin", ok: true, why: "Only penicillin reliably treats the fetus.", ref: "Merck 2025" },
          { t: "Erythromycin for 14 days", ok: false, harm: 30, pit: "erythro-preg", why: "Erythromycin does not cure the fetus." },
          { t: "Doxycycline for 28 days", ok: false, harm: 25, why: "Doxycycline is not used in pregnancy." },
          { t: "Azithromycin 2 g once", ok: false, harm: 25, pit: "erythro-preg", why: "Azithromycin resistance is common and it is inadequate in pregnancy." }
        ] },
      { type: "choose", tag: "Eye", q: "A different patient: a man with a rash on his palms has sudden blurred vision.", sec: "manage", img: IMG.palms,
        teach: "Ocular, otic or neurosyphilis: aqueous benzylpenicillin 4 million units IV every 4 hours for 10–14 days (ceftriaxone 2 g daily for 14 days if allergic); eye referral; CSF.",
        options: [
          { t: "Aqueous benzylpenicillin 4 MU IV every 4 h for 10–14 days; eye referral; CSF", ok: true, why: "Ocular syphilis is treated as neurosyphilis.", ref: "Merck 2025" },
          { t: "Benzathine 2.4 MU IM once", ok: false, harm: 25, why: "IM benzathine does not treat eye or nervous system disease." },
          { t: "Steroid eye drops only", ok: false, harm: 25, why: "The infection needs IV penicillin." },
          { t: "Benzylpenicillin 40 MU IV every 4 h", ok: false, harm: 30, why: "This is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Not falling", q: "A different patient's RPR has not fallen 4-fold 12 months after treatment.", sec: "scenarios",
        teach: "RPR not falling 4-fold after 12 months: retest HIV, examine CSF, and retreat with benzathine weekly × 3. 15–25% stay serofast at a low titre.",
        options: [
          { t: "Retest HIV, CSF examination, retreat with weekly doses × 3", ok: true, why: "Failure to fall needs HIV testing, CSF and retreatment.", ref: "Merck 2025" },
          { t: "Ignore it", ok: false, harm: 20, why: "A titre that fails to fall can mean treatment failure or neurosyphilis." },
          { t: "Repeat TPHA to decide", ok: false, harm: 15, pit: "tpha-cure", why: "TPHA stays positive and cannot judge cure." },
          { t: "Erythromycin course", ok: false, harm: 20, why: "Retreatment is with penicillin." }
        ] }
    ],
    debrief: "<ul><li>RPR + TPHA + with no treatment record = treat; no signs and unknown onset = latent of unknown duration.</li><li>Benzathine 2.4 MU IM weekly × 3 (1.2 MU each buttock); early syphilis: once.</li><li>Pregnancy: penicillin only; desensitise if allergic; ultrasound after 20 weeks.</li><li>Fever and rigors 6–12 h after the first dose = Jarisch–Herxheimer, not allergy.</li><li>Treat partners presumptively. Congenital syphilis: aqueous penicillin 50,000 U/kg (3 kg = 150,000 U) 12-hourly then 8-hourly × 10 days.</li><li>Follow RPR (4-fold fall), never TPHA. Eye/ear/neuro: IV penicillin 4 MU 4-hourly × 10–14 days.</li></ul>"
  });

  /* ===================== 4. Peripheral arterial disease and acute limb ischaemia ===================== */
  add({
    id: "pad-khaini-thimphu", chapter: "pad-adult", chapterTitle: "Peripheral Arterial Disease — Adults",
    title: "Two hundred metres uphill", teaser: "A 64-year-old diabetic who smokes and chews khaini gets calf pain after 200 m uphill. His legs are the warning; his heart and brain are the real danger. Eighteen months later, one leg turns cold.", specialty: "Vascular Medicine", hue: 5, level: 3, diff: 4, band: 4,
    badge: "Whole-Body Protector", diagnosis: "Peripheral arterial disease with claudication (ABI 0.67), later acute limb ischaemia from AF embolism",
    patient: "Man, 64 years, 70 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "76 regular", BP: "146/88", Glucose: "11.2 mmol/L", SpO2: "97%" }, start: 70, target: 76,
    decay: { grace: 71, every: 12, drop: 2, why: "Untreated atherosclerosis keeps threatening heart, brain and limb." },
    objectives: [
      { t: "Calculate the ABI correctly and stage the disease", stages: [3] },
      { t: "Protect heart, brain and limb, and treat claudication without early surgery", stages: [4, 5, 6] },
      { t: "Act within hours on acute limb ischaemia and its aftermath", stages: [7, 8, 9] },
      { t: "Recognise CLTI, Buerger's disease and falsely high ABI", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "leg-only", t: "Treating only the leg and forgetting statin, antiplatelet and tobacco." },
      { id: "early-revasc", t: "Revascularising claudication before exercise and medicines." },
      { id: "wait-ali", t: "Waiting with acute limb ischaemia." },
      { id: "compression", t: "Putting a compression bandage on an ischaemic leg." },
      { id: "high-abi", t: "Accepting an ABI over 1.40 as normal." }
    ],
    intro: "<p>A <b>64-year-old man with diabetes</b>, who has <b>smoked and chewed khaini for 40 years</b>, gets <b>cramping pain in his right calf after about 200 m uphill</b>. It eases after 2 minutes standing still.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern", a: "Right calf, <b>after a fixed distance</b>; eases within minutes <b>standing still</b>.", k: "key", min: 1, why: "Reproducible calf pain relieved by standing still is claudication.", sec: "presentation" },
        { t: "Tobacco", a: "<b>Cigarettes and khaini for 40 years.</b>", k: "key", min: 1, why: "Tobacco is the strongest risk factor.", sec: "overview" },
        { t: "Other vascular disease and risk factors", a: "Diabetes 12 years; high BP; no angina or stroke.", k: "key", min: 1, why: "PAD coexists with coronary and carotid disease.", sec: "overview" },
        { t: "Relief by sitting or bending forward?", a: "No — standing still is enough.", k: "ok", min: 1, why: "Relief by sitting or bending forward suggests spinal stenosis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine his legs.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulses", a: "Femorals present; <b>right popliteal and foot pulses absent</b>.", k: "key", min: 1, why: "Absent pulses support PAD and localise it.", sec: "presentation" },
        { t: "Skin of feet", a: "Hair loss, shiny skin, cool right foot; <b>no ulcer</b>.", k: "key", min: 1, why: "Ischaemic skin changes; an ulcer would mean CLTI.", sec: "presentation" },
        { t: "Monofilament", a: "Reduced sensation in both feet.", k: "ok", min: 1, why: "Neuropathy hides symptoms in diabetes.", sec: "populations" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Handheld Doppler pressures", tier: 2, tat: 15, a: "<b>Arm systolic: right 146, left 140.</b> <b>Right ankle: dorsalis pedis 98, posterior tibial 90.</b>", img: IMG.abi, k: "key", why: "ABI = ankle systolic ÷ arm systolic, using the higher arm and the higher ankle pressure.", sec: "staging" },
        { t: "HbA1c, lipids, creatinine, CBC", tier: 2, tat: 60, a: "HbA1c 8.4%; LDL 3.4 mmol/L; creatinine normal.", k: "key", why: "Risk factors guide treatment.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 10, a: "Sinus rhythm; no Q waves.", k: "key", why: "Coexisting coronary disease and AF are looked for.", sec: "invest" },
        { t: "CT angiography of the legs", tier: 3, tat: 120, a: "Deferred: only if revascularisation is planned.", k: "low", why: "Angiography is for planning revascularisation, not for diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "ABI", q: "What is his right ABI?", sec: "staging",
        teach: "Use the higher arm pressure (146) and, for each leg, the higher of dorsalis pedis and posterior tibial (98). ABI = 98 ÷ 146 = 0.67. 0.90 or less = PAD; with claudication this is Fontaine II.",
        options: [
          { t: "0.67: PAD with claudication (Fontaine II)", ok: true, why: "98 ÷ 146 = 0.67, using the higher arm and the higher ankle pressure.", ref: "ACC/AHA 2024" },
          { t: "0.62", ok: false, harm: 10, why: "That uses the lower ankle pressure (90); the higher one (98) is used." },
          { t: "0.70", ok: false, harm: 10, why: "That uses the lower arm pressure (140); the higher arm (146) is used." },
          { t: "1.49: stiff arteries", ok: false, harm: 15, why: "That divides arm by ankle; ABI is ankle ÷ arm." }
        ] },
      { type: "choose", tag: "Protect", q: "What protects his heart, brain and limb?", sec: "manage",
        teach: "Everyone with PAD: stop all tobacco (smoked and chewed); high-intensity statin (atorvastatin 40–80 mg) regardless of cholesterol; clopidogrel 75 mg (or aspirin 75–100 mg); BP under 130/80 (ACE inhibitor or ARB); diabetes control; foot care.",
        options: [
          { t: "Stop all tobacco, atorvastatin 40–80 mg, clopidogrel 75 mg, BP under 130/80, diabetes control, foot care", ok: true, why: "Most people with PAD die of heart attack or stroke; this bundle protects all three beds.", ref: "ACC/AHA 2024" },
          { t: "Atorvastatin 10 mg only if LDL is very high", ok: false, harm: 15, pit: "leg-only", why: "High-intensity statin is given regardless of cholesterol." },
          { t: "Clopidogrel 750 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Refer for a bypass; tablets add little", ok: false, harm: 20, pit: "early-revasc", why: "Medicines and tobacco cessation matter more than any operation for most patients." }
        ] },
      { type: "choose", tag: "Claudication", q: "What treats his walking distance?", sec: "manage",
        teach: "Structured exercise: walk until moderate pain, rest, repeat — 30–45 minutes, at least 3 times a week, for at least 12 weeks. Cilostazol 100 mg twice daily if no heart failure (not on NEML). Pentoxifylline is not effective for claudication.",
        options: [
          { t: "Walk–rest–walk 30–45 minutes, at least 3 times a week, for at least 12 weeks", ok: true, why: "Structured exercise improves walking distance more than any drug.", ref: "Cochrane 2018" },
          { t: "Pentoxifylline (on NEML)", ok: false, harm: 10, why: "Pentoxifylline is not effective for claudication." },
          { t: "Rest and avoid walking", ok: false, harm: 15, why: "Walking builds collaterals; rest does not." },
          { t: "Cilostazol even if he develops heart failure", ok: false, harm: 25, why: "Cilostazol increased mortality in heart failure." }
        ] },
      { type: "choose", tag: "Surgery?", q: "He asks for an operation now.", sec: "manage",
        teach: "Revascularisation (angioplasty/stent or bypass) only when symptoms remain lifestyle-limiting after 3–6 months of exercise and medicines, and anatomy is suitable.",
        options: [
          { t: "Only if still lifestyle-limiting after 3–6 months of exercise and medicines", ok: true, why: "Most claudicants need tablets and walking, not an operation.", ref: "ACC/AHA 2024" },
          { t: "Angioplasty this week", ok: false, harm: 15, pit: "early-revasc", why: "Revascularisation comes after exercise and medicines have been tried." },
          { t: "Below-knee amputation to stop the pain", ok: false, harm: 30, why: "Claudication rarely leads to amputation." },
          { t: "Never: surgery is not used in PAD", ok: false, harm: 10, why: "Revascularisation is used for limiting symptoms or limb threat." }
        ] },
      { type: "choose", tag: "Cold leg", q: "Eighteen months later: sudden severe right leg pain for 3 hours; the leg is cold, white and pulseless, the toes numb and dorsiflexion weak. Pulse irregular. He weighs 70 kg.", sec: "manage",
        teach: "Acute limb ischaemia (6 Ps) with sensory or motor loss = threatened limb: heparin 80 units/kg IV bolus then infusion (18 units/kg/h), analgesia, and emergency vascular surgery within about 6 hours. 70 kg × 80 = 5,600 units.",
        options: [
          { t: "Heparin 5,600 units IV bolus then infusion; analgesia; emergency vascular surgery now", ok: true, why: "80 units/kg × 70 kg = 5,600 units; a threatened limb needs revascularisation within about 6 hours.", ref: "ESVS 2020" },
          { t: "Heparin 56,000 units IV bolus", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Duplex scan tomorrow morning", ok: false, harm: 30, pit: "wait-ali", why: "Waiting with acute limb ischaemia means amputation." },
          { t: "Aspirin and analgesia, then review", ok: false, harm: 25, pit: "wait-ali", why: "A numb, weak, pulseless leg needs heparin and a surgeon within hours." }
        ] },
      { type: "choose", tag: "Source", q: "The ECG shows atrial fibrillation. After embolectomy, what long-term antithrombotic?", sec: "scenarios",
        teach: "Atrial fibrillation: an anticoagulant (warfarin/DOAC) replaces the antiplatelet in most, to prevent embolism and avoid triple therapy.",
        options: [
          { t: "Long-term anticoagulant in place of clopidogrel", ok: true, why: "AF caused the embolus; anticoagulation prevents the next one.", ref: "Chapter" },
          { t: "Clopidogrel alone, as before", ok: false, harm: 20, why: "Antiplatelets do not prevent AF embolism adequately." },
          { t: "Clopidogrel + aspirin + anticoagulant for life", ok: false, harm: 20, why: "Triple therapy is avoided because of bleeding." },
          { t: "No antithrombotic after successful surgery", ok: false, harm: 30, why: "AF is still present and will throw another embolus without anticoagulation." }
        ] },
      { type: "choose", tag: "After surgery", q: "Six hours after revascularisation his calf is swollen and tense, and potassium is rising.", sec: "complications",
        teach: "Reperfusion injury: swelling, compartment syndrome, hyperkalaemia after revascularisation — fasciotomy and monitoring.",
        options: [
          { t: "Reperfusion injury with compartment syndrome: fasciotomy and potassium monitoring", ok: true, why: "Reperfused muscle swells and releases potassium.", ref: "Chapter" },
          { t: "Elevate and give furosemide", ok: false, harm: 25, why: "A tense compartment needs fasciotomy." },
          { t: "Tight compression bandage", ok: false, harm: 30, pit: "compression", why: "Compression worsens ischaemia." },
          { t: "Expected; review tomorrow", ok: false, harm: 30, why: "Compartment syndrome and hyperkalaemia are emergencies." }
        ] },
      { type: "choose", tag: "Gangrene", q: "A different diabetic has burning foot pain at night relieved by hanging the leg out of bed, and black toes.", sec: "manage", img: IMG.gangrene,
        teach: "Rest pain or tissue loss = chronic limb-threatening ischaemia: urgent vascular referral; meanwhile analgesia, wound care, treat infection, offload, protect heels, and avoid compression bandages.",
        options: [
          { t: "CLTI: urgent vascular referral; analgesia, wound care, treat infection, protect heels, no compression", ok: true, why: "Rest pain and gangrene threaten the limb.", ref: "GVG 2019" },
          { t: "Compression bandage for the swelling", ok: false, harm: 30, pit: "compression", why: "Compression on an ischaemic leg causes gangrene." },
          { t: "Walking programme for 12 weeks", ok: false, harm: 20, why: "Exercise is for claudication, not limb threat." },
          { t: "Hot water bottle for the cold foot", ok: false, harm: 25, why: "Heat on a numb ischaemic foot causes burns." }
        ] },
      { type: "choose", tag: "Young smoker", q: "A different patient: a 30-year-old man who chews tobacco has painful toe ulcers and migratory phlebitis.", sec: "manage",
        teach: "Buerger's disease (thromboangiitis obliterans): complete and permanent abstinence from all tobacco is the only treatment that halts it; amputation risk is high with continued use.",
        options: [
          { t: "Buerger's disease: complete, permanent abstinence from all tobacco", ok: true, why: "Only stopping all tobacco halts the disease.", ref: "Chapter" },
          { t: "Switch from chewing to smoking less", ok: false, harm: 25, why: "Any tobacco keeps it active." },
          { t: "Angioplasty first", ok: false, harm: 15, why: "Tobacco abstinence is the treatment." },
          { t: "Statin alone", ok: false, harm: 15, why: "Buerger's is driven by tobacco, not cholesterol." }
        ] },
      { type: "choose", tag: "High ABI", q: "A different diabetic with CKD has an ABI of 1.52 and absent foot pulses.", sec: "invest",
        teach: "An ABI over 1.40 is not normal: the arteries are stiff (diabetes, CKD). Use the toe–brachial index (0.70 or less = PAD) or waveforms.",
        options: [
          { t: "Non-compressible arteries: measure the toe–brachial index", ok: true, why: "Calcified arteries give a falsely high ABI.", ref: "ACC/AHA 2024" },
          { t: "Normal: no PAD", ok: false, harm: 25, pit: "high-abi", why: "An ABI over 1.40 means stiff arteries, not normal arteries." },
          { t: "Excellent circulation", ok: false, harm: 25, pit: "high-abi", why: "Absent pulses with a high ABI mean calcified vessels." },
          { t: "Repeat the same ABI weekly", ok: false, harm: 10, why: "A toe pressure answers the question." }
        ] }
    ],
    debrief: "<ul><li>ABI = higher ankle ÷ higher arm (98 ÷ 146 = 0.67); ≤0.90 = PAD; >1.40 = stiff arteries → toe pressure.</li><li>Everyone: stop all tobacco, atorvastatin 40–80 mg, clopidogrel 75 mg, BP <130/80, diabetes control, foot care.</li><li>Claudication: walk–rest–walk 30–45 min ×3/week ×12 weeks; cilostazol if no heart failure; not pentoxifylline.</li><li>Revascularise only if still limiting after 3–6 months.</li><li>Cold, white, pulseless, numb leg: heparin 80 U/kg (70 kg = 5,600 U) + surgeon within 6 h; AF → anticoagulate; watch reperfusion injury.</li><li>CLTI: urgent referral, no compression. Buerger's: stop all tobacco.</li></ul>"
  });

  /* ===================== 5. Severe C. difficile infection ===================== */
  add({
    id: "cdiff-ceftriaxone-mongar", chapter: "clostridioides-difficile", chapterTitle: "Clostridioides difficile infection (C. diff colitis)",
    title: "Day six of ceftriaxone", teaser: "A 72-year-old admitted with pyelonephritis now has six watery stools a day and a white count of 22. The pharmacy has only metronidazole and IV vancomycin vials. Which route matters as much as which drug.", specialty: "Infectious Disease", hue: 95, level: 3, diff: 4, band: 4,
    badge: "Vancomycin by Mouth", diagnosis: "Severe Clostridioides difficile infection after ceftriaxone",
    patient: "Woman, 72 years, 50 kg", setting: "Eastern regional referral hospital, Mongar",
    vitals: { Temp: "38.3 °C", Pulse: "104", BP: "118/70", Stools: "6 watery/24 h" }, start: 60, target: 105,
    decay: { grace: 100, every: 10, drop: 3, why: "Toxin keeps damaging the colon until effective treatment reaches it." },
    objectives: [
      { t: "Recognise and grade C. difficile infection", stages: [3] },
      { t: "Remove triggers, isolate, and give vancomycin by the right route", stages: [4, 5, 6] },
      { t: "Recognise fulminant colitis and avoid testing for cure", stages: [7, 8] },
      { t: "Manage recurrence, ongoing antibiotics and discharge", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "iv-vanc", t: "Giving IV vancomycin for C. difficile (it does not reach the colon)." },
      { id: "loperamide", t: "Giving loperamide or other anti-motility drugs." },
      { id: "metro-severe", t: "Using metronidazole for severe disease or recurrence." },
      { id: "test-cure", t: "Retesting stool to prove cure." },
      { id: "gel-only", t: "Relying on alcohol hand gel (spores survive)." }
    ],
    intro: "<p>A <b>72-year-old woman</b> is on <b>day 6 of IV ceftriaxone</b> for pyelonephritis. Since yesterday she has had <b>six watery stools</b>. The night nurse gave her <b>loperamide</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stools", a: "<b>6 watery stools in 24 h</b>; no blood; cramps.", k: "key", min: 1, why: "Three or more loose stools in 24 h after antibiotics or 72 h in hospital means test for C. difficile.", sec: "glance" },
        { t: "Antibiotics and timing", a: "<b>Ceftriaxone, day 6.</b>", k: "key", min: 1, why: "Third-generation cephalosporins are among the highest-risk antibiotics; onset is usually 5–10 days in.", sec: "patho" },
        { t: "Other medicines", a: "<b>Omeprazole 20 mg</b> daily; <b>loperamide</b> given overnight.", k: "key", min: 1, why: "PPIs raise the risk; loperamide makes toxic megacolon more likely.", sec: "overview" },
        { t: "Laxatives or tube feeds?", a: "None.", k: "ok", min: 1, why: "Check the drug chart for laxatives and feeds before testing.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vital signs and hydration", a: "38.3 °C; pulse 104; BP 118/70; dry mouth.", k: "key", min: 1, why: "Fever and dehydration; shock would mean fulminant disease.", sec: "presentation" },
        { t: "Abdomen", a: "Mild tenderness; <b>not distended</b>; bowel sounds present.", k: "key", min: 1, why: "Distension and a silent abdomen would suggest ileus or megacolon.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Stool GDH antigen and toxin A/B (one sample)", tier: 2, tat: 90, a: "<b>GDH positive, toxin positive.</b>", k: "key", why: "GDH screens; toxin confirms active disease. One unformed sample is enough.", sec: "invest" },
        { t: "CBC, creatinine, electrolytes, albumin", tier: 2, tat: 60, a: "<b>WBC 22 × 10⁹/L; creatinine 1.8 mg/dL (159 µmol/L)</b>; K 3.3; albumin 26 g/L.", k: "key", why: "WBC over 15 or creatinine 1.5 mg/dL or more defines severe disease.", sec: "invest" },
        { t: "Plain abdominal X-ray", tier: 2, tat: 30, a: "No colonic dilatation.", k: "ok", why: "Looks for megacolon when suspected.", sec: "invest" },
        { t: "Repeat stool tests daily for 3 days", tier: 2, tat: 90, a: "Lab rejects repeat samples.", k: "low", why: "Do not repeat within 7 days unless the picture changes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Severity", q: "How severe is her C. difficile infection?", sec: "staging",
        teach: "Severe CDI: WBC over 15 × 10⁹/L or creatinine 1.5 mg/dL (133 µmol/L) or more (IDSA/SHEA). Fulminant: shock, ileus or megacolon.",
        options: [
          { t: "Severe (WBC 22; creatinine 1.8 mg/dL)", ok: true, why: "Both the WBC over 15 and creatinine of 1.5 mg/dL or more meet the severe definition.", ref: "IDSA/SHEA 2021" },
          { t: "Non-severe", ok: false, harm: 20, why: "WBC 22 and creatinine 1.8 mg/dL make it severe." },
          { t: "Fulminant", ok: false, harm: 10, why: "There is no shock, ileus or megacolon." },
          { t: "Simple antibiotic-associated diarrhoea", ok: false, harm: 25, why: "The toxin is positive with fever and a high white count." }
        ] },
      { type: "choose", tag: "First steps", multi: true, q: "What do you do straight away? Select all that apply.", sec: "manage",
        teach: "Stop the inciting antibiotic or switch to a lower-risk one; stop PPIs if not essential; no loperamide; fluids and electrolytes.",
        options: [
          { t: "Stop ceftriaxone (switch to a lower-risk antibiotic if the kidney infection still needs it)", ok: true, why: "Continuing the culprit antibiotic sustains the infection.", ref: "Merck 2025" },
          { t: "Stop the omeprazole if not essential", ok: true, why: "PPIs are a risk factor for C. difficile, so stop them if not needed." },
          { t: "Stop loperamide", ok: true, why: "Anti-motility drugs make toxic megacolon more likely." },
          { t: "IV fluids with potassium", ok: true, why: "She is dehydrated with low potassium." },
          { t: "More loperamide to control the stools", ok: false, harm: 25, pit: "loperamide", why: "Loperamide risks toxic megacolon." }
        ] },
      { type: "choose", tag: "Drug", q: "The pharmacy has metronidazole tablets and vancomycin 500 mg IV vials only. What do you prescribe?", sec: "manage",
        teach: "First episode, severe or not: oral vancomycin 125 mg four times daily for 10 days (or fidaxomicin 200 mg twice daily). In Bhutan the IV vial can be reconstituted and given by mouth or NG tube (pharmacy practice). IV vancomycin does not reach the colon. Metronidazole only if neither is available — never for severe disease.",
        options: [
          { t: "Vancomycin 125 mg by mouth four times daily for 10 days, from a reconstituted IV vial", ok: true, why: "Oral vancomycin reaches the colon; the IV vial can be given by mouth.", ref: "IDSA/SHEA 2021; Merck 2025" },
          { t: "Vancomycin 1 g IV 12-hourly", ok: false, harm: 30, pit: "iv-vanc", why: "IV vancomycin does not reach the colon." },
          { t: "Metronidazole 400 mg three times daily", ok: false, harm: 20, pit: "metro-severe", why: "Metronidazole is inferior and is not used for severe disease when vancomycin can be given orally." },
          { t: "Vancomycin 1,250 mg by mouth four times daily", ok: false, harm: 25, why: "This is a tenfold dose; 125 mg four times daily is standard." }
        ] },
      { type: "choose", tag: "Spread", multi: true, q: "How do you stop it spreading on the ward? Select all that apply.", sec: "manage",
        teach: "Contact precautions: single room with own toilet, gloves and gowns, soap-and-water hand washing (alcohol does not kill spores), sporicidal (chlorine) cleaning.",
        options: [
          { t: "Single room with her own toilet; gloves and gowns", ok: true, why: "Contact precautions limit spread.", ref: "Merck 2025" },
          { t: "Soap-and-water hand washing", ok: true, why: "Alcohol does not kill spores." },
          { t: "Chlorine (bleach) cleaning", ok: true, why: "Sporicidal cleaning removes spores from surfaces." },
          { t: "Alcohol hand gel is enough", ok: false, harm: 20, pit: "gel-only", why: "Spores survive alcohol gel." }
        ] },
      { type: "choose", tag: "Fulminant", q: "A different patient with C. difficile: distended silent abdomen, BP 85/50, and the stools have stopped.", sec: "manage",
        teach: "Fulminant CDI: vancomycin 500 mg orally/NG every 6 hours + metronidazole 500 mg IV every 8 hours; rectal vancomycin if ileus; CT; early surgical review — subtotal colectomy or loop ileostomy may save life. Stools may stop when ileus develops.",
        options: [
          { t: "Vancomycin 500 mg NG 6-hourly plus rectal vancomycin and metronidazole 500 mg IV 8-hourly; CT; surgeon now", ok: true, why: "Shock and ileus mean fulminant disease, which needs high-dose enteral and rectal vancomycin, IV metronidazole and surgery review.", ref: "IDSA/SHEA 2021" },
          { t: "Stools have stopped: she is improving", ok: false, harm: 30, why: "Stools stop when ileus develops; this is deterioration." },
          { t: "Vancomycin 125 mg orally four times daily only", ok: false, harm: 20, why: "Fulminant disease needs 500 mg doses plus IV metronidazole and rectal vancomycin for ileus." },
          { t: "Loperamide for the cramps", ok: false, harm: 30, pit: "loperamide", why: "Anti-motility drugs worsen megacolon." }
        ] },
      { type: "choose", tag: "Cure?", q: "Day 10: our patient is well with formed stools. The team wants a stool PCR to confirm cure.", sec: "followup",
        teach: "There is no test of cure: PCR stays positive after cure. Expect fewer stools within 3 days.",
        options: [
          { t: "No test of cure: PCR stays positive after cure", ok: true, why: "A positive PCR without diarrhoea is carriage, not disease.", ref: "Merck 2025" },
          { t: "PCR, and retreat if positive", ok: false, harm: 20, pit: "test-cure", why: "PCR stays positive; retreating carriage is unnecessary." },
          { t: "Repeat toxin test weekly for a month", ok: false, harm: 15, pit: "test-cure", why: "Only unformed stool from symptomatic patients is tested." },
          { t: "Extend vancomycin to 6 weeks", ok: false, harm: 10, why: "A first episode is treated for 10 days." }
        ] },
      { type: "choose", tag: "Recurrence", q: "Three weeks later her diarrhoea returns (first recurrence), toxin positive.", sec: "manage",
        teach: "Recurrence: fidaxomicin or a vancomycin taper-pulse; from the second recurrence add rifaximin follow-on or FMT. Metronidazole is not used for recurrence. Recurrence occurs in 15–20%.",
        options: [
          { t: "Vancomycin taper-pulse (or fidaxomicin if obtainable)", ok: true, why: "These are the recurrence regimens.", ref: "IDSA/SHEA 2021" },
          { t: "Metronidazole for 10 days", ok: false, harm: 20, pit: "metro-severe", why: "Metronidazole is not used for recurrence." },
          { t: "Probiotics alone", ok: false, harm: 15, why: "Probiotics are not proven." },
          { t: "Faecal transplant straight away for a first recurrence", ok: false, harm: 5, why: "FMT is for two or more treated recurrences." }
        ] },
      { type: "choose", tag: "Still on antibiotics", q: "A different patient with C. difficile must continue antibiotics for endocarditis for 4 more weeks.", sec: "populations",
        teach: "If another antibiotic must continue, continue C. difficile treatment for the duration of that antibiotic course.",
        options: [
          { t: "Continue C. difficile treatment for as long as the other antibiotic runs", ok: true, why: "Ongoing antibiotics keep the colon vulnerable.", ref: "Merck 2025" },
          { t: "Stop the endocarditis treatment", ok: false, harm: 30, why: "Endocarditis treatment cannot be stopped." },
          { t: "Stop vancomycin at day 10 regardless", ok: false, harm: 15, why: "Stopping while other antibiotics continue invites relapse." },
          { t: "Switch the endocarditis treatment to clindamycin", ok: false, harm: 25, why: "Clindamycin is a high-risk antibiotic for C. difficile." }
        ] },
      { type: "choose", tag: "Discharge", multi: true, q: "What goes on her discharge plan? Select all that apply.", sec: "followup",
        teach: "Warn about recurrence in the next 8 weeks; flag the record (antibiotics only when clearly needed; avoid clindamycin and quinolones where possible); review whether the PPI is still needed.",
        options: [
          { t: "Warn her to return early with diarrhoea in the next 8 weeks", ok: true, why: "Recurrence usually occurs within weeks.", ref: "Merck 2025" },
          { t: "Flag the record: antibiotics only when clearly needed; avoid clindamycin and quinolones", ok: true, why: "Stewardship reduces recurrence." },
          { t: "Review whether omeprazole is needed at all", ok: true, why: "PPIs raise the risk of recurrence; keep them only if clearly needed." },
          { t: "Restart omeprazole and keep loperamide at home for diarrhoea", ok: false, harm: 20, pit: "loperamide", why: "Loperamide is avoided, and the PPI is reviewed, not restarted automatically." }
        ] }
    ],
    debrief: "<ul><li>≥3 loose stools after antibiotics → one unformed stool for GDH + toxin.</li><li>Severe: WBC >15 or creatinine ≥1.5 mg/dL. Fulminant: shock, ileus, megacolon.</li><li>Stop the culprit antibiotic, review the PPI, no loperamide, fluids.</li><li>Vancomycin 125 mg BY MOUTH QDS × 10 days (IV vial given orally); IV vancomycin does not reach the colon; metronidazole only if nothing else.</li><li>Fulminant: vancomycin 500 mg NG 6-hourly + rectal + metronidazole 500 mg IV 8-hourly; surgeon.</li><li>Soap and water, chlorine cleaning; no test of cure; recurrence → taper-pulse or fidaxomicin.</li></ul>"
  });
})();
