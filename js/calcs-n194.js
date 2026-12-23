/* Calculators for batch N-194 (23 Dec 2026): hivpregcalc, slepregcalc, poicalc, gutbcalc, thalcalc.
   Sources as named on each page: WHO 2026 HIV update (infant prophylaxis); EULAR 2017 SLE/APS women's health;
   ESHRE/ASRM 2024 POI; urogenital TB reviews; TIF 2021 TDT guidelines (targets recalled, marked). */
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

    hivpregcalc(el, U) {
      build(el, U, "PMTCT — infant risk and prophylaxis", [["vl", "Latest maternal viral load (copies/mL)", "e.g. 40"], ["artwk", "Weeks on ART before delivery", "e.g. 20"]],
        [["late", "HIV diagnosed in labour/postpartum"], ["noart", "Not on ART"], ["bf", "Breastfeeding"], ["seroc", "Possible seroconversion in pregnancy/breastfeeding"], ["tb", "On rifampicin (TB)"]],
        (v, g) => {
          const vl = v("vl"), w = v("artwk"), L = [];
          if ((!isNaN(vl) && (vl < 0 || vl > 1e8)) || (!isNaN(w) && (w < 0 || w > 520))) return null;
          const high = g("late") || g("noart") || g("seroc") || (!isNaN(vl) && vl >= 1000) || (!isNaN(w) && w < 4);
          if (g("noart")) L.push("<b>Start TLD today.</b>");
          if (g("tb")) L.push("Rifampicin: dolutegravir 50 mg twice daily.");
          if (!isNaN(vl)) L.push(vl < 50 ? "VL &lt; 50: suppressed — vaginal birth appropriate." : vl < 1000 ? "VL 50–999: enhanced adherence, repeat VL." : "VL ≥ 1000: adherence support, resistance testing; consider caesarean if near term.");
          L.push(high ? "<b>High-risk infant: enhanced triple-drug postnatal prophylaxis</b>" + (g("bf") ? ", extended while breastfeeding until maternal suppression." : ".") : "Standard infant prophylaxis: nevirapine for 6 weeks.");
          L.push("Infant PCR at birth/6 weeks per national schedule; final test after breastfeeding ends.");
          return L;
        });
    },

    slepregcalc(el, U) {
      build(el, U, "SLE/APS pregnancy planner", [["quiet", "Months of disease quiescence", "e.g. 8"], ["ga", "Gestation (weeks; 0 if planning)", "e.g. 10"]],
        [["neph", "Lupus nephritis (current or past)"], ["apl", "Antiphospholipid antibodies"], ["aps", "Obstetric/thrombotic APS"], ["thromb", "Previous thrombosis"], ["ro", "Anti-Ro/La positive"], ["mmf", "On mycophenolate/methotrexate/cyclophosphamide"], ["hcq", "Taking hydroxychloroquine"]],
        (v, g) => {
          const q = v("quiet"), ga = v("ga"), L = [];
          if ((!isNaN(q) && (q < 0 || q > 600)) || (!isNaN(ga) && (ga < 0 || ga > 42))) return null;
          if (!isNaN(q)) L.push(q >= 6 ? "Quiescent ≥ 6 months: favourable timing." : "<b>Quiescent &lt; 6 months: defer pregnancy if possible (contraception).</b>");
          if (g("mmf")) L.push("<b>Teratogenic drug: switch to azathioprine/tacrolimus/ciclosporin (MMF ≥ 6 weeks before conception).</b>");
          L.push(g("hcq") ? "Continue hydroxychloroquine throughout." : "Start/continue hydroxychloroquine (reduces flares, CHB recurrence).");
          if (g("neph") || g("apl") || g("aps")) L.push("High pre-eclampsia risk: low-dose aspirin from 12 weeks.");
          if (g("aps")) L.push(g("thromb") ? "Thrombotic APS: therapeutic LMWH (stop warfarin before 6 weeks) + aspirin." : "Obstetric APS: aspirin + prophylactic LMWH; LMWH 6 weeks postpartum.");
          else if (g("apl")) L.push("aPL without APS: aspirin; consider postpartum LMWH.");
          if (g("ro")) L.push("Anti-Ro/La: fetal PR interval monitoring weeks 16–26; neonatal ECG.");
          return L;
        });
    },

    poicalc(el, U) {
      build(el, U, "Premature ovarian insufficiency check", [["age", "Age (years)", "e.g. 33"], ["amen", "Months of oligo/amenorrhoea", "e.g. 6"], ["fsh", "FSH (IU/L)", "e.g. 55"]],
        [["preg", "Pregnancy excluded"], ["chemo", "Previous chemo/radiotherapy/ovarian surgery"], ["vte", "History of VTE / oestrogen-sensitive cancer"], ["fert", "Desires fertility"]],
        (v, g) => {
          const a = v("age"), m = v("amen"), f = v("fsh"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 60)) || (!isNaN(m) && (m < 0 || m > 600)) || (!isNaN(f) && (f < 0 || f > 300))) return null;
          if (!g("preg")) L.push("Exclude pregnancy first.");
          if (!isNaN(a) && a >= 40) L.push("Age ≥ 40: early menopause (40–45) rather than POI.");
          const poi = (isNaN(a) || a < 40) && !isNaN(m) && m >= 4 && !isNaN(f) && f > 25;
          L.push(poi ? "<b>Meets POI criteria (amenorrhoea ≥ 4 months + FSH &gt; 25).</b>" : !isNaN(f) && f <= 25 ? "FSH not raised: consider hypothalamic, PCOS, prolactin, thyroid causes." : "Insufficient data; uncertain cases — repeat FSH/AMH.");
          if (poi) {
            L.push(g("chemo") ? "Iatrogenic cause likely." : "Work-up: karyotype, FMR1 premutation, adrenal (21-hydroxylase) and thyroid antibodies.");
            L.push(g("vte") ? "HRT contraindication flagged: specialist — transdermal or non-hormonal bone protection." : "Hormone therapy (estradiol + progestogen or COCP) until ~50; DXA; calcium/vitamin D.");
            if (g("fert")) L.push("Fertility: ~5% spontaneous conception; oocyte donation counselling.");
          }
          return L;
        });
    },

    gutbcalc(el, U) {
      build(el, U, "Genitourinary TB suspicion", [["wbc", "Urine WBC (per HPF)", "e.g. 20"]],
        [["sterile", "Urine bacterial culture negative"], ["haem", "Persistent haematuria"], ["lut", "Frequency/dysuria not resolving with antibiotics"], ["epid", "Chronic epididymitis / scrotal sinus"], ["inf", "Female infertility / amenorrhoea"], ["tbhx", "Past TB or contact / endemic area"], ["hydro", "Hydronephrosis / ureteric stricture"], ["xpert", "Urine/tissue Xpert or culture positive"]],
        (v, g) => {
          const w = v("wbc"), L = [];
          if (!isNaN(w) && (w < 0 || w > 1000)) return null;
          if (g("xpert")) { L.push("<b>Confirmed GU TB: 6-month ATT; image for strictures; HIV test.</b>"); if (g("hydro")) L.push("Obstruction: DJ stent/nephrostomy and urology review."); return L; }
          const pyuria = !isNaN(w) && w >= 10 && g("sterile");
          const n = [pyuria, g("haem"), g("lut"), g("epid"), g("inf"), g("tbhx"), g("hydro")].filter(Boolean).length;
          if (pyuria) L.push("Sterile pyuria present.");
          L.push(n >= 3 ? `<b>${n} features — high suspicion: 3 early-morning urines (AFB, culture, Xpert), CT urography.</b>` : n ? `${n} feature(s): consider GU TB; send early-morning urines.` : "No suggestive features ticked.");
          if (g("inf")) L.push("Women: endometrial biopsy (histology, Xpert, culture).");
          if (g("hydro")) L.push("Hydronephrosis: urgent urology (stent/nephrostomy).");
          return L;
        });
    },

    thalcalc(el, U) {
      build(el, U, "Thalassaemia helper", [["mcv", "MCV (fL)", "e.g. 64"], ["rbc", "RBC (×10¹²/L)", "e.g. 5.8"], ["a2", "HbA2 (%)", "e.g. 5.2"], ["ferr", "Ferritin (µg/L)", "e.g. 1500"], ["prehb", "Pre-transfusion Hb (g/dL)", "e.g. 9.0"], ["t2", "Cardiac T2* (ms)", "e.g. 15"]],
        [["tdt", "Transfusion-dependent"], ["chel", "On chelation"], ["card", "Cardiac disease"]],
        (v, g) => {
          const mcv = v("mcv"), rbc = v("rbc"), a2 = v("a2"), fe = v("ferr"), hb = v("prehb"), t2 = v("t2"), L = [];
          if ((!isNaN(mcv) && (mcv < 40 || mcv > 130)) || (!isNaN(rbc) && (rbc < 0.5 || rbc > 9)) || (!isNaN(a2) && (a2 < 0 || a2 > 40)) || (!isNaN(fe) && (fe < 0 || fe > 30000)) || (!isNaN(hb) && (hb < 2 || hb > 18)) || (!isNaN(t2) && (t2 < 1 || t2 > 100))) return null;
          if (!isNaN(mcv) && !isNaN(rbc)) { const mi = Math.round(mcv / rbc * 10) / 10; L.push(`Mentzer index ${mi}: ${mi < 13 ? "favours thalassaemia trait" : "favours iron deficiency"}.`); }
          if (!isNaN(a2)) L.push(a2 > 3.5 ? "HbA2 &gt; 3.5%: β-thalassaemia trait (if iron replete) — counsel, partner screening, no iron unless deficient." : "HbA2 normal: consider iron deficiency, α-thalassaemia, HbE (check HPLC).");
          if (g("tdt")) {
            const tgt = g("card") ? [11, 12] : [9.5, 10.5];
            if (!isNaN(hb)) L.push(hb < tgt[0] ? `Pre-transfusion Hb ${hb}: below target ${tgt[0]}–${tgt[1]} — increase volume/frequency.` : hb > tgt[1] ? `Pre-transfusion Hb ${hb}: above target — may reduce iron loading.` : `Pre-transfusion Hb ${hb}: within target.`);
            if (!isNaN(fe)) L.push(fe > 2500 ? `Ferritin ${fe}: high iron burden — ${g("chel") ? "intensify/combine chelation" : "start chelation"}.` : fe > 1000 ? `Ferritin ${fe}: ${g("chel") ? "optimise chelation" : "start chelation"}.` : fe < 500 && g("chel") ? `Ferritin ${fe}: reduce chelator dose (over-chelation risk).` : `Ferritin ${fe}: acceptable.`);
            if (!isNaN(t2)) L.push(t2 < 10 ? `<b>T2* ${t2} ms: severe cardiac iron — intensive combination chelation, cardiology.</b>` : t2 < 20 ? `T2* ${t2} ms: cardiac iron present — intensify chelation.` : `T2* ${t2} ms: no significant cardiac iron.`);
          }
          if (!L.length) L.push("Enter MCV and RBC (trait screen) or tick transfusion-dependent and enter monitoring values.");
          return L;
        });
    }
  });
})();
