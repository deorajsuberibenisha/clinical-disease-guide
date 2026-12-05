/* New-disease batch N-33 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n33.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  kidtumour(el, U) {
    el.innerHTML = `<h4>Child cancer red flags — refer how fast? (NICE NG12 1.12; Merck 2026)</h4><div class="checks">${chk("mass", "Palpable abdominal mass")}${chk("organ", "Unexplained enlarged liver, spleen or kidney")}${chk("haem", "Unexplained visible haematuria")}${chk("rr", "Absent or white red reflex (leukocoria)")}${chk("sq", "New squint")}${chk("bone", "Bone pain/limp with pallor, bruising or weight loss")}${chk("orb", "Periorbital bruising or proptosis")}${chk("legs", "New leg weakness, bladder/bowel problem")}${chk("bp", "Raised blood pressure")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("legs")) L.push("<b>Emergency:</b> possible spinal cord compression (e.g. neuroblastoma) — same-day imaging and specialist.");
      if (c("mass") || c("organ")) L.push("<b>Very urgent referral (within 48 h)</b> for neuroblastoma/Wilms assessment (NG12 1.12.1, 1.12.3). Ultrasound with Doppler, FBC, renal/liver tests, urine VMA/HVA. Do not biopsy; avoid repeated palpation.");
      else if (c("haem")) L.push("<b>Very urgent referral (within 48 h)</b> for Wilms tumour assessment (NG12 1.12.3); urinalysis, ultrasound.");
      if (c("rr")) L.push("<b>Suspected-cancer ophthalmology referral</b> for retinoblastoma (NG12 1.12.2)" + (c("sq") ? " — with new squint, treat as urgent neurological/eye red flag." : "."));
      else if (c("sq")) L.push("New squint: examine red reflex and refer to eye services; urgent if red reflex abnormal.");
      if (c("bone") || c("orb")) L.push("Bone pain/pallor/bruising or periorbital bruising: same-day FBC and film — leukaemia or metastatic neuroblastoma; urgent paediatric review.");
      if (c("bp")) L.push("Hypertension with a mass: Wilms (renin) or neuroblastoma — treat BP and refer.");
      if (!L.length) L.push("Tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  mesisch(el, U) {
    el.innerHTML = `<h4>Mesenteric ischaemia — suspicion and next step (Merck 2024)</h4><div class="checks">${chk("age", "Age over 50")}${chk("af", "AF, valve disease, recent MI or previous emboli")}${chk("ath", "Atherosclerosis / previous post-meal abdominal pain")}${chk("clot", "Clotting tendency, portal hypertension, recent pancreatitis")}${chk("low", "Shock, heart failure or on vasopressors")}${chk("pain", "Severe pain out of proportion to a soft abdomen")}${chk("perit", "Peritonitis (guarding, rigidity, silent abdomen)")}${chk("blood", "Blood in stool")}${chk("llq", "Mild left lower quadrant pain then rectal bleeding")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const risk = ["age", "af", "ath", "clot", "low"].filter(c).length;
      if (c("perit")) L.push("<b>Peritonitis: resuscitate, antibiotics and immediate laparotomy</b> — do not wait for imaging.");
      else if (c("pain") && risk) L.push(`<b>High suspicion</b> (${risk} risk factor${risk > 1 ? "s" : ""} + pain out of proportion): IV fluids, broad-spectrum antibiotics, urgent surgeon, CT angiography now. Normal lactate does not exclude it.`);
      else if (c("pain")) L.push("Pain out of proportion without risk factors: still consider; senior review and CT if no other cause.");
      if (c("af") && (c("pain") || c("perit"))) L.push("Likely embolus — embolectomy/revascularisation; long-term anticoagulation afterwards.");
      if (c("clot") && c("pain") && !c("perit")) L.push("Possible venous thrombosis — anticoagulate if no peritonitis.");
      if (c("low") && c("pain")) L.push("Possible non-occlusive ischaemia — improve flow, reduce vasoconstrictors; angiography ± papaverine.");
      if (c("llq")) L.push("Pattern of ischaemic colitis: CT or colonoscopy; fluids, bowel rest, antibiotics; surgery only if full-thickness necrosis.");
      if (c("blood") && !c("llq")) L.push("Blood in stool suggests advanced small-bowel ischaemia if with severe pain.");
      if (!L.length) L.push("Tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  dysphag(el, U) {
    el.innerHTML = `<h4>Dysphagia — where, what and how fast (Merck 2026; NICE NG12)</h4><div class="checks">${chk("sal", "Cannot swallow saliva / drooling / bolus stuck")}${chk("start", "Difficulty starting swallow, cough or nasal regurgitation")}${chk("chest", "Food sticks behind sternum")}${chk("sol", "Solids only")}${chk("both", "Solids and liquids from the start")}${chk("slow", "Slow progression over months–years")}${chk("regurg", "Regurgitation of undigested food at night")}${chk("wt", "Weight loss")}${chk("neuro", "New focal weakness / other neuro signs")}${chk("asp", "Recurrent aspiration pneumonia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("sal")) L.push("<b>Emergency endoscopy</b> — complete obstruction / food impaction (perforation risk). Nil by mouth.");
      if (c("neuro")) L.push("<b>Urgent neurological assessment</b> (stroke, myasthenia, MND); keep nil by mouth until swallow assessed.");
      if (c("chest") || c("sol") || c("both")) L.push("<b>Urgent upper endoscopy with biopsies</b> (suspected-cancer pathway for new dysphagia).");
      if (c("start")) L.push("Oropharyngeal pattern: neurological/muscle cause; swallow study and speech/swallow therapy.");
      if (c("sol") && c("wt")) L.push("Solids only with weight loss: mechanical obstruction, probably cancer.");
      if (c("both") && (c("slow") || c("regurg"))) L.push("Pattern fits <b>achalasia</b>: if endoscopy shows no tumour → barium swallow and manometry." + (c("wt") ? " Marked weight loss — exclude pseudoachalasia (GOJ cancer) with CT/EUS." : ""));
      if (c("asp") || c("regurg")) L.push("Aspiration risk: sleep propped up, treat pneumonia, expedite definitive treatment.");
      if (!L.length) L.push("Tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  myocheck(el, U) {
    el.innerHTML = `<h4>Proximal weakness — myositis checker (Merck 2026)</h4><div class="row"><label>CK (U/L)<input type="number" data-k="ck" min="0" step="1"></label><label>Upper normal CK<input type="number" data-k="uln" min="1" step="1" value="200"></label></div><div class="checks">${chk("prox", "Symmetric proximal weakness")}${chk("skin", "Heliotrope / Gottron papules / V-shawl rash")}${chk("lung", "Cough or breathlessness, crackles")}${chk("swal", "Dysphagia or weak cough/voice")}${chk("statin", "On or recent statin")}${chk("distal", "Finger flexor/quadriceps weakness, over 50, slow")}${chk("ulcer", "Skin ulcers / palmar papules")}${chk("old", "Age over 40 with new DM")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const ck = parseFloat(g("ck").value), uln = parseFloat(g("uln").value) || 200;
      if (!isNaN(ck) && ck >= 0) { const x = ck / uln; L.push(`CK = ${x.toFixed(1)} × upper limit` + (x > 10 ? " — very high: necrotising myopathy or active myositis; check renal function and myoglobinuria." : x > 1 ? " — raised: supports myopathy (also check TSH, drugs)." : " — normal: does not exclude IBM, amyopathic DM, chronic atrophy or steroid myopathy.")); }
      if (c("prox") && c("skin")) L.push("<b>Dermatomyositis likely</b> — biopsy often unnecessary; screen for cancer.");
      else if (c("prox")) L.push("Proximal myopathy: EMG/MRI and muscle biopsy before treating as polymyositis.");
      else if (c("skin")) L.push("Rash without weakness: consider amyopathic DM — still screen lungs and cancer.");
      if (c("statin")) L.push("Statin: stop it; if weakness/CK persist → HMGCR antibody (necrotising myopathy).");
      if (c("distal")) L.push("Pattern of inclusion body myositis — limited steroid response.");
      if (c("swal") || c("lung")) L.push("<b>Severe disease</b>: admit — swallow assessment, PFTs/CT chest; IV methylprednisolone ± IVIG.");
      if (c("ulcer") && (c("lung") || c("skin"))) L.push("Skin ulcers/palmar papules — think anti-MDA5 with rapidly progressive ILD: urgent CT chest.");
      if (c("old") || (c("skin") && c("prox"))) L.push("Cancer screen: breast/pelvic/rectal exam, FBC, chemistry, urinalysis, CXR, mammogram, age-appropriate tests; ENT exam (nasopharyngeal cancer in Asian patients); CT/PET if high-risk.");
      if (!L.length) L.push("Enter CK and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cuiron(el, U) {
    el.innerHTML = `<h4>Copper and iron tests — interpreter (Merck 2025)</h4><div class="row"><label>Ceruloplasmin (mg/dL)<input type="number" data-k="cp" min="0" step="0.1"></label><label>24-h urine copper (mcg/day)<input type="number" data-k="uc" min="0" step="1"></label><label>Ferritin (ng/mL)<input type="number" data-k="fe" min="0" step="1"></label><label>Transferrin saturation (%)<input type="number" data-k="ts" min="0" max="100" step="1"></label>${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}</div><div class="checks">${chk("kf", "Kayser-Fleischer ring on slit-lamp")}${chk("neuro", "Tremor, dystonia, dysarthria or psychiatric change")}${chk("tx", "Many blood transfusions (e.g. thalassaemia)")}${chk("cirr", "AST/ALT raised and platelets < 200")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const cp = parseFloat(g("cp").value), uc = parseFloat(g("uc").value), fe = parseFloat(g("fe").value), ts = parseFloat(g("ts").value), f = g("sex").value === "f";
      if (!isNaN(cp)) L.push(cp < 5 ? "Ceruloplasmin < 5 mg/dL: <b>highly suggestive of Wilson</b>." : cp < 20 ? "Ceruloplasmin low (normal 20–35): Wilson possible; also carriers and other liver disease." : "Ceruloplasmin normal — does not exclude Wilson.");
      if (!isNaN(uc)) L.push(uc > 100 ? "Urine copper > 100 mcg/day: typical of Wilson." : uc > 30 ? "Urine copper above normal (≤ 30) but ≤ 100: equivocal — specialist, liver copper/genetics." : "Urine copper normal.");
      if (c("kf") && ((!isNaN(cp) && cp < 20) || c("neuro"))) L.push("<b>KF ring + low ceruloplasmin or typical neuro signs: Wilson disease diagnosed</b> — lifelong chelation; screen relatives.");
      else if (!isNaN(cp) && cp < 20 && !isNaN(uc) && uc > 100) L.push("<b>Low ceruloplasmin + high urine copper: Wilson diagnosis clear.</b>");
      if (!isNaN(fe)) { const hi = f ? 200 : 250; L.push(fe > hi ? `Ferritin raised (> ${hi}) — check transferrin saturation; exclude inflammation, liver disease, obesity, cancer.` : "Ferritin not raised."); if (fe > 1000) L.push("Ferritin > 1000: treat; " + (c("cirr") ? "with raised AST/ALT and platelets < 200, cirrhosis likely — liver biopsy/MRI, HCC surveillance." : "assess liver fibrosis.")); }
      if (!isNaN(ts)) L.push(ts > 45 ? "Transferrin saturation > 45%: true iron loading — HFE genetics / transfusion history; venesection if hereditary." : "Transferrin saturation < 45%: iron overload unlikely (NPV 97%), except ferroportin type 4A.");
      if (c("tx")) L.push("Transfusional iron overload: chelation (desferrioxamine / deferasirox), not venesection.");
      if (!L.length) L.push("Enter results.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
