/* N-403 calculators: grovcalc, prpcalc, eaccalc, notcalc, brpcalc */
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
    grovcalc(el, U) {
      build(el, U, "Grover disease", [["age", "Age (years)", "e.g. 65"], ["wks", "Duration (weeks)", "e.g. 4"]], [["male", "Male"], ["trunk", "Itchy papules/papulovesicles on chest/back"], ["trig", "Recent heat, fever, bed rest or dry winter skin"], ["burrow", "Burrows / hand or genital lesions / contacts itchy"], ["pust", "Follicular pustules"], ["bx", "Biopsy: focal acantholysis"]], (v, g) => {
        const a = v("age"), w = v("wks"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (g("burrow")) L.push("Burrows/contacts: treat as scabies first.");
        if (g("pust")) L.push("Follicular pustules: consider folliculitis.");
        const s = (a >= 50 ? 1 : 0) + (g("male") ? 1 : 0) + (g("trunk") ? 1 : 0) + (g("trig") ? 1 : 0);
        if (g("bx")) L.push("Biopsy-confirmed Grover disease.");
        else if (s >= 3 && g("trunk")) L.push("Grover disease likely (" + s + "/4); biopsy if not settling.");
        else L.push(g("trunk") ? "Possible; consider biopsy." : "Select findings.");
        if (g("bx") || (s >= 3 && g("trunk"))) L.push("Emollient, avoid heat/sweat; mid-potency topical steroid or vitamin D analogue; antihistamine.");
        if (w > 12 && (g("bx") || s >= 3)) L.push("Persistent > 12 weeks: oral retinoid, short steroid course or phototherapy.");
        return L;
      });
    },
    prpcalc(el, U) {
      build(el, U, "Pityriasis rubra pilaris", [["age", "Age (years)", "e.g. 55"], ["bsa", "Body surface involved (%)", "e.g. 40"]], [["isl", "Islands of sparing"], ["orange", "Salmon-orange colour"], ["pk", "Orange waxy palmoplantar keratoderma"], ["foll", "Follicular papules (dorsal fingers)"], ["ceph", "Spread from scalp downward"], ["pits", "Nail pits / silvery scale (psoriasis features)"], ["preg", "Could become pregnant"]], (v, g) => {
        const a = v("age"), b = v("bsa"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(b) || b < 0 || b > 100) return null;
        const f = ["isl", "orange", "pk", "foll", "ceph"].filter(k => g(k)).length;
        L.push(f >= 3 ? "PRP likely (" + f + "/5 features) — biopsy, HIV test." : f ? "Some PRP features (" + f + "/5): biopsy if not responding." : "Select features.");
        if (g("pits") && f < 3) L.push("Psoriasis features dominate — consider psoriasis.");
        if (b >= 90) L.push("Erythroderma (" + b + "%): admit — fluids, temperature, infection monitoring.");
        if (f >= 3) L.push(b > 30 ? "Extensive: oral acitretin/isotretinoin (methotrexate or biologic if refractory)." : "Limited: emollients, keratolytics, topical steroids; systemic if progressing.");
        if (f >= 3 && g("preg")) L.push("Retinoids teratogenic: strict contraception (isotretinoin preferred over acitretin).");
        if (a < 16 && f >= 3) L.push("Juvenile type: often circumscribed — topical therapy first.");
        return L;
      });
    },
    eaccalc(el, U) {
      build(el, U, "Erythema annulare centrifugum", [["age", "Age (years)", "e.g. 50"], ["wks", "Duration (weeks)", "e.g. 6"]], [["ring", "Slowly expanding annular plaques"], ["trail", "Trailing scale inside edge"], ["koh", "KOH positive (rings or feet)"], ["drug", "New drug in past 3 months"], ["bsym", "Weight loss, night sweats, fever, nodes"], ["lyme", "Tick bite / single expanding lesion"]], (v, g) => {
        const a = v("age"), w = v("wks"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (g("lyme")) L.push("Tick bite/single lesion: consider erythema migrans — doxycycline.");
        if (g("koh")) { L.push("Tinea present: treat with antifungal; EAC may settle once fungus cleared."); }
        if (g("ring") && !g("koh")) L.push(g("trail") ? "Typical superficial EAC." : "Annular erythema without trailing scale: consider deep EAC, granuloma annulare, lupus — biopsy if unclear.");
        if (!g("ring") && !g("koh") && !g("lyme")) L.push("Select findings.");
        if (g("drug")) L.push("Review/stop the new drug.");
        if (g("bsym")) L.push("B symptoms: FBC, film, imaging — exclude lymphoma/leukaemia.");
        if (g("ring") && !g("koh")) L.push("Topical corticosteroid; review in 4–6 weeks" + (w > 26 ? "; > 6 months — re-evaluate for systemic trigger." : "."));
        return L;
      });
    },
    notcalc(el, U) {
      build(el, U, "Notalgia paraesthetica", [["itch", "Itch severity (0–10)", "e.g. 6"], ["yrs", "Duration (years)", "e.g. 3"]], [["site", "Patch medial to scapula (upper back)"], ["pig", "Brown pigmented patch"], ["rash", "Primary rash/scale present"], ["cold", "Relief with cold"], ["neuro", "Limb weakness/numbness or gait change"], ["fam", "Young onset with family history of thyroid cancer"]], (v, g) => {
        const s = v("itch"), y = v("yrs"), L = [];
        if (!n(s) || s < 0 || s > 10 || !n(y) || y < 0 || y > 80) return null;
        if (g("rash")) L.push("Primary rash/scale: consider tinea versicolor, eczema, amyloidosis — KOH/biopsy.");
        if (g("site") && !g("rash")) L.push("Notalgia paraesthetica pattern" + (g("pig") ? " with post-scratch pigmentation" : "") + (g("cold") ? "; cold relief supports neuropathic itch." : "."));
        else if (!g("rash")) L.push("Select findings.");
        if (g("neuro")) L.push("Neurological symptoms: spinal imaging.");
        if (g("fam")) L.push("Familial early-onset: consider MEN2A — calcitonin, genetics.");
        if (g("site") && !g("rash")) L.push(s >= 7 ? "Severe: gabapentin/pregabalin or amitriptyline + topicals, physiotherapy." : "Mild–moderate: menthol, capsaicin or lidocaine; back exercises.");
        return L;
      });
    },
    brpcalc(el, U) {
      build(el, U, "Brachioradial pruritus", [["itch", "Itch severity (0–10)", "e.g. 7"]], [["arm", "Itch/burning outer forearms"], ["ice", "Ice-pack relief"], ["sun", "Worse after sun"], ["rash", "Visible primary rash"], ["neuro", "Arm weakness, numbness or reflex change"], ["uni", "Strictly one-sided and progressive"], ["gen", "Itch elsewhere / generalised"]], (v, g) => {
        const s = v("itch"), L = [];
        if (!n(s) || s < 0 || s > 10) return null;
        if (g("rash")) L.push("Primary rash: consider photodermatitis or eczema.");
        if (g("gen")) L.push("Generalised itch: check FBC, renal, liver, thyroid, glucose, ferritin.");
        const f = ["arm", "ice", "sun"].filter(k => g(k)).length;
        if (g("arm") && !g("rash")) L.push("Brachioradial pruritus " + (f >= 2 ? "likely" : "possible") + " (" + f + "/3 features).");
        else if (!g("rash") && !g("gen")) L.push("Select findings.");
        if (g("neuro") || g("uni")) L.push("Neurological signs/unilateral progressive: MRI cervical spine.");
        if (g("arm") && !g("rash")) L.push(s >= 7 ? "Severe: gabapentin (titrate) or pregabalin/amitriptyline; sun protection, physio." : "Sun protection, ice/menthol, capsaicin or lidocaine; neck physiotherapy.");
        return L;
      });
    }
  });
})();
