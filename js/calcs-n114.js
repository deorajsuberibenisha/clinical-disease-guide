/* Calculators for batch N-114 (14 Dec 2026): lftpattern, cpainplan, numbcheck, polyuriachk, haemrisk.
   Sources as named on each page: Merck Laboratory tests of the liver and gallbladder (ALP/GGT cholestasis; AST/ALT < 1 in most, > 2 alcohol;
   > 500 IU/L acute necrosis — viral, drug/toxin, ischaemic; < 300 nonspecific — MASLD, cirrhosis, chronic hepatitis; PT/INR and albumin as
   function; AFP; FIB-4/APRI) and Jaundice (ultrasound first; red flags — pain, confusion, GI bleed, bruising; Gilbert); R ratio (expert/DILI
   convention). NICE NG193 chronic primary pain (exercise, psychological therapy, acupuncture; consider antidepressant ≥ 18; do not initiate
   gabapentinoids, opioids, NSAIDs, paracetamol, benzodiazepines, antipsychotics, ketamine, LA/steroid injections) + Merck chronic widespread pain
   (> 3 months; multimodal). Merck Numbness (red flags — sudden onset, rapid weakness, dyspnoea, cauda equina, sensory level, face + body,
   whole limb; pattern localises — stocking-glove polyneuropathy; tests CBC, glucose/HbA1c, B12, folate, TSH, renal, RPR; NCS/EMG; MRI).
   Merck Polyuria (> 3 L/day; distinguish frequency; diabetes and diuretics commonest; otherwise primary polydipsia, AVP deficiency/resistance;
   lithium, hypercalcaemia, hypokalaemia; urine osm < 100 in primary polydipsia; supervised water deprivation; red flags abrupt onset, early
   childhood, night sweats/cough/weight loss with smoking, psychiatric). AUA/SUFU 2020/2025 microhematuria via AAFP 2021/2026 (≥ 3 RBC/HPF;
   low/intermediate/high risk tiers; repeat UA, cystoscopy + US, cystoscopy + CT urography) and NICE NG12 (visible haematuria ≥ 45 → suspected
   cancer referral; non-visible ≥ 60 with dysuria or raised WCC). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    lftpattern(el, U) {
      el.innerHTML = `<h4>Abnormal LFTs: pattern and next step (Merck)</h4>
<div class="row">${num("alt", "ALT (IU/L)", "e.g. 180")}${num("altu", "ALT upper limit", "40")}${num("ast", "AST (IU/L)", "e.g. 120")}${num("alp", "ALP (IU/L)", "e.g. 140")}${num("alpu", "ALP upper limit", "120")}${num("bili", "Bilirubin (µmol/L)", "e.g. 25")}${num("inr", "INR", "e.g. 1.1")}</div>
<div class="checks">${chk("conf", "Confusion/drowsiness")}${chk("bleed", "GI bleeding, bruising or petechiae")}${chk("pain", "Severe RUQ pain, fever, rigors")}${chk("alc", "Alcohol > 14 units/week (ara/bangchang daily)")}${chk("drug", "New drug, herbal or traditional medicine, or anti-TB drugs")}${chk("obese", "Overweight, diabetes, metabolic syndrome")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const alt = v("alt"), altu = v("altu") || 40, ast = v("ast"), alp = v("alp"), alpu = v("alpu") || 120, bili = v("bili"), inr = v("inr");
        const bad = [alt, ast, alp, bili].some(x => !isNaN(x) && (x < 0 || x > 20000)) || (!isNaN(inr) && (inr < 0.5 || inr > 15)) || altu <= 0 || alpu <= 0;
        if (bad) { out.innerHTML = ul(["Check values (0–20000; INR 0.5–15)."]); return; }
        if (g("conf") || (inr >= 1.5 && (alt > 500 || bili > 50))) L.push("<b>Possible acute liver failure</b> — INR ≥ 1.5 with encephalopathy or marked injury: admit urgently, check glucose, refer (Merck; see acute-liver-failure-adult).");
        if (g("bleed")) L.push("Red flag: bleeding/bruising — check INR, platelets; varices? (Merck).");
        if (g("pain")) L.push("Fever + RUQ pain + jaundice → <b>cholangitis</b> until proven otherwise — urgent ultrasound, cultures, antibiotics (Merck).");
        if (alt > 0 && alp > 0) {
          const R = (alt / altu) / (alp / alpu);
          const pat = R >= 5 ? "hepatocellular" : R <= 2 ? "cholestatic" : "mixed";
          L.push(`R ratio (ALT×ULN ÷ ALP×ULN) = <b>${r1(R)}</b> → <b>${pat}</b> pattern (R convention expert; patterns Merck).`);
          if (pat === "hepatocellular") L.push(alt > 500 ? "ALT > 500: acute viral hepatitis (A, B, E), drug/toxin (paracetamol), ischaemic hepatitis, autoimmune — HAV IgM, HBsAg, anti-HEV, paracetamol level (Merck)." : "Mild–moderate rise: MASLD (fatty liver), alcohol, chronic hepatitis B/C, drugs, haemochromatosis, Wilson (< 40 y), autoimmune — HBsAg, anti-HCV, lipids, HbA1c, ferritin, ultrasound (Merck).");
          else L.push("Cholestatic/mixed: <b>ultrasound first</b> — dilated ducts → stones, tumour (MRCP/ERCP); not dilated → drugs, PBC/PSC, infiltration (Merck). Confirm hepatic ALP with GGT (Merck).");
        }
        if (ast > 0 && alt > 0) L.push(ast / alt > 2 ? `AST:ALT = ${r1(ast / alt)} (> 2) — suggests <b>alcohol-related liver disease</b> (Merck).` : `AST:ALT = ${r1(ast / alt)} — usual ratio < 1 in most liver disease (Merck).`);
        if (bili > 0 && !(alt > altu) && !(alp > alpu) && bili < 85) L.push("Isolated mild unconjugated bilirubin rise with normal enzymes — <b>Gilbert syndrome</b> likely (rises with fasting/illness); exclude haemolysis (FBC, retics) (Merck; threshold expert).");
        if (g("alc")) L.push("Alcohol: advise stopping; AUDIT; recheck LFTs after 4–6 weeks of abstinence (expert).");
        if (g("drug")) L.push("Drug-induced liver injury — stop suspect drug; anti-TB drugs: stop if ALT > 3× with symptoms or > 5× without (see dili-adult) (expert).");
        if (g("obese")) L.push("MASLD likely — ultrasound, FIB-4 to stage fibrosis; weight loss 7–10% (Merck FIB-4; target expert).");
        if (!L.length) L.push("Enter ALT and ALP with upper limits.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cpainplan(el, U) {
      el.innerHTML = `<h4>Chronic pain (> 3 months): plan (NICE NG193; Merck)</h4>
<div class="row">${sel("type", "Main type", [["prim", "Chronic primary pain (no clear cause: fibromyalgia, chronic widespread, non-specific)"], ["neur", "Neuropathic (burning, shooting, numb — diabetes, post-herpetic)"], ["oa", "Arthritis / musculoskeletal secondary pain"], ["ca", "Cancer pain"]])}${num("age", "Age (years)", "e.g. 45")}</div>
<div class="checks">${chk("red", "Red flags: weight loss, fever, night pain, new neurological deficit, cancer history")}${chk("opioid", "Already on opioids/tramadol long-term")}${chk("dep", "Low mood, poor sleep, anxiety")}${chk("ckd", "Kidney disease, ulcer, or on anticoagulant")}${chk("benzo", "Taking diazepam or other sedatives")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("type");
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 1 && age <= 110)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("red")) L.push("<b>Red flags</b> — investigate the cause first (cancer, infection, cord compression) before labelling chronic pain (expert).");
        if (t === "ca") { L.push("Cancer pain: WHO-style stepwise analgesia with regular morphine is appropriate — see palliative care pages (expert)."); out.innerHTML = ul(L); return; }
        L.push("Core for all: explain pain (nervous-system sensitivity, not ongoing damage), agree function goals, <b>supervised exercise/activity programme</b>, sleep, work (NICE NG193; Merck).");
        if (t === "prim") {
          L.push("Psychological therapy (CBT/ACT); consider one course of acupuncture (NICE NG193).");
          if (age >= 18) L.push("Consider an <b>antidepressant</b> — amitriptyline 10 mg at night (titrate 10–25 mg steps) or fluoxetine/sertraline/duloxetine — explain it helps pain, sleep and quality of life even without depression (NICE NG193; dose expert).");
          else if (age >= 16) L.push("Age 16–17: seek specialist advice before antidepressants (NICE NG193).");
          L.push("<b>Do not start</b>: opioids, tramadol, gabapentin/pregabalin, NSAIDs, paracetamol, benzodiazepines, antipsychotics, steroid/LA trigger-point injections for chronic primary pain (NICE NG193).");
        }
        if (t === "neur") L.push("Neuropathic: amitriptyline, duloxetine, gabapentin or pregabalin (NICE CG173, expert); carbamazepine for trigeminal neuralgia (see neuropathic pages).");
        if (t === "oa") L.push("Secondary MSK pain: exercise, weight loss, topical NSAID; short courses of oral NSAID/paracetamol for flares (expert; see oa-adult).");
        if (g("opioid")) L.push("Long-term opioid: review benefit; if no clear function gain, <b>taper slowly</b> (e.g. 10% per 2–4 weeks) with support — discuss withdrawal (NICE NG193 rec 1.2.12; taper rate expert).");
        if (g("benzo")) L.push("Benzodiazepine + opioid → respiratory depression risk; plan a taper (expert).");
        if (g("dep")) L.push("Screen and treat depression/anxiety (PHQ-9, GAD-7); sleep hygiene (expert).");
        if (g("ckd")) L.push("Avoid oral NSAIDs (kidney, GI bleed, anticoagulant) (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    numbcheck(el, U) {
      el.innerHTML = `<h4>Numbness or tingling: localise and act (Merck)</h4>
<div class="row">${sel("pat", "Pattern", [["glove", "Both feet ± hands (stocking-glove)"], ["one", "Part of one limb (e.g. fingers, outer thigh)"], ["hemi", "One side of face and body"], ["level", "Both legs up to a level on the trunk"], ["saddle", "Saddle area / perineum"], ["perioral", "Around the mouth and both hands, with anxiety/overbreathing"]])}${sel("on", "Onset", [["chr", "Weeks–months"], ["sub", "Days"], ["acute", "Minutes–hours"]])}</div>
<div class="checks">${chk("weak", "Weakness, especially spreading upward")}${chk("sob", "Breathlessness")}${chk("blad", "Bladder or bowel change")}${chk("dm", "Diabetes")}${chk("alc", "Heavy alcohol, vegan diet, metformin long-term, or gastrectomy")}${chk("night", "Hand tingling at night, thumb–ring finger")}${chk("back", "Back/neck pain radiating into the limb")}${chk("hiv", "HIV, leprosy contact, or on isoniazid without pyridoxine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], p = v("pat"), on = v("on");
        if (p === "hemi" && on === "acute") L.push("<b>Stroke/TIA</b> — sudden hemisensory loss: emergency stroke pathway, CT (Merck; see stroke-adult).");
        if (p === "level" || p === "saddle" || g("blad")) L.push("<b>Spinal cord / cauda equina</b> — sensory level, saddle anaesthesia or bladder change: emergency MRI and surgical referral (Merck; see cauda-equina-syndrome).");
        if (g("weak") && (on !== "chr" || g("sob"))) L.push("<b>Rapidly ascending weakness ± breathlessness — Guillain–Barré</b>: admit, measure vital capacity/single-breath count (Merck; see gbs-adult).");
        if (p === "glove") {
          L.push("Stocking-glove → <b>axonal polyneuropathy</b> (Merck). Tests: glucose/HbA1c, B12, folate, TSH, creatinine, FBC, RPR/VDRL, HIV, LFT (Merck).");
          const c = [];
          if (g("dm")) c.push("diabetes — foot exam, monofilament");
          if (g("alc")) c.push("B12/thiamine deficiency or alcohol");
          if (g("hiv")) c.push("HIV, leprosy (thick nerves, skin patches), isoniazid (give pyridoxine)");
          if (c.length) L.push("Likely causes: " + c.join("; ") + " (Merck; local expert).");
        }
        if (p === "one") {
          if (g("night")) L.push("Night tingling of thumb–ring finger → <b>carpal tunnel syndrome</b> — splint (see carpal-tunnel-adult) (Merck).");
          else if (g("back")) L.push("Dermatomal with back/neck pain → <b>radiculopathy</b> — conservative; MRI if weakness or > 6 weeks (Merck; timing expert).");
          else L.push("Single-nerve numbness: entrapment (ulnar at elbow, meralgia paraesthetica of outer thigh), pressure palsy; nerve conduction if persists (Merck).");
        }
        if (p === "perioral") L.push("Perioral + both hands with overbreathing — <b>hyperventilation</b> (also check calcium) (expert).");
        if (p === "hemi" && on !== "acute") L.push("Gradual hemisensory loss — brain lesion (tumour, MS): MRI brain (Merck).");
        if (!L.length) L.push("Choose pattern and onset.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    polyuriachk(el, U) {
      el.innerHTML = `<h4>Passing a lot of urine / always thirsty (Merck)</h4>
<div class="row">${num("vol", "Urine volume (L/24 h), if measured", "e.g. 4")}${num("glu", "Random glucose (mmol/L)", "e.g. 6")}${num("na", "Serum sodium (mmol/L)", "e.g. 140")}${num("uosm", "Urine osmolality (mOsm/kg)", "e.g. 150")}${num("age", "Age (years)", "e.g. 35")}</div>
<div class="checks">${chk("small", "Small, frequent voids, normal total (frequency, not polyuria)")}${chk("diur", "On diuretic or SGLT2 inhibitor")}${chk("lith", "On lithium")}${chk("ca", "Cancer, bone pain, constipation, confusion (high calcium?)")}${chk("head", "Headache, visual field loss, head injury or brain surgery")}${chk("psych", "Psychiatric illness, drinks large amounts by habit")}${chk("abrupt", "Abrupt onset")}${chk("wl", "Weight loss, night sweats, cough in smoker")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const vol = parseFloat(v("vol")), glu = parseFloat(v("glu")), na = parseFloat(v("na")), uo = parseFloat(v("uosm")), age = parseFloat(v("age"));
        const bad = (v("vol") !== "" && !(vol >= 0 && vol <= 30)) || (v("glu") !== "" && !(glu >= 1 && glu <= 80)) || (v("na") !== "" && !(na >= 100 && na <= 190)) || (v("uosm") !== "" && !(uo >= 30 && uo <= 1500)) || (v("age") !== "" && !(age >= 0 && age <= 110));
        if (bad) { out.innerHTML = ul(["Check values."]); return; }
        if (g("small")) { out.innerHTML = ul(["Normal total volume → <b>urinary frequency</b>, not polyuria: think UTI, overactive bladder, prostate, pregnancy (Merck; see urinary frequency pages)."]); return; }
        if (vol > 0) L.push(vol > 3 ? `Urine ${vol} L/day — <b>polyuria</b> (> 3 L/day) (Merck).` : `Urine ${vol} L/day — not polyuria (≤ 3 L/day) (Merck).`);
        if (glu >= 11.1) L.push("<b>Glucose ≥ 11.1 — diabetes (osmotic diuresis)</b>; check ketones — DKA if unwell (see dm-adult, dka-adult) (Merck; threshold WHO).");
        if (g("diur")) L.push("Diuretic/SGLT2 inhibitor — expected polyuria (Merck).");
        if (g("lith")) L.push("Lithium → nephrogenic (AVP-resistant) diabetes insipidus — check level, renal function, specialist (Merck).");
        if (g("ca")) L.push("Check <b>calcium</b> (hypercalcaemia) and potassium (hypokalaemia) (Merck).");
        if (na > 145) L.push(`Na ${na} high — water loss: <b>diabetes insipidus</b> more likely than primary polydipsia (expert).`);
        else if (na > 0 && na < 137) L.push(`Na ${na} low-normal — favours <b>primary polydipsia</b> (expert).`);
        if (uo > 0) L.push(uo < 100 ? "Urine osm < 100 — typical of <b>primary polydipsia</b> (Merck)." : uo < 300 ? "Dilute urine (< 300) with polyuria — DI vs polydipsia: <b>supervised water-deprivation test</b> with desmopressin response at a referral centre (Merck)." : "Urine osm ≥ 300 — solute diuresis (glucose, urea, saline) more likely (expert).");
        if (g("head")) L.push("Head injury/surgery/pituitary features → central AVP deficiency (cranial DI) — MRI pituitary (Merck).");
        if (g("psych")) L.push("Primary polydipsia — common with psychiatric illness; gradual fluid restriction (Merck).");
        if (g("abrupt") || g("wl") || (age >= 0 && age < 5)) L.push("<b>Red flag</b>: abrupt onset, early childhood, or weight loss/sweats/cough in smoker — urgent evaluation (Merck).");
        L.push("Never do water deprivation unsupervised — risk of severe dehydration/hypernatraemia (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    haemrisk(el, U) {
      el.innerHTML = `<h4>Blood in urine: cancer risk and work-up (AUA/SUFU 2025; NICE NG12)</h4>
<div class="row">${sel("type", "Type", [["vis", "Visible (red/brown urine)"], ["mic", "Microscopic (on urinalysis)"]])}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("age", "Age (years)", "e.g. 52")}${num("rbc", "RBC/HPF on microscopy", "e.g. 12")}${num("pk", "Smoking pack-years", "e.g. 15")}</div>
<div class="checks">${chk("uti", "UTI symptoms/positive culture now")}${chk("pers", "Persistent on repeat urinalysis")}${chk("gross", "Past visible haematuria")}${chk("ren", "Protein in urine, high BP, raised creatinine, red cell casts")}${chk("occ", "Dye/chemical work, cyclophosphamide, pelvic radiation, long-term catheter")}${chk("schist", "Stones history / loin pain colic")}${chk("men", "Menstruating now / just after exercise")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), rbc = parseFloat(v("rbc")), pk = parseFloat(v("pk")) || 0, m = v("sex") === "m";
        if ((v("age") !== "" && !(age >= 0 && age <= 110)) || (v("rbc") !== "" && !(rbc >= 0 && rbc <= 1000)) || pk < 0 || pk > 200) { out.innerHTML = ul(["Check age, RBC count and pack-years."]); return; }
        if (g("men")) L.push("Menstruation or recent heavy exercise — repeat urinalysis later before work-up (expert).");
        if (g("uti")) L.push("Treat UTI, then <b>repeat urinalysis</b> after treatment — persistent haematuria still needs evaluation (AUA via AAFP).");
        if (g("ren")) L.push("Proteinuria, hypertension, raised creatinine or casts → <b>glomerular</b> cause — renal referral (see glomerular-adult) (AUA; expert).");
        if (v("type") === "vis") {
          L.push("Visible haematuria carries a high cancer risk — <b>cystoscopy and upper-tract imaging (CT urography)</b> (AAFP 2021/AUA).");
          if (age >= 45 && !g("uti")) L.push("Age ≥ 45 with unexplained or persistent visible haematuria → <b>suspected cancer referral</b> (NICE NG12).");
        } else {
          if (rbc > 0 && rbc < 3) L.push("< 3 RBC/HPF — not microhaematuria (AUA: ≥ 3 RBC/HPF).");
          else if (rbc >= 3 && age >= 0) {
            const high = age >= 60 || pk > 30 || rbc > 25 || g("gross");
            const lowAge = m ? age < 40 : age < 50;
            const low = !high && lowAge && pk < 10 && rbc <= 10 && !g("pers") && !g("occ");
            const tier = high ? "HIGH" : low ? "LOW/NEGLIGIBLE" : "INTERMEDIATE";
            L.push(`AUA/SUFU risk: <b>${tier}</b> (age, sex, smoking, RBC/HPF, persistence, past gross haematuria) (AUA via AAFP).`);
            if (tier === "HIGH") L.push("Cystoscopy + multiphasic <b>CT urography</b> (AUA 2025).");
            if (tier === "INTERMEDIATE") L.push("Cystoscopy + <b>renal ultrasound</b>; repeat urinalysis within 12 months if cystoscopy deferred, persistent → cystoscopy (AUA 2025).");
            if (tier === "LOW/NEGLIGIBLE") L.push("<b>Repeat urinalysis within 6 months</b> rather than immediate imaging or cystoscopy (AUA 2025).");
            if (age >= 60) L.push("NICE NG12: age ≥ 60 with unexplained non-visible haematuria and dysuria or raised WCC → suspected bladder cancer referral.");
          }
        }
        if (g("schist")) L.push("Stone history/colic — ultrasound/CT KUB (see stones-adult).");
        L.push("Anticoagulants do not explain haematuria — evaluate the same way (AUA via AAFP).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
