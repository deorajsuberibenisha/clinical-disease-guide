/* Calculators for batch N-165 (22 Dec 2026): osmgap, phoscalc, uacalc, tropcalc, bccalc.
   Sources as named on each page: AACT/EXTRIP/Calgary toxic alcohols (osmolality formula recalled); WACHS/RCH/NHS phosphate;
   AAFP dipstick accuracy; troponin injury reviews (assay cut-offs user-entered); CDC/PMC blood culture contamination. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    osmgap(el, U) {
      el.innerHTML = `<h4>Osmolal gap and anion gap (SI units)</h4>
<div class="row">${num("na", "Sodium (mmol/L)", "e.g. 138")}${num("k", "Potassium (mmol/L), optional", "e.g. 4.0")}${num("cl", "Chloride (mmol/L)", "e.g. 100")}${num("hco3", "Bicarbonate (mmol/L)", "e.g. 12")}${num("glu", "Glucose (mmol/L)", "e.g. 6")}${num("urea", "Urea (mmol/L)", "e.g. 5")}${num("etoh", "Ethanol (mmol/L), 0 if none", "e.g. 0")}${num("osm", "Measured osmolality (mOsm/kg)", "e.g. 320")}${num("ph", "pH, optional", "e.g. 7.15")}</div>
<div class="checks">${chk("vis", "Visual symptoms")}${chk("aki", "AKI / oliguria")}${chk("coma", "Coma or seizures")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const na = v("na"), k = v("k"), cl = v("cl"), hc = v("hco3"), glu = v("glu"), ur = v("urea"), et = v("etoh"), osm = v("osm"), ph = v("ph"), L = [];
        if ((!isNaN(na) && (na < 100 || na > 190)) || (!isNaN(cl) && (cl < 60 || cl > 150)) || (!isNaN(hc) && (hc < 1 || hc > 50)) || (!isNaN(glu) && (glu < 0.5 || glu > 100)) || (!isNaN(ur) && (ur < 0 || ur > 100)) || (!isNaN(et) && (et < 0 || et > 150)) || (!isNaN(osm) && (osm < 200 || osm > 500)) || (!isNaN(ph) && (ph < 6.5 || ph > 7.8)) || (!isNaN(k) && (k < 1 || k > 10))) { out.innerHTML = ul(["Check values."]); return; }
        let ag = null;
        if (!isNaN(na) && !isNaN(cl) && !isNaN(hc)) { ag = na + (isNaN(k) ? 0 : k) - cl - hc; const hi = isNaN(k) ? 12 : 16; L.push(`Anion gap = <b>${ag.toFixed(0)}</b> mmol/L (${ag > hi ? "raised" : "normal"}; ref ~${isNaN(k) ? "8–12 without K" : "12–16 with K"}).`); }
        let og = null;
        if (!isNaN(na) && !isNaN(glu) && !isNaN(ur) && !isNaN(osm)) { const calc = 2 * na + glu + ur + (isNaN(et) ? 0 : et); og = osm - calc; L.push(`Calculated osmolality ${calc.toFixed(0)}; osmolal gap = <b>${og.toFixed(0)}</b> (${og > 10 ? "raised" : "normal"}; &gt; 10 abnormal).`); }
        if (ag === null && og === null) { out.innerHTML = ul(["Enter Na, Cl, HCO₃ (anion gap) and glucose, urea, measured osmolality (osmolal gap)."]); return; }
        const sev = (!isNaN(ph) && ph < 7.25) || g("vis") || g("aki") || g("coma") || (ag !== null && ag > 24);
        if ((og !== null && og > 10) || (ag !== null && ag > 16)) L.push("Pattern consistent with toxic alcohol if history fits (high osmolal gap early, high anion gap later). Start fomepizole or ethanol; bicarbonate if pH &lt; 7.3; folinic acid (methanol) / thiamine + pyridoxine (ethylene glycol).");
        if (sev) L.push("<b>Severe features — arrange haemodialysis</b> (continue antidote at increased dose).");
        if (og !== null && og <= 10 && ag !== null && ag > 16) L.push("Normal osmolal gap does not exclude late toxic alcohol poisoning.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    phoscalc(el, U) {
      el.innerHTML = `<h4>Phosphate — severity and replacement</h4>
<div class="row">${num("p", "Serum phosphate (mmol/L)", "e.g. 0.4")}${num("wt", "Weight (kg)", "e.g. 55")}${num("egfr", "eGFR (mL/min)", "e.g. 80")}${num("ca", "Corrected calcium (mmol/L), optional", "e.g. 2.2")}</div>
<div class="checks">${chk("sym", "Symptoms (weakness, resp failure, confusion)")}${chk("oral", "Unable to take oral")}${chk("refeed", "Refeeding / alcohol / malnutrition")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const p = v("p"), wt = v("wt"), e = v("egfr"), ca = v("ca"), L = [];
        if ((!isNaN(p) && (p < 0.05 || p > 6)) || (!isNaN(wt) && (wt < 2 || wt > 250)) || (!isNaN(e) && (e < 1 || e > 200)) || (!isNaN(ca) && (ca < 1 || ca > 4))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(p)) { out.innerHTML = ul(["Enter phosphate."]); return; }
        const renal = !isNaN(e) && e < 30;
        if (p > 1.5) {
          L.push(`<b>Hyperphosphataemia</b> (${p} mmol/L${p > 2.5 ? ", marked" : ""}): check renal function, CK, urate (lysis), calcium.`);
          L.push("Low-phosphate diet, binders with meals (calcium carbonate, sevelamer), treat cause; dialysis if severe with AKI or symptomatic hypocalcaemia.");
          if (!isNaN(ca) && ca < 1.9) L.push("Hypocalcaemia: give IV calcium only if symptomatic (precipitation risk).");
        } else if (p >= 0.8) L.push("Phosphate normal.");
        else {
          const sevr = p < 0.3 || g("sym");
          L.push(`<b>${p < 0.3 ? "Severe" : p < 0.6 ? "Moderate" : "Mild"} hypophosphataemia</b>.`);
          if (sevr || g("oral")) {
            let dose = isNaN(wt) ? null : Math.min(p < 0.3 ? 0.5 * wt : 0.3 * wt, 50);
            if (dose !== null && renal) dose = dose / 2;
            L.push(`IV phosphate ${dose !== null ? `~<b>${Math.round(dose)} mmol</b>` : "0.3–0.5 mmol/kg (max 50 mmol)"} over 6–12 h in monitored setting${renal ? " (halved: eGFR &lt; 30)" : ""}; recheck phosphate, Ca, K after infusion.`);
          } else L.push(`Oral phosphate${isNaN(wt) ? " ~1 mmol/kg/day" : ` ~${Math.round(wt)} mmol/day`} in divided doses (diarrhoea limits)${renal ? "; caution in CKD" : ""}.`);
          if (g("refeed")) L.push("Refeeding: slow feed, thiamine before feeding, daily phosphate/K/Mg for a week.");
          if (!isNaN(ca) && ca < 2.0) L.push("Low calcium: replace cautiously; IV phosphate can worsen hypocalcaemia.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    uacalc(el, U) {
      const lv = [["0", "Negative"], ["1", "Trace/1+"], ["2", "2+"], ["3", "3+ or more"]];
      el.innerHTML = `<h4>Urine dipstick interpreter</h4>
<div class="row">${sel("nit", "Nitrite", [["0", "Negative"], ["1", "Positive"]])}${sel("le", "Leukocyte esterase", lv)}${sel("bl", "Blood", lv)}${sel("pr", "Protein", lv)}${sel("glu", "Glucose", lv)}${sel("ket", "Ketones", lv)}</div>
<div class="checks">${chk("sym", "Urinary symptoms (dysuria, frequency)")}${chk("fever", "Fever / loin pain")}${chk("preg", "Pregnant")}${chk("child", "Child")}${chk("old", "Older adult, no urinary symptoms")}${chk("mens", "Menstruating")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const s = k => +U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ni = s("nit"), le = s("le"), bl = s("bl"), pr = s("pr"), gl = s("glu"), ke = s("ket");
        if (ni || le) {
          if (g("old") && !g("sym") && !g("fever")) L.push("Positive dipstick without urinary symptoms in older adult: <b>do not treat</b> asymptomatic bacteriuria; look for another cause.");
          else if (g("sym") || g("fever") || g("child") || g("preg")) L.push(`UTI ${ni ? "likely (nitrite specific)" : "possible (LE only)"}${g("fever") ? " — <b>pyelonephritis</b> if fever/loin pain" : ""}; ${g("child") || g("preg") || g("fever") ? "send culture" : "treat per cystitis guideline"}.`);
          else L.push("Positive nitrite/LE without symptoms: repeat clean sample; treat only in pregnancy.");
        } else if (g("sym")) L.push("Negative nitrite and LE lowers UTI probability, but in classic symptoms consider culture.");
        if (g("preg") && !ni && !le) L.push("Pregnancy: screen with urine culture regardless (asymptomatic bacteriuria).");
        if (bl) L.push(g("mens") ? "Blood may be menstrual — repeat after period." : "Blood: urine microscopy (RBCs?); none → myoglobin/haemoglobin (check CK); persistent microscopic haematuria → haematuria pathway.");
        if (pr) L.push(`Protein ${pr >= 2 ? "≥ 2+" : "trace/1+"}: quantify with ACR/PCR, check BP, eGFR${bl ? "; blood + protein — think glomerular disease (look for casts)" : ""}.`);
        if (gl) L.push("Glycosuria: check blood glucose/HbA1c" + (ke ? "; with ketones — <b>exclude DKA</b> (blood ketones, gas)" : "") + ".");
        else if (ke) L.push("Ketones alone: fasting/vomiting/low intake; in diabetes check blood glucose and ketones.");
        if (!L.length) L.push("All negative: UTI unlikely in low-risk patient.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tropcalc(el, U) {
      el.innerHTML = `<h4>Serial troponin interpretation</h4>
<div class="row">${num("t0", "Troponin 1st (ng/L)", "e.g. 20")}${num("t1", "Troponin 2nd (ng/L)", "e.g. 45")}${num("url", "Assay 99th percentile (ng/L)", "e.g. 14")}${num("hrs", "Hours between samples", "e.g. 3")}</div>
<div class="checks">${chk("isch", "Ischaemic chest pain / ECG ischaemia")}${chk("ste", "ST elevation")}${chk("sepsis", "Sepsis / hypotension / hypoxia / anaemia")}${chk("pe", "Possible PE")}${chk("ckd", "CKD / dialysis")}${chk("hf", "Known heart failure")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = v("t0"), b = v("t1"), u = v("url"), h = v("hrs"), L = [];
        if ([a, b].some(x => !isNaN(x) && (x < 0 || x > 100000)) || (!isNaN(u) && (u <= 0 || u > 1000)) || (!isNaN(h) && (h <= 0 || h > 48))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("ste")) L.push("<b>ST elevation: STEMI pathway now</b> — do not wait for troponin.");
        if (isNaN(a) || isNaN(u)) { L.push("Enter first troponin and assay 99th percentile (local lab)."); out.innerHTML = ul(L); return; }
        const above = Math.max(a, isNaN(b) ? 0 : b) > u;
        if (isNaN(b)) { L.push(above ? "Above 99th percentile — injury; repeat at 1–3 h per local protocol to see rise/fall." : "Below 99th percentile — repeat per protocol (early presenters &lt; 3 h after onset)."); out.innerHTML = ul(L); return; }
        const d = b - a, rel = a > 0 ? Math.abs(d) / a * 100 : 100, dyn = Math.abs(d) >= Math.max(3, 0.2 * Math.max(a, u));
        L.push(`Change ${d >= 0 ? "+" : ""}${d.toFixed(0)} ng/L (${rel.toFixed(0)}%)${isNaN(h) ? "" : ` over ${h} h`}.`);
        if (!above) L.push("Both below 99th percentile: MI unlikely (if &gt; 3 h from symptom onset); consider other causes of chest pain.");
        else if (dyn) {
          L.push("<b>Acute myocardial injury</b> (above 99th percentile with significant change).");
          if (g("isch")) L.push(g("sepsis") || g("pe") ? "With ischaemia and a stressor: type 1 vs type 2 MI — senior/cardiology decision; treat stressor." : "With ischaemic features: <b>MI — ACS pathway</b>.");
          else L.push("No ischaemic features: non-ischaemic acute injury — consider myocarditis, PE, sepsis, takotsubo, arrhythmia.");
        } else L.push("<b>Chronic (stable) injury</b>: elevated without significant change" + (g("ckd") ? " — common in CKD" : "") + (g("hf") ? "; heart failure" : "") + "; compare with previous values.");
        if (g("ckd")) L.push("CKD: rely on delta; a 0/3-h protocol may perform better.");
        L.push("Assay-specific algorithms (e.g. 0/1-h) use their own cut-offs — follow your laboratory.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bccalc(el, U) {
      el.innerHTML = `<h4>Positive blood culture — significance</h4>
<div class="row">${sel("org", "Organism", [["cons", "Coagulase-negative staph"], ["dip", "Corynebacterium / Bacillus / Cutibacterium / Micrococcus"], ["vir", "Viridans streptococci"], ["sa", "Staphylococcus aureus"], ["gn", "Gram-negative rod (E. coli, Klebsiella, Salmonella, Pseudomonas)"], ["sp", "S. pneumoniae / β-haemolytic strep"], ["cand", "Candida"]])}${num("pos", "Sets positive", "e.g. 1")}${num("tot", "Sets taken", "e.g. 2")}${num("ttp", "Time to positivity (h)", "e.g. 30")}</div>
<div class="checks">${chk("dev", "Central line, prosthetic valve or device")}${chk("sick", "Septic / unstable")}${chk("neo", "Preterm neonate")}${chk("endo", "Endocarditis risk / new murmur")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const o = U.$("[data-k=org]", el).value, pos = parseFloat(U.$("[data-k=pos]", el).value), tot = parseFloat(U.$("[data-k=tot]", el).value), ttp = parseFloat(U.$("[data-k=ttp]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(pos) && (pos < 1 || pos > 10)) || (!isNaN(tot) && (tot < 1 || tot > 10)) || (!isNaN(pos) && !isNaN(tot) && pos > tot) || (!isNaN(ttp) && (ttp <= 0 || ttp > 240))) { out.innerHTML = ul(["Check values."]); return; }
        if (["sa", "gn", "sp", "cand"].includes(o)) {
          L.push("<b>True pathogen — treat</b> regardless of number of sets.");
          if (o === "sa") L.push("S. aureus: IV cloxacillin (MSSA) or vancomycin (MRSA); repeat cultures 48–72 h; echocardiography; source search; ≥ 14 days.");
          if (o === "cand") L.push("Candidaemia: remove lines, eye examination, antifungal; repeat cultures.");
          if (o === "gn") L.push("Gram-negative: source (urine, abdomen, biliary); target by susceptibility; consider typhoid.");
        } else {
          let score = 0;
          if (!isNaN(pos) && pos >= 2) score += 2;
          if (!isNaN(tot) && tot === 1) L.push("Only one set taken — significance hard to judge; repeat 2 sets before changing antibiotics if possible.");
          if (!isNaN(ttp) && ttp < 16) score += 1;
          if (g("dev") || g("neo")) score += 1;
          if (g("sick")) score += 1;
          if (o === "vir" && g("endo")) score += 2;
          if (score >= 2) L.push(`<b>Likely true infection</b>${g("dev") ? " (device/line-related)" : ""} — treat; remove/assess line.`);
          else L.push("<b>Probable contaminant</b>" + (!isNaN(ttp) && ttp > 20 ? " (slow time to positivity)" : "") + ": review patient; no treatment if well; repeat cultures if uncertain.");
        }
        if (!isNaN(pos) && !isNaN(tot)) L.push(`${pos} of ${tot} set(s) positive.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
