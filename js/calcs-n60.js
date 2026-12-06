/* Calculators for batch N-60 (6 Dec 2026): ttcheck, metacheck, lsccheck, numcheck, stasischeck.
   Every threshold comes from the sources named on the matching page (Merck Manual Professional; MedlinePlus Encyclopedia). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ttcheck(el, U) {
      el.innerHTML = `<h4>Burning sole / heel pain: tarsal tunnel or something else?</h4>
<div class="row">${num("mo", "Months of symptoms", "e.g. 7")}</div>
<div class="checks" style="margin-top:8px">${chk("retro", "Pain/burning behind the inner ankle spreading to sole and toes")}${chk("tinel", "Tapping below the inner ankle bone causes tingling (Tinel)")}${chk("rest", "Pain also at rest / at night")}${chk("first", "Worst with first steps in the morning, heel point tenderness")}${chk("both", "Both feet, stocking numbness")}${chk("swell", "Swelling or lump at the inner ankle")}${chk("weak", "Weak toe curling / wasting of foot muscles")}${chk("flat", "Flat feet or recent ankle injury")}${chk("hypo", "Diabetes or hypothyroidism")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const mo = numv(el, U, "mo");
        if (Number.isNaN(mo) || (mo !== null && mo < 0)) { out.innerHTML = ul(["Enter valid months."]); return; }
        const L = [];
        const tt = ["retro", "tinel", "rest"].filter(g).length + (mo !== null && mo > 6 ? 1 : 0);
        if (g("both")) L.push("Both feet in a stocking pattern: think peripheral neuropathy first — glucose/HbA1c, B12, thyroid (MedlinePlus).");
        if (g("first") && !g("tinel") && !g("rest")) L.push("First-step heel pain with point tenderness fits <b>plantar fasciitis</b> — pain at rest helps distinguish tarsal tunnel syndrome (Merck).");
        if (tt >= 2) {
          L.push(`Features favour <b>tarsal tunnel syndrome</b> (${tt} of: retromalleolar burning, Tinel, rest pain, heel/arch pain > 6 months) (Merck).`);
          L.push("Tests: nerve conduction/EMG (false negatives are common); MRI if swelling or a mass is suspected (Merck; MedlinePlus).");
          L.push("Treat: rest, ice, NSAID; strap or brace/orthosis holding the foot slightly inverted, heel raise; orthotics for flat feet (Merck; MedlinePlus).");
          L.push("If inflammation/fibrosis: local glucocorticoid + anaesthetic injection (Merck). Recalcitrant or a mass/ganglion: surgical decompression (Merck).");
        } else if (!g("both") && !(g("first") && !g("tinel"))) L.push("Not enough features yet — examine for Tinel below the medial malleolus and ask about rest pain.");
        if (g("swell")) L.push("Swelling near the nerve: find the cause (ganglion, varicose veins, synovitis) — ultrasound/MRI (Merck; MedlinePlus).");
        if (g("weak")) L.push("Motor weakness or wasting: earlier specialist referral.");
        if (g("hypo")) L.push("Hypothyroidism can cause tarsal-tunnel–like symptoms (mucin deposition) — check TSH (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    metacheck(el, U) {
      el.innerHTML = `<h4>Forefoot (ball of foot) pain finder</h4>
<div class="row">${sel("site", "Where it hurts most", [["mtp2", "Under 2nd/3rd toe joint"], ["mtp1", "Big-toe joint"], ["web", "Between toes (web space)"], ["sesa", "Under the big-toe ball (sesamoids)"], ["diffuse", "Whole ball of foot"]])}</div>
<div class="checks" style="margin-top:8px">${chk("burn", "Burning, tingling, 'pebble' feeling")}${chk("bone", "Point tenderness on the metatarsal shaft, swelling after more walking")}${chk("hot", "One joint hot, red, swollen")}${chk("multi", "Several toe joints painful with morning stiffness")}${chk("stiff", "Big toe stiff, cannot bend up")}${chk("old", "Older, thin fat pad under the forefoot")}${chk("claw", "Hammer/claw toes or bunion")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const s = U.$("[data-k=site]", el).value;
        const L = [];
        if (g("hot")) L.push("<b>One hot, red, swollen joint = infection until proven otherwise</b>, though gout is more likely — aspirate / urate, treat accordingly (Merck).");
        if (g("multi")) L.push("Several MTP joints with morning stiffness: early rheumatoid or psoriatic arthritis — RF, anti-CCP, ESR, CRP; ultrasound (Merck).");
        if (g("bone")) L.push("Metatarsal shaft tenderness: stress fracture — X-ray (may be normal early), rest, stiff-soled shoe.");
        if (s === "web" || g("burn")) L.push("Burning between toes: interdigital (Morton) neuroma — see Morton neuroma page (Merck).");
        if (s === "mtp2" || g("claw")) L.push("Lesser MTP pain from abnormal foot mechanics (plantar plate injury, subluxation, hammer toe): metatarsal pad or bar, orthoses, rocker-sole shoes (Merck).");
        if (s === "mtp1" || g("stiff")) L.push("First MTP osteoarthritis / hallux limitus–rigidus: stiff orthosis, carbon plate or rocker sole; surgery if needed (Merck).");
        if (s === "sesa") L.push("Sesamoiditis: offloading pad, footwear change (Merck lists as a cause of metatarsalgia).");
        if (g("old") || s === "diffuse") L.push("Fat-pad atrophy with age: cushioned insoles, metatarsal pads (Merck).");
        L.push("If pain persists: local glucocorticoid + anaesthetic injection into a non-infected joint for relief; surgery if conservative care fails (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lsccheck(el, U) {
      el.innerHTML = `<h4>Lichen simplex chronicus plan</h4>
<div class="row">${sel("site", "Site", [["limb", "Ankle, shin, wrist, forearm"], ["neck", "Back of neck / scalp edge"], ["gen", "Scrotum, vulva or anal area"]])}${sel("thick", "Plaque", [["thin", "Thin, early"], ["thick", "Thick, leathery, long-standing"]])}</div>
<div class="checks" style="margin-top:8px">${chk("atopy", "Eczema / atopy")}${chk("stress", "Anxiety, stress, low mood")}${chk("night", "Scratches during sleep")}${chk("purple", "Violet flat-topped papules / white lacy lines in mouth")}${chk("back", "Back pain or sciatica")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const L = ["Explain the itch–scratch cycle — stopping scratching and rubbing is the core treatment (Merck; MedlinePlus)."];
        if (g("purple")) L.push("Violet flat-topped papules or oral white lines: consider lichen planus — biopsy if unsure (Merck).");
        if (v("thick") === "thick") L.push("Thick plaque: high-potency steroid (clobetasol 0.05% ointment) at night, under occlusion (cling film) to boost effect; intralesional triamcinolone for small stubborn areas (Merck; MedlinePlus).");
        else L.push("Thin plaque: moderate-potency steroid; emollient; protective dressing (MedlinePlus).");
        if (v("site") === "gen") L.push("Genital/anal site: use lower-potency or short courses; scrotal or vulval LSC can come from a sacral radiculopathy itch signal (Merck) — examine back if relevant.");
        if (g("back") && v("site") === "gen") L.push("Back pain with genital itch: assess for lumbosacral radiculopathy (Merck).");
        if (g("night")) L.push("Night scratching: cotton gloves at night; sedating antihistamine (MedlinePlus).");
        if (g("atopy")) L.push("Atopic background: daily emollient; treat eczema elsewhere (Merck).");
        if (g("stress")) L.push("Stress or anxiety: stress management, behaviour modification; treat depression/anxiety (Merck; MedlinePlus).");
        L.push("Other options: salicylic acid or urea ointment for thick scale; topical capsaicin (Merck; MedlinePlus).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    numcheck(el, U) {
      el.innerHTML = `<h4>Coin-shaped itchy patches: nummular eczema check</h4>
<div class="row">${num("n", "Number of patches", "e.g. 6")}</div>
<div class="checks" style="margin-top:8px">${chk("atopy", "Personal/family atopy (asthma, hay fever, eczema)")}${chk("ring", "Ring with clearing centre, advancing scaly edge")}${chk("sharp", "Very sharp edge, silvery scale, nail pits")}${chk("crust", "Yellow honey crusts / oozing")}${chk("contact", "Possible contact allergen (nickel, cosmetics)")}${chk("dry", "Dry skin, worse in cold/dry season")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const n = numv(el, U, "n");
        if (Number.isNaN(n) || (n !== null && n < 0)) { out.innerHTML = ul(["Enter a valid number."]); return; }
        const L = [];
        if (g("ring")) L.push("Annular with central clearing: <b>tinea</b> — scraping/KOH; antifungal, not steroid (Merck).");
        if (g("sharp")) L.push("Sharply demarcated with silvery scale: <b>psoriasis</b> more likely (Merck).");
        if (g("crust")) L.push("Yellow crusts: impetigo or infected eczema — swab; topical or oral antibiotic (Merck).");
        if (!g("ring") && !g("sharp")) {
          L.push(`Pattern fits <b>nummular (discoid) dermatitis</b>${n !== null ? ` (${n} patch${n === 1 ? "" : "es"}; usual range 1–50, 2–10 cm)` : ""} (Merck).`);
          L.push("Treat like atopic dermatitis: emollient, soap substitute, lukewarm short baths; topical steroid — start mild (hydrocortisone), step up to moderate/potent if needed; wet wraps for flares (Merck; MedlinePlus).");
          L.push("Thick patches: coal-tar preparations (MedlinePlus). Itch: antihistamine at night.");
          if (n !== null && n > 20) L.push("Widespread or resistant: dermatology — narrow-band UVB phototherapy; dupilumab or calcineurin inhibitors for atopic cases (Merck).");
        }
        if (!g("atopy") || g("contact")) L.push("Non-atopic or contact suspected: patch testing (Merck).");
        if (g("dry")) L.push("Dry skin and season trigger flares — regular emollient (MedlinePlus).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    stasischeck(el, U) {
      el.innerHTML = `<h4>Stasis (venous) dermatitis plan</h4>
<div class="checks">${chk("vv", "Varicose veins / past DVT")}${chk("hf", "Heart failure or other cause of leg swelling")}${chk("weep", "Weeping, crusted patches")}${chk("ulcer", "Open ulcer")}${chk("cell", "Spreading redness, warmth, fever")}${chk("creams", "Using several creams / traditional remedies on the leg")}${chk("pulse", "Weak/absent foot pulses, cold foot, rest pain")}${chk("lds", "Hard, narrowed lower leg (lipodermatosclerosis)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const L = ["Treat the cause of swelling (venous insufficiency, heart failure, lymphoedema) (Merck)."];
        if (g("pulse")) L.push("<b>Possible arterial disease</b> — check pulses/ABPI and get vascular advice before any compression.");
        else L.push("Compression stockings or bandages and leg elevation (3–4 times a day for about 15 min) (Merck; MedlinePlus). Walk regularly; avoid long standing; lose weight if overweight (MedlinePlus).");
        if (!g("weep") && !g("ulcer")) L.push("Non-eroded dermatitis: mid-potency steroid, e.g. triamcinolone acetonide 0.1% cream/ointment (Merck).");
        if (g("weep")) L.push("Weeping lesion: hydrocolloid dressing (Merck).");
        if (g("ulcer")) L.push("Ulcer: compresses and bland dressings (zinc oxide paste) or hydrocolloid; compression once arterial disease excluded (Merck) — see wound care.");
        if (g("cell")) L.push("Cellulitis: oral antibiotic such as cefalexin or cloxacillin (Merck lists cephalosporins, dicloxacillin).");
        if (g("creams")) L.push("Stop multiple creams/remedies — this skin easily develops allergic contact dermatitis (lanolin, topical antibiotics, anaesthetics); consider patch test (Merck).");
        if (g("vv")) L.push("Refer for varicose vein treatment (sclerotherapy, ablation, phlebectomy) where appropriate (MedlinePlus).");
        if (g("hf")) L.push("Optimise heart failure treatment.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
