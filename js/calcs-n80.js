/* New-disease batch N-80 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n80.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  prescheck(el, U) {
    el.innerHTML = `<h4>PRES — BP target and actions</h4><div class="row"><label>Systolic BP (mmHg)<input type="number" data-k="sbp" min="50" max="300" step="1"></label><label>Diastolic BP (mmHg)<input type="number" data-k="dbp" min="20" max="200" step="1"></label></div><div class="checks">${chk("preg", "Pregnant or postpartum (pre-eclampsia/eclampsia)")}${chk("cni", "On tacrolimus/cyclosporine or chemotherapy")}${chk("ren", "Renal failure")}${chk("sep", "Sepsis")}${chk("auto", "Autoimmune disease (e.g. SLE)")}${chk("sz", "Seizures")}${chk("drowsy", "Persistently drowsy / not waking after seizure")}${chk("thund", "Thunderclap headache")}${chk("atyp", "MRI: haemorrhage, restricted diffusion or corpus callosum")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const s = parseFloat(g("sbp").value), d = parseFloat(g("dbp").value);
      if (!isNaN(s) && !isNaN(d)) {
        const map = Math.round((s + 2 * d) / 3), lo = Math.round(map * 0.75), hi = Math.round(map * 0.8);
        L.push(`MAP ${map} mmHg. ${map > 125 ? `Lower gradually — first hours target about <b>${Math.max(lo, 105)}–${Math.max(hi, 105)}</b> (no more than 20–25% fall), aiming MAP 105–125.` : map >= 105 ? "MAP already 105–125 — avoid further sharp lowering." : "MAP below 105 — do not lower; PRES can occur at normal/low BP (look for drug, sepsis, autoimmune trigger)."}`);
      } else L.push("Enter BP to calculate MAP and a safe first-hours target.");
      if (c("preg")) L.push("<b>Eclampsia</b>: magnesium sulfate, obstetric team, plan delivery.");
      if (c("cni")) L.push("Stop or reduce the calcineurin inhibitor/chemotherapy; check drug level; discuss alternative with transplant/oncology.");
      if (c("ren")) L.push("Renal failure — correct fluid/BP; dialysis if indicated.");
      if (c("sep") || c("auto")) L.push("Treat sepsis/autoimmune flare — endothelial PRES may occur without high BP.");
      if (c("sz")) L.push("Seizures: antiseizure medicine now; usually taper once PRES resolves (epilepsy rare).");
      if (c("drowsy")) L.push("Persistent drowsiness — EEG for non-convulsive status; ICU.");
      if (c("thund")) L.push("Thunderclap headache — consider RCVS overlap (angiography) and exclude SAH.");
      if (c("atyp")) L.push("Atypical MRI features predict worse outcome — close ICU monitoring.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  b12plan(el, U) {
    el.innerHTML = `<h4>Vitamin B12 — result and treatment plan</h4><div class="row"><label>Serum B12<input type="number" data-k="b12" min="0" max="3000" step="1"></label>${sel("unit", "Unit", [["pg", "pg/mL (ng/L)"], ["pm", "pmol/L"]])}${sel("mma", "Methylmalonic acid / homocysteine", [["na", "Not done"], ["hi", "Raised"], ["n", "Normal"]])}</div><div class="checks">${chk("neuro", "Neurological signs (vibration/position loss, ataxia, spasticity, neuropathy, cognitive/psychiatric)")}${chk("anae", "Anaemia / macrocytosis")}${chk("ckd", "Renal failure")}${chk("veg", "Vegan/strict vegetarian")}${chk("met", "Metformin or long-term acid suppression")}${chk("surg", "Gastric/bariatric/ileal surgery or ileal disease")}${chk("n2o", "Repeated nitrous oxide use")}${chk("fol", "Already given folic acid alone")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      let b = parseFloat(g("b12").value); const pm = g("unit").value === "pm", mma = g("mma").value;
      let st = "";
      if (!isNaN(b)) {
        const pg = pm ? b / 0.738 : b;
        st = pg < 200 ? "def" : pg <= 350 ? "border" : "ok";
        L.push(`B12 ≈ ${Math.round(pg)} pg/mL (${Math.round(pg * 0.738)} pmol/L): ${st === "def" ? "<b>deficient</b> (< 200 pg/mL)" : st === "border" ? "<b>borderline</b> (200–350 pg/mL)" : "not low"}.`);
        if (st === "border") L.push(mma === "hi" ? "Raised MMA/homocysteine supports deficiency" + (c("ckd") ? " (MMA also rises in renal failure — interpret carefully)" : "") + "." : mma === "n" ? "Normal MMA/homocysteine — deficiency less likely." : "Measure MMA, homocysteine or holotranscobalamin.");
      } else L.push("Enter B12 level.");
      const deficient = st === "def" || (st === "border" && mma === "hi");
      if (deficient || (c("neuro") && st !== "ok")) {
        L.push(c("neuro") ? "<b>Neurological involvement: B12 1 mg IM 1–4 times weekly for several weeks, then monthly — lifelong unless cause corrected.</b> Treat promptly; damage lasting months–years becomes permanent." : "No neuro signs: oral B12 1000–2000 mcg daily is acceptable (IM if severe).");
      }
      if (c("neuro") && st === "ok") L.push("Normal B12 with neuro signs — look for other causes (copper, cord compression, HSP, HTLV).");
      if (c("fol")) L.push("<b>Folate alone can worsen neurological damage</b> — start B12 now.");
      const cz = [];
      if (c("veg")) cz.push("diet (vegan/vegetarian)");
      if (c("met")) cz.push("metformin/acid suppression");
      if (c("surg")) cz.push("gastric/ileal surgery or disease");
      if (c("n2o")) cz.push("nitrous oxide — stop exposure");
      L.push(cz.length ? "Likely cause: " + cz.join("; ") + "." : "No obvious cause: consider pernicious anaemia (intrinsic factor antibodies) — gastric cancer risk.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  mpcheck(el, U) {
    el.innerHTML = `<h4>Meralgia paresthetica — fit check and step plan</h4><div class="checks">${chk("lat", "Burning/tingling/numbness on outer (anterolateral) thigh")}${chk("pct", "Pelvic compression test relieves symptoms (45 s)")}${chk("tin", "Tinel just medial to ASIS reproduces symptoms")}${chk("us", "Ultrasound LFCN CSA > 5 mm²")}${chk("weak", "Weak hip flexion/quadriceps or reduced knee jerk")}${chk("back", "Back pain radiating below knee")}${chk("red", "Weight loss, night pain, progressive, or cancer history")}${chk("dm", "Diabetes")}</div><div class="row">${sel("step", "Treatment so far", [["0", "None"], ["1", "Conservative ≥ 6–8 weeks, persistent"], ["2", "Injected, still persistent"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sup = ["pct", "tin", "us"].filter(c).length;
      if (c("weak") || c("back") || c("red")) {
        L.push("<b>Not typical MP</b> — " + [c("weak") ? "motor/reflex signs (L2–L4 root, femoral nerve, plexus)" : "", c("back") ? "radicular back pain" : "", c("red") ? "red flags — image spine/pelvis/retroperitoneum" : ""].filter(Boolean).join("; ") + ".");
      } else if (c("lat")) {
        L.push(`Pure sensory lateral thigh symptoms: consistent with MP; ${sup} supporting test(s) positive.`);
        const s = g("step").value;
        L.push(s === "0" ? "Step 1: loosen belts/clothing, weight loss, ice, NSAID 7–10 days, avoid aggravating activity, physiotherapy." : s === "1" ? "Step 2: ultrasound-guided steroid + local anaesthetic injection near ASIS; repeat may be needed." : "Step 3: surgical opinion — decompression (keeps sensation) or neurectomy (more reliable relief, permanent numbness); pulsed RF is an option.");
      } else L.push("Tick symptom area to assess.");
      if (c("dm")) L.push("Diabetes: MP ~6× more common; check glucose control; consider diabetic plexopathy if weak.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  plexcheck(el, U) {
    el.innerHTML = `<h4>Plexopathy — neuralgic amyotrophy fit and imaging need</h4><div class="checks">${chk("pain", "Acute severe shoulder/arm pain (NRS ≥ 7)")}${chk("wing", "Scapular winging or weak abduction/external rotation")}${chk("ain", "Cannot make an 'O' (anterior interosseous)")}${chk("days", "Weakness appeared within days as pain settled")}${chk("trauma", "Trauma or birth traction")}${chk("ca", "Cancer history or prior radiotherapy")}${chk("ac", "On anticoagulant")}${chk("dm", "Diabetes")}${chk("horner", "Horner syndrome")}${chk("prog", "Progression > 3 months")}${chk("prom", "Only passive range of motion restricted")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const na = ["pain", "wing", "ain", "days"].filter(c).length;
      const excl = ["trauma", "ca", "dm", "horner", "prog"].filter(c);
      if (c("prom")) L.push("Only passive range restricted: suggests shoulder joint disease (frozen shoulder), not plexopathy.");
      if (na >= 2 && !excl.length && !c("ac")) L.push(`<b>Fits classic neuralgic amyotrophy</b> (${na}/4 features): clinical diagnosis; EMG if unsure; imaging not routinely needed. Analgesia, early rehabilitation; steroids unproven; recovery 1–2 years.`);
      else if (na >= 2) L.push(`${na}/4 NA features but exclusion factors present — not typical NA.`);
      if (c("ac")) L.push("<b>Anticoagulated: urgent CT for plexus haematoma</b> (lumbosacral especially); check clotting.");
      if (c("ca") || c("horner") || c("prog")) L.push("<b>MRI/CT of plexus and spine</b> — tumour invasion (Pancoast, breast), radiation fibrosis; Horner points to lower plexus/apex.");
      if (c("trauma")) L.push("Traumatic plexopathy: EMG/NCS and MRI; early surgical opinion.");
      if (c("dm")) L.push("Diabetes: diabetic plexopathy — glycaemic control.");
      if (!L.length) L.push("Tick features. Plexopathy = pain/deficit not fitting one root or nerve → EMG/NCS.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  avmgrade(el, U) {
    el.innerHTML = `<h4>Brain AVM — Spetzler-Martin, Spetzler-Ponce and supplementary (Lawton-Young) grade</h4><div class="row"><label>Nidus maximum diameter (cm)<input type="number" data-k="size" min="0" max="15" step="0.1"></label>${sel("age", "Age", [["1", "< 20 years"], ["2", "20–40 years"], ["3", "> 40 years"]])}</div><div class="checks">${chk("elo", "Eloquent location (sensorimotor, language, visual cortex, hypothalamus, thalamus, internal capsule, brainstem, cerebellar peduncles/deep nuclei)")}${chk("deep", "Any deep venous drainage")}${chk("rupt", "Ruptured (presented with haemorrhage)")}${chk("diff", "Diffuse nidus")}${chk("pf", "Posterior fossa")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const s = parseFloat(g("size").value);
      if (isNaN(s) || s <= 0) { out.innerHTML = "Enter nidus size."; return; }
      const sp = s < 3 ? 1 : s <= 6 ? 2 : 3;
      const sm = sp + (c("elo") ? 1 : 0) + (c("deep") ? 1 : 0);
      const pon = sm <= 2 ? "A" : sm === 3 ? "B" : "C";
      const supp = +g("age").value + (c("rupt") ? 0 : 1) + (c("diff") ? 1 : 0);
      L.push(`Size ${s} cm → ${sp} point${sp > 1 ? "s" : ""} (${s < 3 ? "small < 3 cm" : s <= 6 ? "medium 3–6 cm" : "large > 6 cm"}).`);
      L.push(`<b>Spetzler-Martin grade ${["", "I", "II", "III", "IV", "V"][sm]}</b>; Spetzler-Ponce class <b>${pon}</b>.`);
      L.push(`Supplementary (Lawton-Young) score ${supp} (age ${g("age").value} + unruptured ${c("rupt") ? 0 : 1} + diffuse ${c("diff") ? 1 : 0}); combined SM + supplementary = ${sm + supp}. Higher totals = higher surgical risk.`);
      L.push(pon === "A" ? "Class A: lowest surgical risk; microsurgery often favoured; radiosurgery if < 3.5 cm and deep/eloquent." : pon === "B" ? "Class B: individualised multimodal decision." : "Class C: high surgical risk; unruptured usually managed conservatively.");
      if (c("rupt")) L.push("Ruptured: rebleed risk highest in first year — usually treated; AVICH score suits ruptured AVMs.");
      if (c("pf")) L.push("Posterior fossa: more aggressive (5-year rupture up to 12%); Nisson score is specific to these.");
      L.push("Decision belongs to a neurovascular team (surgery, radiosurgery, embolisation).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
