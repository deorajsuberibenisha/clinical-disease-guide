/* Calculators for batch N-113 (14 Dec 2026): perioderm, palbachk, xerosiscare, nailclue, perichond.
   Sources as named on each page: Merck Professional Perioral dermatitis (Sept 2026: triggers — topical/inhaled/nasal/systemic steroids, fluoride,
   occlusive emollients; spares vermilion border; distinguish acne (comedones) and rosacea; avoid triggers; topical erythromycin 2% or
   metronidazole 0.75% BD; oral doxycycline 50–100 mg BD 4 weeks then taper; pimecrolimus > 2 y) + DermNet periorificial dermatitis (wean
   steroids, children 7 months–13 years, granulomatous variant); DermNet pityriasis alba (children 3–16 y, ~5%, face, 1–20 patches 0.5–5 cm,
   Wood lamp no enhancement, KOH negative, moisturiser, hydrocortisone 0.5–1%, clears in ~1 year, sunscreen); DermNet asteatotic eczema (shins,
   older people, low humidity, excess bathing/soap; hypothyroid, malnutrition, lymphoma, retinoids, diuretics; emollients several times daily,
   mild steroid a few days; investigate if recent onset with weight loss); Merck nail dystrophies and nail trauma (melanonychia features of
   melanoma — new after middle age, thumb/hallux, > 3 mm, dystrophy, Hutchinson sign; Lindsay nails in 20–50% of CKD; koilonychia iron
   deficiency; Beau lines; green nail Pseudomonas; onycholysis causes); Merck Perichondritis of the ear (trauma, piercing, burns; fluoroquinolone;
   abscess incision with through-and-through bolster sutures; systemic glucocorticoid often; evaluate for relapsing polychondritis). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    perioderm(el, U) {
      el.innerHTML = `<h4>Rash around mouth, nose or eyes: perioral dermatitis plan (Merck; DermNet)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 28")}${sel("sev", "Severity", [["mild", "Mild — few papules"], ["mod", "Moderate–severe or widespread"]])}</div>
<div class="checks">${chk("ster", "Using a steroid cream on the face (or steroid inhaler/nasal spray)")}${chk("spare", "Clear rim of skin next to the lip border")}${chk("com", "Blackheads/whiteheads present")}${chk("flush", "Flushing, central face, no perioral lesions")}${chk("scale", "Greasy yellow scale in eyebrows/nasolabial folds")}${chk("preg", "Pregnant or breastfeeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("com")) L.push("Comedones point to <b>acne</b>, not perioral dermatitis (Merck) — see acne-rosacea.");
        if (g("flush")) L.push("Flushing without perioral lesions suggests <b>rosacea</b> (Merck).");
        if (g("scale")) L.push("Greasy scale suggests <b>seborrhoeic dermatitis</b> — exclude (Merck).");
        if (!g("com") && !g("flush")) {
          L.push("<b>Perioral (periorificial) dermatitis likely</b>" + (g("spare") ? " — sparing of the lip border is typical" : "") + " (Merck).");
          L.push(g("ster") ? "<b>Stop the facial steroid</b> — expect a flare for 1–2 weeks; potent steroid: step down to hydrocortisone 1% before stopping (DermNet). Medically necessary inhaled/nasal steroids continue (DermNet)." : "Stop face creams, heavy moisturisers and fluoride toothpaste; wash with water only (Merck; DermNet).");
          const child = age >= 0 && age < 8, preg = g("preg");
          if (v("sev") === "mild" || child || preg) L.push("Topical <b>metronidazole 0.75% gel or erythromycin 2%</b> twice daily for 6–8 weeks (Merck; duration expert)." + (child ? " Children: topical only — no tetracyclines under 8 years; oral erythromycin if severe (expert)." : "") + (preg ? " Pregnancy: avoid tetracyclines; topical metronidazole/erythromycin or oral erythromycin (expert)." : ""));
          else L.push("Moderate–severe: <b>doxycycline 50–100 mg twice daily for 4 weeks</b>, then taper to stop (unlike acne, antibiotics can usually be stopped) plus topical therapy (Merck).");
          L.push("Recovery takes weeks to months; do not restart steroid creams (DermNet).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    palbachk(el, U) {
      el.innerHTML = `<h4>Pale patch on a child's face: pityriasis alba or something else? (DermNet)</h4>
<div class="checks">${chk("face", "Ill-defined pale patches on cheeks/chin, fine scale, child 3–16 years")}${chk("atop", "Dry skin / atopic eczema")}${chk("chalk", "Chalk-white, sharp edge, no scale, spreading (eyes, mouth, hands)")}${chk("anaes", "Patch is numb, or thickened nerve")}${chk("trunk", "Many small scaly macules on chest/back, worse in heat/sweat")}${chk("ring", "Ring with active scaly edge")}${chk("prev", "Previous red rash at the same spot")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("anaes")) L.push("<b>Loss of sensation — exclude leprosy</b>: slit-skin smear/refer (Bhutan still detects new cases) (see leprosy).");
        if (g("chalk")) L.push("Chalk-white, well-demarcated, no scale → <b>vitiligo</b> (see vitiligo); Wood lamp enhances vitiligo, not pityriasis alba (DermNet).");
        if (g("trunk")) L.push("Trunk macules with fine scale → <b>pityriasis versicolor</b> — KOH scraping, topical antifungal (see fungal-skin).");
        if (g("ring")) L.push("Active scaly edge → <b>tinea</b> — KOH (DermNet).");
        if (g("prev") && !g("face")) L.push("Post-inflammatory hypopigmentation — fades over months (expert).");
        if (g("face") && !g("anaes") && !g("chalk") && !g("trunk") && !g("ring")) {
          L.push("<b>Pityriasis alba likely</b> — a mild eczema; ~5% of children (DermNet)" + (g("atop") ? "; often with atopic dermatitis" : "") + ".");
          L.push("Plan: emollient (white soft paraffin) daily, gentle soap-free washing, sunscreen/hat; hydrocortisone 1% for 1–2 weeks only if pink or itchy (DermNet; duration expert).");
          L.push("Reassure: colour returns over months; average about 1 year, up to 2–3 years (DermNet). It is <b>not</b> a worm or nutritional sign (expert).");
        }
        if (!L.length) L.push("Tick the features of the patch.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    xerosiscare(el, U) {
      el.innerHTML = `<h4>Dry, cracked, itchy skin: asteatotic eczema plan (DermNet; Bhutan STG eczema)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 72")}${sel("sev", "Appearance", [["dry", "Dry, flaky, itchy"], ["crack", "Crazy-paving cracks with red lines"], ["weep", "Red, swollen, weeping or spreading"]])}</div>
<div class="checks">${chk("hot", "Hot baths, daily soap, bukhari/heater exposure")}${chk("thy", "Weight gain, slowness, cold intolerance, hair thinning")}${chk("wl", "Recent onset with weight loss, fever or night sweats")}${chk("drug", "On diuretic, retinoid or cancer tablet")}${chk("inf", "Yellow crusts, pus or painful spreading redness")}${chk("dm", "Diabetes or poor circulation in legs")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), s = v("sev");
        if (v("age") !== "" && !(age >= 0 && age <= 120)) { out.innerHTML = ul(["Check age."]); return; }
        L.push("<b>Soak and seal</b>: lukewarm short bath, no soap (use emollient as cleanser), pat dry and apply <b>white soft paraffin</b> or thick cream within 3 minutes; repeat 2–3 times daily (DermNet; Bhutan STG health education).");
        if (g("hot")) L.push("Cut hot water and soap; keep distance from bukhari/fan heater; humidify room (bowl of water) (DermNet; local measures expert).");
        if (s === "crack" || s === "weep") L.push("Inflamed: hydrocortisone 1% or a moderate steroid ointment (e.g. betamethasone 0.05%/triamcinolone 0.1%) to red areas twice daily for 1–2 weeks (DermNet; Bhutan STG).");
        if (s === "weep") L.push("Weeping: dilute pink potassium permanganate soaks before ointment (Bhutan STG).");
        if (g("inf")) L.push("Secondary infection: swab; mupirocin if localised, oral cloxacillin if spreading (Bhutan STG eczema; expert).");
        if (g("thy")) L.push("Check <b>TSH</b> — hypothyroidism (DermNet).");
        if (g("wl")) L.push("<b>Investigate for internal cause</b> (lymphoma, malnutrition) — acquired ichthyosis-like scaling with systemic symptoms (DermNet).");
        if (g("drug")) L.push("Review the drug (diuretic, retinoid, kinase inhibitor) (DermNet).");
        if (g("dm")) L.push("Cracks are entry points for cellulitis/ulcers — daily foot and shin check (expert).");
        if (age >= 65) L.push("Common in older people; recurs if skin dries again — continue emollient all winter (DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nailclue(el, U) {
      el.innerHTML = `<h4>Nail change: what does it mean? (Merck nail dystrophies, nail trauma)</h4>
<div class="row">${sel("t", "Main change", [["mel", "Dark brown/black longitudinal band"], ["koil", "Spoon-shaped (concave) nails"], ["beau", "Transverse groove across all nails"], ["pit", "Pits, oil-drop spots, lifting (psoriasis-like)"], ["onych", "Nail lifting from bed (onycholysis)"], ["white", "White nails: half-and-half or whole nail"], ["green", "Green-black discolouration"], ["thick", "Thick, yellow, crumbly toenail"], ["haem", "Blood under nail after injury"]])}${num("w", "Band width (mm) if dark band", "e.g. 2")}${num("age", "Age (years)", "e.g. 45")}</div>
<div class="checks">${chk("one", "Single nail (thumb/big toe)")}${chk("hutch", "Pigment spreading onto nail fold (Hutchinson sign)")}${chk("new", "New, growing or darkening")}${chk("pain", "Severe throbbing pain")}${chk("wet", "Hands often wet (cooking, washing, farming)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("t");
        const w = parseFloat(v("w")), age = parseFloat(v("age"));
        if ((v("w") !== "" && !(w >= 0 && w <= 20)) || (v("age") !== "" && !(age >= 0 && age <= 110))) { out.innerHTML = ul(["Check width (0–20 mm) and age."]); return; }
        if (t === "mel") {
          const flags = [];
          if (g("hutch")) flags.push("Hutchinson sign");
          if (w > 3) flags.push("width > 3 mm");
          if (g("one")) flags.push("single thumb/hallux");
          if (g("new")) flags.push("new/darkening");
          if (age >= 40) flags.push("onset after middle age");
          if (flags.length) L.push(`<b>Melanoma warning features</b> (${flags.join(", ")}) — refer for nail matrix biopsy (Merck).`);
          else L.push("Multiple bands, stable, narrow — often ethnic/racial melanonychia, common in dark skin; photograph and review (Merck; expert)." + (age < 18 ? " Nail melanoma is exceedingly rare in children (Merck)." : ""));
        }
        if (t === "koil") L.push("Koilonychia — <b>iron deficiency</b>: check Hb, ferritin (Merck) (see anaemia-adult).");
        if (t === "beau") L.push("Beau lines — growth paused by illness, fever, chemotherapy; date the illness by distance from cuticle (~3 mm/month fingernail) (Merck; rate expert).");
        if (t === "pit") L.push("Pits, oil spots, onycholysis — <b>nail psoriasis</b>; look at scalp, elbows, joints (see psoriasis) (Merck).");
        if (t === "onych") L.push("Onycholysis — onychomycosis, psoriasis, wet work, trauma, thyroid disease, drugs (tetracycline photo-onycholysis); trim lifted nail short, keep dry (Merck).");
        if (t === "white") L.push("Half-and-half (Lindsay) nails in 20–50% of <b>CKD</b>; whole-nail white (Terry) — cirrhosis, heart failure, diabetes; check creatinine, LFT (Merck).");
        if (t === "green") L.push("Green nail — <b>Pseudomonas</b> under lifted nail; keep dry, trim, topical antiseptic (Merck; treatment expert).");
        if (t === "thick") L.push("Thick yellow toenail — onychomycosis (KOH/nail clipping before treatment; Bhutan STG) — see fungal-skin; also psoriasis, trauma, old age.");
        if (t === "haem") L.push(g("pain") ? "Painful subungual haematoma — <b>trephine</b> (hot paperclip/needle) within 48 h relieves pain; X-ray for tuft fracture if crush (Merck; timing expert)." : "Painless haematoma grows out over months; if not moving out or no injury, think melanoma (Merck).");
        if (g("wet") && t !== "mel") L.push("Wet work: gloves with cotton liners, dry hands well — prevents chronic paronychia and onycholysis (Merck; see paronychia).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    perichond(el, U) {
      el.innerHTML = `<h4>Red, swollen ear: perichondritis or haematoma? (Merck)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("age", "Age (years)", "e.g. 24")}</div>
<div class="checks">${chk("pinna", "Red, hot, painful pinna; lobe spared")}${chk("pierce", "Recent high (cartilage) ear piercing")}${chk("blunt", "Blow to the ear (sport, fight) with tense swelling")}${chk("fluct", "Fluctuant collection")}${chk("burn", "Burn to the ear")}${chk("both", "Both ears / nose bridge, no injury, recurrent")}${chk("dm", "Diabetes or immunosuppressed")}${chk("sys", "Fever, spreading to face/neck")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = parseFloat(v("wt")), age = parseFloat(v("age"));
        if ((v("wt") !== "" && !(w > 2 && w <= 200)) || (v("age") !== "" && !(age >= 0 && age <= 110))) { out.innerHTML = ul(["Check weight and age."]); return; }
        if (g("blunt") && !g("pinna")) L.push("<b>Auricular haematoma</b> — drain within 24–48 h and apply a bolster/through-and-through sutures to prevent cauliflower ear (Merck; timing expert).");
        if (g("both")) L.push("Bilateral or nasal cartilage inflammation without injury — <b>relapsing polychondritis</b> or vasculitis (Merck) — see relapsing-polychondritis.");
        if (g("pinna") || g("pierce") || g("burn")) {
          L.push("<b>Perichondritis</b> — lobe spared because it has no cartilage (expert). Remove earring/foreign material (Merck).");
          const child = age >= 0 && age < 16;
          L.push(child ? "Antibiotic: cloxacillin/co-amoxiclav plus specialist advice; ciprofloxacin may be used short-term in children for Pseudomonas when benefit outweighs risk (expert)." : `Antibiotic with Pseudomonas and staphylococcal cover: <b>ciprofloxacin 750 mg twice daily</b> 10–14 days (fluoroquinolone — Merck; dose expert)${g("sys") || g("dm") ? "; IV ciprofloxacin or gentamicin + cloxacillin if severe" : ""}.`);
          if (g("fluct")) L.push("<b>Abscess</b> — incision and drainage, drain 24–72 h, through-and-through bolster sutures to reattach perichondrium (Merck); ENT referral.");
          L.push("Review in 24–48 h; failure → admit, IV antibiotics, ENT (expert). Untreated → cartilage necrosis and cauliflower ear (Merck).");
        }
        if (!L.length) L.push("Tick the features.");
        if (w > 0 && g("pinna") && age < 16 && age >= 0) L.push(`Cloxacillin 25 mg/kg 6-hourly ≈ ${Math.round(Math.min(25 * w, 1000))} mg (expert).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
