/* N-444 calculators: olmstedcalc, kidcalc, psscalc, ekvcalc, bazexcalc */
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
    olmstedcalc(el, U) {
      build(el, U, "Olmsted syndrome", [["age", "Age (years)", "e.g. 7"], ["pain", "Pain score out of 10", "e.g. 8"]], [["perior", "Periorificial keratotic plaques"], ["band", "Constriction band on a digit"], ["alop", "Alopecia or sparse eyebrows"], ["ulcer", "Ulcerating or changing plaque"], ["trpv3", "TRPV3 variant found"], ["refractory", "No control on emollients and retinoids"]], (v, g) => {
        const a = v("age"), p = v("pain"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(p) || p < 0 || p > 10) return null;
        if (g("perior")) L.push("Periorificial hyperkeratotic plaques alongside a mutilating palmoplantar keratoderma is the combination that defines Olmsted syndrome.");
        if (p >= 6) L.push("Pain score " + p + "/10: pain and itch out of proportion to what is visible are the main reason these children cannot walk or use their hands. Treat the pain as a primary problem, not as a side issue.");
        else L.push("Pain score " + p + "/10: ask again at each visit, since pain drives disability here.");
        if (g("band")) L.push("CONSTRICTION BAND PRESENT: refer for surgical release before autoamputation of the digit.");
        else L.push("Examine every digit at each visit for constriction bands.");
        if (g("ulcer")) L.push("Ulcerating or rapidly changing plaque: BIOPSY. Squamous cell carcinoma arises in long-standing keratotic plaques.");
        if (g("alop")) L.push("Alopecia with sparse eyebrows and lashes, nail dystrophy and leukokeratosis of the tongue are part of the syndrome.");
        L.push(g("trpv3") ? "TRPV3 variant confirmed: gain-of-function drives keratinocyte proliferation and sensitises sensory nerves, which explains both the keratoderma and the pain." : "Sequence TRPV3 first; MBTPS2 and PERP account for some cases.");
        L.push("Baseline care: thick emollients, keratolytics, careful paring, wound care and topical or oral retinoids.");
        if (g("refractory")) L.push("Refractory disease: refer to a centre that can consider low-dose erlotinib, which gave sustained improvement in small uncontrolled series, or sirolimus. Long-term dosing and safety in children are not established.");
        return L;
      });
    },
    kidcalc(el, U) {
      build(el, U, "KID syndrome", [["age", "Age (years)", "e.g. 9"]], [["deaf", "Congenital sensorineural hearing loss"], ["implant", "Cochlear implant in place"], ["photo", "Photophobia or corneal vascularisation"], ["infect", "New crusted plaque or recurrent infection"], ["ulcer", "Non-healing ulcer or nodule"], ["gjb2", "GJB2 variant confirmed"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("deaf") && !g("implant")) L.push("Congenital profound deafness without an implant: refer urgently for cochlear implantation — the timing of implantation determines whether the child develops speech.");
        else if (g("implant")) L.push("Cochlear implant in place: continue audiological and speech follow-up.");
        if (g("photo")) L.push("Photophobia or corneal vascularisation: the keratitis here is progressive and vascularising, not episodic. Protect the ocular surface and involve ophthalmology early — corneal transplantation does poorly because the graft re-vascularises.");
        else L.push("Arrange slit lamp examination even without symptoms; the keratitis begins in childhood.");
        if (g("infect")) L.push("A new crusted plaque is often infection rather than disease progression. Swab for bacteria and fungi — chronic mucocutaneous candidiasis is common — before escalating treatment.");
        if (g("ulcer")) L.push("Non-healing ulcer or nodule: BIOPSY now. Squamous cell carcinoma, reported in roughly 12 to 15 per cent, is the main cause of premature death and also affects mucosa including the tongue.");
        L.push(g("gjb2") ? "GJB2 variant confirmed: mutant connexin 26 affects skin, cochlea and cornea together. The p.Ser17Phe variant has been linked to a more severe phenotype." : "Sequence GJB2 to confirm; the pattern is usually autosomal dominant from a new missense variant.");
        L.push("The skin is not truly ichthyotic: expect well-demarcated leathery plaques, notably perioral and on the cheeks, with a stippled grainy palmoplantar keratoderma.");
        if (a >= 10) L.push("Aged " + a + " years: 6-monthly skin surveillance with annual ophthalmology and audiology.");
        else L.push("Aged " + a + " years: focus on hearing, vision and infection; begin cancer surveillance in later childhood.");
        return L;
      });
    },
    psscalc(el, U) {
      build(el, U, "Peeling skin syndrome", [["age", "Age (years)", "e.g. 6"]], [["painless", "Peeling is painless with an intact pink base"], ["acral", "Confined to hands and feet"], ["heat", "Worse with heat, sweating or swimming"], ["atopy", "Severe atopy, high IgE or growth failure"], ["abx", "Treated repeatedly with antibiotics or antifungals"], ["infect", "Signs of secondary bacterial infection"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("painless")) L.push("Painless peeling leaving an intact pink base is the key sign: it separates this from epidermolysis bullosa and from staphylococcal scalded skin syndrome, in which the child is unwell and the skin is painful.");
        else L.push("If the peeling is painful or leaves true erosions, reconsider epidermolysis bullosa, scalded skin syndrome or infection.");
        if (g("acral")) L.push("Confined to hands and feet: the acral form, much the commonest. Confirm with TGM5 or CSTA testing where available.");
        else L.push("Generalised peeling: consider the CDSN-related inflammatory type and the non-inflammatory group.");
        if (g("heat")) L.push("Worse with heat, sweating, swimming and friction: typical of the acral form and the basis of practical advice.");
        if (g("abx")) L.push("Repeated antibiotic and antifungal courses are unnecessary here. Explain the diagnosis and stop them unless infection is documented.");
        if (g("atopy")) L.push("Severe atopy with high IgE, food allergy and growth failure points to the CDSN inflammatory generalised type: refer rather than escalating topical steroids.");
        L.push(g("infect") ? "Treat documented secondary bacterial infection promptly." : "No signs of infection: avoid antimicrobials.");
        L.push("Management is supportive: bland emollients, avoiding friction, heat, wet work and adhesive dressings, with cotton gloves and socks for manual tasks.");
        L.push("Explain that the condition is lifelong, harmless, not infectious, not a deficiency and not the family's fault.");
        return L;
      });
    },
    ekvcalc(el, U) {
      build(el, U, "Erythrokeratoderma", [["age", "Age at onset (years)", "e.g. 1"], ["bsa", "Body surface affected (%)", "e.g. 20"]], [["migrate", "Red patches move and vanish within hours"], ["fixed", "Fixed scaly plaques present for years"], ["burn", "Burning or stinging rather than itch"], ["adult", "Adult onset with rapidly moving rings"], ["preg", "Woman of childbearing potential"], ["retinoid", "On a systemic retinoid"]], (v, g) => {
        const a = v("age"), b = v("bsa"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(b) || b < 0 || b > 100) return null;
        if (g("migrate") && g("fixed")) L.push("Both lesion types present: migratory erythema that vanishes within hours alongside fixed keratotic plaques. That combination makes the diagnosis and separates it from urticaria, drug reaction and psoriasis.");
        else if (g("migrate")) L.push("Migratory erythema without fixed plaques: look again on the buttocks, extensor limbs and face for fixed scaly plaques.");
        else L.push("Without migratory erythema, consider progressive symmetric erythrokeratoderma, psoriasis or another keratinisation disorder.");
        if (g("burn")) L.push("Burning or stinging rather than true itch is characteristic.");
        if (a <= 2) L.push("Onset at " + a + " years: onset in the first year or two is usual and supports a genetic cause.");
        if (g("adult")) L.push("ADULT onset with rapidly moving wood-grain rings is erythema gyratum repens, not this condition: search for malignancy.");
        L.push("Body surface " + b + "%: " + (b < 20 ? "limited disease — emollients, keratolytics and topical retinoids." : "extensive disease — oral acitretin is the main systemic option, effective but limited by long-term toxicity with chronic use."));
        if (g("preg")) L.push("Woman of childbearing potential: counsel on teratogenicity and contraception BEFORE starting any systemic retinoid.");
        if (g("retinoid")) L.push("On a systemic retinoid: monitor lipids and liver function, and expect scaling to improve while hyperpigmentation may persist.");
        L.push("Reassure that the condition is lifelong but harmless and not infectious; photograph migratory lesions, since they change within hours.");
        return L;
      });
    },
    bazexcalc(el, U) {
      build(el, U, "Acrokeratosis paraneoplastica", [["age", "Age (years)", "e.g. 62"], ["months", "Months since rash began", "e.g. 6"]], [["acral", "Rash on fingers, toes, ears or nose"], ["nails", "Several dystrophic nails"], ["resist", "No response to psoriasis treatment"], ["risk", "Smoker or heavy alcohol use"], ["searched", "Cancer search already done and negative"], ["dysph", "Dysphagia"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(m) || m < 0 || m > 600) return null;
        const pts = (g("acral") ? 1 : 0) + (g("nails") ? 1 : 0) + (g("resist") ? 1 : 0) + (a >= 40 ? 1 : 0) + (g("risk") ? 1 : 0);
        if (pts >= 3) L.push(pts + " of five pointers present: this eruption should be treated as paraneoplastic until a malignancy search is complete. The rash usually precedes the cancer diagnosis, sometimes by more than a year, so this is a chance to find a curable tumour early.");
        else L.push("Only " + pts + " of five pointers: consider psoriasis, chronic hand eczema and tinea, but keep this diagnosis in mind if treatment fails.");
        if (g("resist")) L.push("Resistance to everything that psoriasis responds to is itself a diagnostic clue.");
        if (g("nails")) L.push("Several dystrophic nails with an atypical psoriasiform rash should prompt this diagnosis; nail change is often more impressive than the skin.");
        L.push("SEARCH: ear, nose and throat examination with laryngoscopy, and chest imaging. Head and neck tumours account for roughly 39-60%, lung 14-15% and oesophagus 8-9%, squamous cell carcinoma being the commonest histology.");
        if (g("dysph")) L.push("Dysphagia present: arrange oesophageal assessment.");
        if (g("searched")) L.push("A negative first search does not exclude it: REPEAT the search while the rash persists, since the eruption can precede diagnosis by over a year. Rash after " + m + " months is still within that window.");
        L.push("Treatment is treatment of the tumour: the rash clears with successful treatment and recurs with relapse, so returning rash should prompt assessment for recurrence.");
        L.push("Meanwhile give emollients and symptomatic care; topical steroids usually fail.");
        return L;
      });
    }
  });
})();
