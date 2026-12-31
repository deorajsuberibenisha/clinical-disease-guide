/* N-416 calculators: bscalc, arncalc, fecdcalc, ccfcalc, kacalc */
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
    bscalc(el, U) {
      build(el, U, "Birdshot chorioretinopathy", [["va", "Best visual acuity (decimal, e.g. 0.8)", "e.g. 0.8"], ["cmt", "Central macular thickness on OCT (µm)", "e.g. 280"]], [["spots", "Cream choroidal spots radiating from disc"], ["a29", "HLA-A29 positive"], ["mimic", "Syphilis/TB/sarcoid positive"], ["erg", "Worsening ERG or visual fields"], ["vit", "Active vitritis/vasculitis"], ["fail", "Failed antimetabolite"]], (v, g) => {
        const a = v("va"), c = v("cmt"), L = [];
        if (!n(a) || a < 0.01 || a > 2 || !n(c) || c < 100 || c > 1200) return null;
        if (g("mimic")) { L.push("Positive infection/sarcoid screen: treat cause before immunosuppression."); return L; }
        if (!g("spots")) { L.push("Select findings."); return L; }
        L.push(g("a29") ? "Birdshot chorioretinopathy (HLA-A29 positive)." : "Possible birdshot (HLA-A29 negative — rare; exclude mimics).");
        const cmo = c > 320;
        const active = g("vit") || g("erg") || cmo;
        if (cmo) L.push("CMT " + c + " µm: cystoid macular oedema — periocular/intravitreal steroid.");
        if (!active) L.push("Quiescent: monitor OCT 3–6-monthly, ERG/fields yearly.");
        else L.push(g("fail") ? "Refractory: TNF inhibitor (adalimumab/infliximab)." : "Active: steroid bridge + steroid-sparing (mycophenolate/methotrexate/ciclosporin).");
        if (a < 0.3) L.push("Acuity " + a + ": low-vision support.");
        return L;
      });
    },
    arncalc(el, U) {
      build(el, U, "Acute retinal necrosis", [["kg", "Weight (kg)", "e.g. 60"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 90"], ["clock", "Clock hours of necrosis", "e.g. 3"]], [["pcr", "Ocular PCR VZV/HSV positive"], ["mac", "Necrosis near macula/optic disc"], ["hiv", "HIV/immunosuppressed"], ["rd", "Retinal detachment"]], (v, g) => {
        const w = v("kg"), cr = v("crcl"), c = v("clock"), L = [];
        if (!n(w) || w < 2 || w > 200 || !n(cr) || cr < 1 || cr > 200 || !n(c) || c < 0 || c > 12) return null;
        const d = Math.round(10 * w);
        const intv = cr > 50 ? "8-hourly" : cr >= 25 ? "12-hourly" : cr >= 10 ? "24-hourly" : "24-hourly at half dose";
        L.push("IV aciclovir " + d + " mg (10 mg/kg) " + intv + " for 7–14 days" + (g("pcr") ? "" : " — start now, PCR pending") + ".");
        L.push("Then valaciclovir 1–2 g three times daily (renally adjusted) for ≥ 6 weeks–3 months.");
        if (g("mac") || c >= 6) L.push("Severe/posterior: add intravitreal ganciclovir/foscarnet.");
        L.push(c >= 6 ? "Extent " + c + " clock hours: high detachment risk — close vitreoretinal review." : "Monitor every few days for spread and detachment.");
        if (g("hiv")) L.push("Immunosuppressed: consider PORN/CMV; ID input.");
        if (g("rd")) L.push("Retinal detachment: vitrectomy with silicone oil.");
        L.push("Oral steroids only after 24–48 h of antivirals.");
        return L;
      });
    },
    fecdcalc(el, U) {
      build(el, U, "Fuchs endothelial dystrophy", [["ecd", "Endothelial cell density (cells/mm²)", "e.g. 1500"], ["cct", "Central corneal thickness (µm)", "e.g. 610"]], [["morning", "Morning blur"], ["bullae", "Epithelial bullae/pain"], ["cat", "Visually significant cataract"], ["const", "Constant blur affecting daily life"]], (v, g) => {
        const e = v("ecd"), t = v("cct"), L = [];
        if (!n(e) || e < 100 || e > 4000 || !n(t) || t < 350 || t > 1000) return null;
        const decomp = t >= 640 || g("bullae") || e < 500;
        L.push("ECD " + e + "/mm², CCT " + t + " µm: " + (decomp ? "corneal decompensation." : t >= 600 || g("morning") ? "early oedema." : "compensated."));
        if (g("cat")) L.push(decomp || t >= 620 ? "Cataract with thick cornea: combined DMEK + cataract surgery." : "Cataract surgery with endothelial protection; warn about decompensation.");
        if (decomp || g("const")) L.push("Refer for endothelial keratoplasty (DMEK/DSAEK) or DSO ± ROCK inhibitor.");
        else if (g("morning")) L.push("5% sodium chloride drops/ointment; review 6–12 months.");
        else L.push("Monitor pachymetry/specular count yearly.");
        if (g("bullae")) L.push("Bullae: bandage contact lens, lubricants.");
        return L;
      });
    },
    ccfcalc(el, U) {
      build(el, U, "Carotid-cavernous fistula", [["iop", "Intraocular pressure (mmHg)", "e.g. 24"], ["va", "Visual acuity (decimal)", "e.g. 0.6"]], [["trauma", "Recent head trauma (direct likely)"], ["bruit", "Orbital bruit/pulsatile proptosis"], ["sov", "Dilated superior ophthalmic vein on imaging"], ["cvd", "Cortical venous drainage on angiography"], ["prog", "Rapidly progressive proptosis/diplopia"], ["epist", "Epistaxis/intracranial bleed"]], (v, g) => {
        const p = v("iop"), a = v("va"), L = [];
        if (!n(p) || p < 2 || p > 80 || !n(a) || a < 0 || a > 2) return null;
        if (!g("bruit") && !g("sov")) { L.push("Select findings (bruit or dilated SOV supports CCF)."); return L; }
        L.push((g("trauma") ? "Likely direct (Barrow A)" : "Likely indirect/dural (Barrow B–D)") + " CCF: confirm with DSA.");
        const urgent = a < 0.5 || p > 30 || g("cvd") || g("prog") || g("epist") || g("trauma");
        L.push(urgent ? "High-risk: urgent endovascular closure." : "Low-risk indirect: observe ± manual compression; review 1–2-weekly.");
        if (p > 21) L.push("IOP " + p + ": timolol ± acetazolamide.");
        if (a < 0.5) L.push("Acuity " + a + ": vision-threatening.");
        return L;
      });
    },
    kacalc(el, U) {
      build(el, U, "Keratoacanthoma", [["size", "Diameter (mm)", "e.g. 15"], ["wks", "Weeks of growth", "e.g. 6"]], [["face", "Face/central site (cosmetic/functional)"], ["peri", "Perineural invasion or recurrence"], ["multi", "Multiple/eruptive lesions"], ["immuno", "Immunosuppressed/transplant"], ["sub", "Subungual"], ["seb", "Sebaceous tumours/colorectal cancer history"], ["unfit", "Unfit for surgery"]], (v, g) => {
        const s = v("size"), w = v("wks"), L = [];
        if (!n(s) || s <= 0 || s > 200 || !n(w) || w < 0 || w > 520) return null;
        L.push("Keratoacanthoma (SCC-KA type)" + (w > 0 && w <= 8 ? " — rapid growth over " + w + " weeks" : "") + ".");
        if (g("peri")) L.push("Perineural invasion/recurrence: Mohs surgery.");
        else if (g("unfit") || (g("face") && s >= 20)) L.push("Intralesional methotrexate or 5-FU (or Mohs); histology first.");
        else L.push(g("face") ? "Mohs or excision with 4 mm margins." : "Excision with ~4 mm margins.");
        if (g("sub")) L.push("Subungual: X-ray for bone erosion; surgical excision.");
        if (g("multi")) L.push("Multiple: consider oral retinoids; Ferguson-Smith/Grzybowski types.");
        if (g("seb")) L.push("Muir–Torre syndrome suspected: mismatch repair testing, colonoscopy.");
        if (g("immuno")) L.push("Immunosuppressed: treat as high-risk SCC; review immunosuppression.");
        return L;
      });
    }
  });
})();
