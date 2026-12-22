/* Calculators for batch N-146 (22 Dec 2026): osgplan, lsscheck, sciplan, pfpcheck, hipwork.
   Sources as named on each page: StatPearls/reviews Osgood-Schlatter (activity modification, no injection); Danish LSS guideline (exercise,
   decompression; neurogenic vs vascular pattern recalled); NICE NG59 (do-not-offer drugs; no routine imaging; referral timings recalled);
   Neal 2024 PFP best practice guide; AAFP 2021 hip pain (location-based). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    osgplan(el, U) {
      el.innerHTML = `<h4>Osgood-Schlatter: plan</h4>
<div class="row">${num("age", "Age (years)", "e.g. 13")}${num("pain", "Pain during/after sport (0–10)", "e.g. 5")}${num("wk", "Duration (weeks)", "e.g. 8")}</div>
<div class="checks">${chk("night", "Night pain / rest pain")}${chk("uni", "Unilateral with swelling or warmth")}${chk("sys", "Fever, weight loss, unwell")}${chk("trauma", "Sudden pain after jump / cannot straight-leg raise")}${chk("hip", "Hip pain or reduced hip rotation")}${chk("mature", "Growth finished (skeletally mature)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = v("age"), p = v("pain"), w = v("wk"), L = [];
        if ((!isNaN(a) && (a < 3 || a > 40)) || (!isNaN(p) && (p < 0 || p > 10)) || (!isNaN(w) && (w < 0 || w > 520))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("trauma")) L.push("<b>Tibial tubercle avulsion</b> possible: X-ray, orthopaedics.");
        if (g("night") || g("sys") || g("uni")) L.push("Atypical features: <b>X-ray</b> ± bloods — exclude tumour or infection.");
        if (g("hip")) L.push("Examine/X-ray hips: SUFE can present as knee pain.");
        if (L.length) { out.innerHTML = ul(L); return; }
        if (!isNaN(a) && (a < 8 || a > 16) && !g("mature")) L.push("Age outside usual range (8–15): reconsider diagnosis.");
        if (isNaN(p)) L.push("Enter pain score.");
        else if (p <= 3) L.push("Pain ≤ 3/10: continue sport; ice after; stretching and strengthening.");
        else if (p <= 6) L.push("Pain 4–6/10: <b>reduce</b> jumping/sprinting volume and kneeling; ice; quadriceps/hip strengthening; return as pain allows (≤ 2–3/10).");
        else L.push("Pain ≥ 7/10: short relative rest from aggravating sport (1–2 weeks), then graded return with exercises; short NSAID/paracetamol.");
        L.push("No steroid injection. Explain it settles as growth ends.");
        if (g("mature") && !isNaN(w) && w > 26) L.push("Persistent pain after growth: X-ray for ossicle — orthopaedic opinion (excision).");
        else if (!isNaN(w) && w > 12) L.push("&gt; 12 weeks without improvement: physiotherapy review; consider X-ray.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lsscheck(el, U) {
      el.innerHTML = `<h4>Neurogenic vs vascular claudication</h4>
<div class="row">${num("age", "Age (years)", "e.g. 70")}${num("dist", "Walking distance before symptoms (m)", "e.g. 200")}${num("abpi", "ABPI (if measured)", "e.g. 1.0")}</div>
<div class="checks">${chk("sit", "Relief needs sitting or bending forward")}${chk("stand", "Standing alone provokes symptoms")}${chk("cyc", "Cycling / uphill easier than walking downhill")}${chk("numb", "Numbness or pins and needles in legs")}${chk("stop", "Relief by just standing still")}${chk("pulse", "Weak or absent foot pulses")}${chk("calf", "Cramping calf pain only")}${chk("ce", "Saddle numbness, bladder/bowel change")}${chk("weak", "Progressive leg weakness")}${chk("ca", "Cancer history, weight loss, night pain")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = v("age"), d = v("dist"), ab = v("abpi"), L = [];
        if ((!isNaN(a) && (a < 18 || a > 110)) || (!isNaN(d) && (d < 0 || d > 20000)) || (!isNaN(ab) && (ab < 0.1 || ab > 2))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("ce")) { out.innerHTML = ul(["<b>Cauda equina</b> symptoms: emergency MRI and spinal surgery."]); return; }
        if (g("weak")) L.push("Progressive weakness: urgent MRI and spinal referral.");
        if (g("ca")) L.push("Red flags for malignancy: urgent MRI.");
        const n = ["sit", "stand", "cyc", "numb"].filter(g).length, va = ["stop", "pulse", "calf"].filter(g).length + (!isNaN(ab) && ab < 0.9 ? 1 : 0);
        L.push(`Neurogenic features ${n}/4; vascular features ${va}/4.`);
        if (n >= 2 && va === 0) L.push("Pattern fits <b>lumbar spinal stenosis</b>: supervised exercise; MRI only if surgery/injection considered.");
        else if (va >= 2 && n <= 1) L.push("Pattern fits <b>vascular claudication</b>: ABPI, cardiovascular risk management (see PAD).");
        else if (n >= 1 && va >= 1) L.push("Mixed: both may coexist — ABPI and spinal assessment.");
        else L.push("Pattern unclear — examine spine, hips, pulses; consider hip OA.");
        if (!isNaN(ab) && ab < 0.9) L.push(`ABPI ${ab}: peripheral arterial disease present.`);
        if (!isNaN(d) && d < 100 && n >= 2) L.push("Walking &lt; 100 m with neurogenic pattern: disabling — discuss decompression if exercise fails.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sciplan(el, U) {
      el.innerHTML = `<h4>Sciatica: next step (NICE NG59)</h4>
<div class="row">${num("wk", "Duration (weeks)", "e.g. 3")}${num("pain", "Leg pain (0–10)", "e.g. 7")}${sel("root", "Pattern", [["", "Not sure"], ["L4", "L4 (medial shin, knee reflex)"], ["L5", "L5 (big toe, foot dorsum, foot drop)"], ["S1", "S1 (sole, ankle reflex, tiptoe)"]])}</div>
<div class="checks">${chk("ce", "Saddle numbness, urinary retention/incontinence, bilateral sciatica")}${chk("prog", "Progressive or severe weakness (e.g. foot drop)")}${chk("ca", "Cancer history, weight loss, night pain")}${chk("inf", "Fever, IV drug use, immunosuppression")}${chk("mri", "MRI shows matching disc/root compression")}${chk("cons", "Tried exercise and analgesia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = parseFloat(v("wk")), p = parseFloat(v("pain")), r = v("root"), L = [];
        if ((!isNaN(w) && (w < 0 || w > 520)) || (!isNaN(p) && (p < 0 || p > 10))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("ce")) { out.innerHTML = ul(["<b>Cauda equina</b>: emergency MRI and spinal surgery today."]); return; }
        if (g("prog")) L.push("<b>Progressive weakness</b>: urgent MRI and spinal surgical review.");
        if (g("ca")) L.push("Malignancy red flags: urgent MRI.");
        if (g("inf")) L.push("Infection risk: bloods, urgent MRI (discitis/epidural abscess/TB).");
        if (r) L.push({ L4: "L4: check quadriceps and knee reflex.", L5: "L5: check big toe extension and ankle dorsiflexion (foot drop).", S1: "S1: check tiptoe walking and ankle reflex." }[r]);
        if (!L.some(x => x.includes("urgent") || x.includes("Urgent"))) {
          if (isNaN(w) || w < 6) L.push("Early: reassure, stay active, exercise; simple analgesia/short NSAID; review 4–6 weeks.");
          else if (w < 12) L.push(p >= 7 ? "Persistent severe pain: consider MRI and spinal referral for <b>epidural injection</b> (acute and severe sciatica) — recalled NG59." : "Improving: continue exercise programme; review.");
          else L.push(g("mri") && g("cons") ? "Persistent with matching MRI after non-surgical care: refer for <b>discectomy</b> discussion." : "Persistent &gt; 12 weeks: MRI and spinal specialist opinion if surgery would be considered.");
        }
        L.push("NICE: do not offer gabapentinoids, other antiepileptics, oral steroids or benzodiazepines; no opioids for chronic sciatica. Safety-net for cauda equina in writing.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pfpcheck(el, U) {
      el.innerHTML = `<h4>Anterior knee pain: patellofemoral pattern</h4>
<div class="row">${num("age", "Age (years)", "e.g. 20")}${num("wk", "Duration (weeks)", "e.g. 10")}</div>
<div class="checks">${chk("squat", "Pain on squatting")}${chk("stairs", "Pain on stairs / running")}${chk("sit", "Pain after prolonged sitting")}${chk("eff", "Knee swelling (effusion)")}${chk("lock", "Locking or giving way")}${chk("tub", "Tender tibial tuberosity")}${chk("tend", "Tender patellar tendon")}${chk("hip", "Hip pain or reduced hip rotation")}${chk("load", "Recent increase in training load")}${chk("rehab", "Completed 3 months of exercise therapy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = v("age"), w = v("wk"), L = [];
        if ((!isNaN(a) && (a < 5 || a > 100)) || (!isNaN(w) && (w < 0 || w > 1040))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("eff") || g("lock")) L.push("Effusion/locking/giving way: <b>not typical PFP</b> — assess for meniscal, chondral or instability; X-ray/MRI.");
        if (g("tub")) L.push("Tender tuberosity: Osgood-Schlatter (adolescent).");
        if (g("tend")) L.push("Tender tendon: patellar tendinopathy.");
        if (g("hip")) L.push("Examine hip (SUFE in adolescents, hip OA in older adults).");
        const n = ["squat", "stairs", "sit"].filter(g).length;
        if (n >= 2 && !g("eff") && !g("lock")) {
          L.push(`<b>Patellofemoral pain pattern</b> (${n}/3 features): education + knee- ± hip-targeted exercise 6–12 weeks; taping/orthoses short-term.`);
          if (g("load")) L.push("Reduce training load, then build gradually; running retraining (cadence).");
          if (!isNaN(a) && a >= 50) L.push("Age ≥ 50: consider patellofemoral OA — X-ray if not settling.");
          if (g("rehab")) L.push("No response after 3 months of exercise: reassess diagnosis, X-ray, consider specialist.");
        } else if (!L.length) L.push("Pattern incomplete: pain on squatting is the most useful feature — reassess.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hipwork(el, U) {
      el.innerHTML = `<h4>Adult hip pain: likely causes</h4>
<div class="row">${sel("loc", "Main pain location", [["g", "Groin / anterior"], ["l", "Lateral (side)"], ["p", "Buttock / posterior"]])}${num("age", "Age (years)", "e.g. 55")}</div>
<div class="checks">${chk("fall", "Fall, cannot bear weight")}${chk("fever", "Fever / hot joint")}${chk("ca", "Cancer history, night pain, weight loss")}${chk("avn", "Steroids, alcohol, sickle cell")}${chk("run", "Runner/military, pain with activity")}${chk("ir", "Painful reduced internal rotation")}${chk("fadir", "FADIR positive / clicking")}${chk("side", "Pain lying on that side, trochanter tender")}${chk("back", "Back pain, pain below knee or neuro symptoms")}${chk("stiff", "Morning stiffness &lt; 1 h, gradual, older")}${chk("thigh", "Burning numb lateral thigh")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const loc = v("loc"), a = parseFloat(v("age")), L = [];
        if (!isNaN(a) && (a < 16 || a > 110)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("fall")) L.push("<b>Hip fracture</b>: X-ray; MRI if X-ray normal and suspicion persists.");
        if (g("fever")) L.push("<b>Septic arthritis</b>: bloods, urgent aspiration.");
        if (g("ca")) L.push("<b>Metastasis/myeloma</b>: X-ray, bloods, urgent imaging.");
        if (g("run")) L.push("<b>Femoral neck stress fracture</b>: stop running, MRI.");
        if (g("avn")) L.push("<b>Avascular necrosis</b> risk: MRI if X-ray normal.");
        if (loc === "g") {
          if (g("stiff") || (!isNaN(a) && a >= 50 && g("ir"))) L.push("Likely <b>hip osteoarthritis</b>: standing AP pelvis X-ray; exercise, weight loss.");
          if (g("fadir") || (!isNaN(a) && a < 45)) L.push("Consider <b>FAI / labral tear</b>: X-ray; MR arthrogram if persistent; physiotherapy.");
          L.push("Also: inguinal/sports hernia, iliopsoas; injection test confirms intra-articular source.");
        } else if (loc === "l") {
          L.push(g("side") ? "Likely <b>greater trochanteric pain syndrome</b>: education, gluteal loading exercise, avoid side-lying/crossing legs." : "Lateral pain: GTPS most common — check trochanteric tenderness.");
          if (g("thigh")) L.push("Burning numb lateral thigh: <b>meralgia paraesthetica</b>.");
        } else {
          L.push(g("back") ? "Likely <b>lumbar referred pain / radiculopathy</b>: spine and neuro exam (see sciatica)." : "Posterior: lumbar spine, sacroiliac joint, deep gluteal syndrome, hamstring tendinopathy.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
