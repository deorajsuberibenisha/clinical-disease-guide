/* Calculators for batch N-56 (9 Dec 2026): amdplan, rdtriage, ulcerplan, menierecrit, twistscore.
   Sources as named on each page: Merck AMD and retinal detachment (Jun 2026), NHS, Bhutan STG §15.4 + NEML 2025, Merck corneal
   ulcer/HSV keratitis (Jun 2026), EyeWiki, CDC Acanthamoeba, NIDCD Ménière (2024), Merck Ménière (2026), Merck testicular torsion
   (Dec 2025), Mohammed et al. Cureus 2025 (TWIST points and cut-offs). No number inputs except TWIST hours. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    amdplan(el, U) {
      el.innerHTML = `<h4>AMD: referral urgency and supplement</h4>
<div class="checks">${chk("sudden", "New distortion (wavy lines) or central blank spot over days–weeks")}${chk("drusen", "Extensive drusen or pigment change on fundus exam")}${chk("ga", "Geographic atrophy")}${chk("wet", "Known wet AMD in one eye")}${chk("smoke", "Current or former smoker")}${chk("red", "Red, painful eye")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("red")) L.push("Red, painful eye is not typical of AMD — urgent eye review for another cause (NHS).");
        if (g("sudden")) L.push("<b>Urgent ophthalmology (same week)</b> — possible wet AMD; anti-VEGF works best early (Merck; NHS).");
        if (g("wet")) L.push("Known wet AMD: keep injection schedule; daily Amsler grid for the other eye (Merck).");
        if (g("drusen") || g("ga")) {
          L.push("<b>Supplement daily</b>: zinc 80 mg, copper 2 mg, vitamin C 500 mg, vitamin E 400 IU, " + (g("smoke") ? "<b>lutein 10 mg + zeaxanthin 2 mg</b> (no beta-carotene — lung cancer risk in smokers)" : "lutein 10 mg + zeaxanthin 2 mg (or beta-carotene 15 mg for never-smokers)") + " — 25% lower risk of advanced AMD (Merck).");
          if (g("ga")) L.push("Geographic atrophy: specialist may offer complement-inhibitor injections every 1–2 months (Merck).");
        }
        if (g("smoke")) L.push("Stop smoking — the main modifiable risk (Merck).");
        if (!L.length) L.push("No high-risk feature ticked: routine eye examination, risk-factor advice and Amsler grid; return at once for new distortion (Merck; NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rdtriage(el, U) {
      el.innerHTML = `<h4>Floaters / flashes: retinal detachment triage</h4>
<div class="checks">${chk("float", "Sudden new or increased floaters")}${chk("flash", "Flashes of light")}${chk("curtain", "Curtain, shadow or field loss")}${chk("acuity", "Central vision reduced")}${chk("risk", "Myopia, past cataract surgery, eye injury or family history")}${chk("noview", "Retina cannot be seen (blood, cataract, scar)")}${chk("gas", "After repair with gas bubble")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("gas")) L.push("Gas bubble in eye: <b>no flying</b>; head position up to 7 days; blurry, sore eye 2–6 weeks; no driving until cleared (NHS).");
        if (g("curtain") || g("acuity")) L.push("<b>Same-day ophthalmologist</b> — likely detachment" + (g("acuity") ? "; macula may be involved" : "; act before central vision is lost") + " (Merck).");
        else if (g("float") || g("flash")) L.push("<b>Urgent dilated retina exam</b> (same or next day) — look for a tear that can be sealed by laser or cryo (Merck; NHS).");
        if (g("risk") && (g("float") || g("flash") || g("curtain"))) L.push("Risk factor present raises concern (Merck).");
        if (g("noview")) L.push("No retinal view: B-scan ultrasound (Merck).");
        if ((g("float") || g("flash") || g("curtain")) ) L.push("A normal direct ophthalmoscope view does not exclude detachment (Merck).");
        if (!L.length) L.push("No warning symptom ticked. Teach: new floaters, flashes, shadow or sudden blur need urgent review (NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ulcerplan(el, U) {
      el.innerHTML = `<h4>Corneal ulcer: likely cause and first drops</h4>
<div class="checks">${chk("lens", "Contact lens wearer")}${chk("plant", "Injury with plant, grain, soil or wood")}${chk("dendrite", "Branching (dendritic) stain on fluorescein")}${chk("pain", "Pain far worse than the eye looks")}${chk("big", "Large or deep ulcer, hypopyon or thinning")}${chk("slow", "Not improving after 48 h of antibiotic drops")}${chk("fb", "Foreign body visible")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("fb")) L.push("Remove the visible foreign body (saline or cotton swab) (STG).");
        if (g("dendrite")) L.push("<b>Herpes simplex keratitis</b>: antiviral — acyclovir 3% eye ointment (NEML) or ganciclovir 0.15% gel 5 times daily (EyeWiki); <b>no steroid drops</b> (Merck).");
        if (g("plant") || (g("slow") && !g("dendrite"))) L.push("<b>Think fungal keratitis</b>: scraping for KOH/culture; natamycin 5% drops (NEML; Merck) at the eye unit.");
        if (g("lens") && g("pain")) L.push("<b>Possible Acanthamoeba</b>: specialist; culture lens case; PHMB or chlorhexidine 0.02% (CDC).");
        if (!g("dendrite")) L.push("Bacterial cover now: moxifloxacin 0.5% every 15 min × 4 then hourly (Merck); STG — drops every 1–2 h + chloramphenicol 1% ointment at bedtime." + (g("lens") ? " Lens wearer — Pseudomonas risk (Merck)." : ""));
        if (g("big")) L.push("Large/deep ulcer: fortified tobramycin 15 mg/mL + cefazolin 50 mg/mL hourly at eye unit (Merck).");
        L.push(g("big") ? "<b>Same-day referral</b> — perforation risk." : "<b>Refer</b> to eye specialist (STG). No patching, no steroid drops (Merck). Stop lenses.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    menierecrit(el, U) {
      el.innerHTML = `<h4>Ménière disease: NIDCD definition</h4>
<div class="checks">${chk("v2", "≥ 2 spontaneous vertigo episodes")}${chk("dur", "Each lasting 20 minutes to 12 hours")}${chk("aud", "Low-to-mid-frequency hearing loss on audiogram")}${chk("aural", "Fluctuating tinnitus, fullness or hearing in that ear")}${chk("other", "Another cause found / neurological signs")}${chk("bilat", "Both ears affected")}${chk("drop", "Sudden falls (drop attacks)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("other")) { out.innerHTML = ul(["Another cause or neurological signs: not Ménière by definition — neurological signs need the stroke pathway (NIDCD)."]); return; }
        const core = g("v2") && g("dur") && g("aural");
        if (core && g("aud")) L.push("<b>Definite Ménière disease</b> (NIDCD).");
        else if (core) L.push("<b>Probable Ménière disease</b> — confirm hearing loss with an audiogram (NIDCD).");
        else L.push("Definition not met — consider BPPV (seconds), vestibular neuritis (days), vestibular migraine.");
        if (core) L.push("MRI with gadolinium to exclude vestibular schwannoma (Merck). Prevention: salt &lt; 1.5–2 g/day, limit alcohol/caffeine; hydrochlorothiazide/triamterene 25/37.5 mg daily or acetazolamide 250 mg twice daily (Merck; NIDCD).");
        if (g("bilat")) L.push("Both ears: consider vestibular migraine (Merck); bilateral Ménière occurs in 15–25% (NIDCD).");
        if (g("drop")) L.push("Drop attacks: safety advice (heights, driving); ENT review (NIDCD).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    twistscore(el, U) {
      el.innerHTML = `<h4>TWIST score (testicular torsion)</h4>
<div class="checks">${chk("hard", "Hard testis (2)")}${chk("swell", "Testicular swelling (2)")}${chk("nv", "Nausea or vomiting (1)")}${chk("high", "High-riding testis (1)")}${chk("crem", "Absent cremasteric reflex (1)")}</div>
<div class="row">${num("hrs", "Hours since pain began (optional)", "e.g. 4")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const s = (g("hard") ? 2 : 0) + (g("swell") ? 2 : 0) + (g("nv") ? 1 : 0) + (g("high") ? 1 : 0) + (g("crem") ? 1 : 0);
        L.push(`<b>TWIST ${s} / 7</b>`);
        if (s >= 5) L.push("<b>High risk</b> — immediate surgical exploration without imaging (Mohammed 2025).");
        else if (s >= 3) L.push("<b>Intermediate</b> — urgent colour Doppler ultrasound; do not delay surgery if it is unavailable and the story fits (Mohammed 2025; Merck).");
        else L.push("<b>Low</b> — consider other diagnoses; ultrasound if pain persists. A score under 5 does not rule out torsion (Mohammed 2025).");
        const h = numv(el, U, "hrs");
        if (h !== null) {
          if (isNaN(h) || h < 0 || h > 720) L.push("Enter hours between 0 and 720.");
          else L.push(h <= 8 ? `${h} h: within the window where salvage is 80–100% (6–8 h) — every hour counts (Merck).` : h < 12 ? `${h} h: salvage falling fast — near zero by 12 h (Merck). Still explore.` : `${h} h: salvage near zero (Merck) — surgical review still needed, and fixation of the other testis.`);
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
