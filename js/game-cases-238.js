/* Clinical Quest cases, set 238 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — gut judgement.
   Microscopic colitis (biopsy the normal colon), solitary rectal ulcer syndrome (biopsy before reassurance), Meckel
   diverticulum without a nuclear scan, GIST and imatinib, long-term care after gastrectomy. Every finding, threshold and
   dose is taken from the named chapter (js/pages/<chapter>.js); points not in the chapter are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Microscopic colitis ===================== */
  add({
    id: "mc-watery-ppi-normal-scope", chapter: "microscopic-colitis", chapterTitle: "Microscopic Colitis",
    title: "Watery diarrhoea, normal colonoscopy", teaser: "A 66-year-old woman has 4 months of watery, non-bloody diarrhoea, up to eight times a day, waking her at night. Colonoscopy was 'normal' with no biopsies and she was told it is IBS. She takes omeprazole and naproxen daily.", specialty: "Gastroenterology", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Biopsy the Normal", diagnosis: "Lymphocytic microscopic colitis, drug-associated",
    patient: "Woman, 66", setting: "GI clinic, JDWNRH",
    vitals: { BP: "124/78", HR: "84", Weight: "−3 kg", Stools: "8/day" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Months of diarrhoea are dehydrating and disabling while the label is wrong." },
    objectives: [
      { t: "Make the diagnosis", stages: [3, 4] },
      { t: "Remove triggers", stages: [5] },
      { t: "Treat and follow", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ibs", t: "Calling it IBS after a colonoscopy without biopsies." },
      { id: "dose", t: "Budesonide dose error." }
    ],
    intro: "<p>A 66-year-old with <b>chronic watery non-bloody diarrhoea</b>, a <b>normal colonoscopy without biopsies</b>, on <b>omeprazole and naproxen</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stool pattern, blood, night, drugs, smoking", a: "<b>Watery, no blood, wakes her at night. Omeprazole started 6 months ago, naproxen for knees; smokes 5 a day.</b>", k: "key", min: 1, why: "Nocturnal watery diarrhoea is not IBS; PPIs, NSAIDs and smoking are triggers.", sec: "presentation" },
        { t: "Travel, weight, coeliac symptoms", a: "No travel; 3 kg weight loss; no rash.", k: "ok", min: 1, why: "Infection and coeliac disease are differentials; coeliac is associated in about 6%.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration, abdomen, thyroid", a: "<b>Mildly dry; soft non-tender abdomen; no masses; thyroid normal.</b>", k: "key", min: 1, why: "A normal examination is typical.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool tests, coeliac serology, repeat colonoscopy with biopsies from several sites", tier: 3, tat: 60, a: "<b>Stool cultures negative; coeliac serology negative. Colon looks normal; biopsies: 28 intraepithelial lymphocytes per 100 epithelial cells, no thick collagen band.</b>", k: "key", why: "Biopsies from several sites are essential; the colon looks normal.", sec: "invest" }
      ] },
      { type: "choose", tag: "Histology", q: "What does the biopsy show?", sec: "glance",
        teach: "Lymphocytic colitis: ≥ 20 IELs per 100 epithelial cells. Collagenous: subepithelial collagen band > 10 µm. Incomplete: > 10 but < 20 IELs.",
        options: [
          { t: "Lymphocytic colitis — ≥ 20 IELs per 100 epithelial cells", ok: true, why: "28 IELs meets the lymphocytic threshold.", ref: "Microscopic colitis chapter (Egbo 2026)" },
          { t: "Collagenous colitis", ok: false, harm: 10, why: "There is no collagen band over 10 µm." },
          { t: "Normal — it is IBS", ok: false, harm: 20, pit: "ibs", why: "The biopsy is abnormal; IBS has normal biopsies." },
          { t: "Ulcerative colitis", ok: false, harm: 15, why: "IBD shows visible inflammation and blood." }
        ] },
      { type: "choose", tag: "Lesson", q: "What was the earlier mistake?", sec: "invest",
        teach: "Chronic watery non-bloody diarrhoea with a normal-looking colonoscopy: take biopsies from several sites, or microscopic colitis will be missed.",
        options: [
          { t: "No biopsies were taken from a normal-looking colon", ok: true, why: "Without biopsies microscopic colitis is missed.", ref: "Microscopic colitis chapter [1]" },
          { t: "Colonoscopy was unnecessary", ok: false, harm: 10, why: "Colonoscopy with biopsies is the diagnostic test." },
          { t: "CT should have been done instead", ok: false, harm: 10, why: "CT cannot show microscopic inflammation." },
          { t: "Nothing — IBS was a fair label", ok: false, harm: 20, pit: "ibs", why: "Nocturnal watery diarrhoea needed biopsies." }
        ] },
      { type: "choose", tag: "Triggers", multi: true, q: "First steps — select all.", sec: "manage",
        teach: "Stop associated drugs (PPI, NSAID, SSRI) when appropriate; stop smoking; check coeliac disease.",
        options: [
          { t: "Stop the omeprazole if there is no firm indication", ok: true, why: "PPIs are a trigger; stop when appropriate.", ref: "Microscopic colitis chapter (Egbo 2026)" },
          { t: "Stop naproxen; use paracetamol for her knees", ok: true, why: "NSAIDs are a trigger. Paracetamol swap is STANDARD (not in chapter)." },
          { t: "Stop smoking", ok: true, why: "Smoking is an associated trigger.", ref: "Microscopic colitis chapter" },
          { t: "Add a second NSAID for pain", ok: false, harm: 15, why: "NSAIDs worsen microscopic colitis." }
        ] },
      { type: "choose", tag: "Budesonide", q: "Diarrhoea continues. Treatment?", sec: "drugs",
        teach: "Budesonide 9 mg daily — remission 86% vs 48% placebo at 6 weeks in lymphocytic colitis; first-line for collagenous too. Gut-release budesonide is not on the NEML (only nasal spray) — special procurement.",
        options: [
          { t: "Oral gut-release budesonide 9 mg daily (special procurement)", ok: true, why: "First-line; 86% remission vs 48% placebo.", ref: "Microscopic colitis chapter (Egbo 2026; Lagarteira 2026)" },
          { t: "Budesonide 0.9 mg daily", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose of 9 mg." },
          { t: "Budesonide nasal spray swallowed", ok: false, harm: 15, why: "The nasal spray is not the gut-release capsule." },
          { t: "Mesalazine because it is colitis", ok: false, harm: 10, why: "Budesonide is first-line in the chapter." }
        ] },
      { type: "choose", tag: "Persistent", q: "Still loose on budesonide. Next?", sec: "manage",
        teach: "Persistent: look for bile acid diarrhoea or coeliac disease; refractory cases — gastroenterologist (advanced therapies).",
        options: [
          { t: "Look for bile acid diarrhoea or coeliac disease; refer refractory cases", ok: true, why: "The chapter's plan for persistent symptoms.", ref: "Microscopic colitis chapter (Egbo 2026)" },
          { t: "Double the budesonide indefinitely", ok: false, harm: 15, why: "Look for coexisting causes instead." },
          { t: "Total colectomy", ok: false, harm: 25, why: "Far too drastic; refer for advanced therapies." },
          { t: "Accept it as IBS now", ok: false, harm: 15, pit: "ibs", why: "Coexisting causes may be treatable." }
        ] }
    ],
    debrief: `<ul><li><b>Normal colon + watery diarrhoea</b> → biopsies from several sites.</li>
      <li>Lymphocytic ≥ 20 IEL/100; collagenous band &gt; 10 µm.</li>
      <li><b>Stop PPI, NSAID, SSRI; stop smoking.</b></li>
      <li><b>Budesonide 9 mg daily</b> (not on NEML); persistent → bile acid, coeliac.</li></ul>`
  });

  /* ===================== 2. Solitary rectal ulcer ===================== */
  add({
    id: "srus-young-straining-mass-not-cancer", chapter: "solitary-rectal-ulcer", chapterTitle: "Solitary Rectal Ulcer Syndrome",
    title: "A rectal 'tumour' at 32", teaser: "A 32-year-old woman strains for long periods and passes blood and mucus. Sigmoidoscopy shows an ulcerated lesion on the anterior rectal wall 7 cm from the anal verge. The endoscopist writes 'likely carcinoma'. She is terrified.", specialty: "Gastroenterology", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Biopsy Before Verdict", diagnosis: "Solitary rectal ulcer syndrome",
    patient: "Woman, 32", setting: "Surgical OPD, regional referral hospital",
    vitals: { Hb: "12.1", BP: "116/72", HR: "76", Weight: "stable" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A wrong cancer label leads to needless radical surgery." },
    objectives: [
      { t: "Confirm the diagnosis", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Surgery when", stages: [7] }
    ],
    pitfalls: [
      { id: "cancer", t: "Treating as cancer without biopsy." },
      { id: "strain", t: "Advice that keeps her straining or disimpacting." }
    ],
    intro: "<p>A 32-year-old with <b>straining, blood and mucus</b> and an <b>anterior rectal wall lesion 7 cm</b> from the verge.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bowel habit, straining, digitation, prolapse", a: "<b>Strains 20–30 minutes daily, feels incomplete emptying and pelvic fullness; sometimes removes hard stool with a finger; something 'comes down' when straining.</b>", k: "key", min: 1, why: "Straining, incomplete evacuation, manual disimpaction and prolapse cause SRUS.", sec: "presentation" },
        { t: "Weight, family history", a: "Weight stable; no family history of bowel cancer.", k: "ok", min: 1, why: "Cancer must still be excluded by biopsy.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, perineum, PR, strain", a: "<b>Abdomen normal. On straining, mucosal prolapse; PR: firm anterior lesion; paradoxical squeeze on bearing down.</b>", k: "key", min: 1, why: "Look for prolapse and paradoxical puborectalis contraction.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible sigmoidoscopy with biopsy", tier: 3, tat: 60, a: "<b>Anterior wall ulcer 7 cm from verge; biopsy: smooth muscle and collagen replacing the lamina propria; no malignancy.</b>", k: "key", why: "Biopsy distinguishes SRUS from rectal cancer.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "SRUS: anterior rectal wall within 10 cm of the verge; ulcer or small mass; ischaemic injury or prolapse. Rectal cancer: biopsy distinguishes. Name is misleading — lesions may be multiple and not ulcerated.",
        options: [
          { t: "Solitary rectal ulcer syndrome — confirmed by biopsy", ok: true, why: "Typical site and histology, no malignancy.", ref: "SRUS chapter [1]" },
          { t: "Rectal carcinoma — book anterior resection", ok: false, harm: 30, pit: "cancer", why: "Biopsy shows no cancer; resection would be needless." },
          { t: "Haemorrhoids", ok: false, harm: 10, why: "Haemorrhoids bleed without a rectal wall lesion." },
          { t: "Ulcerative proctitis", ok: false, harm: 10, why: "Proctitis is diffuse with diarrhoea." }
        ] },
      { type: "choose", tag: "Order", q: "Before reassurance, what was essential?", sec: "invest",
        teach: "Because the lesion can look like rectal cancer, biopsy at an endoscopy centre before reassurance. Rectal mass in a 30-year-old with straining: biopsy before assuming cancer.",
        options: [
          { t: "Biopsy — the lesion can look like cancer", ok: true, why: "Histology must come before both reassurance and cancer surgery.", ref: "SRUS chapter (Bhutan note)" },
          { t: "Reassure on appearance alone", ok: false, harm: 20, why: "Appearance cannot exclude cancer." },
          { t: "CT before any biopsy is needed", ok: false, harm: 10, why: "Biopsy at sigmoidoscopy is the key test." },
          { t: "Tumour markers decide", ok: false, harm: 15, why: "Markers cannot diagnose a rectal lesion." }
        ] },
      { type: "choose", tag: "Regimen", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Reassurance; bowel regimen with bulk laxatives to relieve constipation; avoid straining and manual disimpaction. Lactulose 10 g/15 mL is on the NEML; ispaghula is not listed — use diet fibre.",
        options: [
          { t: "Explain and reassure", ok: true, why: "Reassurance is the first step in the chapter.", ref: "SRUS chapter [1]" },
          { t: "Soft-stool regimen — dietary fibre and lactulose (NEML)", ok: true, why: "Relieves constipation and straining.", ref: "SRUS chapter" },
          { t: "Stop straining and stop manual disimpaction", ok: true, why: "Both injure the anterior rectal wall.", ref: "SRUS chapter [1]" },
          { t: "Strain harder to empty fully", ok: false, harm: 20, pit: "strain", why: "Straining causes the ulcer." }
        ] },
      { type: "choose", tag: "Dose", q: "Lactulose is supplied as 10 g/15 mL. Which order is a dangerous error?", sec: "drugs",
        teach: "Lactulose 10 g/15 mL is on the NEML. STANDARD (not in chapter): adult constipation dosing starts at 15 mL once or twice daily, titrated to soft stools.",
        options: [
          { t: "'150 mL twice daily' written for 15 mL", ok: true, why: "Tenfold volume error causes profuse diarrhoea and dehydration. STANDARD (not in chapter)." },
          { t: "15 mL twice daily, titrated", ok: false, harm: 10, why: "That is a reasonable standard start." },
          { t: "Adding dietary fibre", ok: false, harm: 10, why: "Fibre is the chapter's diet advice." },
          { t: "Taking it with water", ok: false, harm: 10, why: "Taking lactulose with water is not an error." }
        ] },
      { type: "choose", tag: "Surgery", scene: "<p>Months later, despite the regimen, she has a <b>full-thickness rectal prolapse</b>.</p>", q: "Next?", sec: "manage",
        teach: "Surgery when rectal prolapse is the cause. SRUS with full-thickness prolapse: surgical referral.",
        options: [
          { t: "Surgical referral for the prolapse", ok: true, why: "Prolapse-driven SRUS is treated surgically.", ref: "SRUS chapter [1]" },
          { t: "Anterior resection for cancer", ok: false, harm: 25, pit: "cancer", why: "This is benign prolapse, not cancer." },
          { t: "More laxatives only", ok: false, harm: 10, why: "Full-thickness prolapse needs surgery." },
          { t: "Manual reduction and disimpaction daily", ok: false, harm: 15, pit: "strain", why: "Disimpaction worsens the injury." }
        ] }
    ],
    debrief: `<ul><li><b>Anterior rectal wall lesion within 10 cm</b> + straining → SRUS; may look like cancer.</li>
      <li><b>Biopsy before reassurance</b> or radical surgery.</li>
      <li><b>Soft stools</b> (fibre, lactulose), no straining or digitation.</li>
      <li><b>Full-thickness prolapse</b> → surgery.</li></ul>`
  });

  /* ===================== 3. Meckel diverticulum ===================== */
  add({
    id: "meckel-boy-painless-bleed-no-scan", chapter: "meckel-diverticulum", chapterTitle: "Meckel Diverticulum",
    title: "Painless red blood, no scanner", teaser: "A 4-year-old boy has his third episode of painless bright-red rectal bleeding in two months. Upper endoscopy is normal and there's no fissure. There is no nuclear medicine in Bhutan. The parents ask whether he needs to be sent abroad for a scan.", specialty: "Paediatric surgery", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Explore, Don't Wait", diagnosis: "Bleeding Meckel diverticulum with ectopic gastric mucosa",
    patient: "Boy, 4", setting: "Paediatric surgery, JDWNRH",
    vitals: { HR: "128", BP: "92/58", Hb: "7.4", CRT: "2 s" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Recurrent bleeding in a small child can become life-threatening." },
    objectives: [
      { t: "Resuscitate and think", stages: [3, 4] },
      { t: "Decide without the scan", stages: [5, 6] },
      { t: "The normal appendix", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting months for a scan abroad while he bleeds." },
      { id: "fissure", t: "Calling it a fissure without seeing one." }
    ],
    intro: "<p>A 4-year-old with <b>recurrent painless bright-red rectal bleeding</b>, <b>Hb 7.4</b>, normal upper endoscopy.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleed character, pain, stools", a: "<b>Large amounts of dark-red/bright-red blood, painless, no straining or hard stools; well between episodes.</b>", k: "key", min: 1, why: "Repeated painless bright-red bleeding in a child under 11 is the Meckel picture.", sec: "presentation" },
        { t: "Vomiting, colic, diarrhoea", a: "No vomiting, colic or diarrhoea.", k: "ok", min: 1, why: "Excludes obstruction, intussusception and IBD features.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Perfusion, abdomen, anus", a: "<b>Pale, HR 128, CRT 2 s; soft non-tender abdomen, no mass; no anal fissure.</b>", k: "key", min: 1, why: "No fissure or mass; assess perfusion for resuscitation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, crossmatch, ultrasound", tier: 2, tat: 60, a: "<b>Hb 7.4. Ultrasound: no target sign; no intussusception.</b>", k: "key", why: "Exclude intussusception; prepare blood.", sec: "invest" }
      ] },
      { type: "choose", tag: "Resus", q: "First?", sec: "manage",
        teach: "Resuscitate bleeding or obstructed patients: IV fluids, blood as needed, nasogastric decompression for obstruction.",
        options: [
          { t: "IV access, fluids and blood as needed", ok: true, why: "Resuscitation comes first.", ref: "Meckel chapter" },
          { t: "Send home with iron and review in a month", ok: false, harm: 25, pit: "wait", why: "Recurrent bleeding with Hb 7.4 needs admission." },
          { t: "Colonoscopy before resuscitation", ok: false, harm: 15, why: "Stabilise before any procedure." },
          { t: "Nasogastric decompression", ok: false, harm: 10, why: "NG decompression is for obstruction, not bleeding." }
        ] },
      { type: "choose", tag: "Why", q: "Why does a Meckel bleed?", sec: "patho",
        teach: "Ectopic gastric mucosa in up to 71% (60–80% of complicated/bleeding ones); acid ulcerates the adjacent ileum. True diverticulum on the antimesenteric distal ileum; vitelline duct remnant.",
        options: [
          { t: "Ectopic gastric mucosa secretes acid that ulcerates adjacent ileum", ok: true, why: "Gastric mucosa is in 60–80% of bleeding diverticula.", ref: "Meckel chapter [1]" },
          { t: "It is a false diverticulum that ruptures", ok: false, harm: 10, why: "It is a true diverticulum with all bowel layers." },
          { t: "It bleeds from haemorrhoids", ok: false, harm: 10, why: "The ileal ulcer bleeds, not haemorrhoids." },
          { t: "Mesenteric side tumour", ok: false, harm: 10, why: "It lies on the antimesenteric border." }
        ] },
      { type: "choose", tag: "No scan", q: "Tc-99m scan is not available in-country. Plan?", sec: "invest",
        teach: "Bleeding: Tc-99m pertechnetate scan 85–97% sensitive in bleeding children. Not available in-country — in a bleeding child with negative upper endoscopy and no anal fissure, surgical exploration is the practical route. Bleeding: resect the diverticulum; if adjacent ileum indurated, resect that segment.",
        options: [
          { t: "Surgical exploration and resection of the diverticulum", ok: true, why: "Negative upper endoscopy, no fissure: exploration is practical locally.", ref: "Meckel chapter (Bhutan note) [1]" },
          { t: "Wait months to send him abroad for the scan", ok: false, harm: 25, pit: "wait", why: "Recurrent bleeding cannot wait for a scan abroad." },
          { t: "Treat as anal fissure", ok: false, harm: 20, pit: "fissure", why: "No fissure was seen and the bleeds are large." },
          { t: "Long-term PPI only", ok: false, harm: 15, why: "No medicine treats the diverticulum; surgery is definitive." }
        ] },
      { type: "choose", tag: "Operative", multi: true, q: "At operation — select all that are right.", sec: "manage",
        teach: "Bleeding: resect the diverticulum; if the adjacent ileum is indurated, resect that segment with it. Antibiotics for perforation/peritonitis per surgical protocol. Supportive paracetamol.",
        options: [
          { t: "Resect the diverticulum", ok: true, why: "Resection is definitive for bleeding.", ref: "Meckel chapter [1]" },
          { t: "If the adjacent ileum is indurated, resect that segment too", ok: true, why: "The bleeding ulcer lies in adjacent ileum.", ref: "Meckel chapter [1]" },
          { t: "Paracetamol analgesia", ok: true, why: "Listed supportive analgesia." },
          { t: "Leave it and oversew the ileum only", ok: false, harm: 20, why: "The acid-secreting mucosa remains and rebleeds." }
        ] },
      { type: "choose", tag: "Appendix", scene: "<p>Another day: a <b>12-year-old</b> with right lower pain has an appendicectomy. The <b>appendix is normal</b>.</p>", q: "What should the surgeon do?", sec: "scenarios",
        teach: "At any appendicectomy with a normal appendix, inspect the distal ileum for a Meckel diverticulum. Diverticulitis mimics appendicitis; usually resection.",
        options: [
          { t: "Inspect the distal ileum for a Meckel diverticulum", ok: true, why: "A normal appendix means look for Meckel.", ref: "Meckel chapter [1]" },
          { t: "Close and observe", ok: false, harm: 20, why: "Missed Meckel diverticulitis can perforate." },
          { t: "Remove the caecum", ok: false, harm: 25, why: "No indication to resect caecum." },
          { t: "Start TB treatment", ok: false, harm: 15, why: "There is no evidence of TB here." }
        ] }
    ],
    debrief: `<ul><li><b>Painless red rectal bleeding</b> in a child &lt; 11 → Meckel (ectopic gastric mucosa).</li>
      <li><b>No Tc-99m scan locally:</b> negative upper endoscopy + no fissure → surgical exploration.</li>
      <li>Resect; include indurated adjacent ileum.</li>
      <li><b>Normal appendix?</b> Inspect the distal ileum.</li></ul>`
  });

  /* ===================== 4. GIST ===================== */
  add({
    id: "gist-melaena-submucosal-imatinib", chapter: "gist", chapterTitle: "Gastrointestinal Stromal Tumour (GIST)",
    title: "A smooth lump under the mucosa", teaser: "A 58-year-old man had melaena and Hb 8.1. Endoscopy shows a smooth 6 cm submucosal mass in the gastric body with a central ulcer; surface biopsies are 'normal mucosa'. Not every gastric mass is adenocarcinoma.", specialty: "Oncology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Stain for KIT", diagnosis: "Gastric GIST (CD117/DOG-1 positive), high risk after resection",
    patient: "Man, 58", setting: "Surgical oncology, JDWNRH",
    vitals: { Hb: "8.1", HR: "96", BP: "122/76", Weight: "70 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A bleeding high-risk GIST may rebleed or spread." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat localised", stages: [5, 6] },
      { t: "Resistance", stages: [7] }
    ],
    pitfalls: [
      { id: "adeno", t: "Treating as adenocarcinoma." },
      { id: "dose", t: "Imatinib dose error." }
    ],
    intro: "<p>A 58-year-old with <b>melaena</b> and a <b>smooth 6 cm submucosal gastric mass</b>; surface biopsy normal.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, dyspepsia, weight, skin, family", a: "<b>Two episodes of melaena; mild dyspepsia; no weight loss. No café-au-lait spots or neurofibromas; no family history.</b>", k: "key", min: 1, why: "Bleeding and dyspepsia are GIST presentations; NF1 is associated.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, abdomen, liver", a: "<b>Pale; vague epigastric fullness; no hepatomegaly.</b>", k: "key", min: 1, why: "Liver is the main metastatic site.", sec: "presentation" },
        { t: "Skin for NF1", a: "No neurofibromas.", k: "ok", min: 1, why: "NF1 is a GIST syndrome.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT abdomen, endoscopic deep biopsy with immunohistochemistry", tier: 3, tat: 120, a: "<b>CT: 6 cm exophytic gastric mass, no liver or peritoneal spread. Deep biopsy: spindle cells, CD117 (KIT) and DOG-1 positive.</b>", k: "key", why: "Submucosal tumours need deep biopsy; CD117 and DOG-1 confirm GIST.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "GIST: soft-tissue sarcoma from interstitial cells of Cajal; stomach ~50%, small bowel ~⅓; confirm by CD117 (KIT) and DOG-1. Adenocarcinoma is a mucosal lesion on biopsy.",
        options: [
          { t: "GIST — CD117 and DOG-1 positive submucosal tumour", ok: true, why: "CD117 and DOG-1 staining confirms GIST.", ref: "GIST chapter (Merck)" },
          { t: "Gastric adenocarcinoma — start FLOT-type chemotherapy", ok: false, harm: 25, pit: "adeno", why: "Adenocarcinoma is mucosal; this is KIT-positive GIST." },
          { t: "Benign — leave it", ok: false, harm: 25, why: "GIST has variable malignant potential." },
          { t: "Lymphoma", ok: false, harm: 10, why: "CD117 and DOG-1 positivity mean GIST." }
        ] },
      { type: "choose", tag: "Localised", q: "Localised, no spread. Primary treatment?", sec: "manage",
        teach: "Localised: surgical removal. Borderline resectable: imatinib before surgery to shrink.",
        options: [
          { t: "Surgical removal", ok: true, why: "Surgery is primary treatment for localised GIST.", ref: "GIST chapter (Merck)" },
          { t: "Radiotherapy alone", ok: false, harm: 20, why: "Surgery is the treatment for localised GIST." },
          { t: "Imatinib alone forever without surgery", ok: false, harm: 15, why: "Localised resectable GIST is removed." },
          { t: "Observation", ok: false, harm: 20, why: "A bleeding 6 cm GIST needs removal." }
        ] },
      { type: "choose", tag: "Adjuvant", q: "Pathology: high risk. Adjuvant plan?", sec: "drugs",
        teach: "High risk after resection: adjuvant imatinib for 3 years; standard dose 400 mg daily. Imatinib not on NEML 2025 — needs referral. Oncology prescription only.",
        options: [
          { t: "Imatinib 400 mg daily for 3 years (oncology, referral supply)", ok: true, why: "Adjuvant imatinib 3 years for high risk.", ref: "GIST chapter (Asian consensus 2025; Merck)" },
          { t: "Imatinib 4000 mg daily", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose of 400 mg." },
          { t: "Imatinib for 3 months", ok: false, harm: 15, why: "Adjuvant duration is 3 years." },
          { t: "No adjuvant therapy for high risk", ok: false, harm: 15, why: "High-risk GIST benefits from adjuvant imatinib." }
        ] },
      { type: "choose", tag: "Mutation", multi: true, q: "Mutation-guided choices — select all that are correct.", sec: "drugs",
        teach: "PDGFRA exon 18 (D842V): avapritinib first line. KIT exon 9: imatinib 800 mg daily may be considered. KIT exon 9 ~10% in Asian consensus.",
        options: [
          { t: "PDGFRA D842V: avapritinib first line", ok: true, why: "D842V does not respond to imatinib; avapritinib is first line.", ref: "GIST chapter (Merck)" },
          { t: "KIT exon 9: imatinib 800 mg daily may be considered", ok: true, why: "The higher dose may be considered for exon 9.", ref: "GIST chapter (Asian consensus)" },
          { t: "Mutation testing needs referral", ok: true, why: "The chapter says mutation testing needs referral.", ref: "GIST chapter (Bhutan note)" },
          { t: "Every GIST gets 800 mg", ok: false, harm: 15, why: "800 mg is for selected KIT exon 9 cases." }
        ] },
      { type: "choose", tag: "Progression", scene: "<p>Three years later, <b>liver metastases</b> progress despite imatinib.</p>", q: "Next?", sec: "manage",
        teach: "Unresectable or metastatic: imatinib; surgery for selected liver metastases. Imatinib-refractory: sunitinib or regorafenib.",
        options: [
          { t: "Sunitinib or regorafenib", ok: true, why: "These are listed after imatinib failure.", ref: "GIST chapter (Merck)" },
          { t: "Standard adenocarcinoma chemotherapy", ok: false, harm: 20, pit: "adeno", why: "GIST is not treated like adenocarcinoma." },
          { t: "Stop all treatment immediately", ok: false, harm: 15, why: "Further targeted options exist." },
          { t: "Radiotherapy to the whole liver", ok: false, harm: 15, why: "Whole-liver radiotherapy is not the listed approach." }
        ] }
    ],
    debrief: `<ul><li><b>Submucosal gastric mass</b> → deep biopsy; CD117 + DOG-1 = GIST.</li>
      <li><b>Localised:</b> surgery; <b>high risk:</b> imatinib 400 mg daily for 3 years.</li>
      <li><b>D842V:</b> avapritinib; <b>KIT exon 9:</b> 800 mg may be considered.</li>
      <li><b>Refractory:</b> sunitinib or regorafenib. Imatinib not on NEML.</li></ul>`
  });

  /* ===================== 5. Post-gastrectomy ===================== */
  add({
    id: "postgast-sweats-after-tea-b12-stopped", chapter: "post-gastrectomy", chapterTitle: "After gastrectomy: dumping and long-term care",
    title: "Sweats after sweet tea", teaser: "A 61-year-old woman had a total gastrectomy for stomach cancer 18 months ago. Two hours after sweet tea she shakes and sweats; soon after meals she feels faint. Her B12 injections stopped when she moved to a district hospital. Her feet are numb.", specialty: "Gastroenterology", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Lifelong B12", diagnosis: "Late and early dumping with B12 deficiency after total gastrectomy",
    patient: "Woman, 61", setting: "District hospital OPD",
    vitals: { Glucose: "2.9 mmol/L at 2 h", Hb: "9.2", MCV: "108", Weight: "−8 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "B12 neuropathy becomes permanent when replacement is delayed." },
    objectives: [
      { t: "Name the problems", stages: [3, 4] },
      { t: "Replace and protect", stages: [5, 6] },
      { t: "Do not miss", stages: [7] }
    ],
    pitfalls: [
      { id: "b12", t: "Not restarting lifelong B12." },
      { id: "sugar", t: "Advising sugary drinks for the hypoglycaemia." }
    ],
    intro: "<p>18 months after <b>total gastrectomy</b>: <b>faintness soon after meals</b>, <b>sweats 2 hours after sweet tea</b>, <b>numb feet</b>, <b>B12 stopped</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing of symptoms, meals, drinks", a: "<b>Within 30 minutes of meals: weakness, dizziness, palpitations, sweats. Two hours after sweet tea: shaky, hungry, sweaty — glucose 2.9 once. Eats three large meals and drinks with food.</b>", k: "key", min: 1, why: "Early dumping within 30 min; late dumping is reactive hypoglycaemia hours after carbohydrate.", sec: "presentation" },
        { t: "B12, numbness, weight, alarm symptoms", a: "B12 injections stopped 9 months ago; numb feet; 8 kg lost. No dysphagia, melaena or mass.", k: "ok", min: 1, why: "Total gastrectomy needs lifelong B12; check alarm features for recurrence.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weight, pallor, neuro, abdomen", a: "<b>Thin, pale; reduced vibration and joint position in feet; abdomen soft, no mass or ascites.</b>", k: "key", min: 1, why: "Dorsal column signs fit B12 deficiency; no mass or ascites makes recurrence less likely.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, B12, ferritin, calcium, vitamin D, glucose after meal", tier: 2, tat: 60, a: "<b>Hb 9.2, MCV 108; B12 very low; ferritin low-normal; vitamin D low; post-meal glucose 2.9 at 2 hours.</b>", k: "key", why: "Iron, B12 and bone deficits are common; glucose confirms late dumping.", sec: "invest" }
      ] },
      { type: "choose", tag: "Name", multi: true, q: "What is going on? Select all.", sec: "patho",
        teach: "Pylorus lost; food enters small bowel fast. Early: fluid shift + vasoactive peptides soon after eating. Late: glucose peak → insulin surge → hypoglycaemia. Anaemia: iron (common), B12.",
        options: [
          { t: "Early dumping — symptoms within 30 minutes of eating", ok: true, why: "Fluid shift and vasoactive peptides cause early dumping.", ref: "Post-gastrectomy chapter (Merck)" },
          { t: "Late dumping — reactive hypoglycaemia after carbohydrate", ok: true, why: "Insulin surge after glucose peak.", ref: "Post-gastrectomy chapter (Merck)" },
          { t: "B12 deficiency with neuropathy", ok: true, why: "Total gastrectomy removes intrinsic factor; B12 stopped.", ref: "Post-gastrectomy chapter" },
          { t: "Diabetes needing insulin", ok: false, harm: 20, why: "Her glucose is low after meals; insulin would kill her." }
        ] },
      { type: "choose", tag: "Diet", q: "Diet advice?", sec: "manage",
        teach: "6 small meals, protein with each, avoid sugary drinks/sweets; drink between meals (EXPERT OPINION; Merck: small frequent, low carbohydrate). Refractory dumping: specialist (acarbose, octreotide).",
        options: [
          { t: "Six small meals with protein, avoid sugary drinks, drink between meals", ok: true, why: "The chapter's diet plan for dumping.", ref: "Post-gastrectomy chapter (Merck; EXPERT OPINION)" },
          { t: "Sweet tea whenever shaky, and large meals", ok: false, harm: 20, pit: "sugar", why: "Sugar drives the insulin surge and late dumping." },
          { t: "Fast all day", ok: false, harm: 20, why: "She is already losing weight." },
          { t: "Start octreotide first", ok: false, harm: 10, why: "Specialist drugs are for refractory dumping." }
        ] },
      { type: "choose", tag: "B12", q: "B12 replacement after total gastrectomy?", sec: "drugs",
        teach: "Total gastrectomy: vitamin B12 1 mg IM every 3 months for life (Merck; interval EXPERT OPINION).",
        options: [
          { t: "Vitamin B12 1 mg IM every 3 months, for life", ok: true, why: "Lifelong IM B12 after total gastrectomy.", ref: "Post-gastrectomy chapter (Merck; interval EXPERT OPINION)" },
          { t: "B12 0.1 mg IM once", ok: false, harm: 25, pit: "b12", why: "Tenfold under-dose and not lifelong." },
          { t: "Stop when the Hb normalises", ok: false, harm: 25, pit: "b12", why: "Without a stomach, B12 is needed for life." },
          { t: "Folic acid alone", ok: false, harm: 25, pit: "b12", why: "Folate alone can worsen B12 neuropathy. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "Supplements", multi: true, q: "Other supplements — select all.", sec: "drugs",
        teach: "Iron: ferrous; calcium/vitamin D (bone protection — osteomalacia). Recurrent ulcer: omeprazole. Vitamin B12, ferrous and calcium are available.",
        options: [
          { t: "Oral iron (ferrous)", ok: true, why: "Iron deficiency is common after gastrectomy.", ref: "Post-gastrectomy chapter (Merck)" },
          { t: "Calcium and vitamin D", ok: true, why: "Prevents post-gastrectomy osteomalacia.", ref: "Post-gastrectomy chapter" },
          { t: "Omeprazole for everyone after total gastrectomy", ok: false, harm: 10, why: "Omeprazole is for recurrent ulcer, not routine." },
          { t: "Stop all supplements to reduce pill burden", ok: false, harm: 20, pit: "b12", why: "Deficiencies are expected and must be replaced." }
        ] },
      { type: "choose", tag: "Alarm", scene: "<p>At a later visit she has <b>dysphagia, further weight loss and ascites</b>.</p>", q: "Consider?", sec: "ddx",
        teach: "Alarm: dysphagia, melaena, weight loss, mass — recurrence or remnant cancer. Afferent loop syndrome: pain relieved by bilious vomiting (EXPERT OPINION).",
        options: [
          { t: "Cancer recurrence — refer for imaging and endoscopy", ok: true, why: "Dysphagia, weight loss and ascites are alarm features.", ref: "Post-gastrectomy chapter" },
          { t: "Dumping syndrome only", ok: false, harm: 25, why: "Dumping doesn't cause ascites or dysphagia." },
          { t: "Increase meals and review in a year", ok: false, harm: 25, why: "Alarm features need urgent assessment." },
          { t: "Afferent loop syndrome", ok: false, harm: 10, why: "That is pain relieved by bilious vomiting." }
        ] }
    ],
    debrief: `<ul><li><b>Early dumping</b> &lt; 30 min; <b>late</b> = hypoglycaemia hours after carbohydrate.</li>
      <li><b>Diet:</b> 6 small protein meals, no sugary drinks, fluids between meals.</li>
      <li><b>Total gastrectomy:</b> B12 1 mg IM every 3 months for life; iron; calcium + vitamin D.</li>
      <li><b>Alarm features</b> → recurrence work-up.</li></ul>`
  });
})();
