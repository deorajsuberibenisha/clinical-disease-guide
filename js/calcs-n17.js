/* New-disease batch N-17 calculators (4 Dec 2026, session f75a768b). File: js/calcs-n17.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* vertigopath: Merck 2025–2026 BPPV/vestibular neuronitis (HINTS table)/Ménière patterns */
  vertigopath(el, U) {
    el.innerHTML = `<h4>Vertigo: pattern, HINTS and plan (Merck 2025–2026)</h4><div class="row">${sel("pat", "Pattern", [["", "— choose —"], ["pos", "Brief (&lt;1 min), triggered by head position"], ["cont", "Continuous for hours–days"], ["att", "Recurrent spontaneous attacks (minutes–hours)"], ["light", "Light-headed / faint, not spinning"]])}</div><div class="checks" style="margin-top:8px">${chk("dh", "Dix-Hallpike: latent, torsional nystagmus that fatigues")}${chk("hl", "Hearing loss / tinnitus / ear fullness")}${chk("hinorm", "Head impulse NORMAL (no catch-up saccade)")}${chk("nyst", "Nystagmus direction-changing, vertical or purely torsional")}${chk("skew", "Skew deviation on cover test")}${chk("neuro", "Neuro symptoms/signs (diplopia, dysarthria, weakness, limb ataxia)")}${chk("walk", "Cannot stand or walk unaided")}${chk("head", "New severe headache or neck pain")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, pat = g("pat").value, out = U.$(".out", el);
      const L = [];
      const central = c("neuro") || c("walk") || c("head") || (pat === "cont" && (c("hinorm") || c("nyst") || c("skew")));
      if (central) L.push("<b>Possible central cause (stroke)</b> — emergency referral, stroke pathway, MRI. Do not label as labyrinthitis.");
      if (pat === "pos") L.push(c("dh") ? "Positional + typical Dix-Hallpike: <b>BPPV</b> → Epley on the affected side; no imaging, no routine drugs; Brandt-Daroff if recurs." : "Positional: do Dix-Hallpike both sides. Non-fatiguing, no latency or vertical nystagmus suggests a central cause.");
      if (pat === "cont" && !central) L.push(c("hl") ? "Peripheral HINTS + hearing loss: <b>labyrinthitis</b> — short-term antiemetic; urgent hearing assessment." : "Peripheral HINTS, no hearing loss: <b>vestibular neuritis</b> — antiemetic/antihistamine a few days only, optional early steroid, vestibular rehabilitation.");
      if (pat === "cont" && !c("hinorm") && !c("nyst") && !c("skew") && !central) L.push("HINTS reliable only with ongoing nystagmus and a trained examiner; if unsure, treat as central.");
      if (pat === "att") L.push(c("hl") ? "Attacks + hearing symptoms: <b>Ménière disease</b> likely — audiometry, salt &lt;1.5 g/day, consider diuretic/betahistine, ENT." : "Attacks without hearing loss: consider vestibular migraine or TIA (vascular risk) — assess carefully.");
      if (pat === "light") L.push("Not vertigo: check lying/standing BP, ECG, glucose, Hb, drugs (see Syncope).");
      if (!pat) L.push("Choose the pattern.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* prostatecpg: NICE NG12 table 2 age PSA thresholds; NICE NG131 table 1 Cambridge Prognostic Groups + 1.3.8–1.3.12 */
  prostatecpg(el, U) {
    el.innerHTML = `<h4>Prostate: PSA threshold (NICE NG12) and Cambridge Prognostic Group (NICE NG131)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 68"></label><label>PSA µg/L<input type="number" step="any" data-k="psa" placeholder="e.g. 28"></label>${sel("gl", "Gleason (if biopsied)", [["", "— not biopsied —"], ["6", "6 (GG1)"], ["34", "3+4=7 (GG2)"], ["43", "4+3=7 (GG3)"], ["8", "8 (GG4)"], ["9", "9–10 (GG5)"]])}${sel("t", "T stage", [["", "—"], ["12", "T1–T2"], ["3", "T3"], ["4", "T4"]])}</div><div class="checks" style="margin-top:8px">${chk("dre", "Prostate feels malignant on DRE")}${chk("sym", "LUTS, erectile dysfunction or visible haematuria")}${chk("met", "Known metastases (e.g. bone)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), psa = U.num(g("psa")), gl = g("gl").value, t = g("t").value, out = U.$(".out", el);
      const L = [];
      if (c("dre")) L.push("<b>Malignant-feeling prostate: urgent suspected-cancer referral</b> (whatever the PSA).");
      if (age > 0 && psa > 0 && !gl) {
        const th = age < 40 ? null : age < 50 ? 2.5 : age < 60 ? 3.5 : age < 70 ? 4.5 : age < 80 ? 6.5 : null;
        if (th === null) L.push(`Age ${age}: no NICE threshold — clinical judgement.`);
        else L.push(`Age ${age}: threshold &gt;${th} µg/L. PSA ${psa} is <b>${psa > th ? "above — consider urgent referral" : "not above"}</b>${c("sym") ? "" : " (thresholds apply to men with possible symptoms)"}.`);
      }
      if (c("met")) L.push("Metastatic: ADT (bilateral orchidectomy or LHRH agonist) + docetaxel within 12 weeks if fit; no biopsy needed if high PSA with bone metastases; early palliative care.");
      else if (gl && t && psa > 0) {
        const g8 = gl === "8", hi = [g8, psa > 20, t === "3"].filter(Boolean).length;
        let cpg;
        if (gl === "9" || t === "4" || hi >= 2) cpg = 5;
        else if (hi === 1) cpg = 4;
        else if (gl === "43" || (gl === "34" && psa >= 10)) cpg = 3;
        else if (gl === "34" || psa >= 10) cpg = 2;
        else cpg = 1;
        const plan = { 1: "Offer active surveillance; radical treatment only if AS unsuitable.", 2: "Offer a choice of active surveillance, radical prostatectomy or radical radiotherapy.", 3: "Offer radical prostatectomy or radiotherapy; consider AS if declines.", 4: "Do NOT offer active surveillance; radical treatment if long-term control likely.", 5: "Do NOT offer active surveillance; radical treatment if long-term control likely." };
        L.push(`<b>CPG ${cpg}</b>: ${plan[cpg]}${cpg <= 2 ? " No routine bone scan." : ""}`);
      } else if (gl || t) L.push("Enter PSA, Gleason and T stage for the risk group.");
      if (!L.length) L.push("Enter age and PSA (and biopsy results if available).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* vascpath: Merck vasculitis overview (Sept 2025) emergencies + work-up; GPA/Takayasu features */
  vascpath(el, U) {
    el.innerHTML = `<h4>Vasculitis: urgency, likely vessel size and work-up (Merck 2024–2025)</h4><div class="checks">${chk("alv", "Haemoptysis / suspected lung haemorrhage")}${chk("rpgn", "Haematuria/proteinuria with rising creatinine")}${chk("gut", "Severe abdominal pain (possible gut ischaemia)")}${chk("vis", "Visual loss/symptoms (age &gt;50, headache)")}${chk("mono", "Foot/wrist drop (mononeuritis)")}${chk("ent", "Chronic crusting sinusitis, epistaxis, saddle nose, ear disease")}${chk("purp", "Palpable purpura / skin ulcers / livedo")}${chk("puls", "Absent/unequal pulses, BP difference between arms, bruits")}${chk("asth", "Asthma + eosinophilia")}${chk("fev", "Fever + new murmur or IV drug use")}${chk("lowplt", "Low platelets or white cells")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      const em = ["alv", "rpgn", "gut", "vis"].filter(c);
      if (em.length) L.push("<b>Organ/life-threatening</b> — admit today: specialist, pulse steroids after cultures; " + (c("vis") ? "GCA with vision symptoms: start high-dose steroids now. " : "") + (c("alv") && c("rpgn") ? "Pulmonary–renal syndrome." : ""));
      if (c("fev")) L.push("<b>Exclude infective endocarditis</b> first (blood cultures, echo) — it can mimic vasculitis and give a positive ANCA.");
      if (c("lowplt")) L.push("Low platelets/WBC are not typical of primary vasculitis — think of another diagnosis (SLE, infection, blood disorder).");
      const sz = [];
      if (c("puls")) sz.push("large vessel (Takayasu if young, GCA if &gt;50) → MR angiography");
      if (c("ent") || c("asth") || (c("alv") && c("rpgn"))) sz.push("ANCA-associated small vessel (GPA" + (c("asth") ? "/EGPA" : "") + ") → ANCA PR3/MPO, chest imaging");
      if (c("purp") && !c("ent")) sz.push("small vessel (IgA, cryoglobulin, drug, infection) → skin biopsy, HCV, cryoglobulins, complement");
      if (c("mono") && !c("ent")) sz.push("medium vessel (polyarteritis) → HBsAg, nerve/muscle biopsy, angiography");
      if (sz.length) L.push("Pattern: " + sz.join("; ") + ".");
      L.push("All: FBC, ESR/CRP, creatinine, LFT, albumin, fresh urine microscopy; HBV/HCV, ANA; TB screen before immunosuppression.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* dialysishelp: Merck KRT indications table (Sept 2026); URR ≥65% adequacy (Merck HD) */
  dialysishelp(el, U) {
    el.innerHTML = `<h4>Dialysis: indications and session adequacy (Merck 2026)</h4><div class="row"><label>eGFR mL/min/1.73m²<input type="number" step="any" data-k="gfr" placeholder="e.g. 7"></label><label>Pre-dialysis urea<input type="number" step="any" data-k="pre" placeholder="e.g. 30"></label><label>Post-dialysis urea (same units)<input type="number" step="any" data-k="post" placeholder="e.g. 9"></label></div><div class="checks" style="margin-top:8px">${chk("fl", "Fluid overload/pulmonary oedema not controlled by diuretics")}${chk("k", "Hyperkalaemia not controlled medically")}${chk("ac", "Severe metabolic acidosis not controlled")}${chk("ca", "Hypercalcaemia not controlled")}${chk("per", "Uraemic pericarditis")}${chk("enc", "Uraemic encephalopathy/seizures")}${chk("poi", "Dialysable poisoning (e.g. lithium)")}${chk("unst", "Haemodynamically unstable")}${chk("noacc", "No vascular access / HD not available")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, gfr = U.num(g("gfr")), pre = U.num(g("pre")), post = U.num(g("post")), out = U.$(".out", el);
      const L = [];
      const ind = [["fl", "fluid overload"], ["k", "hyperkalaemia"], ["ac", "acidosis"], ["ca", "hypercalcaemia"], ["per", "pericarditis"], ["enc", "uraemic encephalopathy"], ["poi", "poisoning"]].filter(([k]) => c(k)).map(([, n]) => n);
      if (ind.length) {
        L.push(`<b>Indication for dialysis</b>: ${ind.join(", ")} — arrange urgently.`);
        if (c("unst")) L.push("Unstable: continuous therapy (ICU) is better tolerated; intermittent HD is relatively contraindicated.");
        if (c("noacc")) L.push(c("poi") ? "PD is not used for poisonings — transfer for HD/haemoperfusion." : "No HD access/available: intermittent peritoneal dialysis is an option in resource-limited settings.");
      }
      if (gfr > 0) L.push(gfr < 10 ? `eGFR ${gfr}: in CKD, dialysis usually considered at GFR &lt;5–10 or with uncontrolled complications — nephrology now.` : gfr < 15 ? `eGFR ${gfr} (G5): plan modality, fistula (≥6 months ahead), hepatitis B vaccine.` : `eGFR ${gfr}: not at dialysis threshold.`);
      if (pre > 0 && post >= 0 && g("post").value !== "") {
        if (post >= pre) L.push("Post-dialysis urea must be lower than pre — check values.");
        else { const urr = Math.round((pre - post) / pre * 100); L.push(`URR <b>${urr}%</b> — ${urr >= 65 ? "adequate (≥65%)" : "inadequate (&lt;65%): review time, blood flow, access recirculation"}.`); }
      }
      if (!L.length) L.push("Tick indications, or enter eGFR / urea values.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* edcheck: Merck ED (Oct 2026) causes, psychogenic clues, CV evaluation, nitrate/alpha-blocker rules; NICE NG12 1.6.2 */
  edcheck(el, U) {
    el.innerHTML = `<h4>Erectile dysfunction: likely cause and PDE5 safety (Merck 2026)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 52"></label></div><div class="checks" style="margin-top:8px">${chk("mor", "Morning/night erections still occur")}${chk("sud", "Sudden onset or only in some situations")}${chk("vas", "Diabetes, hypertension, smoking, high lipids or PAD")}${chk("cvs", "Chest pain or breathlessness on exertion")}${chk("lib", "Low libido, small testes or breast enlargement")}${chk("dep", "Low mood / anhedonia")}${chk("drug", "On beta-blocker, thiazide, spironolactone, SSRI/TCA, opioid, finasteride or heavy alcohol")}${chk("pel", "Pelvic surgery/radiotherapy or spinal disease")}${chk("nit", "Takes ANY nitrate (GTN, isosorbide)")}${chk("ab", "Takes an alpha-blocker (tamsulosin, prazosin, doxazosin)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), out = U.$(".out", el);
      const L = [];
      const psy = c("mor") && c("sud") && !c("vas") && !c("pel");
      L.push(psy ? "Pattern suggests <b>psychogenic</b> ED (preserved morning erections, situational) — sex therapy, reassurance." : "Pattern suggests <b>organic</b> (often mixed) ED.");
      if (c("vas") || c("cvs")) L.push("Vascular risk: assess cardiovascular disease" + (c("cvs") ? " <b>now</b> (exertional symptoms)" : "") + "; optimise glucose, BP, lipids; stop smoking.");
      if (c("lib")) L.push("Hypogonadism features: morning testosterone ×2, LH, FSH, prolactin.");
      if (c("dep")) L.push("Screen and treat depression.");
      if (c("drug")) L.push("Possible drug cause: consider switching the culprit drug or cutting alcohol.");
      if (c("pel")) L.push("Neurogenic cause likely — urology.");
      if (age >= 40 || c("vas")) L.push("Consider PSA + DRE (NICE NG12) and check glucose/lipids.");
      if (c("nit")) L.push("<b>Nitrate use: PDE5 inhibitors CONTRAINDICATED</b> — use vacuum device or refer.");
      else L.push("PDE5 inhibitor is first line (sildenafil ~4 h; tadalafil 24–36 h)." + (c("ab") ? " With alpha-blocker: lowest starting dose and ≥4 h gap." : ""));
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
