/* N-269 calculators: metsyncalc, mamcalc, schoolhealthcalc, cpspcalc, dcicalc. Sources on each page (Harmonised MetS 2009, WHO wasting 2023, WHO HPS/STH/WIFS, IASP ICD-11/NICE CG173, UHMS/DAN). */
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
    metsyncalc(el, U) {
      build(el, U, "Metabolic syndrome (harmonised 2009)", [["waist", "Waist circumference (cm)", "e.g. 94"], ["tg", "Triglycerides (mmol/L)", "e.g. 2.0"], ["hdl", "HDL cholesterol (mmol/L)", "e.g. 0.9"], ["sbp", "Systolic BP (mmHg)", "e.g. 134"], ["dbp", "Diastolic BP (mmHg)", "e.g. 86"], ["glu", "Fasting glucose (mmol/L)", "e.g. 5.9"]], [["female", "Female"], ["asian", "South/East Asian (waist cut-off 90/80 cm)"], ["bptx", "On antihypertensive"], ["lipidtx", "On treatment for TG/HDL"], ["dmtx", "On treatment for diabetes"]], (v, g) => {
        const w = v("waist"), t = v("tg"), h = v("hdl"), s = v("sbp"), d = v("dbp"), gl = v("glu"), L = [];
        if (!n(w) || w < 40 || w > 250 || !n(t) || t < 0.1 || t > 50 || !n(h) || h < 0.1 || h > 5 || !n(s) || s < 60 || s > 260 || !n(d) || d < 30 || d > 160 || !n(gl) || gl < 2 || gl > 40) return null;
        const wcut = g("asian") ? (g("female") ? 80 : 90) : (g("female") ? 80 : 94);
        const c = [["Waist ≥ " + wcut + " cm", w >= wcut], ["TG ≥ 1.7", t >= 1.7 || g("lipidtx")], ["HDL < " + (g("female") ? "1.3" : "1.0"), h < (g("female") ? 1.3 : 1.0) || g("lipidtx")], ["BP ≥ 130/85", s >= 130 || d >= 85 || g("bptx")], ["Glucose ≥ 5.6", gl >= 5.6 || g("dmtx")]];
        const k = c.filter(x => x[1]).length;
        L.push("Criteria met: " + k + "/5 (" + (c.filter(x => x[1]).map(x => x[0]).join(", ") || "none") + ").");
        L.push(k >= 3 ? "METABOLIC SYNDROME present — high cardiometabolic risk." : "Metabolic syndrome criteria not met (" + k + "/5); treat individual risk factors.");
        if (gl >= 7.0 && !g("dmtx")) L.push("Fasting glucose ≥ 7.0: possible diabetes — confirm (repeat FPG or HbA1c ≥ 6.5%).");
        else if (gl >= 5.6 && !g("dmtx")) L.push("Impaired fasting glucose: HbA1c; intensive lifestyle; metformin if high risk.");
        if (s >= 140 || d >= 90) L.push("BP ≥ 140/90: confirm hypertension (home/ambulatory) and treat; target < 130/80.");
        if (t >= 5.6) L.push("TG ≥ 5.6: pancreatitis risk — urgent lifestyle/alcohol stop, fibrate/specialist.");
        if (k >= 3) L.push("Plan: 5–10% weight loss, ≥ 150 min/week activity, DASH/Mediterranean diet, no smoking, limit alcohol; 10-year CVD risk for statin decision; screen MASLD (ALT, FIB-4), OSA, urine ACR.");
        return L;
      });
    },
    mamcalc(el, U) {
      build(el, U, "Wasting classifier (6–59 months)", [["age", "Age (months)", "e.g. 18"], ["muac", "MUAC (mm)", "e.g. 118"], ["whz", "Weight-for-height z-score (enter 0 if unknown)", "e.g. -2.5"]], [["oedema", "Bilateral pitting oedema"], ["comp", "Medical complications / danger signs / poor appetite"], ["waz", "Weight-for-age z < −3"], ["relapse", "Relapse or not recovering with counselling"], ["social", "Food insecurity, caregiver illness, disability or humanitarian setting"]], (v, g) => {
        const a = v("age"), m = v("muac"), z = v("whz"), L = [];
        if (!n(a) || a < 0 || a > 60 || !n(m) || m < 60 || m > 250 || !n(z) || z < -10 || z > 10) return null;
        if (a < 6) { L.push("Under 6 months: MUAC/WHZ less reliable — assess mother–infant pair, breastfeeding support (MAMI care pathway); refer if poor feeding or weight loss."); return L; }
        const sam = g("oedema") || m < 115 || (z !== 0 && z < -3);
        const mod = !sam && (m < 125 || (z !== 0 && z < -2));
        if (sam) L.push("SEVERE wasting/oedema → SAM pathway" + (g("comp") ? " — inpatient stabilisation (complications)" : " — outpatient RUTF if appetite good and no complications") + ".");
        else if (mod) {
          L.push("MODERATE wasting (MUAC " + m + " mm" + (z !== 0 ? ", WHZ " + z : "") + "). Health assessment for infection (TB, HIV, malaria, diarrhoea, pneumonia), feeding and caregiver situation.");
          if (g("comp")) L.push("Complications/danger signs: refer for medical care.");
          const pri = (m >= 115 && m < 120) || g("waz") || a < 24 || g("relapse") || g("social");
          L.push(pri ? "HIGH PRIORITY for specially formulated food (e.g. RUSF) + counselling (WHO 2023 prioritisation)." : "Lower priority: nutrient-dense home foods + nutrition counselling; SFF if not recovering.");
          L.push("Review every 2 weeks: weight, MUAC, oedema; discharge when MUAC ≥ 125 mm / WHZ ≥ −2 on 2 visits; refer to SAM care if MUAC < 115 or oedema.");
        } else L.push("No wasting by these measures: routine growth monitoring, feeding counselling.");
        L.push("Routine: vitamin A and immunisations per schedule, deworming from 12–24 months, continue breastfeeding, WASH advice.");
        return L;
      });
    },
    schoolhealthcalc(el, U) {
      build(el, U, "School health checklist", [["age", "Age (years)", "e.g. 11"], ["va", "Worse-eye visual acuity denominator (6/x; enter x)", "e.g. 12"], ["bmiz", "BMI-for-age z-score (0 if unknown)", "e.g. 0"]], [["female", "Female"], ["hpv", "HPV vaccine completed"], ["hear", "Failed hearing screen / concerns"], ["caries", "Visible caries or dental pain"], ["asthma", "Asthma / epilepsy / T1 diabetes / anaphylaxis"], ["mood", "Low mood, withdrawal, bullying or self-harm concern"], ["sth", "School in area with worm prevalence ≥ 20%"]], (v, g) => {
        const a = v("age"), va = v("va"), bz = v("bmiz"), L = [];
        if (!n(a) || a < 4 || a > 20 || !n(va) || va < 3 || va > 60 || !n(bz) || bz < -6 || bz > 6) return null;
        if (va >= 12) L.push("Vision 6/" + va + ": refer for refraction (glasses improve learning).");
        else if (va === 9) L.push("Vision 6/9: borderline — recheck; refer if symptoms or 2-line difference between eyes.");
        if (g("hear")) L.push("Hearing concern: audiometry referral; check for wax/otitis media with effusion.");
        if (g("caries")) L.push("Dental: refer to dental unit; fluoride varnish, sealants, supervised brushing.");
        if (bz !== 0) { if (bz < -2) L.push("Thinness (BMI-z " + bz + "): nutrition assessment, deworming, screen TB/chronic illness."); else if (bz > 2) L.push("Obesity (BMI-z " + bz + "): family lifestyle support, BP, screen acanthosis/glucose if risk."); else if (bz > 1) L.push("Overweight (BMI-z " + bz + "): healthy diet and ≥ 60 min daily activity."); }
        if (g("sth")) L.push("Deworming: albendazole 400 mg once or twice yearly (programme).");
        if (g("female") && a >= 10) L.push("Weekly iron–folic acid (60 mg iron + 2.8 mg folic acid) for menstruating girls where anaemia is common; menstrual health support.");
        if (a >= 9 && a <= 14 && !g("hpv")) L.push("HPV vaccine due (9–14 years; 1–2 doses per national schedule).");
        if (g("asthma")) L.push("Chronic condition: individual healthcare plan; reliever/rescue medicines accessible; staff training.");
        if (g("mood")) L.push("Mental health/bullying concern: private talk, risk assessment, counsellor/health referral; anti-bullying action.");
        L.push("All: immunisation check, hand hygiene/WASH, road and water safety, healthy canteen, 60 min activity/day.");
        return L;
      });
    },
    cpspcalc(el, U) {
      build(el, U, "Chronic post-surgical pain", [["months", "Months since surgery", "e.g. 4"], ["nrs", "Pain score now (0–10)", "e.g. 6"], ["dn4", "DN4 score (0–10)", "e.g. 5"]], [["highrisk", "High-risk surgery (amputation, thoracotomy, mastectomy, hernia, knee replacement)"], ["prepain", "Pain before surgery"], ["psych", "Anxiety, depression or catastrophising"], ["acute", "Severe acute post-op pain"], ["red", "Fever, wound changes, swelling or weight loss"], ["opioid", "Taking regular opioids"], ["phantom", "Phantom limb pain"]], (v, g) => {
        const mo = v("months"), p = v("nrs"), d = v("dn4"), L = [];
        if (!n(mo) || mo < 0 || mo > 600 || !n(p) || p < 0 || p > 10 || !n(d) || d < 0 || d > 10) return null;
        const risks = ["highrisk", "prepain", "psych", "acute"].filter(k => g(k)).length;
        if (mo < 3) L.push("Under 3 months: not yet CPSP; " + (risks >= 2 ? "HIGH risk (" + risks + " factors) — early review, optimise analgesia, physio, address anxiety (transitional pain service)." : "monitor and optimise acute analgesia."));
        else if (p >= 1) L.push("Pain ≥ 3 months after surgery: chronic post-surgical pain (if other causes excluded).");
        if (g("red")) L.push("Red flags: exclude infection, recurrence (hernia/tumour), mesh or implant problems — imaging, bloods, surgical review.");
        if (d >= 4) L.push("Neuropathic (DN4 " + d + "/10): amitriptyline 10 mg nocte (titrate) or duloxetine or gabapentin/pregabalin; lidocaine 5% plaster or capsaicin 8% for focal pain.");
        else if (mo >= 3 && p >= 1) L.push("Not clearly neuropathic: physiotherapy, graded activity, simple analgesics.");
        if (g("phantom")) L.push("Phantom limb pain: mirror therapy / graded motor imagery, neuropathic agents, stump review.");
        if (g("psych")) L.push("Psychological therapy (CBT/ACT); screen mood and sleep.");
        if (g("opioid")) L.push("Regular opioids: limited benefit long term — agree taper, avoid escalation.");
        if (mo >= 6 && p >= 5) L.push("Persistent moderate–severe pain ≥ 6 months: refer pain clinic (blocks, radiofrequency, neuromodulation; neurectomy/mesh removal in selected hernia cases).");
        return L;
      });
    },
    dcicalc(el, U) {
      build(el, U, "Decompression illness triage", [["depth", "Maximum depth (m)", "e.g. 25"], ["hrs", "Hours since surfacing to symptom onset", "e.g. 2"]], [["joint", "Joint/limb pain"], ["skin", "Skin marbling or itching"], ["neuro", "Numbness, weakness, confusion, vertigo, visual change, urinary retention"], ["resp", "Cough, chest pain, breathlessness"], ["sudden", "Symptoms within 10 min of surfacing / loss of consciousness"], ["rapid", "Rapid ascent or missed stops"], ["flew", "Flew after diving"]], (v, g) => {
        const dp = v("depth"), h = v("hrs"), L = [];
        if (!n(dp) || dp < 0 || dp > 300 || !n(h) || h < 0 || h > 200) return null;
        const any = g("joint") || g("skin") || g("neuro") || g("resp") || g("sudden");
        if (!any) { L.push("No DCI symptoms ticked: observe; avoid flying ≥ 12 h after single no-stop dive, ≥ 18 h after repetitive dives."); return L; }
        L.push("Give 100% oxygen NOW (non-rebreather/demand valve), lie flat, oral or IV isotonic fluids; contact diving medicine (DAN) — do not wait for symptoms to settle.");
        if (g("sudden")) L.push("Sudden onset within minutes / LOC: ARTERIAL GAS EMBOLISM likely — ABC, emergency recompression; check for pneumothorax (drain before chamber).");
        if (g("neuro") || g("resp")) L.push("SERIOUS (type 2) DCS: emergency recompression (US Navy Table 6 or equivalent); low-altitude/pressurised transfer.");
        else if (g("joint") || g("skin")) L.push("Type 1 DCS (pain/skin): still needs recompression assessment; neurological examination to detect subtle signs.");
        if (h > 24 && !g("flew")) L.push("Onset > 24 h after surfacing is unusual for DCI — consider other causes, but discuss with diving medicine.");
        if (g("flew")) L.push("Symptoms after flying post-dive: DCS likely even if onset later.");
        if (g("rapid") || dp > 30) L.push("High-risk profile (" + (g("rapid") ? "rapid ascent/missed stops" : "depth " + dp + " m") + ").");
        L.push("After treatment: no flying for ≥ 24–48 h (per specialist), fitness-to-dive review; PFO assessment if neurological DCS.");
        return L;
      });
    }
  });
})();
