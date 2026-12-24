/* N-316 calculators: pppcalc, dicalc, labdcalc, hhdcalc, plcalc. Sources on each page (PPP reviews, delusional infestation reviews, LABD reviews, HHD reviews, pityriasis lichenoides reviews). */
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
    pppcalc(el, U) {
      build(el, U, "PPP tool", [["bsa", "Palm/sole area involved (%)", "e.g. 30"], ["age", "Age (years)", "e.g. 45"]], [["smoker", "Current smoker"], ["tineaneg", "Fungal scrapings negative"], ["topfail", "Failed potent topical steroid (8 weeks)"], ["photofail", "Failed phototherapy"], ["fertile", "Woman who may become pregnant"], ["bone", "Anterior chest/bone pain"]], (v, g) => {
        const b = v("bsa"), a = v("age"), L = [];
        if (!n(b) || b < 0 || b > 100 || !n(a) || a < 1 || a > 100) return null;
        if (!g("tineaneg")) L.push("Take scrapings to exclude tinea first.");
        if (g("smoker")) L.push("Smoking cessation is a key treatment.");
        if (!g("topfail")) L.push("Potent topical steroid (under occlusion) " + (b > 50 ? "+ consider hand/foot phototherapy." : "+ emollients."));
        else if (!g("photofail")) L.push("Hand/foot PUVA or NB-UVB.");
        else L.push(g("fertile") ? "Systemic: apremilast or methotrexate/ciclosporin; avoid acitretin (teratogenic 3 years)." : "Systemic: acitretin (± PUVA), apremilast; biologic (IL-17/IL-23) if refractory.");
        if (g("bone")) L.push("Bone pain: consider SAPHO — imaging.");
        return L;
      });
    },
    dicalc(el, U) {
      build(el, U, "Delusional infestation tool", [["age", "Age (years)", "e.g. 60"]], [["fixed", "Fixed belief despite negative exam"], ["mites", "Burrows/mites or nits found"], ["drugs", "Stimulant use or dopaminergic drug"], ["cog", "Cognitive impairment/delirium"], ["labs", "Abnormal B12/TFT/renal/liver"], ["ulcer", "Excoriations or infected ulcers"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 110) return null;
        if (g("mites")) { L.push("True infestation found: treat it (e.g. scabies) — not delusional."); return L; }
        if (!g("fixed")) { L.push("Examine skin + specimens; consider scabies, lice, bed bugs, drug formication."); return L; }
        const sec = g("drugs") || g("cog") || g("labs");
        L.push(sec ? "Probable secondary delusional infestation: treat cause (stop drug, correct deficiency, assess delirium/dementia)." : "Probable primary delusional infestation.");
        L.push("Build rapport; avoid confrontation; offer low-dose risperidone or olanzapine framed as symptom relief" + (a >= 65 ? " (start low in elderly: QT, falls)." : "."));
        if (g("ulcer")) L.push("Treat skin damage/infection; dressings.");
        L.push("Joint dermatology–psychiatry follow-up.");
        return L;
      });
    },
    labdcalc(el, U) {
      build(el, U, "LABD tool", [["age", "Age (years)", "e.g. 5"]], [["dif", "Linear IgA on DIF"], ["vanc", "On vancomycin/other culprit drug"], ["g6pd", "G6PD deficient"], ["eye", "Eye involvement"], ["mucosa", "Oral/genital mucosal lesions"], ["extensive", "TEN-like/extensive"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        if (!g("dif")) { L.push("Biopsy: lesional histology + perilesional DIF to confirm."); }
        L.push(a < 16 ? "Childhood form (CBDC): usually remits in years." : "Adult form: review drugs.");
        if (g("vanc")) L.push("Stop culprit drug (vancomycin most common).");
        L.push(g("g6pd") ? "G6PD deficient: avoid dapsone — prednisolone or sulfapyridine/other (specialist)." : "Dapsone (check G6PD, FBC, methaemoglobin).");
        if (g("extensive")) L.push("TEN-like: admit, burns-style supportive care.");
        if (g("eye")) L.push("Urgent ophthalmology (scarring risk).");
        if (g("mucosa")) L.push("Mucosal care; ENT/gynae if severe.");
        return L;
      });
    },
    hhdcalc(el, U) {
      build(el, U, "Hailey-Hailey tool", [["sites", "Number of flexural sites involved", "e.g. 2"]], [["fam", "Family history"], ["pain", "Painful punched-out erosions/fever"], ["odour", "Malodour/oozing (bacterial)"], ["fail", "Failed topical steroids"], ["sweat", "Sweating/friction aggravates"], ["preg", "Pregnant"]], (v, g) => {
        const s = v("sites"), L = [];
        if (!n(s) || s < 0 || s > 10) return null;
        if (g("fam")) L.push("Family history supports HHD (autosomal dominant); confirm by biopsy.");
        if (g("pain")) L.push("Possible HSV superinfection: PCR swab, aciclovir now.");
        if (g("odour")) L.push("Bacterial/candida: swab; antiseptic washes" + (g("preg") ? "; avoid tetracyclines." : "; doxycycline course."));
        L.push(g("fail") ? "Refractory: botulinum toxin, laser/dermabrasion, or systemic (naltrexone, dupilumab — specialist)." : "Flares: topical steroid ± calcineurin inhibitor.");
        if (g("sweat") || s >= 3) L.push("Keep cool and dry; loose cotton; weight loss; consider botulinum toxin for sweating.");
        return L;
      });
    },
    plcalc(el, U) {
      build(el, U, "Pityriasis lichenoides tool", [["age", "Age (years)", "e.g. 8"], ["temp", "Temperature (°C)", "e.g. 37"]], [["necro", "Necrotic/crusted papules (PLEVA)"], ["ulcer", "Large ulceronecrotic plaques"], ["chronic", "Persists > 6 months"], ["failab", "Failed antibiotic course"]], (v, g) => {
        const a = v("age"), t = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(t) || t < 34 || t > 43) return null;
        if (g("ulcer") && t >= 38) { L.push("Fever + ulceronecrosis: suspect FUMHD — admit, specialist; methotrexate/systemic therapy."); return L; }
        L.push(g("necro") ? "PLEVA pattern." : "PLC pattern.");
        if (!g("failab")) L.push(a < 12 ? "Oral erythromycin for weeks–months." : "Oral doxycycline (or erythromycin) for weeks–months.");
        else L.push("Narrowband UVB; topical steroid; methotrexate if severe.");
        if (g("chronic")) L.push("Chronic: review 3–6 monthly; biopsy changing lesions (rare lymphoma).");
        return L;
      });
    }
  });
})();
