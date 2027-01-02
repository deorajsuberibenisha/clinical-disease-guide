/* N-266 calculators: aphasiacalc, transitioncalc, uaocalc, dysphagiascreencalc, spasticitycalc. Sources on each page (stroke guideline/PPA criteria, NICE NG43/QS140, DAS/RCUK, ESSD, RCP 2018/NICE CG145). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    aphasiacalc(el, U) {
      build(el, U, "Speech disorder classifier", [["hrs", "Hours since onset (0 if gradual/unknown)", "e.g. 2"]], [["fluent", "Speech fluent (normal rate/phrase length)"], ["comp", "Comprehension impaired (fails simple commands)"], ["rep", "Repetition impaired"], ["name", "Naming impaired"], ["slur", "Slurred articulation with normal language"], ["nasal", "Nasal, fatigable speech"], ["quiet", "Quiet, monotonous speech"], ["scan", "Scanning/explosive speech with ataxia"], ["sudden", "Sudden onset"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 100000) return null;
        if (g("sudden")) L.push("SUDDEN ONSET = STROKE until proven otherwise: BE-FAST, urgent CT/CTA" + (h > 0 && h <= 4.5 ? " — within thrombolysis window" : h > 0 && h <= 24 ? " — assess for thrombectomy (≤ 24 h)" : "") + ".");
        const lang = g("comp") || g("rep") || g("name") || !g("fluent");
        if (g("slur") && !g("comp") && !g("rep")) {
          let t = "Dysarthria (language intact)";
          if (g("nasal")) t += " — flaccid/fatigable: bulbar palsy, myasthenia (check fatigability, AChR antibodies)";
          else if (g("quiet")) t += " — hypokinetic: Parkinson's/parkinsonism";
          else if (g("scan")) t += " — ataxic: cerebellar (stroke, MS, alcohol, hereditary ataxia)";
          else t += " — classify spastic (UMN), flaccid (LMN) or mixed (MND)";
          L.push(t + ".");
        } else if (lang) {
          let t;
          if (!g("fluent") && !g("comp")) t = g("rep") ? "Broca's (expressive) aphasia — left inferior frontal" : "Transcortical motor aphasia (repetition preserved)";
          else if (!g("fluent") && g("comp")) t = "Global aphasia — large left MCA territory";
          else if (g("fluent") && g("comp")) t = g("rep") ? "Wernicke's (receptive) aphasia — left superior temporal; often mistaken for confusion" : "Transcortical sensory aphasia";
          else if (g("fluent") && g("rep")) t = "Conduction aphasia — arcuate fasciculus";
          else t = "Anomic aphasia (word-finding) — many causes incl. early dementia";
          L.push(t + ".");
        } else L.push("Normal language and articulation on these items — consider dysphonia (voice), hearing loss or functional speech disorder.");
        if (!g("sudden")) L.push("Gradual onset: MRI brain — tumour, subdural, neurodegeneration (primary progressive aphasia, MND, PSP).");
        L.push("Refer SLT; swallow screen; communication aids; supported capacity assessment; screen mood.");
        return L;
      });
    },
    transitioncalc(el, U) {
      build(el, U, "Transition readiness", [["age", "Age (years)", "e.g. 15"]], [["dx", "Can explain own condition"], ["meds", "Knows medicines, doses and why"], ["rx", "Orders own repeat prescriptions"], ["appt", "Books/attends appointments independently"], ["alone", "Has been seen alone by clinician"], ["emerg", "Knows emergency plan / sick-day rules"], ["srh", "Has discussed sexual health, alcohol, drugs, driving, work"], ["stable", "Condition currently stable"], ["worker", "Has a named transition worker"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 8 || a > 30) return null;
        const keys = ["dx", "meds", "rx", "appt", "alone", "emerg", "srh"];
        const sc = keys.filter(k => g(k)).length;
        L.push("Self-management skills: " + sc + "/7.");
        if (a < 13) L.push("Under 13: introduce the idea of transition; start teaching about the condition.");
        else if (a < 16) L.push("Age " + a + ": transition planning should be under way (NICE: by 13–14) — written plan, annual review.");
        else L.push("Age " + a + ": prepare for transfer — joint clinic/meet adult team; medical summary.");
        if (!g("worker")) L.push("Assign a named worker to coordinate.");
        if (!g("alone") && a >= 12) L.push("Start seeing the young person alone for part of each visit (confidentiality explained).");
        const miss = keys.filter(k => !g(k)).map(k => ({ dx: "condition knowledge", meds: "medicines", rx: "prescriptions", appt: "appointments", emerg: "emergency plan", srh: "HEEADSSS topics", alone: "seen alone" })[k]);
        if (miss.length) L.push("Skills to build: " + miss.join(", ") + ".");
        if (a >= 16 && sc >= 5 && g("stable")) L.push("Ready for transfer: arrange first adult appointment; adult team to follow up if missed.");
        else if (a >= 16) L.push("Not yet ready" + (!g("stable") ? " (condition unstable — avoid transfer during instability)" : "") + ": transfer should not be at a rigid age.");
        return L;
      });
    },
    uaocalc(el, U) {
      build(el, U, "Adult upper airway obstruction", [["spo2", "SpO₂ (%)", "e.g. 95"], ["rr", "Respiratory rate (/min)", "e.g. 26"]], [["stridor", "Stridor at rest"], ["drool", "Drooling / can't swallow saliva / muffled voice"], ["fever", "Fever, sore throat or neck swelling"], ["anaph", "Allergen exposure, urticaria, hypotension"], ["acei", "Lip/tongue swelling on ACE inhibitor (no urticaria)"], ["thyroid", "Recent thyroid/neck surgery with neck swelling"], ["agitated", "Agitation, exhaustion or drowsiness"]], (v, g) => {
        const s = v("spo2"), r = v("rr"), L = [];
        if (!n(s) || s < 40 || s > 100 || !n(r) || r < 4 || r > 80) return null;
        const crit = g("agitated") || s < 92 || (g("stridor") && g("drool"));
        L.push(crit ? "CRITICAL AIRWAY: call senior anaesthetist + ENT now, prepare for front-of-neck access, keep upright, 100% O₂." : g("stridor") ? "Stridor at rest: urgent senior anaesthetic/ENT review; keep upright, high-flow O₂; do not leave alone." : "No resting stridor: monitor closely; ENT nasendoscopy.");
        if (g("anaph")) L.push("Anaphylaxis: IM adrenaline 0.5 mg (1:1000) thigh, repeat every 5 min; IV fluids; refractory → adrenaline infusion.");
        if (g("acei")) L.push("ACE-inhibitor angioedema: stop ACEi; adrenaline/steroids often ineffective — icatibant or C1-inhibitor/FFP; early airway planning.");
        if (g("thyroid")) L.push("Post-thyroidectomy haematoma: SCOOP at bedside (Skin exposure, Cut sutures, Open skin, Open muscles, Pack) then theatre.");
        if (g("fever") || g("drool")) L.push("Possible supraglottitis/deep neck infection: no tongue depressor; IV ceftriaxone ± metronidazole; dexamethasone; airway in theatre.");
        if (g("stridor") || crit) L.push("Temporise: nebulised adrenaline 1 mg/mL 5 mL; dexamethasone 6.6–8 mg IV; consider heliox. Definitive: awake fibreoptic intubation or awake tracheostomy in theatre.");
        if (r > 30) L.push("RR " + r + ": tiring risk — escalate.");
        return L;
      });
    },
    dysphagiascreencalc(el, U) {
      build(el, U, "Bedside swallow screen", [["gcs", "GCS", "e.g. 15"], ["days", "Days unable to eat safely so far", "e.g. 2"]], [["upright", "Can sit upright and hold head up"], ["cough", "Cough or choking during/after water sips"], ["wet", "Wet/gurgly voice after swallowing"], ["drool", "Drooling or poor lip seal"], ["pneum", "Recent chest infection / aspiration pneumonia"], ["wtloss", "Weight loss / poor intake"], ["dementia", "Advanced dementia / end of life"], ["solids", "Food sticks behind the sternum (not throat)"]], (v, g) => {
        const gc = v("gcs"), d = v("days"), L = [];
        if (!n(gc) || gc < 3 || gc > 15 || !n(d) || d < 0 || d > 365) return null;
        if (g("solids")) L.push("Retrosternal sticking suggests oesophageal dysphagia — urgent endoscopy if progressive or with weight loss.");
        if (gc < 13 || !g("upright")) { L.push("Not safe to screen (drowsy or cannot sit upright): nil by mouth incl. oral medicines; IV/NG fluids and alternative routes for medicines; re-screen when alert."); }
        else if (g("cough") || g("wet") || g("drool")) L.push("FAILED screen: nil by mouth incl. tablets; refer SLT for assessment ± VFSS/FEES; alternative medicine routes.");
        else L.push("Passed screen: start oral intake under supervision, upright 90°; watch for signs of silent aspiration (fever, chest infection).");
        if (g("pneum")) L.push("Recent pneumonia: suspect (silent) aspiration — instrumental assessment.");
        if (d >= 3 && !g("dementia") && (gc < 13 || g("cough") || g("wet"))) L.push("Unsafe swallow ≥ 3 days: dietitian; NG feeding; PEG if long-term need expected (> 4 weeks).");
        if (g("dementia")) L.push("Advanced dementia/end of life: careful hand feeding, texture modification, discuss eating and drinking with acknowledged risks — PEG not recommended.");
        if (g("wtloss")) L.push("Malnutrition risk: MUST screen, dietitian, fortified IDDSI-appropriate diet.");
        L.push("Oral hygiene twice daily; review sedatives/anticholinergics.");
        return L;
      });
    },
    spasticitycalc(el, U) {
      build(el, U, "Spasticity plan", [["mas", "Modified Ashworth score (0–4; 1+ = 1.5)", "e.g. 2"], ["egfr", "eGFR (mL/min)", "e.g. 80"]], [["harm", "Causing pain, hygiene, positioning, function problems"], ["focal", "Mainly focal (one or two muscle groups)"], ["general", "Generalised / both legs"], ["trigger", "Recent increase (possible trigger)"], ["contract", "Early contracture"], ["severe", "Severe despite oral drugs"], ["liver", "Liver disease"]], (v, g) => {
        const m = v("mas"), e = v("egfr"), L = [];
        if (!n(m) || m < 0 || m > 4 || !n(e) || e < 0 || e > 200) return null;
        if (g("trigger")) L.push("Recent worsening: look for UTI, constipation, pressure ulcer, pain, ingrown toenail, DVT, tight orthoses — treat first.");
        if (!g("harm")) { L.push("Spasticity not causing problems: no drug needed (tone may aid standing); continue stretching/positioning."); return L; }
        L.push("All: daily stretching, positioning, splints/orthoses; set SMART goals (goal attainment scaling).");
        if (g("contract")) L.push("Early contracture: serial casting ± botulinum toxin.");
        if (g("focal")) L.push("Focal: botulinum toxin A to target muscles (effect 1–2 weeks, lasts ~3 months; repeat ≥ 12 weeks) + physio/splint.");
        if (g("general") || (!g("focal") && m >= 2)) {
          let t = "Generalised: baclofen 5 mg tds, increase by 5 mg a dose every 3 days if needed (max 80 mg/day; UK label up to 100 mg/day)";
          if (e < 50) t += " — DO NOT USE THIS DOSE in renal impairment (eGFR " + e + "): give only about 5 mg a DAY, and avoid if severe (accumulation, encephalopathy, coma)";
          L.push(t + "; never stop abruptly.");
          L.push(g("liver") ? "Avoid tizanidine and dantrolene (hepatotoxic); gabapentin for spasms/pain is an option." : "Alternatives/add-on: tizanidine 2 mg nocte (LFT monitoring), gabapentin, diazepam at night short-term.");
        }
        if (g("severe")) L.push("Refractory severe generalised (esp. lower limb): refer for intrathecal baclofen trial; phenol blocks for adductors.");
        return L;
      });
    }
  });
})();
