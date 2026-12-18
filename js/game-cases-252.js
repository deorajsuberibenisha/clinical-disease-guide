/* Clinical Quest cases, set 252 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — skin 3.
   Psoriasis in a drinking smoker (topicals by site, steroid limits, erythroderma), vitiligo vs leprosy, erythema
   nodosum with TB to exclude before steroids, sudden virilising hirsutism, an earlobe keloid that recurred after
   excision alone. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points
   not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Psoriasis ===================== */
  add({
    id: "psoriasis-driver-plaques-nails-erythroderma", chapter: "psoriasis", chapterTitle: "Psoriasis — all ages",
    title: "Silver plaques, pitted nails, and a red whole body", teaser: "A 35-year-old driver has thick silvery plaques on elbows, knees and scalp and pitted nails for 3 years; he drinks daily and smokes. A private clinic gave him clobetasol for the whole body 'for as long as needed'. Today his whole skin is red and he is shivering.", specialty: "Dermatology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Treat by Site", diagnosis: "Chronic plaque psoriasis, now erythrodermic after steroid misuse",
    patient: "Man, 35", setting: "Dermatology OPD, JDWNRH",
    vitals: { Temp: "38.2", HR: "108", BSA: "> 90% red", BP: "142/90" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Erythroderma is an emergency — heat, fluid and infection risk." },
    objectives: [
      { t: "Recognise and assess", stages: [3, 4] },
      { t: "Emergency and topicals", stages: [5, 6] },
      { t: "Comorbidities", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Unlimited very potent steroid." },
      { id: "erythro", t: "Treating erythroderma as routine." }
    ],
    intro: "<p>Chronic <b>plaque psoriasis</b> with nail pitting, months of whole-body <b>clobetasol</b>, now <b>red all over and febrile</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Course, steroid use, joints, alcohol, smoking, mood", a: "<b>Plaques 3 years; clobetasol all over for 5 months, stopped 1 week ago; whole skin red over 3 days; finger and back stiffness in the mornings; daily alcohol, 15 cigarettes; feels low.</b>", k: "key", min: 1, why: "Triggers include drugs (steroid withdrawal), alcohol, smoking; ask about arthritis every year.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin extent, nails, joints, temperature", a: "<b>Red scaling over > 90% of the skin; nail pitting; swollen DIP joints; febrile, shivering.</b>", k: "key", min: 1, why: "Whole body red and scaling = erythroderma; nails and joints.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, U&E, albumin, cultures; glucose, lipids", tier: 2, tat: 60, a: "<b>WBC 13, albumin 29, mild hypernatraemia; glucose 7.8; triglycerides high.</b>", k: "key", why: "Systemic upset; comorbidity screen (diabetes, lipids).", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "What is happening today?", sec: "glance",
        teach: "Erythrodermic: whole body red and scaling — emergency. Erythroderma or generalised pustular psoriasis → same-day specialist care. Erythema may be underestimated on darker skin.",
        options: [
          { t: "Erythrodermic psoriasis — same-day specialist care", ok: true, why: "Whole-body redness with fever is an emergency.", ref: "Psoriasis chapter [2]" },
          { t: "Mild flare — more clobetasol", ok: false, harm: 25, pit: "erythro", why: "This is erythroderma, an emergency." },
          { t: "Drug allergy rash only", ok: false, harm: 15, why: "Known psoriasis with steroid withdrawal." },
          { t: "Guttate psoriasis", ok: false, harm: 10, why: "Guttate is small papules after strep throat." }
        ] },
      { type: "choose", tag: "Admit", multi: true, q: "Today — select all.", sec: "manage",
        teach: "Same day: erythroderma. All patients: emollients (petroleum jelly or heavy cream) at least twice a day. STANDARD (not in chapter): erythroderma care includes admission, fluids, temperature control and infection watch.",
        options: [
          { t: "Admit for same-day specialist care", ok: true, why: "The chapter's emergency rule.", ref: "Psoriasis chapter [2]" },
          { t: "Liberal emollients (petroleum jelly)", ok: true, why: "Emollients for all patients.", ref: "Psoriasis chapter [1]" },
          { t: "Fluids, temperature and infection monitoring", ok: true, why: "STANDARD (not in chapter): erythroderma supportive care." },
          { t: "Send home with clobetasol all over", ok: false, harm: 30, pit: "steroid", why: "Steroid misuse precipitated this; it's an emergency." }
        ] },
      { type: "choose", tag: "Limits", q: "Which steroid rule did the clinic break?", sec: "drugs",
        teach: "Limits: no very potent steroid continuously beyond 4 weeks, no potent steroid beyond 8 weeks, 4-week break between courses, no very potent steroid in children.",
        options: [
          { t: "No very potent steroid continuously beyond 4 weeks", ok: true, why: "Clobetasol is very potent; he used it 5 months.", ref: "Psoriasis chapter [2] (NICE)" },
          { t: "None — unlimited use is fine", ok: false, harm: 25, pit: "steroid", why: "Strict steroid duration limits apply." },
          { t: "Steroids must be used at least 6 months", ok: false, harm: 20, pit: "steroid", why: "The opposite of the rule." },
          { t: "Very potent steroids are first-line for the face", ok: false, harm: 20, why: "Face: hydrocortisone 1% (mild)." }
        ] },
      { type: "choose", tag: "Topicals", q: "Once stable, maintenance by site (Bhutan STG)?", sec: "drugs",
        teach: "STG: hydrocortisone 1% for face and folds; triamcinolone 0.1% ointment twice daily for the body; 5% coal tar with salicylic acid at bedtime for plaques and scalp (not face or folds; wash off in the morning). Review 4 weeks after a new topical.",
        options: [
          { t: "Triamcinolone 0.1% on body plaques; coal tar–salicylic at night for plaques/scalp; hydrocortisone 1% for face and folds", ok: true, why: "The STG's site-based plan.", ref: "Psoriasis chapter [1] (STG)" },
          { t: "Coal tar on the face and genitals", ok: false, harm: 15, why: "Coal tar is not used on the face or folds." },
          { t: "Clobetasol on the face daily", ok: false, harm: 20, pit: "steroid", why: "Face is vulnerable to atrophy; mild steroid only." },
          { t: "No emollients", ok: false, harm: 10, why: "Emollients are for every patient." }
        ] },
      { type: "choose", tag: "Comorbid", q: "Swollen DIP joints, high glucose and lipids. Next?", sec: "populations",
        teach: "Ask about arthritis every year (especially first 10 years); refer to rheumatology if suspected. Check BP, diabetes, lipids; CV risk if severe. Comorbidities: hypertension, diabetes, dyslipidaemia, obesity, alcohol, smoking, depression. Refer: arthritis.",
        options: [
          { t: "Rheumatology for psoriatic arthritis; manage BP, glucose, lipids; alcohol, smoking and mood support", ok: true, why: "The chapter's comorbidity care.", ref: "Psoriasis chapter [1] [2]" },
          { t: "Joints are unrelated", ok: false, harm: 15, why: "Psoriatic arthritis is common." },
          { t: "Skin only — ignore metabolic risk", ok: false, harm: 15, why: "Psoriasis carries cardiometabolic risk." },
          { t: "Encourage alcohol for stress", ok: false, harm: 20, why: "Alcohol triggers psoriasis." }
        ] }
    ],
    debrief: `<ul><li><b>Erythroderma or generalised pustular psoriasis → same-day specialist.</b></li>
      <li>Steroid limits: very potent ≤ 4 weeks, potent ≤ 8 weeks, 4-week breaks, none very potent in children.</li>
      <li>STG: triamcinolone body, coal tar at night, hydrocortisone face/folds; emollients.</li>
      <li>Ask about arthritis yearly; BP, glucose, lipids, alcohol, smoking, mood.</li></ul>`
  });

  /* ===================== 2. Vitiligo vs leprosy ===================== */
  add({
    id: "vitiligo-milky-patch-vs-leprosy-sensation", chapter: "vitiligo", chapterTitle: "Vitiligo — all ages",
    title: "White patch — test the sensation", teaser: "A 26-year-old woman has spreading milky-white patches on her hands, around her mouth, and under her belt line. Her village says it is leprosy and she has stopped going to festivals. One cotton wisp settles it.", specialty: "Dermatology", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Touch the Patch", diagnosis: "Non-segmental vitiligo (leprosy excluded)",
    patient: "Woman, 26", setting: "Dermatology OPD, regional referral hospital",
    vitals: { Sensation: "normal in patches", Scale: "none", TSH: "pending", BSA: "~4%" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Stigma and wrong labels cause real harm." },
    objectives: [
      { t: "Distinguish", stages: [3, 4] },
      { t: "Treat by site", stages: [5, 6] },
      { t: "Support", stages: [7] }
    ],
    pitfalls: [
      { id: "leprosy", t: "Labelling vitiligo as leprosy without testing sensation." },
      { id: "face", t: "Potent steroid on the face." }
    ],
    intro: "<p>A 26-year-old with <b>milky-white patches</b> (hands, mouth, belt line) feared to be <b>leprosy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, spread, trauma sites, autoimmune disease, chemicals", a: "<b>Patches for 1 year, spreading slowly; new patch under her belt; mother has hypothyroidism; no rubber or hair-dye exposure.</b>", k: "key", min: 1, why: "Koebner at tight clothing; autoimmune association; chemical leukoderma excluded.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Colour, borders, scale, sensation (cotton wisp), nerves, hair", a: "<b>Milky-white, well-defined symmetric patches; no scale; normal light touch and temperature; no thickened nerves; white hairs in one patch.</b>", k: "key", min: 1, why: "Vitiligo: white, normal sensation. Leprosy: hypopigmented, reduced sensation.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Thyroid function (generalised vitiligo)", tier: 2, tat: 60, a: "<b>TSH mildly raised, anti-TPO positive.</b>", k: "key", why: "Consider thyroid function in generalised vitiligo.", sec: "invest" }
      ] },
      { type: "choose", tag: "Leprosy?", q: "Leprosy or vitiligo?", sec: "ddx",
        teach: "Leprosy: hypopigmented (not white), reduced sensation. Vitiligo: milky-white, well-defined, normal sensation; white hair (poliosis). Pityriasis versicolor: fine scale, upper trunk. Pityriasis alba: children's face, ill-defined.",
        options: [
          { t: "Vitiligo — milky-white with normal sensation", ok: true, why: "Leprosy patches are hypopigmented and numb.", ref: "Vitiligo chapter [1]" },
          { t: "Leprosy — start MDT", ok: false, harm: 25, pit: "leprosy", why: "Sensation normal; patches are white, not hypopigmented." },
          { t: "Pityriasis versicolor", ok: false, harm: 10, why: "No scale; not upper trunk." },
          { t: "Chemical leukoderma", ok: false, harm: 10, why: "No rubber or dye exposure." }
        ] },
      { type: "choose", tag: "Type", q: "Type and stage?", sec: "glance",
        teach: "Non-segmental: symmetric; may spread over years. Segmental: one side, childhood, stabilises. Limited vs extensive; stable vs rapidly progressing. Koebner: new patches at trauma and tight clothing (belt).",
        options: [
          { t: "Non-segmental, limited, slowly progressing, with Koebner", ok: true, why: "Symmetric, ~4%, new belt-line patch.", ref: "Vitiligo chapter" },
          { t: "Segmental", ok: false, harm: 10, why: "Her patches are symmetric, not one-sided." },
          { t: "Extensive and stable", ok: false, harm: 10, why: "About 4% and still spreading." },
          { t: "Albinism", ok: false, harm: 10, why: "Albinism is generalised from birth." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Face and folds: hydrocortisone 1% twice daily (STG) or tacrolimus (preferred; fewer steroid side effects; not on NEML topically). Other sites: triamcinolone 0.1% (STG). Sun protection; camouflage make-up for small patches.",
        options: [
          { t: "Face: hydrocortisone 1% twice daily (tacrolimus preferred if available)", ok: true, why: "This is the STG treatment for the face.", ref: "Vitiligo chapter [1] (STG)" },
          { t: "Hands and belt line: triamcinolone 0.1%", ok: true, why: "This is the STG treatment for other sites.", ref: "Vitiligo chapter [1] (STG)" },
          { t: "Sunscreen and clothing; camouflage make-up", ok: true, why: "White skin burns; camouflage helps.", ref: "Vitiligo chapter [2]" },
          { t: "Clobetasol on the face for months", ok: false, harm: 20, pit: "face", why: "Face atrophy risk; mild steroid or tacrolimus." }
        ] },
      { type: "choose", tag: "Thyroid", q: "TSH raised, anti-TPO positive. Meaning?", sec: "populations",
        teach: "Ask about thyroid disease and other autoimmune conditions (expert opinion). Autoimmune mechanism.",
        options: [
          { t: "Autoimmune thyroid disease — manage and monitor thyroid alongside vitiligo", ok: true, why: "Vitiligo is autoimmune; thyroid disease associates.", ref: "Vitiligo chapter (expert opinion)" },
          { t: "Proves leprosy", ok: false, harm: 20, pit: "leprosy", why: "Thyroid autoimmunity associates with vitiligo." },
          { t: "Ignore", ok: false, harm: 15, why: "Her thyroid result needs attention." },
          { t: "Thyroid causes white patches directly", ok: false, harm: 10, why: "Shared autoimmunity, not cause." }
        ] },
      { type: "choose", tag: "Support", q: "She has stopped going out. Counselling?", sec: "manage",
        teach: "Course unpredictable; repigmentation is slow and may not last. Response better in limited disease and in children. Psychological support. Extensive or rapidly spreading: dermatologist (phototherapy, narrowband UVB).",
        options: [
          { t: "Not infectious, not leprosy; response is slow and may not last; psychological support; phototherapy if extensive", ok: true, why: "Balanced, honest counselling.", ref: "Vitiligo chapter [1] [2]" },
          { t: "Guarantee full cure in 2 weeks", ok: false, harm: 15, why: "Repigmentation is slow and uncertain." },
          { t: "Advise isolation from family", ok: false, harm: 25, why: "Vitiligo is not contagious." },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Treatment and support help." }
        ] }
    ],
    debrief: `<ul><li><b>Milky-white, normal sensation</b> = vitiligo; hypopigmented + numb = leprosy.</li>
      <li>Koebner at belt lines; check thyroid.</li>
      <li>STG: hydrocortisone 1% face (tacrolimus preferred), triamcinolone elsewhere; sun protection.</li>
      <li>Honest counselling; psychological support; phototherapy if extensive.</li></ul>`
  });

  /* ===================== 3. Erythema nodosum ===================== */
  add({
    id: "en-shins-cough-tb-before-prednisolone", chapter: "erythema-nodosum", chapterTitle: "Erythema Nodosum",
    title: "Tender red lumps on both shins", teaser: "A 30-year-old woman has painful red-violet lumps on both shins for 10 days, fever and ankle pain. She has had a cough for 5 weeks and lost weight. A colleague wants to start prednisolone today for the pain.", specialty: "Dermatology / Infectious disease", hue: 15, level: 3, diff: 5, band: 6,
    badge: "No Steroid Till TB Out", diagnosis: "Erythema nodosum secondary to pulmonary tuberculosis",
    patient: "Woman, 30", setting: "Medical OPD, district hospital",
    vitals: { Temp: "38.0", Weight: "-4 kg", ESR: "high", Pregnancy: "test negative" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Steroids before excluding TB can let infection spread." },
    objectives: [
      { t: "Recognise and seek cause", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "Other causes", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Prednisolone before excluding TB." },
      { id: "nocause", t: "Not looking for the cause." }
    ],
    intro: "<p>A 30-year-old with <b>tender shin nodules</b>, fever, ankle pain, <b>cough 5 weeks</b>, weight loss.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sore throat, cough, diarrhoea, drugs, pregnancy, leprosy contact", a: "<b>No sore throat; cough 5 weeks, night sweats, 4 kg weight loss; no diarrhoea; on the combined pill; not pregnant; no leprosy contact or numb patches.</b>", k: "key", min: 1, why: "Clues to cause: TB symptoms; OCP is a drug cause; consider leprosy reactions.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodules, ankles, chest, nodes, nerves", a: "<b>Tender warm red-violet 3–5 cm nodules on both shins, some bruise-like; swollen ankles; right apical crackles; no thickened nerves.</b>", k: "key", min: 1, why: "Typical EN; ankles swollen in ~50%; chest signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CBC, ESR/CRP, ASO/throat swab, chest X-ray, TB test", tier: 2, tat: 120, a: "<b>ESR 70; ASO normal; CXR right upper-zone infiltrate; sputum GeneXpert positive, rifampicin sensitive.</b>", k: "key", why: "The chapter's EN work-up.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause of her EN?", sec: "ddx",
        teach: "Causes: strep throat (children), sarcoidosis, IBD, TB, drugs (OCP, sulfonamides), pregnancy; none found in up to half. In Bhutan, always think of TB and leprosy reactions (ENL) as well as strep throat.",
        options: [
          { t: "Pulmonary TB", ok: true, why: "GeneXpert positive with TB symptoms.", ref: "EN chapter (Bhutan note)" },
          { t: "Idiopathic — no further action", ok: false, harm: 20, pit: "nocause", why: "TB is confirmed, so it isn't idiopathic." },
          { t: "Streptococcal", ok: false, harm: 10, why: "ASO normal; no sore throat." },
          { t: "Löfgren sarcoidosis", ok: false, harm: 10, why: "GeneXpert proves TB as the cause." }
        ] },
      { type: "choose", tag: "Steroid", q: "Prednisolone for pain today?", sec: "drugs",
        teach: "Prednisolone only after infection (especially TB), sepsis and cancer are excluded; Merck calls steroids a last resort. NSAID such as ibuprofen for pain.",
        options: [
          { t: "No — TB is present; treat TB and use ibuprofen", ok: true, why: "Steroids only after TB is excluded.", ref: "EN chapter (DermNet; Merck)" },
          { t: "Yes — prednisolone helps pain quickly", ok: false, harm: 30, pit: "steroid", why: "Steroids with untreated TB are dangerous." },
          { t: "Prednisolone plus no TB treatment", ok: false, harm: 30, pit: "steroid", why: "Steroids without TB treatment is the worst option." },
          { t: "Potassium iodide in pregnancy", ok: false, harm: 15, why: "Not first line; not in pregnancy." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat the cause (TB treatment). Rest, leg elevation, cool compresses, compression; NSAID such as ibuprofen. Course 3–6 weeks (Merck); within 8 weeks, no scar (DermNet). STANDARD (not in chapter): rifampicin reduces combined pill effectiveness.",
        options: [
          { t: "Start TB treatment through the programme", ok: true, why: "The chapter says treat the underlying cause.", ref: "EN chapter (Merck)" },
          { t: "Rest, leg elevation, cool compresses, ibuprofen", ok: true, why: "The chapter's symptomatic care.", ref: "EN chapter (Merck; DermNet)" },
          { t: "Advise non-hormonal contraception while on rifampicin", ok: true, why: "STANDARD (not in chapter): rifampicin lowers pill effectiveness." },
          { t: "Surgical excision of nodules", ok: false, harm: 20, why: "Nodules resolve without scarring." }
        ] },
      { type: "choose", tag: "Course", q: "She asks about scarring.", sec: "glance",
        teach: "Nodules become bruise-like over 1–2 weeks; no ulceration or scarring; resolve in 3–6 weeks (Merck) or within 8 weeks (DermNet).",
        options: [
          { t: "They fade like bruises in 3–8 weeks without scarring", ok: true, why: "This is the chapter's described course.", ref: "EN chapter" },
          { t: "They ulcerate and scar", ok: false, harm: 10, why: "EN doesn't ulcerate or scar." },
          { t: "They last for life", ok: false, harm: 10, why: "The nodules resolve in weeks." },
          { t: "They need skin grafts", ok: false, harm: 15, why: "No scarring occurs in EN." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>9-year-old</b> has EN 3 weeks after a sore throat; ASO high; CXR normal.</p>", q: "Treat?", sec: "populations",
        teach: "Strep throat is the commonest cause in children. Treat the cause: antibiotics for strep throat. Ibuprofen; avoid in late pregnancy.",
        options: [
          { t: "Antibiotics for strep, ibuprofen, rest and elevation", ok: true, why: "The chapter says treat the underlying cause.", ref: "EN chapter (Merck)" },
          { t: "TB treatment", ok: false, harm: 20, why: "CXR normal; strep is the cause." },
          { t: "Prednisolone first", ok: false, harm: 20, pit: "steroid", why: "Steroids are a last resort." },
          { t: "No treatment for the throat", ok: false, harm: 15, why: "The chapter says treat the underlying cause." }
        ] }
    ],
    debrief: `<ul><li>Tender red shin nodules = EN; <b>look for the cause</b>: strep, TB, sarcoid, IBD, drugs, pregnancy, leprosy.</li>
      <li>Work-up: CBC, ESR, ASO, CXR, TB test.</li>
      <li><b>No prednisolone until TB, sepsis and cancer excluded.</b> Ibuprofen, elevation.</li>
      <li>Fades in 3–8 weeks, no scar.</li></ul>`
  });

  /* ===================== 4. Hirsutism ===================== */
  add({
    id: "hirsute-sudden-voice-deep-tumour", chapter: "hirsutism", chapterTitle: "Hirsutism (excess male-pattern hair in women)",
    title: "Hair, a deep voice and an enlarged clitoris", teaser: "A 32-year-old woman's facial and chest hair grew dramatically over 4 months. Her voice has deepened, her periods stopped, and she is losing scalp hair. A clinic started the pill for 'PCOS'. The speed is the clue.", specialty: "Endocrinology", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Fast Means Tumour", diagnosis: "Androgen-secreting tumour (virilisation)",
    patient: "Woman, 32", setting: "Endocrine clinic, JDWNRH",
    vitals: { Testosterone: "very high", DHEAS: "normal", BP: "124/78", BMI: "23" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A tumour grows while hirsutism is called PCOS." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "Routine PCOS hirsutism", stages: [7] }
    ],
    pitfalls: [
      { id: "pcos", t: "Labelling rapid virilisation as PCOS." },
      { id: "spiro", t: "Spironolactone without contraception." }
    ],
    intro: "<p>A 32-year-old with <b>rapid hirsutism over 4 months</b>, <b>deep voice</b>, amenorrhoea, scalp hair loss.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speed, voice, periods, drugs, anabolic steroids, weight", a: "<b>Rapid onset over 4 months; voice deeper; no periods for 3 months; no anabolic steroids, testosterone or new drugs; weight stable.</b>", k: "key", min: 1, why: "Sudden + virilising is the red flag; exclude drugs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hair distribution, virilisation, Cushingoid, pelvic/abdominal mass", a: "<b>Coarse hair on lip, chin, chest; clitoromegaly; frontal balding; increased muscle bulk; not Cushingoid; right adnexal fullness.</b>", k: "key", min: 1, why: "Virilisation signs; abdominal/pelvic mass.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Testosterone, DHEAS; pelvic ultrasound; pregnancy test", tier: 3, tat: 120, a: "<b>Testosterone very high; DHEAS normal; pregnancy negative; ultrasound: 4 cm solid right ovarian mass.</b>", k: "key", why: "Testosterone and DHEAS; normal DHEAS points away from adrenal.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flag", q: "PCOS?", sec: "ddx",
        teach: "Commonest cause PCOS. Red flag: sudden + virilising. Abrupt onset, mass → adrenal or ovarian tumour. Virilisation: voice change, clitoromegaly, muscle bulk, scalp hair loss.",
        options: [
          { t: "No — sudden virilisation means an androgen-secreting tumour until proved otherwise", ok: true, why: "Sudden virilisation is the chapter's red flag.", ref: "Hirsutism chapter (Merck)" },
          { t: "PCOS — continue the pill", ok: false, harm: 25, pit: "pcos", why: "Speed and virilisation point to a tumour." },
          { t: "Familial hirsutism", ok: false, harm: 20, why: "Familial has normal androgens and gradual onset." },
          { t: "Hypertrichosis from drugs", ok: false, harm: 10, why: "No drugs; male-pattern with virilisation." }
        ] },
      { type: "choose", tag: "Source", q: "Testosterone very high, DHEAS normal, ovarian mass. Source?", sec: "invest",
        teach: "Ovarian: androgen-secreting tumours, hyperthecosis. Adrenal: tumour, CAH, Cushing. STANDARD (not in chapter): DHEAS is mainly adrenal, so a normal DHEAS with high testosterone favours an ovarian source.",
        options: [
          { t: "Ovarian androgen-secreting tumour — gynae-oncology referral", ok: true, why: "Mass on ultrasound; DHEAS normal. STANDARD (not in chapter) for DHEAS logic." },
          { t: "Adrenal carcinoma", ok: false, harm: 10, why: "DHEAS normal; ovarian mass seen." },
          { t: "Prolactinoma", ok: false, harm: 10, why: "Doesn't explain the mass and very high testosterone." },
          { t: "Non-classic CAH", ok: false, harm: 10, why: "Doesn't cause rapid virilisation with a mass." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat the cause (tumour surgery, specialist). Cosmetic measures: shaving (doesn't thicken hair), waxing, threading.",
        options: [
          { t: "Urgent surgical referral for the ovarian tumour", ok: true, why: "The chapter says treat the underlying cause.", ref: "Hirsutism chapter (Merck)" },
          { t: "Explain hair should improve after removal; virilisation may partly persist", ok: true, why: "STANDARD (not in chapter): expected course after tumour removal." },
          { t: "Threading or shaving meanwhile (shaving doesn't thicken hair)", ok: true, why: "These are safe cosmetic options.", ref: "Hirsutism chapter (Merck; expert)" },
          { t: "Flutamide", ok: false, harm: 25, why: "Flutamide is avoided because of hepatotoxicity." }
        ] },
      { type: "choose", tag: "Spironolactone", scene: "<p>Another woman with <b>PCOS hirsutism</b> on the pill for 6 months wants more help.</p>", q: "Add?", sec: "drugs",
        teach: "COC first-line; add spironolactone after 6 months if inadequate. Spironolactone 25–100 mg twice daily; needs contraception; check K⁺. Finasteride 1–5 mg daily (contraception essential). Eflornithine cream twice daily. Weight loss lowers androgens.",
        options: [
          { t: "Add spironolactone 25–100 mg twice daily, with contraception (she's on the pill) and K⁺ check", ok: true, why: "This is the chapter's treatment step-up.", ref: "Hirsutism chapter (Merck)" },
          { t: "Spironolactone 1,000 mg twice daily", ok: false, harm: 30, why: "Tenfold above the maximum — hyperkalaemia." },
          { t: "Stop contraception when starting spironolactone", ok: false, harm: 25, pit: "spiro", why: "Contraception is required (fetal risk)." },
          { t: "Flutamide", ok: false, harm: 25, why: "Flutamide is avoided as hepatotoxic." }
        ] },
      { type: "choose", tag: "Culture", q: "A woman with gradual facial hair, regular periods, normal androgens, of South Asian background?", sec: "populations",
        teach: "Familial/idiopathic: normal androgens, sensitive follicles — South Asian ancestry. Threading and waxing widely used and safe. Many women don't seek help.",
        options: [
          { t: "Familial hirsutism — reassure; cosmetic options (threading, waxing); eflornithine if wished", ok: true, why: "Normal androgens, regular cycles, gradual onset.", ref: "Hirsutism chapter (Merck; Bhutan note)" },
          { t: "CT abdomen for tumour", ok: false, harm: 15, why: "There are no red flags to image for." },
          { t: "Spironolactone without contraception", ok: false, harm: 25, pit: "spiro", why: "Contraception is needed with spironolactone." },
          { t: "Tell her shaving makes it worse", ok: false, harm: 10, why: "Myth — shaving doesn't thicken hair." }
        ] }
    ],
    debrief: `<ul><li>Commonest cause PCOS — but <b>sudden + virilising = tumour</b> until proved otherwise.</li>
      <li>Testosterone, DHEAS, pelvic/adrenal imaging.</li>
      <li>PCOS: COC first; add spironolactone 25–100 mg bd after 6 months, <b>with contraception</b>; no flutamide.</li>
      <li>Familial hirsutism common in South Asians; threading/waxing safe.</li></ul>`
  });

  /* ===================== 5. Keloid ===================== */
  add({
    id: "keloid-earlobe-recurred-excision-alone", chapter: "keloid-scars", chapterTitle: "Keloids & Hypertrophic Scars",
    title: "The earlobe lump came back bigger", teaser: "A 22-year-old woman had a firm, shiny lump on her earlobe cut off at a clinic 6 months after a piercing. It has come back larger and itches. She wants it cut again before a family wedding.", specialty: "Dermatology / Plastic surgery", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Never Excise Alone", diagnosis: "Recurrent earlobe keloid after excision alone",
    patient: "Woman, 22", setting: "Dermatology OPD, JDWNRH",
    vitals: { Size: "2.5 cm", Itch: "yes", Growth: "beyond wound", Ulceration: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each excision alone makes it recur larger." },
    objectives: [
      { t: "Keloid or hypertrophic", stages: [3, 4] },
      { t: "Treat right", stages: [5, 6] },
      { t: "Prevent and biopsy", stages: [7] }
    ],
    pitfalls: [
      { id: "excise", t: "Excision alone." },
      { id: "dose", t: "Triamcinolone concentration error." }
    ],
    intro: "<p>A 22-year-old with an <b>earlobe keloid</b> that <b>recurred larger after excision alone</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cause, timing, prior treatment, family, other scars", a: "<b>Piercing 18 months ago; lump appeared months later; excised alone 6 months ago; recurred within weeks; mother has chest keloids.</b>", k: "key", min: 1, why: "Keloids follow piercing, run in families, and recur after excision alone.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Border, surface, other sites", a: "<b>Firm shiny 2.5 cm dome extending beyond the original wound; no ulceration; small keloid on the shoulder from acne.</b>", k: "key", min: 1, why: "Beyond the wound edge = keloid; typical sites: earlobe, shoulders, chest.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; biopsy only if atypical", tier: 1, tat: 15, a: "<b>Typical keloid; no biopsy needed.</b>", k: "key", why: "A fast-growing, ulcerated or bleeding 'keloid' without injury needs a biopsy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Keloid or hypertrophic scar?", sec: "ddx",
        teach: "Keloid: beyond the wound edge, months–years after injury, grows, rarely regresses, high recurrence. Hypertrophic: within the wound, weeks after injury, improves over 1–2 years.",
        options: [
          { t: "Keloid — extends beyond the wound and recurred", ok: true, why: "Matches the keloid features.", ref: "Keloid chapter (Merck)" },
          { t: "Hypertrophic scar — will flatten", ok: false, harm: 15, why: "It extends beyond the wound." },
          { t: "Infected cyst — drain", ok: false, harm: 15, why: "This is firm shiny scar tissue, not a cyst." },
          { t: "Dermatofibrosarcoma", ok: false, harm: 10, why: "Clear injury history at a typical site." }
        ] },
      { type: "choose", tag: "Excise?", q: "She wants it cut out again.", sec: "manage",
        teach: "Excision only with steroid injections before and after (or other adjuvant), plus pressure earrings — excision alone recurs. Earlobe keloids do well with this.",
        options: [
          { t: "Only with intralesional steroid before and after, plus pressure earrings", ok: true, why: "Excision alone recurs, as it did here.", ref: "Keloid chapter" },
          { t: "Excise alone again", ok: false, harm: 25, pit: "excise", why: "It recurred larger last time." },
          { t: "Wider excision alone", ok: false, harm: 25, pit: "excise", why: "Still recurs without adjuvant." },
          { t: "Never treat earlobe keloids", ok: false, harm: 15, why: "Earlobe keloids do well with combined treatment." }
        ] },
      { type: "choose", tag: "Injection", q: "Intralesional triamcinolone — which is correct?", sec: "drugs",
        teach: "Intralesional triamcinolone acetonide 10–40 mg/mL into the scar every 4 weeks until flat; dilute with lidocaine or saline for thin or facial scars. NEML 40 mg/mL. Watch skin thinning, depigmentation, telangiectasia.",
        options: [
          { t: "Triamcinolone 10–40 mg/mL intralesional every 4 weeks until flat", ok: true, why: "This is the chapter's injection regimen.", ref: "Keloid chapter (Merck)" },
          { t: "400 mg/mL every week", ok: false, harm: 30, pit: "dose", why: "Tenfold concentration — atrophy, necrosis." },
          { t: "Intramuscular triamcinolone into the buttock", ok: false, harm: 20, why: "It must go into the scar." },
          { t: "One injection only, ever", ok: false, harm: 10, why: "Repeat every 4 weeks until flat." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Full plan — select all.", sec: "manage",
        teach: "Silicone gel or sheeting daily for months. Intralesional triamcinolone. Pressure earrings after earlobe surgery. Itch: steroid injections, emollient, topical steroid under occlusion. Warn of skin thinning, depigmentation, telangiectasia.",
        options: [
          { t: "Silicone gel or sheet daily for months", ok: true, why: "First-line with injection.", ref: "Keloid chapter (Syst Rev 2023)" },
          { t: "Pressure earrings after any surgery", ok: true, why: "Pressure reduces recurrence.", ref: "Keloid chapter" },
          { t: "Warn about thinning, lighter skin and visible vessels", ok: true, why: "Listed steroid side effects.", ref: "Keloid chapter" },
          { t: "Re-pierce the same ear after surgery", ok: false, harm: 20, why: "Avoid elective piercing in keloid-prone people." }
        ] },
      { type: "choose", tag: "Biopsy", scene: "<p>A <b>50-year-old man</b> has a slowly enlarging firm plaque on his trunk with <b>no injury</b>; called a 'keloid'.</p>", q: "Action?", sec: "ddx",
        teach: "A fast-growing, ulcerated or bleeding 'keloid' without injury needs a biopsy. Dermatofibrosarcoma protuberans: slowly enlarging firm plaque without injury on trunk — biopsy. Prevention: avoid elective piercing, treat acne early.",
        options: [
          { t: "Biopsy — exclude dermatofibrosarcoma protuberans", ok: true, why: "No injury and a trunk plaque need biopsy.", ref: "Keloid chapter" },
          { t: "Inject steroid without biopsy", ok: false, harm: 20, why: "Biopsy first before any injection." },
          { t: "Silicone and review in 2 years", ok: false, harm: 20, why: "It may be a sarcoma, so don't wait." },
          { t: "Reassure — keloid", ok: false, harm: 20, why: "No injury makes keloid unlikely." }
        ] }
    ],
    debrief: `<ul><li>Keloid = beyond the wound, grows, recurs; hypertrophic = within, flattens.</li>
      <li><b>Never excise alone</b> — steroid before and after + pressure earrings.</li>
      <li>Silicone daily + triamcinolone 10–40 mg/mL every 4 weeks.</li>
      <li>"Keloid" without injury or ulcerated → biopsy (DFSP).</li></ul>`
  });
})();
