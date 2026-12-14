/* Calculators for batch N-106 (14 Dec 2026): pgpplan, perineal3, pnccheck, fsdplan, legcramp.
   Sources as named on each page: pelvic girdle pain criteria (European guideline definition, P4/ASLR tests, via Gutke et al. 2016 PMC4941027);
   Merck spontaneous vaginal delivery (laceration degrees, episiotomy); Merck postpartum care + Bhutan STG (anaemia, PPH, puerperal sepsis,
   postnatal depression); Merck female sexual function and dysfunction (distress criterion, GPPPD, GSM, sexual interest/arousal);
   Merck muscle cramps (stretching; quinine not recommended). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pgpplan(el, U) {
      el.innerHTML = `<h4>Pelvic girdle pain in pregnancy: confirm and manage</h4>
<div class="row">${num("ga", "Weeks of pregnancy (or 0 if postpartum)", "e.g. 30")}${num("pain", "Pain score (0–10)", "e.g. 6")}</div>
<div class="checks">${chk("site", "Pain between back of pelvis and buttock crease and/or over pubic bone")}${chk("p4", "P4 test positive (thigh pressure at 90° hip flexion reproduces back-pelvis pain)")}${chk("aslr", "Hard to lift a straight leg while lying (ASLR)")}${chk("walk", "Pain walking, climbing stairs, turning in bed, standing on one leg")}${chk("red", "Fever, bleeding, contractions, leg weakness/numbness, bladder/bowel change")}${chk("uti", "Burning urine")}${chk("lumbar", "Pain above the waist, worse bending forward")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ga = parseFloat(v("ga")), p = parseFloat(v("pain"));
        if ((v("ga") !== "" && !(ga >= 0 && ga <= 43)) || (v("pain") !== "" && !(p >= 0 && p <= 10))) { out.innerHTML = ul(["Check values: weeks 0–43, pain 0–10."]); return; }
        if (g("red")) { L.push("<b>Red flags</b> — exclude preterm labour, abruption, infection, cauda equina/disc prolapse: examine, CTG/fetal heart, urine, refer to obstetrics (expert)."); }
        if (g("uti")) L.push("Burning urine — urine dipstick/culture; pyelonephritis can present as back pain (expert).");
        const pgp = g("site") && (g("p4") || g("aslr") || g("walk"));
        if (pgp) L.push(`<b>Pelvic girdle pain likely</b> (pain site + ${["p4", "aslr", "walk"].filter(g).length} supporting test/function) (European PGP definition via Gutke 2016).`);
        else if (g("lumbar")) L.push("Pattern suggests pregnancy-related low back pain rather than PGP (both common; same self-care) (expert).");
        else if (!g("red")) L.push("Tick findings — PGP = pain between posterior iliac crest and gluteal fold and/or symphysis, with a positive provocation test (P4/ASLR) (Gutke 2016).");
        if (pgp || g("lumbar")) {
          L.push("Self-care: keep active within pain limits; knees together when turning in bed or getting out of a car; avoid standing on one leg, wide steps, heavy lifting; sit to dress; pillow between knees (expert).");
          L.push(`Physiotherapy: pelvic stabilising exercises; pelvic support belt for walking; crutches if severe${p >= 7 ? " — severe pain: refer to physiotherapy/obstetrics now" : ""} (expert).`);
          L.push("Pain relief: paracetamol; avoid NSAIDs after 20 weeks (expert).");
          L.push("Birth: PGP is not a reason for caesarean; agree comfortable positions, mark pain-free hip abduction range before labour (expert).");
          if (ga === 0) L.push("Postpartum: most recover within 3–6 months; ~10% have persistent pain — physiotherapy (Gutke 2016).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    perineal3(el, U) {
      el.innerHTML = `<h4>Perineal tear after vaginal birth: classify and plan (Merck)</h4>
<div class="row">${sel("deg", "Deepest injury on careful examination (including rectal exam)", [["1", "1st degree — skin/vaginal lining only"], ["2", "2nd degree — perineal muscles, sphincter intact"], ["3a", "3a — < 50% external anal sphincter torn"], ["3b", "3b — > 50% external sphincter torn"], ["3c", "3c — internal anal sphincter also torn"], ["4", "4th degree — into the rectal lining"]])}</div>
<div class="checks">${chk("pr", "Rectal examination done")}${chk("bleed", "Heavy bleeding / haematoma")}${chk("ff", "Repair over 24 h old, infected or broken down")}${chk("pain", "Severe pain, urinary retention")}${chk("cont", "Leaking wind/faeces at follow-up")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const d = v("deg"), oasi = d[0] === "3" || d === "4";
        if (!g("pr")) L.push("<b>Do a rectal examination</b> on every woman with a tear before repair — sphincter injuries are easily missed (expert).");
        if (g("bleed")) L.push("Bleeding/haematoma: pressure, check uterus tone and PPH protocol (see pph-preg); large haematoma needs theatre (expert).");
        if (d === "1") L.push("1st degree: suture only if edges gape or bleeding; otherwise heals well (expert).");
        if (d === "2") L.push("2nd degree: repair in the labour room with good light and lidocaine — continuous absorbable suture to vagina, interrupted/continuous to muscle and skin (expert). Paracetamol/ibuprofen; sitz baths; avoid constipation (Merck).");
        if (oasi) {
          L.push(`<b>Obstetric anal sphincter injury (${d})</b>: repair in theatre under good anaesthesia by a trained doctor — refer from health centre to hospital (expert).`);
          L.push("After repair: broad-spectrum antibiotics (e.g. co-amoxiclav, or a cephalosporin + metronidazole), lactulose for ~10 days, analgesia, catheter if needed (expert).");
          L.push("Follow-up at 6–12 weeks: ask about wind/faecal incontinence, urgency; pelvic floor exercises; discuss next birth (expert).");
        }
        if (g("ff")) L.push("Infected or broken-down repair: swab, antibiotics, wound care; secondary repair later (expert).");
        if (g("pain")) L.push("Severe pain or retention: check for haematoma; catheterise if bladder over-distended (Merck).");
        if (g("cont")) L.push("Incontinence after tear: refer to gynaecology/surgery; pelvic floor physiotherapy (see faecal-incontinence) (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pnccheck(el, U) {
      el.innerHTML = `<h4>Postnatal check of the mother: danger signs and routine care (Merck; Bhutan STG; WHO)</h4>
<div class="row">${num("day", "Days since birth", "e.g. 3")}${num("hb", "Hb (g/dL) if known", "e.g. 10")}${num("sbp", "Systolic BP", "e.g. 120")}${num("dbp", "Diastolic BP", "e.g. 80")}</div>
<div class="checks">${chk("bleed", "Heavy bleeding (soaks pad in < 1 h) or clots")}${chk("fever", "Fever ≥ 38 °C or foul lochia")}${chk("head", "Severe headache, blurred vision, fits")}${chk("calf", "Painful swollen calf or breathless/chest pain")}${chk("breast", "Hot painful breast")}${chk("mood", "Low mood, not coping, thoughts of harm")}${chk("perin", "Painful perineum or wound")}${chk("urine", "Leaking urine or cannot pass urine")}${chk("bf", "Breastfeeding difficulty")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const day = parseFloat(v("day")), hb = parseFloat(v("hb")), s = parseFloat(v("sbp")), d = parseFloat(v("dbp"));
        if ((v("day") !== "" && !(day >= 0 && day <= 365)) || (v("hb") !== "" && !(hb >= 2 && hb <= 20)) || (v("sbp") !== "" && !(s >= 50 && s <= 260)) || (v("dbp") !== "" && !(d >= 20 && d <= 160))) { out.innerHTML = ul(["Check values: days 0–365, Hb 2–20, BP plausible."]); return; }
        const E = [];
        if (g("bleed")) E.push("Postpartum haemorrhage — uterine massage, oxytocin, IV access (see pph-preg)");
        if (g("fever")) E.push("Puerperal sepsis — antibiotics, refer (see puerperal-preg)");
        if (g("head") || s >= 160 || d >= 110) E.push("Severe hypertension/eclampsia — magnesium sulfate, antihypertensive (see preeclampsia-preg)");
        if (g("calf")) E.push("Possible DVT/pulmonary embolism — urgent assessment (see vte-adult)");
        if (g("mood") && E.length === 0) L.push("Mood: screen with PHQ-9/EPDS; any thoughts of harm to self or baby → urgent mental health review (see ppd-preg).");
        if (E.length) L.push("<b>DANGER SIGNS — refer/treat now</b>: " + E.join("; ") + " (Bhutan STG; Merck).");
        if (s >= 140 || d >= 90) { if (!(s >= 160 || d >= 110)) L.push("BP ≥ 140/90 — recheck within 4–6 h; treat if persistent; pre-eclampsia can start after birth (expert)."); }
        if (hb > 0) L.push(hb < 7 ? "Hb < 7 g/dL: severe anaemia — refer; transfusion if symptomatic (Bhutan STG)." : hb < 11 ? "Hb < 11: oral iron (ferrous sulfate + folic acid) for 3 months (Bhutan STG anaemia; expert duration)." : "Hb normal — continue iron/folic acid for 6 weeks–3 months postpartum as per national protocol (local).");
        if (g("breast")) L.push("Hot painful breast: keep breastfeeding/emptying; antibiotics if fever > 24 h (see mastitis-preg).");
        if (g("perin")) L.push("Perineal pain: check for haematoma or infection; paracetamol/ibuprofen, sitz baths (Merck).");
        if (g("urine")) L.push("Cannot pass urine → catheterise (Merck); leaking urine → pelvic floor exercises.");
        if (g("bf")) L.push("Breastfeeding support: positioning and attachment (see breastfeeding).");
        L.push("Routine: contraception (space ≥ 18 months; progestin-only methods or IUD while breastfeeding), pelvic floor exercises, nutrition, rest, warning signs, baby's checks and vaccines (Merck; expert).");
        if (day >= 0 && day < 1) L.push("First 24 h: check uterus, bleeding, BP and pulse every 15 min for the first hour then regularly (expert/WHO).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fsdplan(el, U) {
      el.innerHTML = `<h4>Female sexual problems: identify the type and first steps (Merck)</h4>
<div class="row">${sel("main", "Main problem", [["desire", "Low desire/interest or arousal"], ["pain", "Pain with sex or cannot have penetration"], ["orgasm", "Difficulty reaching orgasm"], ["dry", "Dryness/soreness after menopause"]])}${sel("dur", "Duration", [["s", "< 6 months"], ["l", "≥ 6 months"]])}</div>
<div class="checks">${chk("dist", "Causes her personal distress")}${chk("pp", "Within a year after childbirth / breastfeeding")}${chk("ssri", "Takes SSRI/antidepressant, antipsychotic or hormonal medicine")}${chk("rel", "Relationship problems or violence")}${chk("dep", "Depression or anxiety")}${chk("dc", "Discharge, bleeding after sex, pelvic pain")}${chk("fear", "Fear/tightening of muscles at attempted penetration")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const m = v("main");
        if (!g("dist")) L.push("Without personal distress this is not a disorder — reassure; sexual variation is normal (Merck).");
        else if (v("dur") === "s") L.push("Under 6 months — often situational; address causes and review (Merck/DSM criteria).");
        if (g("rel")) L.push("Ask privately about violence or coercion — see intimate-partner-violence.");
        if (g("dc")) L.push("Discharge, postcoital bleeding or pelvic pain: examine; STI tests; cervical screening; exclude PID, endometriosis (see sti-adult, endometriosis-dysmenorrhoea).");
        if (m === "desire") L.push("Low desire/arousal: check depression, fatigue, relationship, medicines; TSH, prolactin only if indicated; sex therapy/couple counselling and mindfulness; testosterone not routine (Merck).");
        if (m === "pain") L.push(`Pain/penetration problem (GPPPD): examine gently for infection, atrophy, vestibulodynia, scars; ${g("fear") ? "fear and pelvic floor tightening suggest vaginismus — pelvic floor physiotherapy, graded vaginal dilators, CBT" : "treat cause"}; lubricants; topical lidocaine before sex for vestibulodynia (Merck).`);
        if (m === "orgasm") L.push("Orgasm difficulty: education, directed self-exploration, sex therapy; review SSRIs (Merck).");
        if (m === "dry") L.push("Genitourinary syndrome of menopause: vaginal moisturisers and lubricants; low-dose vaginal oestrogen is first-line (Merck).");
        if (g("pp")) L.push("After childbirth: tiredness, breastfeeding (low oestrogen → dryness), perineal scars are common — lubricant, time, check perineal healing (Merck).");
        if (g("ssri")) L.push("Medicine-induced: SSRIs commonly reduce desire/orgasm — consider dose change or switch (Merck).");
        if (g("dep")) L.push("Treat depression/anxiety (see depression-adult, anxiety-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    legcramp(el, U) {
      el.innerHTML = `<h4>Night-time leg cramps: benign or a sign of something else? (Merck)</h4>
<div class="checks">${chk("calf", "Sudden painful hardening of calf/foot muscle, relieved by stretching")}${chk("urge", "Urge to move legs, crawling feeling, relieved by moving (not a hard muscle)")}${chk("walk", "Calf pain on walking, relieved by rest")}${chk("weak", "Weakness, wasting, fasciculations, numbness")}${chk("diur", "Diuretics, statins, salbutamol, recent vomiting/diarrhoea or dialysis")}${chk("preg", "Pregnant")}${chk("alc", "Alcohol, liver or kidney disease, diabetes, thyroid disease")}${chk("dvt", "One swollen, tender calf")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("dvt")) L.push("<b>Swollen tender calf — exclude DVT</b> first (see vte-adult).");
        if (g("urge")) L.push("Urge to move rather than a hard muscle = restless legs syndrome (see restless-legs).");
        if (g("walk")) L.push("Pain on walking relieved by rest = claudication (peripheral arterial disease), not cramp (Merck; see pad-adult).");
        if (g("weak")) L.push("Weakness, wasting or fasciculations — neurological cause (neuropathy, motor neurone disease); refer (Merck).");
        if (g("diur") || g("alc")) L.push("Look for causes: electrolytes (Na, K, Ca, Mg), glucose, creatinine, TSH, liver function; review culprit medicines (Merck).");
        if (g("calf") && !g("weak") && !g("dvt")) {
          L.push("<b>Benign idiopathic night cramps</b> likely: during a cramp pull toes upward (dorsiflex) and stand on the leg; calf stretches 3 times daily and before bed; fluids; loose bedclothes (Merck).");
          L.push("Medicines (calcium, magnesium, benzodiazepines) have no proven benefit; <b>quinine is not recommended</b> — serious harms (arrhythmia, thrombocytopenia, TTP/HUS) (Merck).");
          if (g("preg")) L.push("Pregnancy: common in the third trimester; stretching; magnesium evidence is weak (expert).");
        }
        if (!L.length) L.push("Tick the features that fit.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
