/* New-disease batch N-82 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n82.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  pspcheck(el, U) {
    el.innerHTML = `<h4>PSP — bedside features (NINDS-SPSP core + supportive signs)</h4><div class="row"><label>Age at onset<input type="number" data-k="age" min="20" max="100"></label></div><div class="checks">${chk("prog", "Gradually progressive")}${chk("falls", "Postural instability with falls in first year")}${chk("sacc", "Slow vertical saccades")}${chk("vgp", "Vertical (down) supranuclear gaze palsy, doll's head preserved")}${chk("swj", "Square wave jerks on fixation")}${chk("blink", "Reduced blinking / eyelid opening apraxia / blepharospasm")}${chk("axial", "Axial > limb rigidity")}${chk("bulb", "Dysarthria/dysphagia, emotional lability")}${chk("exec", "Apathy / executive dysfunction")}${chk("ldopa", "Clear sustained levodopa response")}${chk("auto", "Early severe autonomic failure or cerebellar ataxia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const a = parseFloat(g("age").value);
      const eye = c("sacc") || c("vgp");
      const core = c("prog") && !isNaN(a) && a > 40;
      if (isNaN(a)) L.push("Enter age at onset (criteria require onset > 40 y).");
      if (core && c("falls") && eye) L.push("<b>Core NINDS-SPSP pattern met</b> (progressive, onset > 40, early falls + vertical saccade/gaze abnormality) — PSP-Richardson syndrome likely.");
      else if (core && (c("falls") || eye)) L.push("One core feature (falls or vertical eye sign) — possible PSP or a variant (MDS: PSP-P, PGF, SL, F, CBS); follow and re-examine saccades.");
      else if (!isNaN(a)) L.push("Core pattern not met.");
      const sup = ["swj", "blink", "axial", "bulb", "exec"].filter(c).length;
      if (sup) L.push(`${sup}/5 supportive features.`);
      if (c("ldopa")) L.push("Clear sustained levodopa response points away from PSP (toward Parkinson disease); PSP-P responds only modestly and transiently.");
      if (c("auto")) L.push("Early severe autonomic failure/ataxia: consider MSA.");
      if (c("bulb")) L.push("Bulbar signs: swallow assessment — aspiration is a common cause of death.");
      L.push("MRI brain to exclude other causes (midbrain atrophy supports). Start falls, swallow and advance-care planning early.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  clustplan(el, U) {
    el.innerHTML = `<h4>Cluster headache — fit and plan</h4><div class="row"><label>Attack length (minutes)<input type="number" data-k="dur" min="0" max="600"></label><label>Attacks per day<input type="number" data-k="n" min="0" max="300"></label></div><div class="checks">${chk("uni", "Strictly unilateral orbital/temporal pain")}${chk("aut", "Same-side tearing, red eye, nasal block/run, ptosis, flushing")}${chk("rest", "Restless/agitated during attack")}${chk("clock", "Same time daily / wakes from sleep")}${chk("red", "Red flags: new after 50, abnormal exam, progressive, fever, thunderclap")}${chk("chronic", "No remission ≥ 1 year (chronic)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const d = parseFloat(g("dur").value), n = parseFloat(g("n").value);
      if (c("red")) L.push("<b>Red flags — image (MRI) and exclude secondary headache first.</b>");
      if (!isNaN(d)) {
        if (d < 5) L.push("Seconds–minutes attacks: SUNCT/SUNA (5–250 s, up to 200/day) or trigeminal neuralgia.");
        else if (!isNaN(n) && n > 5 && d <= 40) L.push("Frequent (> 5/day) short attacks: paroxysmal hemicrania — try indomethacin.");
        else if (c("uni") && (c("aut") || c("rest"))) L.push(`<b>Fits cluster headache</b>${c("clock") ? " (circadian timing supports)" : ""}.`);
        else L.push("Features incomplete — consider migraine or other TAC.");
      } else L.push("Enter attack length.");
      L.push("Abort: 100% oxygen by non-rebreather; sumatriptan injection or intranasal zolmitriptan; DHE.");
      L.push("Bridge now: prednisone (eg 60 mg daily, short course) or greater occipital nerve block.");
      L.push("Prevent: verapamil (also lithium, topiramate, valproate).");
      L.push(c("chronic") ? "Chronic CH: galcanezumab failed its RCT — refer to headache specialist (nVNS, other options)." : "Episodic CH refractory: galcanezumab or nVNS.");
      L.push("No alcohol during the bout.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tgacheck(el, U) {
    el.innerHTML = `<h4>Transient global amnesia — Hodges & Warlow criteria</h4><div class="row"><label>Duration so far / total (hours)<input type="number" data-k="h" min="0" max="72" step="0.25"></label></div><div class="checks">${chk("w", "Witnessed by someone")}${chk("ant", "Clear anterograde amnesia (repetitive questions)")}${chk("only", "Cognitive impairment limited to amnesia")}${chk("id", "No clouding of consciousness, identity known")}${chk("foc", "NO focal neurological signs")}${chk("epi", "NO epileptic features")}${chk("hi", "NO recent head injury or active epilepsy")}${chk("rec", "Recurrent brief episodes (< 1 h), e.g. on waking")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const h = parseFloat(g("h").value);
      const crit = ["w", "ant", "only", "id", "foc", "epi", "hi"], miss = crit.filter(k => !c(k));
      const names = { w: "witnessed", ant: "anterograde amnesia", only: "amnesia only", id: "clear consciousness/identity", foc: "no focal signs", epi: "no epileptic features", hi: "no head injury/epilepsy" };
      if (!isNaN(h) && h >= 24) L.push("<b>≥ 24 hours: not TGA</b> — investigate (stroke, encephalitis, other).");
      if (miss.length) L.push(`<b>${7 - miss.length}/7 criteria met</b> — missing: ${miss.map(k => names[k]).join(", ")}. ${!c("foc") ? "Treat as possible stroke (PCA territory) — urgent imaging. " : ""}${!c("epi") ? "Consider seizure/epileptic amnesia — EEG. " : ""}`);
      else if (isNaN(h) || h < 24) L.push("<b>All criteria met — transient global amnesia.</b> Observe until memory returns, reassure; no specific treatment; recurrence ~6–8%.");
      if (c("rec") || (!isNaN(h) && h < 1)) L.push("Short (< 1 h) or recurrent episodes: consider transient epileptic amnesia — EEG (short TGA itself has the same benign prognosis).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ceadplan(el, U) {
    el.innerHTML = `<h4>Cervical artery dissection — suspicion and plan</h4><div class="row"><label>Age<input type="number" data-k="age" min="1" max="100"></label>${sel("site", "Pain site", [["none", "None"], ["ant", "Periorbital/frontal/anterior neck (carotid)"], ["post", "Occipital/posterior neck (vertebral)"]])}</div><div class="checks">${chk("new", "New, sudden, unilateral headache/neck pain")}${chk("horner", "Ipsilateral Horner (small pupil, droopy lid)")}${chk("cn", "Lower cranial nerve palsy (tongue, swallowing, taste)")}${chk("isch", "Stroke, TIA or amaurosis fugax")}${chk("trauma", "Neck trauma/manipulation/strenuous activity")}${chk("ctd", "Connective tissue disease, FMD or family history of dissection")}${chk("conf", "Dissection confirmed on CTA/MRA")}${chk("sah", "Subarachnoid blood")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const a = parseFloat(g("age").value), site = g("site").value;
      const f = ["new", "horner", "cn", "isch", "trauma"].filter(c).length + (site !== "none" ? 1 : 0);
      if (!c("conf")) L.push(f >= 2 || (c("isch") && !isNaN(a) && a < 50) ? "<b>Suspect dissection — image neck and head arteries (CTA/MRA) now.</b>" : `${f} suggestive feature(s); image if clinical concern.`);
      if (site === "ant" || c("horner")) L.push("Pattern suggests internal carotid dissection.");
      if (site === "post") L.push("Pattern suggests vertebral dissection — check for posterior circulation signs.");
      if (c("isch")) L.push("Ischaemic event: follow acute stroke pathway.");
      if (c("sah")) L.push("<b>SAH: intracranial rupture — urgent neurovascular advice before any antithrombotic.</b>");
      else if (c("conf")) L.push("Confirmed: start antiplatelet or anticoagulant — similar outcomes in meta-analysis; stroke risk highest in the first 2 weeks.");
      L.push(c("ctd") ? "Recurrence higher with FMD, connective tissue disease, tortuosity, family history, young age (overall ~4%)." : "Recurrence ~4% overall; stroke from recurrence rarer.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  caaboston(el, U) {
    el.innerHTML = `<h4>CAA — Boston criteria 2.0 (MRI) and antithrombotic check</h4><div class="row"><label>Age<input type="number" data-k="age" min="18" max="110"></label><label>Strictly lobar haemorrhagic lesions (ICH + microbleeds + cSS/cSAH foci)<input type="number" data-k="lob" min="0" max="200"></label></div><div class="checks">${chk("pres", "Presentation: spontaneous ICH, transient focal episodes or cognitive impairment")}${chk("wm", "White matter feature: severe centrum semiovale PVS or multispot WMH")}${chk("deep", "Any deep haemorrhagic lesion (basal ganglia, thalamus, brainstem)")}${chk("oth", "Other cause of haemorrhage (trauma, AVM, tumour, coagulopathy)")}${chk("af", "Atrial fibrillation / indication for anticoagulation")}${chk("mv", "Mechanical heart valve")}${chk("ri", "Subacute encephalopathy/headache/seizures with asymmetric white matter oedema")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const a = parseFloat(g("age").value), n = parseFloat(g("lob").value);
      if (isNaN(a) || isNaN(n)) { out.innerHTML = "Enter age and number of strictly lobar haemorrhagic lesions."; return; }
      const base = a >= 55 && c("pres") && !c("deep") && !c("oth");
      let cat = "";
      if (!base) cat = a < 55 ? "Age < 55: Boston 2.0 not applicable — look for other causes." : c("deep") ? "Deep haemorrhage present: not CAA by Boston 2.0 (consider hypertensive arteriopathy/mixed)." : c("oth") ? "Other cause present — not CAA by criteria." : "Needs a qualifying presentation (ICH, TFNE or cognitive impairment).";
      else if (n >= 2 || (n >= 1 && c("wm"))) cat = "<b>Probable CAA</b> (Boston 2.0).";
      else if (n === 1) cat = "<b>Possible CAA</b>.";
      else cat = "No lobar haemorrhagic lesion — CAA not supported on MRI.";
      L.push(cat);
      if (/CAA</.test(cat) || /Possible/.test(cat)) {
        L.push("Strict long-term BP control (may cut haemorrhage ~77%).");
        if (c("mv")) L.push("Mechanical valve: anticoagulation still needed — multidisciplinary decision.");
        else if (c("af")) L.push("<b>AF: avoid anticoagulant if possible — discuss left atrial appendage closure.</b>");
        L.push("Antiplatelet: not for primary prevention; acceptable for secondary prevention of occlusive disease (RESTART).");
      }
      if (c("ri")) L.push("<b>Possible CAA-related inflammation</b>: MRI SWI; IV methylprednisolone 1 g/day 3–5 days, then prednisone 60 mg tapering over 6 months; biopsy if no response by 3 weeks.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
