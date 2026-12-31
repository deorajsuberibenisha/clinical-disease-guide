/* N-422 calculators: fopcalc, nfcalc, efdcalc, ccucalc, chercalc */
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
    fopcalc(el, U) {
      build(el, U, "FOP flare and safety", [["age", "Age (years)", "e.g. 9"], ["kg", "Weight (kg)", "e.g. 28"]], [["toes", "Malformed great toes"], ["flare", "New painful soft-tissue swelling"], ["major", "Flare near major joint, jaw or neck"], ["biopsy", "Biopsy/surgery planned"], ["im", "IM injection/vaccine due"]], (v, g) => {
        const a = v("age"), w = v("kg"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(w) || w < 2 || w > 200) return null;
        if (g("toes") && g("flare")) L.push("Toe malformation + soft-tissue flare: FOP likely — confirm with ACVR1 test, no biopsy.");
        if (g("biopsy")) L.push("STOP biopsy/surgery: trauma triggers new bone.");
        if (g("im")) L.push("Give vaccines subcutaneously; avoid IM injections and arterial puncture.");
        if (g("major")) { const d = Math.min(Math.round(w * 2), 100); L.push("Major joint/jaw flare: prednisolone " + d + " mg once daily for 4 days (2 mg/kg, max 100 mg), start within 24 h; ice, NSAID after."); }
        else if (g("flare")) L.push("Minor flare: NSAID, ice, rest; specialist advice.");
        L.push(a >= 8 ? "Discuss palovarotene with FOP specialist (age criteria: girls ≥ 8, boys ≥ 10)." : "Under 8: palovarotene not licensed; supportive care.");
        return L;
      });
    },
    nfcalc(el, U) {
      build(el, U, "Nodular fasciitis / lump red flags", [["cm", "Lump size (cm)", "e.g. 2.5"], ["wk", "Duration (weeks)", "e.g. 6"]], [["deep", "Deep to fascia"], ["grow", "Still growing after 3 months"], ["usp6", "Biopsy: USP6 rearranged/nodular fasciitis"], ["tender", "Tender"]], (v, g) => {
        const s = v("cm"), w = v("wk"), L = [];
        if (!n(s) || s <= 0 || s > 50 || !n(w) || w < 0 || w > 520) return null;
        const red = s > 5 || g("deep") || g("grow") || w > 13;
        if (g("usp6")) L.push("Biopsy-proven nodular fasciitis: observe (often regresses) or marginal excision.");
        else if (red) L.push("Red flag (" + (s > 5 ? "> 5 cm " : "") + (g("deep") ? "deep " : "") + (g("grow") || w > 13 ? "growth > 3 months" : "") + "): sarcoma pathway — MRI and core biopsy at specialist centre.");
        else L.push("Small superficial lump of short history" + (g("tender") ? ", tender" : "") + ": nodular fasciitis possible — ultrasound, core biopsy with USP6 or excision.");
        return L;
      });
    },
    efdcalc(el, U) {
      build(el, U, "Elastofibroma dorsi", [["cm", "Lesion size (cm)", "e.g. 6"], ["age", "Age (years)", "e.g. 68"]], [["typ", "Typical striated MRI/CT appearance"], ["bil", "Bilateral"], ["atyp", "Bone destruction/chest wall invasion"], ["sym", "Pain or snapping scapula"]], (v, g) => {
        const s = v("cm"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 40 || !n(a) || a < 0 || a > 110) return null;
        if (g("atyp")) { L.push("Atypical features: biopsy and sarcoma referral."); return L; }
        if (!g("typ")) L.push("Get MRI (or CT) to confirm typical fibro-fatty striated pattern.");
        else L.push("Typical appearance" + (g("bil") ? " and bilateral" : "") + ": benign — no biopsy needed.");
        if (a < 40) L.push("Young age is unusual: lower threshold for biopsy.");
        L.push(g("sym") || s > 10 ? "Symptomatic/large: marginal excision with drain and compression (seroma risk)." : "Asymptomatic: observe, reassure.");
        return L;
      });
    },
    ccucalc(el, U) {
      build(el, U, "Calcinosis cutis", [["ca", "Serum calcium (mmol/L)", "e.g. 2.4"], ["po4", "Serum phosphate (mmol/L)", "e.g. 1.2"]], [["ctd", "Dermatomyositis/systemic sclerosis"], ["ckd", "CKD/dialysis"], ["inj", "Prior skin injury/IV calcium/heel sticks"], ["necro", "Painful necrotic livedo"], ["ulcer", "Ulcerated/infected"]], (v, g) => {
        const c = v("ca"), p = v("po4"), L = [];
        if (!n(c) || c < 1 || c > 5 || !n(p) || p < 0.2 || p > 6) return null;
        const prod = c * p;
        if (g("necro")) L.push("Painful necrotic livedo: consider calciphylaxis — urgent nephrology/dermatology.");
        if (c > 2.6 || p > 1.5 || prod > 4.4) L.push("Abnormal Ca/PO4 (product " + prod.toFixed(2) + " mmol²/L²): metastatic type — PTH, vitamin D, renal function; binders, treat cause.");
        else if (g("ctd")) L.push("Normal Ca/PO4 with CTD: dystrophic — escalate disease control; thiosulfate/diltiazem options.");
        else if (g("inj")) L.push("Iatrogenic/dystrophic after injury: often resolves; excise if painful.");
        else L.push("Normal Ca/PO4, no cause: idiopathic — check CK/ANA; excise if symptomatic.");
        if (g("ckd") && !(c > 2.6 || p > 1.5)) L.push("CKD: keep phosphate controlled.");
        if (g("ulcer")) L.push("Ulcer: wound care, antibiotics if infected.");
        return L;
      });
    },
    chercalc(el, U) {
      build(el, U, "Cherubism", [["age", "Age (years)", "e.g. 6"]], [["bil", "Bilateral symmetric jaw lesions"], ["pth", "Raised calcium/PTH"], ["orbit", "Orbital involvement/visual change"], ["airway", "Airway/tongue displacement"], ["fam", "Family history"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 80) return null;
        if (g("pth")) { L.push("Raised calcium/PTH: brown tumours of hyperparathyroidism — endocrine work-up."); return L; }
        if (!g("bil")) L.push("Unilateral lesion: biopsy — consider giant cell granuloma, fibrous dysplasia, cyst.");
        else L.push("Bilateral symmetric lesions" + (g("fam") ? " with family history" : "") + ": cherubism likely — SH3BP2 test.");
        if (g("orbit")) L.push("Orbital involvement: ophthalmology and CT monitoring.");
        if (g("airway")) L.push("Airway problems: urgent maxillofacial surgery.");
        L.push(a < 16 ? "Observe through puberty; dental/orthodontic care." : "After puberty: contouring surgery if residual deformity.");
        return L;
      });
    }
  });
})();
