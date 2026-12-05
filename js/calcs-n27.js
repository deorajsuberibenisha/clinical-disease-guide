/* New-disease batch N-27 calculators (4 Dec 2026, scheduled run). File: js/calcs-n27.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* sinuscheck: Merck Sinusitis (Jun 2025) antibiotic criteria + co-amoxiclav mg/kg; NICE NG79 (2017) 10-day rule, red flags */
  sinuscheck(el, U) {
    el.innerHTML = `<h4>Acute sinusitis — antibiotic decision</h4><div class="row"><label>Days of symptoms<input type="number" data-k="d" placeholder="e.g. 12"></label><label>Highest temperature (°C)<input type="number" step="0.1" data-k="t" placeholder="e.g. 38.6"></label><label>Age (years)<input type="number" data-k="age" placeholder="e.g. 34"></label><label>Weight (kg, child)<input type="number" data-k="wt" placeholder="e.g. 18"></label></div><div class="checks" style="margin-top:8px">${chk("dbl", "Got better, then worse again (double sickening)")}${chk("sev", "Severe facial pain")}${chk("eye", "Eyelid swelling, proptosis, double vision or reduced vision")}${chk("cns", "Severe frontal headache, neck stiffness, confusion or focal signs")}${chk("black", "Diabetic/immunocompromised with black nasal crusts or facial numbness")}${chk("abx", "Antibiotics in the past month or hospital in past 5 days")}${chk("imm", "Immunocompromised")}${chk("pen", "Penicillin allergy")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const d = n("d"), t = n("t"), age = n("age"), wt = n("wt");
      if (c("eye") || c("cns")) L.push("<b>RED FLAG — orbital or intracranial complication: send to hospital now</b> (IV antibiotics, contrast CT, ENT ± eye/neurosurgery).");
      if (c("black")) L.push("<b>Possible invasive fungal sinusitis (mucormycosis): urgent ENT biopsy/debridement, correct ketoacidosis, IV amphotericin B.</b>");
      if (!d) { L.push("Enter days of symptoms."); out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`; return; }
      const severe = (t >= 39 || c("sev")) && d >= 3;
      const need = d >= 10 || severe || c("dbl");
      if (!need && !L.length) L.push(`${d} day(s), not severe — <b>no antibiotic</b>. Usual course 2–3 weeks; paracetamol/ibuprofen, steam, saline; decongestant spray max 3–5 days. Return if much worse, systemically unwell or not better by 3 weeks.`);
      if (need) {
        L.push(`Antibiotic criteria met (${[d >= 10 ? "≥10 days" : "", severe ? "severe ≥3 days" : "", c("dbl") ? "double sickening" : ""].filter(Boolean).join(", ")}). NICE: if ≥10 days and not very unwell, a back-up prescription (use if not better in 7 days) plus high-dose nasal steroid 14 days (≥12 y) is an option.`);
        const risk = (age && (age < 2 || age > 65)) || c("abx") || c("imm");
        if (c("pen")) L.push(c("preg") ? "Penicillin allergy in pregnancy: erythromycin 250–500 mg 6-hourly for 5 days (NICE)." : (age && age < 12) ? "Penicillin allergy, child &lt;12 y: clarithromycin by weight (NICE) — doxycycline contraindicated." : "Penicillin allergy: doxycycline 200 mg day 1 then 100 mg daily (5 days total), or clarithromycin 500 mg 12-hourly 5 days.");
        else if (age && age < 18 && wt > 0) {
          const per = risk ? 45 : 25, mg = Math.round(per * wt);
          L.push(`Child ${wt} kg: co-amoxiclav <b>${mg} mg</b> amoxicillin component 12-hourly (${per} mg/kg${risk ? ", high dose for resistance risk" : ""}) for 10–14 days (Merck). NICE uses age-band suspension doses for 5 days.`);
        } else L.push(risk ? "Resistance risk: co-amoxiclav high dose (2 g amoxicillin component 12-hourly) for 7–10 days (Merck)." : "Co-amoxiclav 875/125 mg 12-hourly or 500/125 mg 8-hourly for 5–7 days.");
        L.push("No better after 2–3 days (NICE) / 3–5 days (Merck): change antibiotic and reconsider dental source or complication.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* incontcheck: Merck UI adults (Oct 2026) types, DIAPPERS, PVR cut-offs; NICE NG123 (2019) first-line PFMT >=3 mo / bladder training >=6 wk */
  incontcheck(el, U) {
    el.innerHTML = `<h4>Which type of incontinence — and what first?</h4><div class="checks">${chk("st", "Leaks with cough, sneeze, laugh, lifting")}${chk("ur", "Sudden strong urge, leaks before reaching toilet")}${chk("dr", "Constant dribbling / poor stream / feels bladder never empties")}${chk("fn", "Cannot reach or recognise the toilet (mobility, dementia)")}${chk("back", "New onset with back pain, leg weakness or saddle numbness")}${chk("haem", "Blood in urine")}${chk("uti", "Burning, frequency, fever (possible UTI)")}${chk("drug", "On diuretic, sedative or anticholinergic")}${chk("frail", "Frail older person / cognitive impairment")}</div><div class="row" style="margin-top:8px"><label>Post-void residual (mL)<input type="number" data-k="pvr" placeholder="e.g. 60"></label><label>Age<input type="number" data-k="age" placeholder="e.g. 70"></label><label>BMI<input type="number" step="0.1" data-k="bmi" placeholder="e.g. 31"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const pvr = n("pvr"), age = n("age"), bmi = n("bmi");
      if (c("back")) L.push("<b>EMERGENCY: possible spinal cord / cauda equina compression — urgent MRI and surgical referral.</b>");
      if (c("haem")) L.push("<b>Haematuria: refer on the suspected urological cancer pathway.</b>");
      if (c("uti")) L.push("Dipstick; if leucocytes + nitrites, send culture and treat UTI, then reassess incontinence.");
      if (c("drug")) L.push("Review drugs (DIAPPERS): re-time diuretic, reduce sedatives/anticholinergics.");
      const lim = age >= 65 ? 100 : 50;
      if (pvr > 0) L.push(pvr > 100 ? `PVR ${pvr} mL — <b>&gt;100 mL: incomplete emptying (obstruction or underactive detrusor)</b>. Do NOT start an antimuscarinic; treat as overflow.` : pvr > lim ? `PVR ${pvr} mL — above normal for age (&lt;${lim} mL); repeat and watch.` : `PVR ${pvr} mL — acceptable.`);
      const types = [];
      if (c("st")) types.push("stress"); if (c("ur")) types.push("urge"); if (c("dr") || pvr > 100) types.push("overflow"); if (c("fn")) types.push("functional");
      if (!types.length) L.push("Tick the symptoms to classify.");
      else {
        L.push(`Type: <b>${c("st") && c("ur") ? "mixed (stress + urge) — treat the predominant symptom first" : types.join(" + ")}</b>.`);
        if (c("st")) L.push("Stress: supervised pelvic floor muscle training ≥3 months (≥8 squeezes three times a day; or 10 s squeeze/10 s rest × 10–15); vaginal oestrogen if atrophic; surgery or pessary if it fails.");
        if (c("ur") && !(pvr > 100)) L.push(`Urge: cut caffeine; bladder training ≥6 weeks (lengthen voiding interval ~30 min every 3 days); then lowest-cost antimuscarinic${c("frail") ? " — but in frail/cognitively impaired people avoid immediate-release oxybutynin and weigh anticholinergic burden; mirabegron is an alternative" : " (oxybutynin on NEML)"}.`);
        if (c("dr") || pvr > 100) L.push("Overflow: relieve obstruction (BPH: tamsulosin ± finasteride; stricture), intermittent self-catheterisation if detrusor underactive; check creatinine.");
        if (c("fn")) L.push("Functional: prompted voiding every 2 h, commode by the bed, clear path, mobility aids.");
      }
      if (bmi > 30) L.push(`BMI ${bmi}: weight loss advised (&gt;30).`);
      L.push("All: fluids 1.5–2 L/day, less 3–4 h before bed; treat constipation; pads only alongside treatment.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* enurescheck: Merck UI children (Apr 2026) red flags; NICE CG111 (2010) fluids table, alarm/desmopressin rules, urinalysis indications */
  enurescheck(el, U) {
    el.innerHTML = `<h4>Bedwetting — red flags and plan</h4><div class="row"><label>Age (years)<input type="number" data-k="age" placeholder="e.g. 8"></label><label>Wet nights per week<input type="number" data-k="wn" placeholder="e.g. 5"></label>${sel("sex", "Sex", [["m", "Boy"], ["f", "Girl"]])}</div><div class="checks" style="margin-top:8px">${chk("sec", "Was dry ≥6 months before (secondary)")}${chk("new", "Started in the last few days/weeks")}${chk("thirst", "Thirst, weight loss or passing lots of urine")}${chk("day", "Daytime wetting, urgency or frequency")}${chk("damp", "Constantly damp with normal voiding")}${chk("stool", "Hard or infrequent stools / soiling")}${chk("back", "Back dimple/hair tuft or leg weakness")}${chk("snore", "Loud snoring with pauses")}${chk("dys", "Pain passing urine or fever")}${chk("quick", "Needs dryness soon (camp, sleepover) or alarm not possible")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const age = n("age"), wn = n("wn"), girl = g("sex").value === "f";
      if (c("thirst")) L.push("<b>Possible type 1 diabetes — check glucose now; same-day referral if raised.</b>");
      if (c("back")) L.push("<b>Spinal signs: neurogenic bladder — spine/kidney imaging and paediatric referral.</b>");
      if (c("damp") && girl) L.push("<b>Constantly damp girl: think ectopic ureter — kidney ultrasound, paediatric urology.</b>");
      if (c("new") || c("day") || c("dys") || c("thirst")) L.push("Urinalysis indicated (recent onset, daytime symptoms, UTI or diabetes features); culture if UTI suspected.");
      else L.push("Routine urinalysis not needed.");
      if (c("stool")) L.push("Treat constipation first — it is a common hidden cause.");
      if (c("snore")) L.push("Snoring with pauses: assess for obstructive sleep apnoea (tonsils/adenoids).");
      if (c("sec")) L.push("Secondary bedwetting: look for triggers — UTI, diabetes, constipation, stress, abuse.");
      if (age) {
        const fl = age <= 8 ? "1000–1400 mL" : age <= 13 ? (girl ? "1200–2100 mL" : "1400–2300 mL") : (girl ? "1400–2500 mL" : "2100–3200 mL");
        if (age >= 4) L.push(`Daily drinks for age ${age}: about <b>${fl}</b> spread through the day; less in the 1–2 h before bed; no tea/cola/caffeine; toilet 4–7 times a day and just before sleep.`);
        if (age < 5) L.push("Under 5: reassure and support toilet training; treat only if it troubles the family or red flags.");
        else {
          L.push(`Enuresis alarm (first line, long-term): check at 4 weeks; continue until 14 dry nights in a row; review at 3 months.${c("day") ? " Daytime symptoms do not rule out an alarm (NICE), but treat bladder symptoms too." : ""}`);
          if (c("quick")) L.push(age > 7 ? "Desmopressin oral at bedtime is suitable (rapid/short-term); no drinks 1 h before until 8 h after; check at 4 weeks; continue 3 months; 1-week break every 3 months." : "Age 5–7: desmopressin can be considered if treatment is needed quickly or alarm unsuitable; same fluid rules.");
        }
      }
      if (wn > 0) L.push(`${wn} wet night(s)/week — response = 14 consecutive dry nights or ≥90% fewer wet nights.`);
      L.push("Never punish. Most children outgrow it (~14% a year).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* udtcheck: Merck Cryptorchidism (Oct 2026) — refer if not descended by 6 mo corrected, surgery 6-12 (18) mo; bilateral impalpable -> DSD/CAH; Merck torsion (Dec 2025) */
  udtcheck(el, U) {
    el.innerHTML = `<h4>Empty scrotum — what next?</h4><div class="row"><label>Age (months)<input type="number" data-k="m" placeholder="e.g. 7"></label><label>Weeks born early (0 if term)<input type="number" data-k="pre" placeholder="e.g. 0"></label>${sel("side", "Side", [["u", "One side"], ["b", "Both sides"]])}${sel("pal", "Testis felt?", [["p", "Felt in groin, cannot bring down"], ["r", "Comes fully down and stays"], ["n", "Not felt at all"]])}</div><div class="checks" style="margin-top:8px">${chk("hyp", "Hypospadias, small phallus or ambiguous genitalia")}${chk("pain", "Sudden groin/scrotal pain, swelling or vomiting")}${chk("her", "Groin swelling that comes and goes (hernia)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const m = n("m"), pre = n("pre"), side = g("side").value, pal = g("pal").value;
      if (c("pain")) L.push("<b>EMERGENCY: possible torsion (of an undescended or scrotal testis) — surgery within hours; salvage falls to near zero by 12 h.</b>");
      if ((side === "b" && pal === "n") || c("hyp")) L.push("<b>Bilateral impalpable and/or hypospadias/ambiguous genitalia: possible DSD or congenital adrenal hyperplasia — urgent paediatric endocrine review (electrolytes, glucose, karyotype); do not assign sex hastily.</b>");
      if (pal === "r") L.push("Retractile testis — no treatment; re-examine yearly (a few become ascending testes).");
      else {
        const corr = m - (pre > 0 ? pre / 4.35 : 0);
        if (!m && m !== 0) L.push("Enter age.");
        else if (corr < 6) L.push(`Corrected age ${corr.toFixed(1)} months: spontaneous descent still possible — re-examine; refer if not down by 6 months corrected.`);
        else if (corr <= 18) L.push(`Corrected age ${corr.toFixed(1)} months: <b>refer now for ${pal === "n" ? "laparoscopy (impalpable testis)" : "inguinal orchidopexy"}</b> — target surgery by 12 months (up to 18 months acceptable).`);
        else L.push(`Age ${(m / 12).toFixed(1)} years: <b>refer promptly</b> — surgery overdue; still worthwhile (position for self-examination, cancer and fertility). Teach self-examination at puberty.`);
        if (pal === "n" && side === "u") L.push("A larger-than-expected opposite testis suggests the impalpable one is absent/atrophic — laparoscopy confirms.");
      }
      if (c("her")) L.push("Associated inguinal hernia — repaired at the same operation; irreducible/tender = emergency.");
      L.push("Imaging (ultrasound) rarely helps — refer on examination findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* pvcheck: Merck PV (Sept 2025) Hb >16.5/16.0, Hct targets; Merck secondary erythrocytosis (SpO2 <92%); ELN 2018 high risk age >60 or thrombosis, cytoreduction triggers */
  pvcheck(el, U) {
    el.innerHTML = `<h4>High haemoglobin — secondary or PV?</h4><div class="row">${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}<label>Hb (g/dL)<input type="number" step="0.1" data-k="hb" placeholder="e.g. 18.2"></label><label>Hct (%)<input type="number" step="0.1" data-k="hct" placeholder="e.g. 54"></label><label>WBC (×10⁹/L)<input type="number" step="0.1" data-k="wbc" placeholder="e.g. 13"></label><label>Platelets (×10⁹/L)<input type="number" data-k="plt" placeholder="e.g. 620"></label><label>SpO2 (%)<input type="number" data-k="sp" placeholder="e.g. 97"></label><label>Age<input type="number" data-k="age" placeholder="e.g. 58"></label></div><div class="checks" style="margin-top:8px">${chk("smk", "Smoker")}${chk("alt", "Lives at high altitude (&gt;2500 m)")}${chk("drug", "Testosterone, EPO or SGLT2 inhibitor")}${chk("dehy", "Dehydrated / on diuretics")}${chk("spl", "Palpable spleen")}${chk("itch", "Itch after hot bath / red painful hands or feet")}${chk("thr", "Previous arterial or venous thrombosis")}${chk("jak", "JAK2 positive")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const f = g("sex").value === "f", hb = n("hb"), hct = n("hct"), wbc = n("wbc"), plt = n("plt"), sp = n("sp"), age = n("age");
      const lim = f ? 16.0 : 16.5;
      if (!hb && !plt) { out.innerHTML = "<ul style='margin:0;padding-left:18px'><li>Enter Hb (and WBC, platelets, SpO2).</li></ul>"; return; }
      if (hb) L.push(hb > lim ? `Hb ${hb} g/dL — <b>above ${lim}</b> (${f ? "women" : "men"}): erythrocytosis — confirm on repeat.` : `Hb ${hb} g/dL — not above ${lim}${plt > 450 ? "; but PV can be masked by iron deficiency — check MCV, red cell count, ferritin" : ""}.`);
      if (c("dehy")) L.push("Dehydration/diuretics: rehydrate and repeat (relative erythrocytosis).");
      const sec = [];
      if (sp && sp < 92) sec.push(`SpO2 ${sp}% (&lt;92%: hypoxaemia)`); if (c("smk")) sec.push("smoking"); if (c("alt")) sec.push("high altitude"); if (c("drug")) sec.push("drug");
      const mpn = [];
      if (wbc > 11) mpn.push("high WBC"); if (plt > 450) mpn.push("platelets &gt;450"); if (c("spl")) mpn.push("splenomegaly"); if (c("itch")) mpn.push("aquagenic itch/erythromelalgia"); if (c("jak")) mpn.push("JAK2 positive");
      if (sec.length) L.push(`Secondary causes present: ${sec.join(", ")} — treat cause; venesect only for hyperviscosity symptoms. Check EPO (high = secondary).`);
      if (mpn.length) L.push(`Features of a myeloproliferative neoplasm: <b>${mpn.join(", ")}</b> — JAK2, EPO, refer to haematology.`);
      if (!sec.length && !mpn.length && hb > lim) L.push("No cause yet: SpO2/sleep study, EPO, JAK2, kidney/liver ultrasound, urine for blood.");
      const pv = c("jak") || mpn.length >= 2;
      if (pv && hb > lim) {
        const tgt = c("preg") ? 35 : f ? 42 : 45;
        L.push(`If PV: venesect to Hct <b>&lt;${tgt}%</b>${c("preg") ? " (pregnancy)" : f ? " (Merck women; ELN &lt;45%)" : ""}${hct ? ` — now ${hct}%${hct >= tgt ? ", venesection needed" : ", at target"}` : ""}. Start 300–450 mL weekly/twice weekly; smaller volumes if older or cardiovascular disease.`);
        L.push(plt > 1000 ? "Platelets &gt;1000: check for acquired von Willebrand disease before aspirin." : "Low-dose aspirin 81–100 mg daily (ELN: all PV; Merck: if microvascular symptoms).");
        const high = age > 60 || c("thr");
        L.push(high ? "<b>High risk (age &gt;60 or prior thrombosis): cytoreduction — hydroxycarbamide or interferon (specialist).</b>" : (plt > 1500 || wbc > 15) ? "Platelets &gt;1500 or WBC &gt;15: cytoreduction indicated (ELN)." : "Low risk: venesection + aspirin; control BP, lipids, smoking.");
      } else if (plt > 450 && !(hb > lim)) L.push("Isolated high platelets: exclude reactive causes first (iron deficiency, infection, inflammation, bleeding, cancer, splenectomy); ET only after that.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
