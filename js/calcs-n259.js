/* N-259 calculators: cholestasiscalc, sgacalc, latepretermcalc, neocacalc, cchdcalc. Sources on each page (NASPGHAN/ESPGHAN 2017, RCOG/WHO, AAP late preterm, neonatal formularies, AAP 2020 CCHD algorithm). */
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
    cholestasiscalc(el, U) {
      build(el, U, "Infant cholestasis check", [["age", "Age (days)", "e.g. 24"], ["tsb", "Total bilirubin (µmol/L)", "e.g. 160"], ["cb", "Conjugated bilirubin (µmol/L)", "e.g. 40"]], [["bf", "Breastfed, well, normal stool and urine colour"], ["pale", "Pale / acholic stools or dark urine"], ["bleed", "Bleeding / bruising"], ["liver", "Hepatomegaly / splenomegaly"]], (v, g) => {
        const a = v("age"), t = v("tsb"), cb = v("cb"), L = [];
        if (!n(a) || a < 0 || a > 365 || !n(t) || t < 1 || t > 800 || !n(cb) || cb < 0 || cb > t) return null;
        const due = a > 14 && !(g("bf") && a <= 21);
        L.push(due ? "Prolonged jaundice (> " + (g("bf") ? 21 : 14) + " days): split bilirubin required." : "Not yet 'prolonged' by age criteria" + (g("pale") ? " — but pale stools need evaluation NOW." : "."));
        const pct = (cb / t * 100).toFixed(0);
        if (cb > 17) {
          L.push("CONJUGATED " + cb + " µmol/L (" + pct + "% of total) — PATHOLOGICAL cholestasis (> 17 µmol/L).");
          L.push("Same week: IM vitamin K, fasting US, LFT + GGT, INR, glucose, urine culture, TFT, A1AT, galactosaemia screen; urgent paediatric hepatology referral.");
          if (a > 30) L.push("Age " + a + " days: biliary atresia must be excluded urgently — Kasai best before ~45–60 days.");
        } else L.push("Conjugated " + cb + " µmol/L (" + pct + "%) — not cholestatic; consider breast-milk jaundice, haemolysis, hypothyroidism.");
        if (g("pale")) L.push("Pale stools = biliary atresia until proven otherwise.");
        if (g("bleed")) L.push("Bleeding: give vitamin K now, check INR (risk of intracranial haemorrhage).");
        return L;
      });
    },
    sgacalc(el, U) {
      build(el, U, "SGA newborn care", [["bw", "Birthweight (kg)", "e.g. 2.2"], ["cent", "Birthweight centile", "e.g. 4"], ["ga", "Gestation (weeks)", "e.g. 38"]], [["sym", "Symmetric (head also small)"], ["dys", "Dysmorphic features"], ["inf", "Hepatosplenomegaly / rash / microcephaly"], ["aredf", "Antenatal absent/reversed end-diastolic flow"]], (v, g) => {
        const bw = v("bw"), c = v("cent"), ga = v("ga"), L = [];
        if (!n(bw) || bw < 0.3 || bw > 6 || !n(c) || c < 0 || c > 100 || !n(ga) || ga < 22 || ga > 44) return null;
        if (c >= 10) { L.push("Centile " + c + ": not SGA (≥ 10th) — routine care."); return L; }
        L.push((c < 3 ? "SEVERE SGA (< 3rd centile)" : "SGA (< 10th centile)") + (ga < 37 ? " and preterm" : "") + ".");
        L.push("Pre-feed glucose monitoring ≥ 24 h; keep warm (skin-to-skin/kangaroo); early frequent feeds.");
        if (c < 3 || bw < 2) L.push("Check haematocrit (polycythaemia) and platelets; watch calcium.");
        if (g("sym") || g("inf")) L.push("Symmetric/infection signs: congenital CMV (urine PCR < 21 days), TORCH, syphilis serology.");
        if (g("dys")) L.push("Dysmorphism: genetic review (trisomy, Silver–Russell), microarray.");
        if (g("aredf")) L.push("ARED flow antenatally: cautious feed advancement (NEC risk).");
        L.push("Follow growth to 2 years; refer if no catch-up (GH may be considered from age 4).");
        return L;
      });
    },
    latepretermcalc(el, U) {
      build(el, U, "Late preterm readiness", [["ga", "Gestation (weeks)", "e.g. 35"], ["hrs", "Age (hours)", "e.g. 50"], ["bw", "Birthweight (g)", "e.g. 2400"], ["wt", "Current weight (g)", "e.g. 2230"]], [["temp", "Temperature stable in cot ≥ 12 h"], ["feed", "Effective feeding observed (2 successive feeds)"], ["bili", "Bilirubin checked, below gestation-specific threshold with plan"], ["fu", "Follow-up arranged within 48–72 h"]], (v, g) => {
        const ga = v("ga"), h = v("hrs"), bw = v("bw"), w = v("wt"), L = [];
        if (!n(ga) || ga < 30 || ga > 42 || !n(h) || h < 0 || h > 720 || !n(bw) || bw < 800 || bw > 6000 || !n(w) || w < 500 || w > 6500) return null;
        const loss = (bw - w) / bw * 100;
        const cat = ga < 34 ? "moderate/very preterm (< 34 wk) — neonatal unit care" : ga < 37 ? "LATE PRETERM (34–36+6)" : ga < 39 ? "early term (37–38+6)" : "term";
        L.push("Category: " + cat + ".");
        L.push("Weight change: " + (loss >= 0 ? "−" : "+") + Math.abs(loss).toFixed(1) + "%" + (loss > 10 ? " — EXCESSIVE: check sodium, bilirubin, feeding; top-ups." : loss > 7 ? " — borderline: intensify feeding support." : "."));
        const miss = [];
        if (h < 48) miss.push("age < 48 h");
        if (!g("temp")) miss.push("temperature stability");
        if (!g("feed")) miss.push("feeding assessment");
        if (!g("bili")) miss.push("bilirubin plan");
        if (!g("fu")) miss.push("follow-up 48–72 h");
        if (loss > 10) miss.push("weight loss > 10%");
        if (ga < 34) miss.push("gestation < 34 wk");
        L.push(miss.length ? "NOT ready for discharge: " + miss.join(", ") + "." : "Meets discharge criteria — review within 48–72 h; teach warning signs (jaundice, poor feeding, cold, breathing).");
        return L;
      });
    },
    neocacalc(el, U) {
      build(el, U, "Neonatal hypocalcaemia", [["ica", "Ionised calcium (mmol/L)", "e.g. 0.85"], ["mg", "Magnesium (mmol/L)", "e.g. 0.7"], ["wt", "Weight (kg)", "e.g. 3.0"], ["day", "Age (days)", "e.g. 5"]], [["symp", "Seizure / tetany / laryngospasm / arrhythmia"], ["card", "Conotruncal heart defect or 22q11 features"]], (v, g) => {
        const ca = v("ica"), mg = v("mg"), w = v("wt"), d = v("day"), L = [];
        if (!n(ca) || ca < 0.2 || ca > 2.5 || !n(mg) || mg < 0.1 || mg > 3 || !n(w) || w < 0.3 || w > 7 || !n(d) || d < 0 || d > 60) return null;
        if (ca >= 1.1) { L.push("Ionised Ca " + ca + " — normal (≥ 1.1)."); }
        else {
          L.push("Ionised Ca " + ca + " — HYPOCALCAEMIA (" + (d <= 3 ? "early: prematurity, IDM, asphyxia, SGA" : "late: vitamin D deficiency, hypoparathyroidism, hypomagnesaemia, phosphate load") + ").");
          if (g("symp")) L.push("SYMPTOMATIC: 10% calcium gluconate " + (w * 0.5).toFixed(1) + " mL (0.5 mL/kg) IV over ≥ 10 min with ECG (stop if bradycardia), then maintenance infusion; watch the IV site.");
          else L.push("Asymptomatic: maintenance calcium ~1–2 mmol/kg/day (oral/IV) + feeds; recheck 12–24 h.");
          if (d > 3) L.push("Send PTH, 25-OH vitamin D, phosphate, ALP; maternal calcium and vitamin D.");
        }
        if (mg < 0.6) L.push("LOW MAGNESIUM " + mg + ": 50% magnesium sulfate " + (w * 0.2).toFixed(2) + " mL (0.2 mL/kg = 100 mg/kg) IV/IM — correct first, calcium will not correct otherwise.");
        if (g("card")) L.push("Conotruncal defect + hypocalcaemia: test for 22q11 deletion; irradiated blood products until immune status known.");
        return L;
      });
    },
    cchdcalc(el, U) {
      build(el, U, "CCHD pulse oximetry screen (AAP 2020)", [["hand", "Right hand SpO₂ (%)", "e.g. 97"], ["foot", "Foot SpO₂ (%)", "e.g. 96"], ["hrs", "Age (hours)", "e.g. 26"], ["att", "Attempt number (1 or 2)", "e.g. 1"]], [["alt", "Born / living above ~2000 m"], ["signs", "Weak femorals, murmur, tachypnoea or poor feeding"]], (v, g) => {
        const h = v("hand"), f = v("foot"), hr = v("hrs"), at = v("att"), L = [];
        if (!n(h) || h < 50 || h > 100 || !n(f) || f < 50 || f > 100 || !n(hr) || hr < 0 || hr > 720 || !n(at) || (at !== 1 && at !== 2)) return null;
        const diff = Math.abs(h - f);
        if (hr < 24) L.push("Under 24 h: higher false-positive rate — screen at ≥ 24 h (or just before early discharge).");
        if (h < 90 || f < 90) L.push("FAIL: SpO₂ < 90% — urgent examination, echo; if duct-dependent lesion suspected, start prostaglandin and contact cardiac centre.");
        else if ((h >= 95 || f >= 95) && diff <= 3) L.push("PASS (≥ 95% in hand or foot, difference " + diff + "%). Does not exclude coarctation — teach warning signs.");
        else if (at === 1) L.push("REPEAT in 1 hour (" + (diff > 3 ? "difference " + diff + "% > 3" : "both 90–94%") + ").");
        else L.push("FAIL on repeat — echo and full evaluation (exclude pneumonia, sepsis, PPHN).");
        if (g("alt")) L.push("High altitude: physiological SpO₂ lower — more false positives; use local altitude-adjusted protocol and repeat when calm/warm.");
        if (g("signs")) L.push("Clinical signs present: evaluate regardless of oximetry result (4-limb BP, echo).");
        return L;
      });
    }
  });
})();
