/* N-340 calculators: cnhcalc, dmccalc, vlakecalc, syringcalc, lnitcalc. Sources on each page (CNH reviews, digital mucous cyst AAFP/StatPearls, venous lake reviews, syringoma series, lichen nitidus CMAJ). */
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
    cnhcalc(el, U) {
      build(el, U, "CNH next-step tool", [["weeks", "Weeks of pressure offloading tried", "e.g. 0"], ["size", "Size (mm)", "e.g. 5"]], [["tender", "Very tender, worse lying on it"], ["grow", "Rapid growth, ulcer, rolled pearly edge"], ["chalk", "Chalky white material"], ["recur", "Recurred after previous treatment"]], (v, g) => {
        const w = v("weeks"), s = v("size"), L = [];
        if (!n(w) || w < 0 || w > 520 || !n(s) || s <= 0 || s > 50) return null;
        if (g("grow") || s > 10) { L.push("Atypical (" + (g("grow") ? "growth/ulcer/pearly edge" : "size " + s + " mm") + "): biopsy to exclude BCC, SCC or keratoacanthoma."); return L; }
        if (g("chalk")) { L.push("Chalky material: consider gouty tophus — check urate."); return L; }
        if (!g("tender")) L.push("Not typically tender: biopsy if diagnosis uncertain.");
        if (w < 6) L.push("Start pressure offloading (ear-hole pillow/foam ring) for 6–8 weeks; avoid phones/headsets on that ear.");
        else L.push("Offloaded " + w + " weeks without cure" + (g("recur") ? " and recurrent" : "") + ": refer for excision (wedge/cartilage; ~10% recurrence).");
        return L;
      });
    },
    dmccalc(el, U) {
      build(el, U, "Digital myxoid cyst options tool", [["age", "Age (years)", "e.g. 62"], ["aspir", "Previous aspirations/needlings", "e.g. 0"]], [["pain", "Painful or bothersome"], ["nail", "Nail groove/deformity"], ["infect", "Red, swollen, discharging"], ["dm", "Diabetes / immunosuppression"]], (v, g) => {
        const a = v("age"), p = v("aspir"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(p) || p < 0 || p > 100) return null;
        if (g("infect")) { L.push("Infected cyst: antibiotics, urgent review — exclude septic DIP arthritis."); return L; }
        if (!g("pain") && !g("nail")) { L.push("Asymptomatic: observe; avoid home pricking."); return L; }
        L.push("Typical recurrence: aspiration ~50%, steroid injection 40–100%, cryotherapy 10–15%, excision with stalk + osteophyte < 10%.");
        L.push(p >= 1 || g("nail") ? "Refer for excision with osteophyte removal (X-ray first)." : "Options: cryotherapy or one aspiration; excision if recurs.");
        if (g("dm")) L.push("Higher infection risk: avoid repeated needling.");
        return L;
      });
    },
    vlakecalc(el, U) {
      build(el, U, "Blue papule assessment tool", [["age", "Age (years)", "e.g. 65"], ["size", "Size (mm)", "e.g. 5"]], [["blanch", "Empties/pales with glass-slide pressure"], ["firm", "Firm or indurated"], ["grow", "Growing or changing"], ["bleed", "Bleeds repeatedly"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(s) || s <= 0 || s > 50) return null;
        if (!g("blanch") || g("firm") || g("grow")) { L.push("Does not blanch / firm / growing: biopsy to exclude melanoma or pigmented BCC."); return L; }
        L.push("Blanching soft blue papule (" + s + " mm): venous lake — benign" + (a < 40 ? " (unusual under 40; consider mucocele/haemangioma)" : "") + ".");
        L.push(g("bleed") ? "Recurrent bleeding: laser (long-pulsed Nd:YAG), cryotherapy, sclerotherapy or excision." : "No treatment needed; cosmetic laser if wanted.");
        return L;
      });
    },
    syringcalc(el, U) {
      build(el, U, "Eyelid papule tool", [["age", "Age (years)", "e.g. 35"]], [["firm", "Firm skin-coloured 1–3 mm papules, lower lids"], ["yellow", "Soft yellow plaques (inner canthus)"], ["white", "Pearly white cysts"], ["erupt", "Sudden many on neck/chest"], ["dm", "Diabetes"], ["laser", "Wants removal"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("yellow")) L.push("Yellow plaques: xanthelasma — check lipid profile.");
        if (g("white")) L.push("Pearly white: milia — extraction.");
        if (g("firm")) L.push("Syringomas likely: benign; reassure.");
        if (g("erupt")) L.push("Eruptive syringomas: confirm by biopsy; treatment optional.");
        if (g("dm") && (g("firm") || g("erupt"))) L.push("Diabetes: clear-cell variant possible.");
        if (g("laser")) L.push("Fractional CO2 laser or fine electrodesiccation; repeat sessions and recurrence common.");
        if (!L.length) L.push("Describe lesions; dermatology review if unsure.");
        return L;
      });
    },
    lnitcalc(el, U) {
      build(el, U, "Tiny papules (child) tool", [["age", "Age (years)", "e.g. 7"], ["months", "Duration (months)", "e.g. 3"]], [["shiny", "1–2 mm shiny flat-topped, grouped"], ["linear", "Lined up along scratches"], ["umbil", "Umbilicated/pearly"], ["burrow", "Intense itch at night, burrows, family itchy"], ["follic", "Rough follicular, upper arms/thighs"], ["itch", "Itchy or widespread"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(m) || m < 0 || m > 600) return null;
        if (g("burrow")) { L.push("Scabies likely: treat patient and contacts."); return L; }
        if (g("umbil")) { L.push("Molluscum contagiosum."); return L; }
        if (g("follic") && !g("shiny")) { L.push("Keratosis pilaris: emollients/urea."); return L; }
        if (!g("shiny")) { L.push("Not typical of lichen nitidus: review or biopsy."); return L; }
        L.push("Lichen nitidus" + (g("linear") ? " (Koebner)" : "") + ": reassure — two-thirds clear within 12 months" + (m > 12 ? "; persisting " + m + " months — dermatology" : "") + ".");
        if (g("itch")) L.push("Itch/generalised: short topical steroid or calcineurin inhibitor; antihistamine.");
        return L;
      });
    }
  });
})();
