/* N-400 calculators: epncalc, cystcalc, npscalc, nsfcalc, chilcalc */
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
    epncalc(el, U) {
      build(el, U, "Emphysematous pyelonephritis", [["cls", "Huang–Tseng class (1, 2, 3 = 3A/3B, 4)", "e.g. 2"], ["plt", "Platelets (×10⁹/L)", "e.g. 150"], ["cr", "Creatinine (µmol/L)", "e.g. 130"]], [["shock", "Shock"], ["conf", "Altered consciousness"], ["obst", "Urinary obstruction"], ["solo", "Solitary kidney / bilateral"]], (v, g) => {
        const c = v("cls"), p = v("plt"), cr = v("cr"), L = [];
        if (!n(c) || ![1, 2, 3, 4].includes(c) || !n(p) || p < 1 || p > 1500 || !n(cr) || cr < 20 || cr > 2000) return null;
        const rf = (p < 120 ? 1 : 0) + (cr > 120 ? 1 : 0) + (g("shock") ? 1 : 0) + (g("conf") ? 1 : 0);
        L.push("Class " + c + "; risk factors (low platelets, AKI, shock, confusion): " + rf + "/4.");
        L.push("All: resuscitation, IV broad-spectrum antibiotics, insulin for glucose, cultures.");
        if (g("obst")) L.push("Obstruction: urgent ureteric stent or nephrostomy.");
        if (c <= 2) L.push(rf >= 2 ? "Class " + c + " with ≥2 risk factors: add percutaneous drainage." : "Class " + c + ": antibiotics ± percutaneous drainage.");
        else if (c === 3) L.push(rf >= 2 ? "Class 3 with ≥2 risk factors: drainage; nephrectomy if no rapid improvement." : "Class 3: percutaneous drainage + antibiotics.");
        if (c === 4 || g("solo")) L.push("Bilateral/solitary kidney: nephron-sparing — drainage, ICU care; avoid nephrectomy if possible.");
        return L;
      });
    },
    cystcalc(el, U) {
      build(el, U, "Cystinosis", [["wbc", "Leucocyte cystine (nmol half-cystine/mg protein; 0 if not done)", "e.g. 4"], ["k", "Potassium (mmol/L)", "e.g. 3.0"], ["po4", "Phosphate (mmol/L)", "e.g. 0.8"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 16"]], [["glyc", "Glycosuria with normal blood glucose"], ["onc", "On cysteamine"], ["crys", "Corneal crystals"]], (v, g) => {
        const w = v("wbc"), k = v("k"), p = v("po4"), h = v("hco3"), L = [];
        if (!n(w) || w < 0 || w > 50 || !n(k) || k < 1 || k > 8 || !n(p) || p < 0.1 || p > 4 || !n(h) || h < 2 || h > 40) return null;
        const fan = (k < 3.5 ? 1 : 0) + (p < 1.1 ? 1 : 0) + (h < 20 ? 1 : 0) + (g("glyc") ? 1 : 0);
        L.push("Fanconi markers: " + fan + "/4" + (fan >= 3 ? " — renal Fanconi syndrome likely." : "."));
        if (w === 0) L.push(fan >= 2 || g("crys") ? "Send leucocyte cystine and CTNS testing." : "Leucocyte cystine not done.");
        else if (g("onc")) L.push("On cysteamine: level " + w + (w < 1 ? " — at target." : " — above target: check adherence/dose."));
        else L.push(w > 2 ? "Leucocyte cystine " + w + ": consistent with cystinosis — start cysteamine." : w > 1 ? "Level " + w + ": borderline — repeat, genetics." : "Level " + w + ": not cystinosis (heterozygote range ≤ 1).");
        if (k < 3.5) L.push("Replace potassium.");
        if (p < 1.1) L.push("Phosphate supplements + calcitriol.");
        if (h < 20) L.push("Citrate/bicarbonate.");
        if (g("crys")) L.push("Cysteamine eye drops.");
        return L;
      });
    },
    npscalc(el, U) {
      build(el, U, "Nail–patella syndrome", [["upcr", "Urine protein:creatinine (mg/mmol)", "e.g. 20"], ["iop", "Intraocular pressure (mmHg)", "e.g. 18"]], [["nail", "Nail hypoplasia (thumbs), triangular lunulae"], ["pat", "Small/absent patella"], ["elb", "Elbow extension limited"], ["horn", "Iliac horns on X-ray"], ["fam", "Family history"], ["preg", "Pregnant / planning pregnancy"]], (v, g) => {
        const u = v("upcr"), i = v("iop"), L = [];
        if (!n(u) || u < 0 || u > 2000 || !n(i) || i < 0 || i > 80) return null;
        const f = ["nail", "pat", "elb"].filter(k => g(k)).length;
        if (g("horn")) L.push("Iliac horns: pathognomonic — nail–patella syndrome.");
        else if (f >= 2) L.push(f + "/3 classic features" + (g("fam") ? " + family history" : "") + ": NPS likely — pelvic X-ray, LMX1B testing.");
        else L.push(f ? "1 feature: consider NPS; pelvic X-ray." : "Select features.");
        if (u >= 30) L.push("Proteinuria " + u + " mg/mmol: ACE inhibitor/ARB, nephrology" + (g("preg") ? " (no ACEi/ARB in pregnancy)." : "."));
        else if (u > 15) L.push("Mild proteinuria: repeat, BP check.");
        if (i > 21) L.push("IOP " + i + ": glaucoma assessment.");
        if (g("horn") || f >= 2) L.push("Yearly urine and BP; eye pressure checks; avoid chronic NSAIDs.");
        if (g("preg")) L.push("Pregnancy: preeclampsia risk — monitor BP/urine.");
        return L;
      });
    },
    nsfcalc(el, U) {
      build(el, U, "Gadolinium safety", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 25"]], [["dial", "On dialysis"], ["aki", "Acute kidney injury"], ["g1", "Only group I (linear) agent available"], ["skin", "Skin thickening/contractures after past gadolinium"]], (v, g) => {
        const e = v("egfr"), L = [];
        if (!n(e) || e < 1 || e > 200) return null;
        if (g("skin")) L.push("Possible NSF: deep skin biopsy, dermatology/nephrology.");
        const risk = e < 30 || g("dial") || g("aki");
        if (!risk) L.push("eGFR " + e + (e < 60 ? " (stable 30–59): NSF exceedingly rare — no special precautions." : ": normal risk — proceed."));
        else {
          L.push("AT RISK (" + (g("dial") ? "dialysis" : g("aki") ? "AKI — eGFR unreliable" : "eGFR " + e) + "): use a group II agent at the lowest diagnostic dose; avoid repeat doses.");
          if (g("g1")) L.push("Group I agents contraindicated — defer or obtain group II agent.");
          if (g("dial")) L.push("Arrange dialysis soon after contrast where practical.");
        }
        return L;
      });
    },
    chilcalc(el, U) {
      build(el, U, "Chilaiditi", [["hr", "Heart rate (/min)", "e.g. 80"], ["temp", "Temperature (°C)", "e.g. 37"]], [["gas", "Gas under right diaphragm"], ["haus", "Haustra visible in the gas"], ["pain", "Abdominal pain/distension/vomiting"], ["perit", "Peritonism"], ["ct", "CT: colonic interposition, no free air"], ["volv", "CT: volvulus or ischaemia"]], (v, g) => {
        const h = v("hr"), t = v("temp"), L = [];
        if (!n(h) || h < 20 || h > 250 || !n(t) || t < 30 || t > 43) return null;
        if (!g("gas") && !g("ct")) { L.push("Select imaging findings."); return L; }
        const sick = g("perit") || h > 110 || t >= 38;
        if (g("volv")) L.push("Volvulus/ischaemia: surgery.");
        else if (sick && !g("ct")) L.push("Unwell" + (g("perit") ? " with peritonism" : "") + ": treat as possible perforation — CT, surgical review.");
        else if (g("ct") || g("haus")) L.push(g("pain") ? "Chilaiditi syndrome: bowel rest, IV fluids, decompression, enemas/laxatives; surgery if failure." : "Chilaiditi sign: no treatment; note for future liver biopsy/colonoscopy.");
        else L.push("Gas without haustra: decubitus film or CT to exclude pneumoperitoneum.");
        return L;
      });
    }
  });
})();
