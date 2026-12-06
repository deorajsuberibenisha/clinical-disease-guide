/* New-disease batch N-81 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n81.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  potsstand(el, U) {
    el.innerHTML = `<h4>POTS — active stand test</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="5" max="90"></label><label>Supine HR<input type="number" data-k="hr0" min="30" max="200"></label><label>Supine SBP<input type="number" data-k="s0" min="50" max="250"></label><label>Supine DBP<input type="number" data-k="d0" min="20" max="150"></label></div><div class="row"><label>Standing HR 1 min<input type="number" data-k="h1" min="30" max="220"></label><label>3 min<input type="number" data-k="h3" min="30" max="220"></label><label>5 min<input type="number" data-k="h5" min="30" max="220"></label><label>10 min<input type="number" data-k="h10" min="30" max="220"></label><label>Lowest standing SBP<input type="number" data-k="s1" min="40" max="250"></label><label>Lowest standing DBP<input type="number" data-k="d1" min="20" max="150"></label></div><div class="checks">${chk("sym", "Orthostatic symptoms, better lying down")}${chk("dur", "Symptoms ≥ 3 months")}${chk("oth", "Other cause present (anaemia, dehydration, thyroid, drugs, fever, adrenal, anxiety, bed rest)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = v("age"), hr0 = v("hr0");
      if (isNaN(hr0)) { out.innerHTML = "Enter supine HR and standing readings."; return; }
      const thr = (!isNaN(age) && age >= 12 && age <= 19) ? 40 : 30;
      const rises = ["h1", "h3", "h5", "h10"].map(v).filter(x => !isNaN(x)).map(x => x - hr0);
      const n = rises.filter(x => x >= thr).length, mx = rises.length ? Math.max(...rises) : NaN;
      if (!rises.length) { out.innerHTML = "Enter standing HR readings."; return; }
      L.push(`Maximum HR rise +${Math.round(mx)}/min; ${n} reading(s) ≥ +${thr} (threshold ${thr === 40 ? "12–19 y" : "adult"}; need ≥ 2).`);
      const sd = v("s0") - v("s1"), dd = v("d0") - v("d1");
      const oh = (!isNaN(sd) && sd >= 20) || (!isNaN(dd) && dd >= 10);
      if (!isNaN(sd) || !isNaN(dd)) L.push(`BP fall ${isNaN(sd) ? "–" : Math.round(sd)}/${isNaN(dd) ? "–" : Math.round(dd)} mmHg${oh ? " — <b>orthostatic hypotension: excludes POTS</b>" : " — no orthostatic hypotension"}.`);
      if (hr0 < 60) L.push("Supine HR < 60: CCS requires ≥ 60 to avoid over-diagnosis.");
      if (hr0 >= 100) L.push("Resting HR ≥ 100: consider inappropriate sinus tachycardia (Holter).");
      const crit = n >= 2 && !oh && c("sym") && c("dur") && !c("oth");
      L.push(crit ? "<b>Meets POTS criteria.</b> ECG, Hb, ferritin, electrolytes, renal, TSH, morning cortisol. Start water 3 L/day, salt, waist-high compression, recumbent exercise; propranolol 10–20 mg up to 4×/day if HR very high." : n >= 2 && !oh ? "Tachycardia criterion met — still need symptoms ≥ 3 months and no other cause." + (c("oth") ? " Treat the other cause first." : "") : "HR criterion not met — if suspicion high, repeat in the morning.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  rcvscheck(el, U) {
    el.innerHTML = `<h4>RCVS — fit and complication check</h4><div class="checks">${chk("tch", "Recurrent thunderclap headaches")}${chk("trig", "Triggered by straining, sex, cough, bathing or emotion")}${chk("vaso", "Vasoactive substance exposure")}${chk("pp", "Postpartum")}${chk("seg", "Segmental multivessel constriction on CTA/MRA/DSA")}${chk("csf", "CSF normal/near normal")}${chk("aneur", "Aneurysm or basal SAH found")}${chk("fem", "Female")}${chk("mig", "Migraine history")}${chk("htn", "Hypertension history")}${chk("coc", "Cocaine use")}${chk("ster", "Already on glucocorticoids")}</div><div class="row">${sel("day", "Days since onset", [["e", "≤ 14 days"], ["l", "> 14 days"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("aneur")) L.push("<b>Aneurysm/basal SAH: treat as aneurysmal SAH</b> — RCVS is a diagnosis after exclusion.");
      const fit = ["tch", "trig", "vaso", "pp", "seg", "csf"].filter(c).length;
      if (!c("aneur")) L.push(c("tch") && c("seg") ? `<b>Fits RCVS</b> (${fit}/6 supporting features). Confirm reversal on repeat imaging by ~3 months.` : c("tch") ? "Recurrent thunderclap: get CTA/MRA (repeat if early imaging normal)." : `${fit}/6 supporting features — RCVS less likely without recurrent thunderclap headache.`);
      const hr = ["fem", "mig", "htn", "coc"].filter(c).length;
      if (hr) L.push(`Haemorrhage risk factors: ${hr} (female, migraine, hypertension, cocaine).`);
      L.push(g("day").value === "e" ? "First 2 weeks: watch for convexity SAH, ICH, PRES, seizures." : "After 2 weeks: watch for delayed ischaemic stroke.");
      if (c("pp")) L.push("Postpartum: may be fulminant — high-dependency monitoring; consider eclampsia/PRES.");
      if (c("vaso")) L.push("Stop the vasoactive substance.");
      L.push(c("ster") ? "<b>On glucocorticoids — associated with worse outcome; review and stop if given for presumed vasculitis.</b>" : "Avoid glucocorticoids; nimodipine may abort headaches.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  spsladder(el, U) {
    el.innerHTML = `<h4>Stiff-person syndrome — support and treatment step</h4><div class="checks">${chk("ax", "Progressive trunk/abdominal stiffness")}${chk("sp", "Painful spasms (startle, touch, emotion)")}${chk("gad", "Anti-GAD65 positive (high titre)")}${chk("amph", "Anti-amphiphysin positive")}${chk("emg", "EMG: continuous motor unit activity")}${chk("dz", "Clear response to diazepam")}${chk("ai", "Type 1 DM / thyroiditis / vitiligo / pernicious anaemia")}${chk("wound", "Recent wound, no tetanus vaccination, trismus")}</div><div class="row">${sel("step", "Treatment so far", [["0", "None"], ["1", "Benzodiazepine (diazepam/clonazepam)"], ["2", "+ baclofen/gabapentin/levetiracetam"], ["3", "+ IVIG"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("wound")) L.push("<b>Exclude tetanus first</b> — wound, trismus, no vaccination.");
      const n = ["ax", "sp", "gad", "amph", "emg", "dz"].filter(c).length;
      L.push(c("ax") && (c("gad") || c("amph") || c("emg")) ? `<b>Supports SPS</b> (${n}/6 features).` : `${n}/6 features — need clinical stiffness plus antibody or EMG support.`);
      if (c("amph")) L.push("Amphiphysin: paraneoplastic — screen for breast (and lung, renal, thyroid, colon, Hodgkin) cancer.");
      if (c("ai")) L.push("Associated autoimmune disease supports autoimmune (anti-GAD) SPS.");
      const s = g("step").value;
      L.push(s === "0" ? "Next: diazepam (first line; watch sedation/dependence)." : s === "1" ? "Next: add baclofen (oral; intrathecal with care), gabapentin or levetiracetam." : s === "2" ? "Next: IVIG — strongest evidence; maintenance effective in 30–40%." : "Refractory after IVIG: plasma exchange for selected cases; rituximab no better than placebo in RCTs; avoid long-term steroids.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  dcmplan(el, U) {
    el.innerHTML = `<h4>Degenerative cervical myelopathy — mJOA severity and plan</h4><div class="row"><label>mJOA total (0–18)<input type="number" data-k="mjoa" min="0" max="18" step="1"></label></div><div class="checks">${chk("mri", "MRI shows cervical cord compression")}${chk("myel", "Myelopathy symptoms/signs (clumsy hands, gait, Hoffmann, hyperreflexia, clonus, Babinski)")}${chk("rad", "Radiculopathy (clinical ± EMG)")}${chk("worse", "Deteriorating on follow-up")}${chk("bb", "Bowel/bladder dysfunction")}${chk("pain", "Intractable radicular pain")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const m = parseFloat(g("mjoa").value);
      if (!c("mri")) L.push("Confirm cord compression with MRI (CT myelogram if MRI not possible).");
      if (!c("myel")) {
        L.push(c("mri") ? (c("rad") ? "No myelopathy but compression + radiculopathy: higher risk — counsel; surgery or close follow-up/supervised rehab." : "Compression without myelopathy or radiculopathy: no prophylactic surgery; counsel about warning signs and follow clinically.") : "No myelopathy ticked.");
        if (c("pain")) L.push("Intractable radicular pain is an indication for decompression.");
      } else if (isNaN(m)) L.push("Enter mJOA score.");
      else {
        const sev = m <= 11 ? "severe" : m <= 14 ? "moderate" : "mild";
        L.push(`mJOA ${m}: <b>${sev}</b> DCM (mild 15–17, moderate 12–14, severe ≤ 11).`);
        L.push(sev === "mild" ? (c("worse") ? "<b>Mild but deteriorating: operate.</b>" : "Offer surgery or a supervised trial of structured rehabilitation; operate if deterioration, consider if no improvement.") : "<b>Surgical decompression recommended</b> (strong recommendation) — refer to spine surgeon.");
      }
      if (c("bb")) L.push("Bowel/bladder involvement = cord compromise — urgent surgical referral.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ppscheck(el, U) {
    el.innerHTML = `<h4>Post-polio syndrome — March of Dimes criteria and care check</h4><div class="checks">${chk("c1", "Prior paralytic polio with motor neuron loss (history, residual weakness/atrophy, or EMG denervation)")}${chk("c2", "Recovery followed by ≥ 15 years of stable function")}${chk("c3", "Gradual new weakness or abnormal fatigability (± fatigue, atrophy, pain)")}${chk("c4", "Symptoms ≥ 1 year")}${chk("c5", "Alternative causes excluded")}${chk("bulb", "Swallowing or speech problems")}${chk("resp", "Breathlessness, morning headache, daytime sleepiness, snoring")}${chk("rls", "Restless legs at night")}${chk("op", "Surgery/anaesthesia planned")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const n = ["c1", "c2", "c3", "c4", "c5"].filter(c).length;
      L.push(n === 5 ? "<b>All 5 March of Dimes criteria met — post-polio syndrome.</b>" : `${n}/5 criteria met.` + (!c("c5") ? " Exclude mimics (MND, radiculopathy, entrapment, thyroid, anaemia, depression) — EMG supports." : "") + (!c("c4") && c("c3") ? " Reassess when symptoms reach 1 year." : ""));
      if (c("c3")) L.push("Rehab: multidisciplinary; interval training alternating activity and rest; orthoses; water exercise for joint pain.");
      if (c("bulb")) L.push("Bulbar: speech and swallow assessment.");
      if (c("resp")) L.push("Respiratory/sleep: PFTs, MIP/MEP or SNIP, blood gas, polysomnography (OSA, hypoventilation).");
      if (c("rls")) L.push("Restless legs worsen PPS fatigue — treat.");
      if (c("op")) L.push("<b>Inform anaesthetist</b>: sensitivity to muscle relaxants/anaesthetics, prolonged weakness, respiratory arrest reported.");
      L.push("No drug clearly effective (prednisone, amantadine, modafinil negative; IVIg variable).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
