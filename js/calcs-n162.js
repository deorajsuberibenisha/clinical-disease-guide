/* Calculators for batch N-162 (22 Dec 2026): weakloc, saagcalc, deprx, odcd, fistcheck.
   Sources as named on each page: MSD weakness localisation; AASLD/EASL/APASL ascites (SAAG 11 g/L, PMN 250, albumin 8 g/L);
   STOPP/START v3 (targets compiled); DSM-5 ODD/CD (recalled) with NICE CG158 management; WHO fistula guidance. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    weakloc(el, U) {
      el.innerHTML = `<h4>Where is the weakness coming from?</h4>
<div class="row">${sel("dist", "Distribution", [["hemi", "One side of body"], ["para", "Both legs (± arms), with level"], ["prox", "Proximal, symmetric"], ["distal", "Distal, legs &gt; arms"], ["focal", "One limb / nerve or root"], ["ocb", "Eyes, face, swallowing"]])}${sel("tempo", "Onset", [["min", "Minutes–hours"], ["days", "Days–weeks"], ["mon", "Months–years"]])}${num("ck", "CK (U/L), optional", "e.g. 250")}${num("k", "Potassium (mmol/L), optional", "e.g. 3.9")}${num("fvc", "FVC (mL/kg) or single-breath count, optional", "e.g. 25")}</div>
<div class="checks">${chk("refup", "Brisk reflexes / extensor plantar")}${chk("refdn", "Reduced or absent reflexes")}${chk("fasc", "Wasting or fasciculation")}${chk("sens", "Sensory loss")}${chk("fat", "Fatigable / worse at end of day")}${chk("sph", "Bladder/bowel problems")}${chk("bulb", "Swallowing or breathing difficulty")}${chk("pain", "Muscle pain/tenderness, dark urine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, n = k => parseFloat(v(k)), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ck = n("ck"), k = n("k"), fvc = n("fvc"), d = v("dist"), t = v("tempo");
        if ((!isNaN(ck) && (ck < 0 || ck > 500000)) || (!isNaN(k) && (k < 1 || k > 9)) || (!isNaN(fvc) && (fvc < 0 || fvc > 100))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("bulb") || (!isNaN(fvc) && fvc < 20)) L.push("<b>Respiratory/bulbar danger</b>: FVC 4–6 hourly, nil by mouth if unsafe swallow, ICU review (FVC &lt; 20 mL/kg or count &lt; 20).");
        if (!isNaN(k) && (k < 2.5 || k > 7)) L.push(`<b>Potassium ${k}</b> can itself cause paralysis — correct urgently (ECG).`);
        let site;
        if (g("fasc") && g("refup") && !g("sens")) site = "Anterior horn — motor neurone disease (mixed UMN + LMN, no sensory loss)";
        else if (g("refup") || d === "hemi" || g("sph")) site = d === "hemi" ? "UMN — brain (stroke, tumour)" : "UMN — spinal cord (compression, myelitis)";
        else if (d === "ocb" || g("fat")) site = "Neuromuscular junction — myasthenia gravis, botulism, organophosphate";
        else if (d === "prox" && !g("sens")) site = "Muscle — myopathy/myositis, hypokalaemia, thyroid, steroid/statin";
        else if (d === "distal" || (g("refdn") && g("sens"))) site = t === "days" ? "Peripheral nerve — Guillain-Barré syndrome likely" : "Peripheral nerve — polyneuropathy";
        else if (d === "focal") site = "Root or single nerve — radiculopathy/mononeuropathy";
        else site = g("refdn") ? "LMN (nerve/root/anterior horn)" : "Unclear — examine tone, reflexes, sensation";
        L.push(`Likely site: <b>${site}</b>.`);
        if (site.startsWith("UMN") && t === "min") L.push("Acute UMN weakness: stroke pathway / urgent MRI spine.");
        if (site.includes("cord") || g("sph")) L.push("Cord signs: <b>urgent MRI whole spine</b>; steroids if malignant compression.");
        if (site.includes("Guillain")) L.push("GBS: LP, NCS, FVC monitoring, IVIG/plasma exchange if unable to walk.");
        if (!isNaN(ck)) L.push(ck > 10000 || g("pain") ? `CK ${ck}: rhabdomyolysis/necrotising myopathy — IV fluids, renal monitoring.` : ck > 1000 ? `CK ${ck}: suggests myopathy/myositis.` : `CK ${ck}: ${ck > 300 ? "mildly raised" : "normal"}.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    saagcalc(el, U) {
      el.innerHTML = `<h4>Ascitic tap interpretation</h4>
<div class="row">${num("sa", "Serum albumin (g/L, same day)", "e.g. 28")}${num("aa", "Ascitic albumin (g/L)", "e.g. 10")}${num("ap", "Ascitic total protein (g/L)", "e.g. 15")}${num("wbc", "Ascitic white cells (/µL)", "e.g. 400")}${num("pmn", "Neutrophils (%)", "e.g. 70")}${num("vol", "Volume to remove (L), optional", "e.g. 6")}</div>
<div class="checks">${chk("cirr", "Known cirrhosis")}${chk("ckd", "AKI or high risk (ACLF, low Na)")}${chk("lymph", "Lymphocyte predominant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const sa = v("sa"), aa = v("aa"), ap = v("ap"), w = v("wbc"), p = v("pmn"), vol = v("vol"), L = [];
        if ([sa, aa].some(x => !isNaN(x) && (x < 0 || x > 70)) || (!isNaN(ap) && (ap < 0 || ap > 100)) || (!isNaN(w) && (w < 0 || w > 200000)) || (!isNaN(p) && (p < 0 || p > 100)) || (!isNaN(vol) && (vol < 0 || vol > 25))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(sa) && !isNaN(aa)) {
          if (aa > sa) { out.innerHTML = ul(["Ascitic albumin higher than serum — check samples/units."]); return; }
          const s = sa - aa, hi = s >= 11;
          let c = hi ? "portal hypertension" : "non-portal (peritoneal or low-albumin) cause";
          if (!isNaN(ap)) c += hi ? (ap >= 25 ? " — high protein: <b>cardiac ascites or early Budd-Chiari</b>" : " — low protein: <b>cirrhosis</b> (low protein raises SBP risk if &lt; 15)") : (ap >= 25 ? " — high protein: <b>TB peritonitis, malignancy, pancreatic</b>" : " — low protein: <b>nephrotic syndrome, malnutrition</b>");
          L.push(`SAAG = <b>${s.toFixed(0)} g/L</b> (${hi ? "≥" : "&lt;"} 11) → ${c}.`);
          if (!hi && g("lymph")) L.push("Lymphocytic low-SAAG ascites: TB — ADA, GeneXpert, culture; consider laparoscopy/biopsy.");
        }
        if (!isNaN(w) && !isNaN(p)) {
          const pmn = w * p / 100;
          L.push(`Neutrophils ≈ <b>${Math.round(pmn)}/µL</b>${pmn >= 250 ? " — <b>SBP</b>: IV ceftriaxone + albumin (1.5 g/kg day 1, 1 g/kg day 3; at most about 150 g and 100 g); exclude secondary peritonitis if polymicrobial/very high" : " — no SBP"}.`);
        }
        if (!isNaN(vol) && vol > 0) {
          if (vol > 5) L.push(`Large-volume paracentesis ${vol} L: give <b>albumin ${Math.round(vol * 8)} g</b> (8 g per litre removed).`);
          else L.push(g("ckd") ? `≤ 5 L but high risk: consider albumin ${Math.round(vol * 8)} g.` : "≤ 5 L: albumin usually not required.");
        }
        if (!L.length) L.push("Enter serum and ascitic values.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    deprx(el, U) {
      const D = [["bzd", "Benzodiazepine / Z-drug", "Falls, confusion — taper (see prescription-drug-misuse)", 3], ["ach", "Strong anticholinergic (amitriptyline, oxybutynin, chlorphenamine, promethazine)", "Delirium, constipation, retention — stop or switch", 3], ["apsy", "Antipsychotic in dementia", "Stroke, death — review need, taper", 3], ["nsaid", "Regular NSAID", "AKI, GI bleed, HF — stop", 3], ["su", "Sulfonylurea or insulin with HbA1c &lt; 53 / hypos", "Hypoglycaemia — reduce", 3], ["opi", "Opioid without clear benefit", "Falls, constipation — taper", 2], ["ppi", "PPI &gt; 8 weeks without indication", "C. difficile, fractures — step down", 1], ["ahtn", "Antihypertensive with postural drop/falls", "Falls — reduce", 2], ["statin", "Statin with limited life expectancy", "Pill burden — consider stop", 1], ["asp", "Aspirin for primary prevention", "Bleeding — stop", 2], ["dup", "Duplicate drugs from different prescribers", "Error — rationalise", 2]];
      el.innerHTML = `<h4>Deprescribing priorities</h4>
<div class="row">${num("n", "Number of regular medicines", "e.g. 11")}${num("egfr", "eGFR (mL/min)", "e.g. 38")}</div>
<div class="checks">${D.map(([k, l]) => chk(k, l)).join("")}${chk("fall", "Falls")}${chk("del", "Delirium/dementia")}${chk("eol", "Last months of life")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = parseFloat(U.$("[data-k=n]", el).value), e = parseFloat(U.$("[data-k=egfr]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(n) && (n < 0 || n > 60)) || (!isNaN(e) && (e < 1 || e > 150))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(n)) L.push(`${n} medicines: ${n >= 10 ? "<b>high-risk polypharmacy</b> — structured review" : n >= 5 ? "polypharmacy — review" : "below polypharmacy threshold"}.`);
        const picked = D.filter(([k]) => g(k)).map(([, l, a, w]) => [l, a, w + ((g("fall") && w >= 2) || (g("del") && w === 3) ? 1 : 0)]).sort((a, b) => b[2] - a[2]);
        if (picked.length) { L.push("<b>Priority order</b> (stop/taper one at a time):"); picked.forEach(([l, a], i) => L.push(`${i + 1}. ${l.replace(/&lt;/g, "<").replace(/</g, "&lt;")}: ${a}.`)); }
        if (!isNaN(e) && e < 30) L.push("eGFR &lt; 30: check doses of metformin, DOACs, gabapentinoids, opioids, antibiotics (see prescribing-renal-hepatic).");
        if (g("eol")) L.push("End of life: stop preventive drugs (statins, bisphosphonates, tight glucose/BP control); keep symptom relief.");
        L.push("Also check START: omitted beneficial drugs (e.g. bone protection after fracture). Review 2–6 weeks after each change.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    odcd(el, U) {
      const O = [["o1", "Often loses temper"], ["o2", "Touchy / easily annoyed"], ["o3", "Often angry and resentful"], ["o4", "Argues with adults"], ["o5", "Actively defies rules"], ["o6", "Deliberately annoys others"], ["o7", "Blames others"], ["o8", "Spiteful or vindictive"]];
      const C = [["c1", "Bullies, threatens or intimidates"], ["c2", "Starts physical fights"], ["c3", "Used a weapon"], ["c4", "Cruel to people or animals"], ["c5", "Stolen while confronting victim"], ["c6", "Forced sexual activity"], ["c7", "Deliberate fire-setting or destruction"], ["c8", "Broken into house/car"], ["c9", "Lies to obtain goods"], ["c10", "Stolen without confrontation"], ["c11", "Stays out at night before 13 / runs away / truancy"]];
      el.innerHTML = `<h4>ODD / conduct disorder checklist (screening aid)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 9")}${sel("dur", "Duration", [["s", "&lt; 6 months"], ["m", "6–12 months"], ["l", "&gt; 12 months"]])}</div>
<p><b>ODD behaviours</b></p><div class="checks">${O.map(([k, l]) => chk(k, l)).join("")}</div>
<p><b>Conduct behaviours</b></p><div class="checks">${C.map(([k, l]) => chk(k, l)).join("")}</div>
<div class="checks">${chk("adhd", "Inattention/hyperactivity")}${chk("abuse", "Concern about abuse/neglect")}${chk("mood", "Low mood or self-harm")}${chk("impair", "Impairs home/school/social life")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const age = parseFloat(U.$("[data-k=age]", el).value), dur = U.$("[data-k=dur]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(age) && (age < 2 || age > 19)) { out.innerHTML = ul(["Age 2–19 years."]); return; }
        const o = O.filter(([k]) => g(k)).length, c = C.filter(([k]) => g(k)).length;
        if (g("abuse")) L.push("<b>Safeguarding first</b>: follow child protection procedures.");
        if (g("mood")) L.push("Low mood/self-harm: assess risk today.");
        const cd = c >= 3 && dur === "l", odd = o >= 4 && dur !== "s";
        if (cd) L.push(`<b>Conduct disorder criteria may be met</b> (${c} behaviours, &gt; 12 months)${!isNaN(age) ? (age < 10 ? " — childhood-onset (worse prognosis)" : " — adolescent-onset") : ""}.`);
        else if (odd) L.push(`<b>ODD criteria may be met</b> (${o} behaviours ≥ 6 months).`);
        else L.push(`ODD ${o}/8, conduct ${c}/11 — threshold not reached${dur === "s" ? " (duration &lt; 6 months)" : ""}; monitor, parenting support.`);
        if ((cd || odd) && !g("impair")) L.push("Diagnosis also requires significant impairment.");
        if (cd || odd) L.push(!isNaN(age) && age >= 11 ? "Age 11–17: multimodal family-based programme (e.g. multisystemic therapy)." : "Age 3–11: <b>group parent training</b> (individual if needed); school programme.");
        if (g("adhd")) L.push("Screen and treat ADHD — improves conduct.");
        L.push("Screening aid only; diagnosis by trained clinician with parent and school information.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fistcheck(el, U) {
      el.innerHTML = `<h4>Leaking after childbirth or pelvic surgery</h4>
<div class="row">${sel("ev", "Preceding event", [["ol", "Prolonged / obstructed labour"], ["cs", "Caesarean section"], ["hyst", "Hysterectomy / pelvic surgery"], ["tear", "Perineal tear"], ["none", "None"]])}${num("days", "Days since event", "e.g. 10")}${sel("what", "What leaks", [["urine", "Urine"], ["faec", "Faeces / flatus"], ["both", "Both"]])}${sel("pat", "Leak pattern", [["cont", "Continuous, day and night"], ["stress", "Only on cough/effort"], ["urge", "With urgency"]])}${sel("dye", "Dye test", [["", "Not done"], ["blue", "Blue swab"], ["wet", "Clear but wet"], ["dry", "Dry"]])}</div>
<div class="checks">${chk("void", "Also voids normally")}${chk("cath", "Catheter already in place")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, d = parseFloat(v("days")), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(d) && (d < 0 || d > 20000)) { out.innerHTML = ul(["Check days."]); return; }
        if (v("what") !== "urine") L.push(v("ev") === "tear" ? "Faecal leak after tear: rectovaginal fistula or sphincter injury — examine, refer colorectal/obstetric." : "Faecal leak per vagina: <b>rectovaginal fistula</b> likely — refer.");
        if (v("what") !== "faec") {
          if (v("pat") === "stress") L.push("Leak only with effort: stress incontinence more likely — pelvic floor training; still examine.");
          else if (v("pat") === "urge") L.push("Urgency leak: overactive bladder/UTI — urine culture.");
          else {
            let t = "Continuous urine leak: <b>urinary fistula</b> likely";
            if (v("dye") === "blue") t = "Dye test blue: <b>vesicovaginal fistula</b>";
            else if (v("dye") === "wet" || g("void")) t = "Clear-wet dye test or normal voiding: <b>ureterovaginal fistula</b> likely (especially after hysterectomy/CS) — imaging, urology";
            L.push(t + ".");
            if (v("ev") === "ol" && !isNaN(d) && d <= 42 && !g("cath")) L.push("<b>Insert catheter now</b> for continuous drainage 2–4 weeks — small fresh VVF may heal.");
            L.push("Refer to trained fistula/urogynaecology surgeon; repair usually after tissue healing; catheter 7–10 days after simple repair (WHO).");
          }
        }
        L.push("Treat skin excoriation, UTI; nutrition; psychological and social support.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
