/* Calculators for batch N-205 (23 Dec 2026): kneelig, crswnpcalc, crushcalc, gilbertcalc, modycalc.
   Sources as named on each page: Panther/AAOS/BOA ACL; EPOS 2020/EUFOREA; ERA/FPHC/MOD crush;
   StatPearls Gilbert; MODY reviews (Exeter calculator threshold). */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    kneelig(el, U) {
      build(el, U, "Acute knee ligament injury helper", [["age", "Age (years)", "e.g. 24"]],
        [["patella", "Isolated patellar tenderness"], ["fib", "Fibular head tenderness"], ["flex", "Cannot flex to 90°"], ["wb", "Could not bear weight 4 steps (now and at injury)"], ["pop", "Pop + swelling within hours (haemarthrosis)"], ["lach", "Positive Lachman / pivot shift"], ["giving", "Recurrent giving way"], ["valgus", "Medial pain, valgus laxity"], ["sag", "Posterior sag / dashboard injury"], ["disloc", "Gross instability / suspected dislocation"], ["pulse", "Weak/absent foot pulses or foot drop"], ["lock", "Locked knee (cannot fully extend)"], ["sport", "Pivoting sport, wants to return"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 2 || a > 110)) return null;
          if (g("pulse") || g("disloc")) L.push("<b>Possible knee dislocation / vascular or nerve injury: ABPI, CT angiography, urgent orthopaedic + vascular review.</b>");
          const ott = (!isNaN(a) && a >= 55) || g("patella") || g("fib") || g("flex") || g("wb");
          L.push(ott ? "Ottawa knee rule positive: X-ray (fracture, Segond, tibial spine avulsion)." : "Ottawa knee rule negative: X-ray not required (if criteria assessed).");
          if (g("lock")) L.push("<b>Locked knee: suspect displaced meniscal tear — MRI and early arthroscopy.</b>");
          if (g("lach") || (g("pop"))) L.push(g("lach") ? "ACL rupture likely: MRI; start structured rehabilitation." : "Haemarthrosis: ACL injury likely even if Lachman negative — re-examine 1–2 weeks or MRI.");
          if (g("lach") && (g("giving") || g("sport"))) L.push("<b>Instability / pivoting sport: refer for ACL reconstruction discussion.</b>");
          else if (g("lach")) L.push("Rehabilitation first (≥ 3 months); reconstruction if functional instability develops.");
          if (g("valgus")) L.push("MCL injury: hinged brace, early motion, weight-bear as tolerated.");
          if (g("sag")) L.push("PCL injury: rehabilitation (quadriceps focus); surgery if combined injuries.");
          if (!isNaN(a) && a < 16 && (g("lach") || g("pop"))) L.push("Skeletally immature: X-ray for tibial spine avulsion; paediatric orthopaedic referral.");
          return L;
        });
    },

    crswnpcalc(el, U) {
      build(el, U, "CRSwNP treatment step helper", [["oc", "Oral steroid courses in past year", "e.g. 2"], ["eos", "Blood eosinophils (×10⁹/L)", "e.g. 0.4"]],
        [["bil", "Bilateral polyps on endoscopy"], ["uni", "Unilateral polyp / bleeding / pain / proptosis"], ["child", "Child"], ["incs", "Using saline + intranasal steroid correctly ≥ 3 months"], ["surg", "Previous sinus surgery"], ["asthma", "Asthma"], ["nerd", "NSAID/aspirin sensitivity"], ["smell", "Loss of smell"], ["qol", "Poor quality of life (SNOT-22 ≥ 40)"]],
        (v, g) => {
          const oc = v("oc"), eo = v("eos"), L = [];
          if ((!isNaN(oc) && (oc < 0 || oc > 20)) || (!isNaN(eo) && (eo < 0 || eo > 20))) return null;
          if (g("uni")) { L.push("<b>Unilateral disease or red flags: urgent ENT for endoscopy, CT and biopsy (tumour).</b>"); return L; }
          if (g("child")) L.push("<b>Child with polyps: sweat test / CF genetics.</b>");
          if (!g("bil")) { L.push("Confirm bilateral polyps by endoscopy."); }
          if (!g("incs")) { L.push("Start/optimise saline irrigation + intranasal corticosteroid (teach technique); review at 3 months."); return L; }
          let crit = 0; if (!isNaN(eo) && eo >= 0.25) crit++; if (!isNaN(oc) && oc >= 2) crit++; if (g("qol")) crit++; if (g("smell")) crit++; if (g("asthma")) crit++;
          L.push(`Uncontrolled despite baseline therapy. Type 2/severity criteria met: ${crit}/5 (eosinophils ≥ 0.25, ≥ 2 steroid courses, QoL, anosmia, asthma).`);
          if (!g("surg")) L.push("Options: short oral prednisolone course (≤ 2/year) and endoscopic sinus surgery.");
          if (crit >= (g("surg") ? 3 : 4)) L.push("<b>Meets EPOS-style criteria for biologic (dupilumab/omalizumab/mepolizumab) where available.</b>");
          if (g("nerd")) L.push("N-ERD: avoid NSAIDs; consider aspirin treatment after desensitisation (specialist).");
          if (!isNaN(oc) && oc > 2) L.push("&gt; 2 oral steroid courses/year: escalate (surgery/biologic) to limit steroid harm.");
          return L;
        });
    },

    crushcalc(el, U) {
      build(el, U, "Crush injury / syndrome helper", [["hrs", "Hours compressed", "e.g. 4"], ["k", "Potassium (mmol/L)", "e.g. 6.4"], ["ck", "CK (U/L)", "e.g. 25000"], ["uo", "Urine output (mL/h)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"]],
        [["trapped", "Still trapped"], ["ecg", "Peaked T / wide QRS / arrhythmia"], ["dark", "Dark (cola) urine"], ["tense", "Tense limb, pain on stretch"], ["overload", "Crackles / fluid overload"]],
        (v, g) => {
          const h = v("hrs"), k = v("k"), ck = v("ck"), uo = v("uo"), w = v("wt"), L = [];
          if ((!isNaN(h) && (h < 0 || h > 500)) || (!isNaN(k) && (k < 1 || k > 12)) || (!isNaN(ck) && (ck < 0 || ck > 2000000)) || (!isNaN(uo) && (uo < 0 || uo > 2000)) || (!isNaN(w) && (w < 1 || w > 250))) return null;
          const child = !isNaN(w) && w < 40;
          if (g("trapped")) L.push(`<b>Before release: IV/IO access, isotonic saline ${child ? "10–15 mL/kg/h" : "~1 L/h"} if possible; ECG monitor; calcium ready. Don't delay extrication for fluids.</b>`);
          if (!isNaN(h)) L.push(h >= 1 ? "Compression ≥ 1 h: high risk of crush syndrome." : "Short compression: lower risk, still monitor.");
          if (g("ecg") || (!isNaN(k) && k >= 6.5)) L.push("<b>Hyperkalaemia emergency: IV calcium gluconate 10% 30 mL (child 0.5 mL/kg), insulin–glucose, salbutamol; urgent dialysis if refractory.</b>");
          else if (!isNaN(k) && k >= 5.5) L.push(k >= 6 ? "K⁺ 6.0–6.4: insulin–glucose, salbutamol, repeat 1–2 hourly; avoid potassium-containing fluids." : "K⁺ 5.5–5.9: ECG and repeat 1–2 hourly (it can climb fast after crush); avoid potassium-containing fluids.");
          if (!isNaN(ck)) L.push(ck > 15000 ? "CK &gt; 15,000: high AKI risk." : ck > 5000 ? "CK 5,000–15,000: moderate AKI risk." : "CK &lt; 5,000: lower risk.");
          if (g("overload") || (!isNaN(uo) && uo < 20 && !g("trapped"))) L.push("<b>Oliguria/overload: stop/restrict fluids, plan dialysis (transfer early).</b>");
          else if (!g("trapped")) L.push("After release: isotonic saline titrated to urine output ~200–300 mL/h (adult) until myoglobinuria clears.");
          if (g("dark")) L.push("Myoglobinuria: continue fluids if passing urine; monitor U&E, phosphate, calcium.");
          if (g("tense")) L.push("Possible compartment syndrome: measure pressures; fasciotomy only for established syndrome (infection risk).");
          L.push("Tetanus prophylaxis; analgesia (ketamine/morphine).");
          return L;
        });
    },

    gilbertcalc(el, U) {
      build(el, U, "Is this Gilbert syndrome?", [["tb", "Total bilirubin (µmol/L)", "e.g. 40"], ["cb", "Conjugated bilirubin (µmol/L)", "e.g. 5"], ["alt", "ALT (U/L)", "e.g. 25"], ["alp", "ALP (U/L)", "e.g. 80"], ["hb", "Haemoglobin (g/L)", "e.g. 140"], ["ret", "Reticulocytes (%)", "e.g. 1"]],
        [["fast", "Worse with fasting / illness"], ["drug", "On or starting irinotecan / atazanavir"], ["sympt", "Dark urine, pale stools, itch, weight loss"]],
        (v, g) => {
          const tb = v("tb"), cb = v("cb"), al = v("alt"), ap = v("alp"), hb = v("hb"), rt = v("ret"), L = [];
          if ((!isNaN(tb) && (tb < 0 || tb > 1000)) || (!isNaN(cb) && (cb < 0 || cb > 1000)) || (!isNaN(al) && (al < 0 || al > 10000)) || (!isNaN(ap) && (ap < 0 || ap > 5000)) || (!isNaN(hb) && (hb < 20 || hb > 250)) || (!isNaN(rt) && (rt < 0 || rt > 50))) return null;
          if (!isNaN(cb) && !isNaN(tb) && cb > tb) return null;
          if (isNaN(tb)) { L.push("Enter total bilirubin (and conjugated, ALT, ALP, Hb, reticulocytes)."); return L; }
          const frac = !isNaN(cb) && tb > 0 ? cb / tb : NaN;
          if (g("sympt")) L.push("<b>Dark urine/pale stools/itch/weight loss: not Gilbert — investigate cholestasis.</b>");
          if (!isNaN(frac) && frac > 0.2) L.push("<b>Conjugated fraction &gt; 20%: not Gilbert — liver/biliary work-up.</b>");
          const liver = (!isNaN(al) && al > 50) || (!isNaN(ap) && ap > 150);
          const haem = (!isNaN(hb) && hb < 120) || (!isNaN(rt) && rt > 2.5);
          if (liver) L.push("Abnormal liver enzymes: investigate liver disease.");
          if (haem) L.push("Low Hb or high reticulocytes: exclude haemolysis (film, LDH, haptoglobin, DAT, G6PD).");
          if (tb > 85) L.push("Bilirubin &gt; 85 µmol/L: higher than typical Gilbert — consider haemolysis or Crigler–Najjar.");
          if (!liver && !haem && !g("sympt") && (isNaN(frac) || frac <= 0.2) && tb <= 85 && tb > 17) {
            L.push(`<b>Pattern consistent with Gilbert syndrome${isNaN(frac) ? " (check conjugated fraction)" : ""}: reassure; repeat once to confirm; no treatment.</b>`);
            if (g("fast")) L.push("Fasting/illness exacerbation supports Gilbert.");
          } else if (tb <= 17) L.push("Bilirubin within normal range.");
          if (g("drug")) L.push("<b>Irinotecan: UGT1A1 genotyping/dose adjustment (neutropenia, diarrhoea). Atazanavir: expected benign jaundice.</b>");
          return L;
        });
    },

    modycalc(el, U) {
      build(el, U, "Monogenic diabetes (MODY) screen", [["age", "Age at diagnosis", "e.g. 18"], ["bmi", "BMI (kg/m²)", "e.g. 23"], ["hba1c", "HbA1c (%)", "e.g. 6.8"], ["cpep", "C-peptide (pmol/L), optional", "e.g. 500"]],
        [["fam", "Parent with diabetes (≥ 2 generations)"], ["abneg", "Islet autoantibodies negative"], ["noins", "Not on insulin, or low dose without ketosis"], ["stable", "Stable mild fasting hyperglycaemia for years"], ["gly", "Glycosuria / low CRP"], ["renal", "Renal cysts / genital tract anomaly"], ["neo", "Diabetes diagnosed before 6 months of age"], ["deaf", "Deafness / maternal inheritance"]],
        (v, g) => {
          const a = v("age"), b = v("bmi"), h = v("hba1c"), c = v("cpep"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 90)) || (!isNaN(b) && (b < 10 || b > 70)) || (!isNaN(h) && (h < 3 || h > 20)) || (!isNaN(c) && (c < 0 || c > 10000))) return null;
          if (g("neo") || (!isNaN(a) && a < 0.5)) { L.push("<b>Diabetes before 6 months: neonatal diabetes — urgent genetic testing for all (KCNJ11/ABCC8 may switch to sulfonylurea).</b>"); return L; }
          let s = 0;
          if (!isNaN(a) && a < 35) s++; if (g("fam")) s += 2; if (g("abneg")) s++; if (!isNaN(c) && c > 200) s++; if (g("noins")) s++; if (!isNaN(b) && b < 30) s++;
          if (!isNaN(c) && c < 200) L.push("Low C-peptide: insulin deficiency — favours type 1.");
          L.push(`Feature score ${s}/7 (age &lt; 35, family history ×2, antibody-negative, C-peptide &gt; 200, no insulin need, BMI &lt; 30).`);
          L.push(s >= 5 ? "<b>High suspicion: use Exeter MODY calculator; test if probability &gt; 25%; refer for genetic testing.</b>" : s >= 3 ? "Possible MODY: check antibodies and C-peptide, then calculator." : "MODY less likely.");
          if (g("stable") || (!isNaN(h) && h < 7.6 && g("stable"))) L.push("Stable mild hyperglycaemia (HbA1c &lt; 7.6–7.8%): suggests GCK-MODY — no treatment if confirmed.");
          if (g("gly")) L.push("Glycosuria/low CRP: suggests HNF1A — low-dose sulfonylurea if confirmed.");
          if (g("renal")) L.push("Renal cysts/genital anomaly: suggests HNF1B — renal follow-up.");
          if (g("deaf")) L.push("Deafness + maternal inheritance: consider mitochondrial diabetes (m.3243A&gt;G).");
          return L;
        });
    }
  });
})();
