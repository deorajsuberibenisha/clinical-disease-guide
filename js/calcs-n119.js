/* Calculators for batch N-119 (16 Dec 2026). Sources as named on each page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    spleenwork(el, U) {
      el.innerHTML = `<h4>Splenomegaly: size and first work-up</h4>
<div class="row">${num("cm", "Spleen tip below left costal margin (cm)", "e.g. 6")}${num("age", "Age (years)", "e.g. 30")}</div>
<div class="checks">${chk("fever", "Fever")}${chk("endemic", "Lives in / travelled to malaria or kala-azar area")}${chk("liver", "Liver disease, jaundice, ascites, hepatitis B/C, alcohol")}${chk("anaemia", "Anaemia / jaundice since childhood or family history")}${chk("nodes", "Lymph nodes / night sweats / weight loss")}${chk("cyto", "Low counts or bleeding / infections")}${chk("pain", "Sudden severe left upper quadrant pain")}${chk("trauma", "Recent abdominal trauma")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const cm = v("cm"), age = v("age");
        if (!isNaN(cm) && !(cm >= 0 && cm <= 30)) { out.innerHTML = ul(["Check spleen size (0–30 cm)."]); return; }
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (g("trauma") && g("pain")) { out.innerHTML = ul(["<b>Possible splenic rupture</b> — resuscitate, urgent surgical review and imaging (Merck)."]); return; }
        if (!isNaN(cm)) L.push(cm > 8 ? `<b>Massive</b> (${cm} cm; > 8 cm below the costal margin): CML, myelofibrosis, polycythaemia vera, CLL, hairy cell, lymphoma, Gaucher (Merck); in the tropics also kala-azar and chronic malaria (expert).` : cm >= 4 ? `Moderate enlargement (${cm} cm) (grading expert).` : `Mild/tip (${cm} cm) — confirm with ultrasound; up to 3% of thin healthy people have a palpable spleen (Merck).`);
        if (g("pain")) L.push("Sudden LUQ pain: splenic infarction (rub, shoulder-tip pain) — ultrasound/CT (Merck).");
        L.push("Baseline: ultrasound, CBC with peripheral smear, LFT (Merck).");
        if (g("fever") || g("endemic")) L.push("Infection first (Merck): malaria RDT/smear, blood cultures (typhoid, endocarditis), rK39 for kala-azar if fever > 2 weeks from endemic area, infectious mononucleosis serology in young adults (tests expert).");
        if (g("liver")) L.push("Congestive splenomegaly: HBsAg, anti-HCV, platelets, endoscopy for varices — see cirrhosis (Merck; endoscopy expert).");
        if (g("anaemia")) L.push("Haemolysis: reticulocytes, bilirubin, LDH, smear (target cells, spherocytes), Hb electrophoresis for thalassaemia/HbE (Merck smear; tests expert).");
        if (g("nodes") || (!isNaN(cm) && cm > 8)) L.push("Lymphoproliferative/myeloproliferative: smear review, flow cytometry, CT; bone marrow; BCR-ABL if high WBC/basophils (Merck; BCR-ABL expert).");
        if (g("cyto")) L.push("Cytopenias suggest hypersplenism or marrow disease — haematology (Merck).");
        L.push("Advise no contact sports or heavy lifting while the spleen is enlarged (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    liverwork(el, U) {
      el.innerHTML = `<h4>Hepatomegaly: pattern and first tests</h4>
<div class="row">${num("span", "Liver span, mid-clavicular line (cm)", "e.g. 15")}${num("age", "Age (years)", "e.g. 45")}</div>
<div class="checks">${chk("tender", "Tender liver")}${chk("fever", "Fever")}${chk("jvp", "Raised JVP / oedema / breathless")}${chk("hard", "Hard, irregular or nodular")}${chk("spleen", "Spleen also enlarged")}${chk("jaund", "Jaundice")}${chk("alc", "Alcohol or hepatitis B/C")}${chk("meta", "Obesity / diabetes")}${chk("dog", "Dog/livestock contact, cyst suspected")}${chk("wl", "Weight loss")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const span = v("span"), age = v("age");
        if (!isNaN(span) && !(span >= 2 && span <= 35)) { out.innerHTML = ul(["Check span (2–35 cm)."]); return; }
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(span) && !isNaN(age) && age >= 12) L.push(span > 12 ? `Span ${span} cm — enlarged (adult ~6–12 cm; expert).` : `Span ${span} cm — within the usual adult range; a palpable edge may be a low-lying liver or Riedel's lobe (expert).`);
        if (g("tender") && g("fever")) L.push("Tender liver + fever: <b>liver abscess</b> (amoebic/pyogenic) — urgent ultrasound, blood cultures (expert; Merck tenderness causes).");
        if (g("jvp")) L.push("Congestive hepatopathy: treat heart failure; echocardiogram (Merck passive congestion).");
        if (g("hard") || (g("wl") && !isNaN(age) && age >= 40)) L.push("Hard/irregular or weight loss: cancer (metastases, HCC) — AFP, CT/MRI (Merck; tests expert).");
        if (g("spleen")) L.push("Hepatosplenomegaly: portal hypertension (cirrhosis) or systemic — malaria, kala-azar, typhoid, lymphoma/leukaemia, TB (Merck splenomegaly).");
        if (g("alc")) L.push("Alcohol/viral: HBsAg, anti-HCV, GGT, platelets; signs of chronic liver disease (Merck; tests expert).");
        if (g("meta")) L.push("Metabolic risk: MASLD likely — FIB-4, ultrasound for fat (expert).");
        if (g("dog")) L.push("Cyst with dog/livestock exposure: hydatid serology and ultrasound before any aspiration (expert).");
        if (g("jaund")) L.push("Jaundice: bilirubin fractions, ultrasound for duct dilatation (biliary obstruction) (Merck).");
        L.push("For all: LFT, INR, albumin, CBC and abdominal ultrasound with Doppler (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    bruisework(el, U) {
      el.innerHTML = `<h4>Bruising / bleeding: screen interpreter</h4>
<div class="row">${num("plt", "Platelets (×10⁹/L)", "e.g. 230")}${num("inr", "INR", "e.g. 1.0")}${num("aptt", "aPTT ratio (patient ÷ control)", "e.g. 1.0")}${num("age", "Age (years; months as decimal)", "e.g. 25")}</div>
<div class="checks">${chk("deep", "Deep bleeding: joints, muscles")}${chk("muc", "Mucosal: gums, nose, heavy periods")}${chk("drug", "Aspirin, clopidogrel, NSAID, warfarin, DOAC or heparin")}${chk("shock", "Shock, sepsis, pregnancy or recent delivery")}${chk("blasts", "Anaemia, fever or abnormal cells on smear")}${chk("diar", "Bloody diarrhoea / kidney failure")}${chk("fam", "Family history of bleeding")}${chk("nonmob", "Infant not yet mobile, or unexplained pattern")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const plt = v("plt"), inr = v("inr"), ap = v("aptt"), age = v("age");
        if (!isNaN(plt) && !(plt >= 0 && plt <= 2000)) { out.innerHTML = ul(["Check platelets (0–2000)."]); return; }
        if (!isNaN(inr) && !(inr >= 0.5 && inr <= 15)) { out.innerHTML = ul(["Check INR (0.5–15)."]); return; }
        if (!isNaN(ap) && !(ap >= 0.5 && ap <= 10)) { out.innerHTML = ul(["Check aPTT ratio (0.5–10)."]); return; }
        if (g("shock")) L.push("<b>Red flag</b> (shock, sepsis, pregnancy/post-partum): resuscitate; check fibrinogen and D-dimer for DIC (Merck).");
        if (g("nonmob") || (!isNaN(age) && age < 1)) L.push("Infant/unexplained bruising: follow the child-protection pathway alongside a bleeding screen (expert).");
        const lowP = !isNaN(plt) && plt < 150, pt = !isNaN(inr) && inr > 1.3, aptt = !isNaN(ap) && ap > 1.2;
        if (isNaN(plt) && isNaN(inr) && isNaN(ap)) L.push("Order CBC with platelets, peripheral smear, PT/INR and aPTT (Merck).");
        else {
          if (lowP && pt && aptt) L.push("Low platelets with prolonged PT and aPTT: <b>DIC</b> or severe liver disease — fibrinogen, D-dimer (expert).");
          else if (lowP) L.push(`Platelets ${plt}: ${plt < 20 ? "<b>severe thrombocytopenia</b> — high bleeding risk. " : ""}Smear: isolated low platelets in a well person → ITP; blasts/pancytopenia → leukaemia/aplasia; fragments → TTP/HUS (Merck; thresholds expert).`);
          if (!lowP && pt && !aptt) L.push("PT/INR prolonged alone: warfarin, vitamin K deficiency, early liver disease (expert).");
          if (!lowP && aptt && !pt) L.push("aPTT prolonged alone: heparin, haemophilia A/B, some VWD — factor VIII/IX, mixing study (expert).");
          if (!lowP && pt && aptt) L.push("PT and aPTT prolonged: liver disease, vitamin K deficiency, anticoagulants, DIC (expert).");
          if (!lowP && !pt && !aptt && !isNaN(plt) && !isNaN(inr) && !isNaN(ap)) L.push((g("muc") || g("fam")) ? "Normal screen but mucosal bleeding/family history: test for von Willebrand disease and platelet function (expert)." : "Normal screen with isolated easy bruising: often benign (Merck); check drugs and scurvy risk.");
        }
        if (g("deep")) L.push("Deep bleeding (joints/muscles) suggests a coagulation defect such as haemophilia (Merck).");
        if (g("muc")) L.push("Mucosal bleeding suggests platelet or vessel defect, VWD (Merck).");
        if (g("drug")) L.push("Drug cause likely — review aspirin/antiplatelet/NSAID/anticoagulant; warfarin bleeding: vitamin K ± prothrombin complex (Merck; reversal expert).");
        if (g("blasts")) L.push("Anaemia/fever/abnormal cells: urgent haematology — leukaemia (Merck).");
        if (g("diar")) L.push("Bloody diarrhoea + low platelets + renal failure: HUS (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    sweatchk(el, U) {
      el.innerHTML = `<h4>Night sweats: triage and tests</h4>
<div class="row">${num("age", "Age (years)", "e.g. 40")}${num("wl", "Weight loss in 6 months (%)", "e.g. 0")}${num("wk", "Duration (weeks)", "e.g. 4")}</div>
<div class="checks">${chk("fever", "Fever")}${chk("cough", "Cough ≥ 2 weeks / TB contact")}${chk("nodes", "Lymph nodes, itch or big spleen")}${chk("hiv", "HIV risk or known HIV")}${chk("meno", "Woman around menopause with hot flushes")}${chk("ssri", "Antidepressant (SSRI/SNRI), steroid or new drug")}${chk("hypo", "On insulin or sulfonylurea")}${chk("thy", "Palpitations, tremor, heat intolerance")}${chk("osa", "Loud snoring, witnessed apnoea")}${chk("murmur", "Heart murmur with fever")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), wl = v("wl"), wk = v("wk");
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(wl) && !(wl >= 0 && wl <= 60)) { out.innerHTML = ul(["Check weight loss (0–60%)."]); return; }
        if (!isNaN(wk) && !(wk >= 0 && wk <= 520)) { out.innerHTML = ul(["Check duration (0–520 weeks)."]); return; }
        const red = g("fever") || g("cough") || g("nodes") || g("murmur") || wl >= 5;
        L.push(red ? "<b>Red flags present</b> — investigate now (expert)." : "No red flags — likely benign; non-specific symptom that did not reduce life expectancy in primary care (Mold 2012 review).");
        if (g("cough") || g("fever") || wl >= 5) L.push("TB first in Bhutan: sputum GeneXpert ×2 and chest X-ray (STG TB symptom list; tests expert).");
        if (g("hiv") || red) L.push("HIV test (expert).");
        if (g("nodes") || wl >= 10) L.push("Lymphoma/leukaemia: CBC + smear, LDH, ultrasound/CT; excision biopsy of a node > 1.5 cm persisting > 4 weeks (expert).");
        if (g("murmur")) L.push("Fever + murmur: 3 sets of blood cultures and echocardiogram — endocarditis (expert).");
        if (g("thy")) L.push("TSH, free T4 (expert).");
        if (g("hypo")) L.push("Nocturnal hypoglycaemia: check 3 a.m. glucose; reduce evening insulin/sulfonylurea (expert).");
        if (g("ssri")) L.push("Drug-related (SSRIs): change agent or consider an alpha-blocker (Mold 2012 review).");
        if (g("meno")) L.push("Menopausal vasomotor symptoms: see the menopause chapter (expert).");
        if (g("osa")) L.push("Possible sleep apnoea: STOP-BANG, sleep study (expert).");
        if (!red) L.push(`Practical: cooler room, light bedding, limit alcohol and late spicy meals; review in 4–6 weeks${!isNaN(wk) && wk > 12 ? " — symptoms > 3 months: basic tests (CBC, ESR, HIV, TB screen) reasonable" : ""} (expert).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    speechchk(el, U) {
      el.innerHTML = `<h4>Speech and language milestone check</h4>
<div class="row">${num("mo", "Age (months; corrected if preterm, under 24 m)", "e.g. 24")}${num("words", "Number of words used", "e.g. 8")}</div>
<div class="checks">${chk("babble", "Babbles consonant sounds (ba-ba, da-da)")}${chk("name", "Responds to own name")}${chk("point", "Points to show things / follows your point")}${chk("cmd", "Follows simple commands without gestures")}${chk("phrase", "Joins 2–3 words")}${chk("conv", "Holds a simple conversation")}${chk("lost", "Has LOST words or skills")}${chk("ears", "Hearing concerns or frequent ear infections")}${chk("other", "Delays in walking, play or self-care too")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const mo = v("mo"), w = v("words");
        if (isNaN(mo)) { out.innerHTML = ul(["Enter age in months."]); return; }
        if (!(mo >= 0 && mo <= 96)) { out.innerHTML = ul(["Age 0–96 months."]); return; }
        if (!isNaN(w) && !(w >= 0 && w <= 5000)) { out.innerHTML = ul(["Check words (0–5000)."]); return; }
        if (g("lost")) { out.innerHTML = ul(["<b>Regression (lost words/skills) at any age is a red flag</b> — urgent developmental and autism assessment and hearing test (expert)."]); return; }
        const flags = [];
        if (mo >= 12 && !g("babble")) flags.push("no babbling by 12 months");
        if (mo >= 12 && !g("name")) flags.push("not responding to name (Merck: by 7 months)");
        if (mo >= 16 && (isNaN(w) || w < 1)) flags.push("no words by 16 months");
        if (mo >= 18 && !isNaN(w) && w < 10) flags.push(`fewer than ~10 words at ${mo} months (Merck: ~10 by 18 months)`);
        if (mo >= 24 && !g("phrase")) flags.push("no 2–3-word phrases by 2 years (Merck)");
        if (mo >= 36 && !g("conv")) flags.push("no conversation by 3 years (Merck)");
        if (mo >= 18 && !g("point")) flags.push("not pointing — autism screen");
        if (mo >= 18 && !g("cmd")) flags.push("poor understanding of simple commands");
        L.push(flags.length ? `<b>Concerns:</b> ${flags.join("; ")} (thresholds expert unless marked Merck).` : "No red flags for age — milestones vary widely (Merck).");
        if (flags.length || g("ears")) L.push("Formal hearing test first — evaluation of any delay starts with hearing (Merck).");
        if (flags.length && (g("other") || !g("cmd") || !g("point"))) L.push("Receptive or social/other delays too: refer for developmental assessment (Merck: combined delays more often have other problems); M-CHAT-R if 16–30 months (expert).");
        else if (flags.length) L.push("Isolated expressive delay with good understanding and play: likely late talker — language-stimulation advice, speech therapy referral if available, review in 3 months (Merck: usually normal intelligence; plan expert).");
        L.push("Daily talk, naming, reading and singing; limit screens; count words in all home languages (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
