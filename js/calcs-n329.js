/* N-329 calculators: utuccalc, rpncalc, penfraccalc, epscalc, ioicalc. Sources on each page (EAU UTUC, RPN reviews, StatPearls penile fracture, EPS reviews, orbital pseudotumour reviews). */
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
    utuccalc(el, U) {
      build(el, U, "UTUC risk tool", [["age", "Age (years)", "e.g. 70"], ["size", "Tumour size (cm)", "e.g. 1.5"]], [["hg", "High-grade on biopsy or cytology"], ["hydro", "Hydronephrosis"], ["invas", "Invasive features on CT"], ["solitary", "Solitary kidney / significant CKD"], ["lynch", "Age < 60 or personal/family Lynch-type cancers"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(s) || s < 0 || s > 30) return null;
        const high = g("hg") || g("invas") || s >= 2 || g("hydro");
        L.push(high ? "High-risk UTUC features (EAU-style): radical nephroureterectomy with bladder cuff + single postoperative intravesical instillation." : "Low-risk features: kidney-sparing endoscopic management (ureteroscopic ablation) with close surveillance.");
        if (high && g("solitary")) L.push("Solitary kidney/CKD: discuss kidney-sparing options in specialist MDT despite risk.");
        if (high) L.push("If pT2–T4 or N+ after surgery: adjuvant platinum-based chemotherapy.");
        if (g("lynch")) L.push("Screen for Lynch syndrome (MMR testing, genetics referral).");
        L.push("Cystoscopic surveillance for bladder recurrence.");
        return L;
      });
    },
    rpncalc(el, U) {
      build(el, U, "Papillary necrosis tool", [["temp", "Temperature (°C)", "e.g. 37.0"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 60"]], [["dm", "Diabetes"], ["sickle", "Sickle cell disease/trait"], ["nsaid", "Regular analgesic/NSAID use"], ["obstr", "Obstruction on imaging"], ["pyelo", "Pyelonephritis / positive culture"], ["tissue", "Tissue passed in urine"]], (v, g) => {
        const t = v("temp"), e = v("egfr"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(e) || e < 0 || e > 200) return null;
        const risks = ["dm", "sickle", "nsaid", "obstr", "pyelo"].filter(g).length;
        L.push(risks + " POSTCARDS-type factor(s) present" + (risks >= 2 ? " — papillary necrosis plausible (often multifactorial)." : "."));
        if (g("tissue")) L.push("Send passed tissue for histology (sloughed papilla vs tumour).");
        if (g("obstr") && (t >= 38 || g("pyelo"))) L.push("Infected obstructed kidney: emergency decompression (stent/nephrostomy) + IV antibiotics.");
        else if (g("pyelo") || t >= 38) L.push("Treat pyelonephritis with IV antibiotics per culture.");
        else if (g("obstr")) L.push("Obstruction: urology for stent.");
        if (g("nsaid")) L.push("Stop NSAIDs/analgesic combinations; use paracetamol.");
        if (g("sickle")) L.push("Sickle: hydration, haematology input.");
        if (e < 30) L.push("eGFR < 30: nephrology review; avoid nephrotoxins and adjust gentamicin.");
        return L;
      });
    },
    penfraccalc(el, U) {
      build(el, U, "Penile fracture tool", [["hrs", "Hours since injury", "e.g. 4"]], [["pop", "Pop/crack sound"], ["detum", "Immediate loss of erection"], ["swell", "Swelling/bruising/deviation"], ["blood", "Blood at meatus or haematuria"], ["void", "Difficulty voiding"], ["bilat", "Bilateral swelling (both corpora)"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 2000) return null;
        const classic = [g("pop"), g("detum"), g("swell")].filter(Boolean).length;
        if (classic >= 2) L.push("Clinical penile fracture likely: urgent urology for surgical exploration and repair" + (h <= 24 ? " (aim within 24 h)." : " — still repair even if delayed."));
        else if (g("swell")) L.push("Swelling without classic history: consider dorsal vein rupture; ultrasound/MRI if equivocal.");
        else L.push("Classic features absent: examine; imaging if uncertain.");
        if (g("blood") || g("void") || g("bilat")) L.push("Urethral injury suspected: retrograde urethrogram (or intra-op cystoscopy); avoid blind urethral catheter — suprapubic if needed.");
        L.push("Analgesia; abstain from intercourse ~6 weeks after repair.");
        return L;
      });
    },
    epscalc(el, U) {
      build(el, U, "EPS suspicion tool", [["yrs", "Years on peritoneal dialysis", "e.g. 6"], ["perit", "Peritonitis episodes (total)", "e.g. 2"]], [["obst", "Recurrent bowel obstruction symptoms"], ["wt", "Weight loss / malnutrition"], ["uf", "Ultrafiltration failure"], ["stopped", "PD stopped or transplanted recently"], ["ct", "CT: peritoneal thickening/calcification/cocoon"]], (v, g) => {
        const y = v("yrs"), p = v("perit"), L = [];
        if (!n(y) || y < 0 || y > 40 || !n(p) || p < 0 || p > 50) return null;
        const risk = y >= 8 ? "high" : y >= 5 ? "raised" : "low";
        L.push("Time-on-PD risk: " + risk + " (" + y + " years)" + (p >= 3 ? "; frequent peritonitis adds risk." : "."));
        if (g("ct") && g("obst")) { L.push("Clinical + CT features: EPS likely — stop PD (transfer to HD), nutrition support, consider steroids/tamoxifen; specialist centre for enterolysis if advanced."); return L; }
        if (g("obst") || g("wt") || g("uf")) L.push("Symptoms" + (g("stopped") ? " after stopping PD/transplant" : "") + ": CT abdomen to look for EPS.");
        else L.push("No symptoms: continue routine monitoring (peritoneal function, nutrition).");
        return L;
      });
    },
    ioicalc(el, U) {
      build(el, U, "Orbital inflammation tool", [["va", "Visual acuity (Snellen decimal, e.g. 1.0 normal)", "e.g. 0.8"]], [["fever", "Fever / sinusitis"], ["thyroid", "Thyroid disease or lid retraction"], ["bilat", "Bilateral involvement"], ["access", "Accessible lesion (e.g. lacrimal gland)"], ["relapse", "Relapse after steroid taper"], ["rapd", "RAPD / colour vision loss"]], (v, g) => {
        const va = v("va"), L = [];
        if (!n(va) || va < 0 || va > 2) return null;
        if (g("fever")) L.push("Fever/sinusitis: treat as orbital cellulitis until proven otherwise (IV antibiotics, CT).");
        if (g("thyroid")) L.push("Check TFTs/TRAb: thyroid eye disease is the commonest orbital disease.");
        if (g("rapd") || va < 0.5) L.push("Optic nerve threat: urgent ophthalmology; IV steroids may be needed after imaging.");
        if (g("bilat")) L.push("Bilateral: screen systemic causes (IgG4, ANCA, ACE, lymphoma).");
        L.push(g("access") ? "Biopsy accessible lesion before steroids if feasible (exclude lymphoma, IgG4-RD)." : "MRI/CT orbits; if typical and no infection, systemic steroid trial with close review.");
        if (g("relapse")) L.push("Relapse: biopsy if not done; steroid-sparing agent (methotrexate, rituximab).");
        return L;
      });
    }
  });
})();
