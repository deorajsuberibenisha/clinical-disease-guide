/* N-414 calculators: saphocalc, madcalc, ldscalc, blcalc, berylcalc */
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
    saphocalc(el, U) {
      build(el, U, "SAPHO syndrome", [["crp", "CRP (mg/L)", "e.g. 12"], ["mo", "Months of symptoms", "e.g. 8"]], [["acw", "Anterior chest wall osteitis/hyperostosis"], ["spine", "Spine/sacroiliac involvement"], ["ppp", "Palmoplantar pustulosis"], ["acne", "Severe acne/hidradenitis"], ["fever", "Fever/positive culture"], ["nsaid", "Failed NSAIDs ≥ 3 months"], ["skinbad", "Severe skin disease"]], (v, g) => {
        const c = v("crp"), m = v("mo"), L = [];
        if (!n(c) || c < 0 || c > 500 || !n(m) || m < 0 || m > 600) return null;
        if (g("fever")) { L.push("Fever/positive culture: exclude septic arthritis/osteomyelitis first."); return L; }
        const bone = g("acw") || g("spine"), skin = g("ppp") || g("acne");
        if (bone && skin) L.push("Osteitis with neutrophilic skin disease: SAPHO syndrome.");
        else if (g("acw")) L.push("Anterior chest wall osteitis alone: SAPHO possible — examine skin; biopsy if atypical.");
        else { L.push(skin ? "Skin features only: look for bone involvement (bone scan/MRI)." : "Select findings."); return L; }
        if (!g("nsaid")) L.push("Start NSAID; reassess at 3 months.");
        else if (g("skinbad")) L.push("Refractory with severe skin: TNF inhibitor (watch paradoxical psoriasis) or IL-17/IL-23 agent.");
        else L.push("Refractory osteitis: IV bisphosphonate; or methotrexate/sulfasalazine; TNF inhibitor next.");
        if (c > 20) L.push("CRP " + c + ": active inflammation — monitor.");
        L.push("Screen for TB/hepatitis before biologics.");
        return L;
      });
    },
    madcalc(el, U) {
      build(el, U, "Madelung deformity", [["age", "Age (years)", "e.g. 12"], ["hsds", "Height SDS (e.g. -2.5)", "e.g. -2"]], [["female", "Female"], ["bilat", "Bilateral"], ["pain", "Pain limiting activity"], ["prog", "Documented progression"], ["open", "Distal radial physis open"], ["trauma", "Previous wrist fracture/infection"]], (v, g) => {
        const a = v("age"), h = v("hsds"), L = [];
        if (!n(a) || a < 1 || a > 90 || !n(h) || h < -8 || h > 5) return null;
        if (g("trauma") && !g("bilat")) L.push("Unilateral after injury: post-traumatic physeal arrest (Madelung-like).");
        else L.push("Madelung deformity" + (g("bilat") ? " (bilateral)" : "") + ".");
        if (h <= -2) L.push("Height SDS " + h + ": evaluate SHOX deficiency (Leri–Weill)" + (g("female") ? " and karyotype for Turner syndrome" : "") + "; consider growth hormone.");
        if (!g("pain") && !g("prog")) L.push("Painless and static: observe; splint for flares.");
        else if (g("open")) L.push("Growth remaining with pain/progression: Vickers ligament release + radial physiolysis ± ulnar epiphysiodesis.");
        else L.push("Skeletally mature and symptomatic: dome osteotomy ± ulnar shortening/resection.");
        return L;
      });
    },
    ldscalc(el, U) {
      build(el, U, "Loeys–Dietz aortic root", [["root", "Aortic root diameter (cm)", "e.g. 3.8"], ["grow", "Growth rate (cm/year)", "e.g. 0.2"], ["age", "Age (years)", "e.g. 25"]], [["t12", "TGFBR2 or TGFBR1 with high-risk features"], ["smad", "SMAD3/TGFB2/TGFB3 variant"], ["fam", "Family history of dissection"], ["craniofacial", "Severe craniofacial features/marked tortuosity"], ["small", "Small woman (TGFBR2)"], ["preg", "Planning pregnancy"]], (v, g) => {
        const r = v("root"), gr = v("grow"), a = v("age"), L = [];
        if (!n(r) || r < 1 || r > 10 || !n(gr) || gr < 0 || gr > 3 || !n(a) || a < 0 || a > 100) return null;
        const high = g("t12") || g("fam") || g("craniofacial") || g("small") || gr > 0.3;
        const thr = g("smad") && !high ? 4.5 : high ? 4.0 : 4.5;
        L.push("Root " + r + " cm; surgical threshold ≈ " + thr.toFixed(1) + " cm" + (high ? " (high-risk features)" : "") + ".");
        if (gr > 0.3) L.push("Growth " + gr + " cm/yr > 0.3: favours earlier surgery.");
        if (r >= thr) L.push("At/above threshold: refer for valve-sparing aortic root replacement.");
        else if (r >= thr - 0.3) L.push("Approaching threshold: 6-monthly imaging, surgical consultation.");
        else L.push("Below threshold: losartan/beta-blocker; echo yearly, head-to-pelvis imaging every 1–2 years.");
        if (g("preg")) L.push("Pregnancy planning: pre-pregnancy aortic assessment; consider surgery first if root ≥ 4.0 cm.");
        if (a < 18) L.push("Child: use z-scores; earlier surgery if rapid growth/severe features.");
        return L;
      });
    },
    blcalc(el, U) {
      build(el, U, "Broncholithiasis", [["hb", "Haemoptysis volume in 24 h (mL)", "e.g. 20"]], [["ct", "CT: calcified endobronchial/peribronchial node"], ["loose", "Stone loose/mobile at bronchoscopy"], ["pneu", "Recurrent post-obstructive pneumonia"], ["fist", "Bronchoesophageal fistula suspected"], ["mass", "Soft-tissue mass with calcification"], ["tb", "Sputum TB positive"]], (v, g) => {
        const h = v("hb"), L = [];
        if (!n(h) || h < 0 || h > 5000) return null;
        if (h >= 200) L.push("Massive haemoptysis (" + h + " mL): protect airway, bronchial artery embolisation, thoracic surgery.");
        if (g("tb")) L.push("Active TB: start TB treatment; isolate.");
        if (g("mass")) { L.push("Soft-tissue mass: exclude carcinoid/carcinoma — biopsy."); return L; }
        if (!g("ct")) { L.push(h > 0 ? "CT chest to look for calcified endobronchial node." : "Select findings."); return L; }
        L.push("Broncholithiasis.");
        if (g("fist")) L.push("Fistula: surgical repair.");
        else if (g("loose")) L.push("Loose stone: bronchoscopic removal (rigid bronchoscopy preferred).");
        else if (g("pneu") || h > 0) L.push("Embedded stone with complications: surgery (segmentectomy/lobectomy); avoid forceful extraction.");
        else L.push("Asymptomatic embedded stone: observe.");
        if (h > 0 && h < 200) L.push("Haemoptysis: tranexamic acid; plan definitive treatment.");
        return L;
      });
    },
    berylcalc(el, U) {
      build(el, U, "Chronic beryllium disease", [["fvc", "FVC (% predicted)", "e.g. 78"], ["dlco", "DLCO (% predicted)", "e.g. 65"], ["spo2", "Resting SpO₂ (%)", "e.g. 95"]], [["exp", "Beryllium exposure"], ["belpt", "BeLPT positive (blood or BAL)"], ["gran", "Non-caseating granulomas on biopsy"], ["symp", "Symptoms/declining PFTs"], ["afb", "AFB/caseation present"]], (v, g) => {
        const f = v("fvc"), d = v("dlco"), s = v("spo2"), L = [];
        if (!n(f) || f < 10 || f > 150 || !n(d) || d < 5 || d > 150 || !n(s) || s < 50 || s > 100) return null;
        if (g("afb")) { L.push("AFB/caseation: treat as TB."); return L; }
        if (g("belpt") && g("gran")) L.push("Chronic beryllium disease (sensitisation + granulomas).");
        else if (g("belpt")) L.push("Beryllium sensitisation: CT and PFTs; bronchoscopy if abnormal.");
        else if (g("gran")) L.push(g("exp") ? "Granulomas with exposure: BeLPT to separate CBD from sarcoidosis." : "Granulomas without exposure: likely sarcoidosis.");
        else { L.push("Select findings."); return L; }
        if (g("exp")) L.push("Remove from further exposure; report occupational disease.");
        const imp = f < 80 || d < 70 || s < 92 || g("symp");
        if (g("belpt") && g("gran")) L.push(imp ? "Impairment (FVC " + f + "%, DLCO " + d + "%): prednisolone 20–40 mg/day, taper; methotrexate as steroid-sparing." : "Mild: monitor PFTs 6–12-monthly.");
        if (s < 88) L.push("SpO₂ " + s + "%: oxygen; echo for pulmonary hypertension.");
        return L;
      });
    }
  });
})();
