/* Calculators for batch N-90 (9 Dec 2026): vulvaplan, morphplan, clecheck, methbplan, schistoplan.
   Sources as named on each page: NHS vulvodynia + Spinillo 2026 NMA; DermNet morphoea; DermNet CLE + Merck SLE (hydroxychloroquine);
   Merck poisons table + Alsaleh 2026 (methylene blue); Merck schistosomiasis + WHO fact sheet. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    vulvaplan(el, U) {
      el.innerHTML = `<h4>Vulval pain: is it vulvodynia, and what next?</h4>
<div class="checks">${chk("long", "Pain (burning, stinging, soreness) for 3 months or more")}${chk("touch", "Pain on touch — tampon, sex, tight clothes")}${chk("look", "Vulva looks normal on examination")}${chk("swab", "Swabs/tests negative for thrush, STIs, skin disease")}${chk("skin", "Visible skin change (white, thick, ulcer, lump)")}${chk("disch", "Abnormal discharge or itch")}${chk("mood", "Low mood, anxiety or relationship strain")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("skin")) L.push("<b>Visible skin change — not vulvodynia until a skin disease (lichen sclerosus, cancer) is excluded; biopsy/referral.</b>");
        if (g("disch")) L.push("Discharge or itch: test and treat infection first (NHS).");
        if (g("long") && g("look") && g("swab") && !g("skin")) {
          L.push(`<b>Fits vulvodynia</b> (pain ≥ 3 months, no specific cause — NHS)${g("touch") ? " — provoked type" : ""}.`);
          L.push("Plan: loose cotton underwear, no scented products, lubricant; pelvic floor physiotherapy; psychological therapy (CBT/psychosexual); numbing gel or nerve-pain tablets (NHS).");
          L.push("Evidence: medicines alone did not beat placebo in a 2026 network meta-analysis; physical, psychological and tissue-based therapies did better (Spinillo 2026).");
        } else if (!g("skin")) L.push("Not yet vulvodynia: needs ≥ 3 months of pain, normal-looking vulva and negative tests (NHS).");
        if (g("mood")) L.push("Offer psychological / psychosexual support (NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    morphplan(el, U) {
      el.innerHTML = `<h4>Morphoea severity and treatment level (DermNet)</h4>
<div class="row">${sel("type", "Pattern", [["lim", "Limited plaque (≤ 2 body sites)"], ["lin", "Linear (band, follows lines)"], ["face", "Linear on face/scalp (en coup de sabre)"], ["gen", "Generalised (≥ 3 body sites)"]])}
${sel("deep", "Depth", [["sup", "Skin only"], ["deep", "Fat, fascia, muscle or bone involved"]])}
${sel("age", "Age at onset", [["adult", "Adult"], ["child", "Child"]])}</div>
<div class="checks">${chk("active", "Active: spreading, red/lilac edge, new lesions")}${chk("joint", "Crosses a joint / limits movement")}${chk("eye", "Eye symptoms, seizures or headache (face type)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const severe = v("deep") === "deep" || (v("type") !== "lim" && v("age") === "child") || v("type") === "face" || g("joint");
        const moderate = !severe && (v("type") === "gen" || v("type") === "lin");
        if (severe) L.push("<b>Severe</b> — specialist: methotrexate ± systemic corticosteroid, or mycophenolate; usually 2–4 years of treatment (DermNet).");
        else if (moderate) L.push("<b>Moderate</b> — topical therapy plus phototherapy; systemic therapy if not settling (DermNet).");
        else L.push("<b>Mild (limited, superficial)</b> — topical corticosteroid, tacrolimus or calcipotriol; phototherapy if available (DermNet).");
        if (!g("active")) L.push("Inactive lesions (no spreading, soft, pigmented) do not need anti-inflammatory treatment; focus on function and appearance.");
        if (v("type") === "face" || g("eye")) L.push("<b>Face/scalp type: eye check (uveitis) and neurology review if headache or seizures</b> (DermNet).");
        if (g("joint")) L.push("Physiotherapy for joint movement; check limb length in children (DermNet).");
        L.push("Most forms become inactive in 3–5 years; relapse is possible, especially when it began in childhood (DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    clecheck(el, U) {
      el.innerHTML = `<h4>Cutaneous lupus: type, SLE screen and hydroxychloroquine dose</h4>
<div class="row">${sel("type", "Rash type", [["dle", "Discoid: scaly, scarring plaques (scalp, ears, face)"], ["scle", "Subacute: ring-shaped or psoriasis-like, sun-exposed trunk/arms"], ["acle", "Acute: butterfly rash with flare"], ["tum", "Tumid: smooth red swelling, no scale"]])}
${num("wt", "Weight (kg)", "e.g. 55")}</div>
<div class="checks">${chk("sys", "Joint pain, mouth ulcers, fever, swelling, or abnormal urine")}${chk("drug", "Started a new medicine in recent months")}${chk("smoke", "Smoker")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const t = v("type");
        if (t === "dle") L.push("Discoid lupus: only 1–2% of localised DLE progress to SLE; treat early to limit scarring and hair loss (DermNet).");
        if (t === "scle") L.push("Subacute CLE: ~50% have mild SLE; 20–40% are drug-induced (DermNet).");
        if (t === "acle") L.push("<b>Acute CLE usually means active SLE — full SLE work-up</b> (DermNet).");
        if (t === "tum") L.push("Lupus tumidus: sun-exposed sites, heals without scarring (DermNet).");
        if (g("sys") || t === "acle") L.push("<b>Screen for SLE: FBC, renal function, urine, ANA/ENA</b> (DermNet).");
        if (g("drug") && t === "scle") L.push("Review the new medicine as a possible trigger (DermNet).");
        L.push("All: SPF 50+ sunscreen, sun-protective clothing; topical/intralesional steroid (DermNet).");
        if (g("smoke")) L.push("Stop smoking — smoking worsens CLE (DermNet).");
        const w = parseFloat(v("wt"));
        if (w > 0 && w < 300) { const d = Math.min(5 * w, 400); L.push(`Hydroxychloroquine if needed: up to <b>${Math.round(d)} mg/day</b> (5 mg/kg actual weight, max 400 mg — Merck); baseline eye exam.`); }
        else if (v("wt") !== "") L.push("Enter a weight between 1 and 300 kg.");
        else L.push("Enter weight for the hydroxychloroquine dose ceiling.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    methbplan(el, U) {
      el.innerHTML = `<h4>Methaemoglobinaemia: severity and methylene blue dose</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 50")}${num("met", "Methaemoglobin level (%)", "e.g. 25")}</div>
<div class="checks">${chk("sym", "Symptoms: breathless, confused, chest pain, low BP")}${chk("heart", "Heart or lung disease, or anaemia")}${chk("g6pd", "G6PD deficiency known or likely")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        L.push("First: stop the cause (dapsone, local anaesthetic spray, nitrite, aniline) and give oxygen (Alsaleh 2026).");
        const m = parseFloat(v("met")), w = parseFloat(v("wt"));
        if (v("met") !== "" && !(m >= 0 && m <= 100)) L.push("Enter a methaemoglobin level from 0 to 100%.");
        const treat = (m >= 20 && m <= 100) || g("sym");
        if (m >= 0 && m <= 100 || g("sym")) L.push(treat ? "<b>Treatment needed</b> — symptomatic despite supportive care, or level > 20–30% (Alsaleh 2026)." : (g("heart") ? "Heart/lung disease: some patients need treatment at lower levels — senior advice (Alsaleh 2026)." : "Mild — supportive care and observation, repeat level (Alsaleh 2026)."));
        if (treat) {
          if (g("g6pd")) L.push("<b>G6PD deficiency: avoid methylene blue — ascorbic acid is the alternative; transfusion, exchange transfusion or hyperbaric oxygen for refractory cases</b> (Alsaleh 2026).");
          else if (w > 0 && w <= 300) { const lo = Math.min(w, 100), hi = Math.min(2 * w, 100); L.push(`<b>Methylene blue 1–2 mg/kg IV slowly over 5–30 min: ${Math.round(lo)}–${Math.round(hi)} mg</b> (max 100 mg) (Merck; Alsaleh 2026).`); }
          else L.push("Enter weight (1–300 kg) for the methylene blue dose.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    schistoplan(el, U) {
      el.innerHTML = `<h4>Schistosomiasis: likely type and next step</h4>
<div class="checks">${chk("water", "Swam, waded or washed in fresh water in Africa, Middle East, South America or parts of Asia")}${chk("itch", "Itchy rash within a day of the water contact")}${chk("fever", "Fever, cough, hives 2–12 weeks after exposure")}${chk("urine", "Blood in urine, painful urination")}${chk("gut", "Bloody diarrhoea, abdominal pain")}${chk("liver", "Big spleen, vomiting blood, swollen abdomen")}${chk("neuro", "Leg weakness, back pain, urine retention, seizures")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!g("water")) { L.push("No freshwater exposure in an endemic area — schistosomiasis is unlikely; ask about travel and work abroad."); out.innerHTML = ul(L); return; }
        if (g("neuro")) L.push("<b>Possible neuroschistosomiasis — emergency: urgent imaging and specialist care</b> (Merck).");
        if (g("itch")) L.push("Cercarial dermatitis (swimmer's itch) at the skin entry site (Merck).");
        if (g("fever")) L.push("<b>Acute schistosomiasis (Katayama fever)</b>: short prednisone course, then praziquantel, repeated 4–6 weeks later (Merck).");
        if (g("urine")) L.push("Urinary type (S. haematobium): urine microscopy for eggs; long-term bladder cancer risk (Merck; WHO).");
        if (g("gut") || g("liver")) L.push("Intestinal/liver type: stool microscopy for eggs; ultrasound for portal hypertension (Merck).");
        L.push("Returned traveller: antibody test ≥ 6–12 weeks after last water contact; treat with praziquantel 6–8 weeks after exposure (Merck).");
        L.push("Praziquantel: one day — 2 doses (S. haematobium, S. mansoni) or 3 doses (S. japonicum, S. mekongi) (Merck); mg/kg per local formulary.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
