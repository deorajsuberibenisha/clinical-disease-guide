/* N-362 calculators: mastoidcalc, omecalc, clenscalc, proptcalc, rhscalc. Sources on each page (MSD, StatPearls, NICE NG233, contact lens keratitis reviews, Ramsay Hunt cohorts). */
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
    mastoidcalc(el, U) {
      build(el, U, "Acute mastoiditis plan", [["age", "Age (years)", "e.g. 3"], ["hrs", "Hours on IV antibiotics", "e.g. 24"]], [["neuro", "Headache, vomiting, drowsiness or papilloedema"], ["fp", "Facial weakness"], ["fluct", "Fluctuant postauricular swelling"], ["better", "Clearly improving (fever, swelling)"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(h) || h < 0 || h > 720) return null;
        if (h === 0) L.push("Start IV ceftriaxone now; bloods, culture, analgesia; same-day ENT.");
        if (g("neuro")) L.push("Intracranial concern: urgent contrast CT ± MRI/MRV (sinus thrombosis, abscess, meningitis); add metronidazole; neurosurgery/ENT.");
        if (g("fp")) L.push("Facial palsy: CT temporal bone; surgical drainage/myringotomy.");
        if (g("fluct")) L.push("Subperiosteal abscess likely: CT, drainage or aspiration.");
        if (h >= 48 && !g("better")) L.push("No improvement at 48 h: CT and surgery (mastoidectomy) per ENT.");
        if (g("better") && L.length === 0) L.push("Improving: continue IV until afebrile and swelling settling, then oral (e.g. co-amoxiclav) to complete course; hearing test later.");
        if (L.length === 0) L.push("On IV antibiotics " + h + " h: review daily; image if no improvement by 48 h or new signs.");
        return L;
      });
    },
    omecalc(el, U) {
      build(el, U, "Glue ear (OME) next step", [["age", "Age (years)", "e.g. 4"], ["mo", "Months effusion documented", "e.g. 3"], ["db", "Hearing level better ear (dB HL)", "e.g. 30"]], [["bil", "Bilateral effusion"], ["dev", "Speech, learning or behaviour affected"], ["ds", "Down syndrome or cleft palate"]], (v, g) => {
        const a = v("age"), m = v("mo"), d = v("db"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(m) || m < 0 || m > 120 || !n(d) || d < -10 || d > 120) return null;
        if (a >= 16 && !g("bil")) { L.push("Adult unilateral effusion: ENT for nasopharyngoscopy to exclude nasopharyngeal tumour."); return L; }
        if (g("ds")) L.push("Down syndrome/cleft: ENT/audiology follow-up; hearing aids often first (Down), grommets considered (cleft).");
        if (m < 3) L.push("Under 3 months: active observation; autoinflation if able (age ≥ 3); reassess hearing at 3 months.");
        else if (g("bil") && d >= 25 && g("dev")) L.push("Persistent bilateral OME, " + d + " dB with impact: offer grommets or hearing aids.");
        else if (g("bil") && d >= 25) L.push("Persistent bilateral loss " + d + " dB: discuss grommets/hearing aids vs further watching; school support.");
        else L.push("Persistent but hearing " + d + " dB / limited impact: continue monitoring, reassess in 3 months.");
        return L;
      });
    },
    clenscalc(el, U) {
      build(el, U, "Red eye in a contact lens wearer", [["hrs", "Hours of symptoms", "e.g. 12"]], [["pain", "Moderate/severe pain"], ["photo", "Photophobia"], ["va", "Reduced vision"], ["spot", "White/grey corneal spot"], ["water", "Swam, showered or rinsed lenses in water"], ["night", "Sleeps in lenses"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 2000) return null;
        const red = g("pain") || g("photo") || g("va") || g("spot");
        if (red) { L.push("Possible microbial keratitis: remove lens, keep lens and case, start fluoroquinolone drops, same-day ophthalmology."); if (g("water")) L.push("Water exposure: consider Acanthamoeba — tell the eye unit."); }
        else L.push("Mild redness without red flags: stop lens wear, lubricants, review within 24 h; refer if pain, photophobia or vision change.");
        if (g("night")) L.push("Advise stopping overnight wear (highest keratitis risk).");
        if (h > 48 && !red) L.push("Persisting > 48 h: optometry/ophthalmology review.");
        return L;
      });
    },
    proptcalc(el, U) {
      build(el, U, "Proptosis assessment", [["r", "Hertel right (mm)", "e.g. 22"], ["l", "Hertel left (mm)", "e.g. 18"], ["age", "Age (years)", "e.g. 45"]], [["acute", "Onset over hours–days"], ["fever", "Fever/eyelid cellulitis"], ["vis", "Reduced vision/colour vision or RAPD"], ["puls", "Pulsation or bruit"], ["thy", "Thyroid disease/lid retraction"]], (v, g) => {
        const r = v("r"), l = v("l"), a = v("age"), L = [];
        if (!n(r) || !n(l) || r < 5 || r > 40 || l < 5 || l > 40 || !n(a) || a < 0 || a > 110) return null;
        const diff = Math.abs(r - l), mx = Math.max(r, l);
        L.push("Max " + mx + " mm, asymmetry " + diff + " mm: " + (mx > 20 || diff >= 2 ? "proptosis present." : "within normal limits — consider pseudoproptosis."));
        if (g("vis")) L.push("Optic nerve threat: same-day ophthalmology; urgent imaging" + (g("thy") ? "; IV methylprednisolone for TED optic neuropathy." : "."));
        if (g("fever")) L.push("Orbital cellulitis: IV antibiotics, CT orbits/sinuses, ENT + ophthalmology.");
        if (g("puls")) L.push("Pulsation/bruit: carotid-cavernous fistula — CTA/DSA, interventional radiology.");
        if (g("acute") && !g("fever") && !g("puls")) L.push("Acute onset: haemorrhage, inflammation or thrombosis — urgent CT/MRI.");
        if (g("thy")) L.push("Thyroid eye disease likely: TFT, TRAb, stop smoking, selenium if mild, orbit clinic.");
        if (a < 16 && !g("fever") && (mx > 20 || diff >= 2)) L.push("Child without infection: urgent MRI — exclude rhabdomyosarcoma/neuroblastoma.");
        return L;
      });
    },
    rhscalc(el, U) {
      build(el, U, "Ramsay Hunt plan", [["hrs", "Hours since palsy onset", "e.g. 48"], ["wt", "Weight (kg)", "e.g. 70"]], [["ves", "Vesicles in ear/palate"], ["eye", "Incomplete eye closure"], ["hear", "Hearing loss or vertigo"], ["immuno", "Immunosuppressed"], ["dm", "Diabetes"]], (v, g) => {
        const h = v("hrs"), w = v("wt"), L = [];
        if (!n(h) || h < 0 || h > 2000 || !n(w) || w < 3 || w > 250) return null;
        const pred = Math.min(60, Math.round(w));
        L.push((g("ves") ? "Ramsay Hunt: " : "Facial palsy (look again for vesicles): ") + (h <= 72 ? "within 72 h — " : "beyond 72 h — still reasonable to treat; ") + "prednisolone " + pred + " mg daily 5–7 days then taper" + (g("ves") ? " + " + (g("immuno") ? "IV aciclovir 10 mg/kg 8-hourly." : "valaciclovir 1 g TDS (or aciclovir 800 mg 5×/day) 7 days.") : "."));
        if (g("eye")) L.push("Eye: lubricant drops by day, ointment and taping at night; ophthalmology if red/painful.");
        if (g("hear")) L.push("Audiometry; vestibular sedative short term only.");
        if (g("dm")) L.push("Diabetes: monitor glucose closely on steroids.");
        return L;
      });
    }
  });
})();
