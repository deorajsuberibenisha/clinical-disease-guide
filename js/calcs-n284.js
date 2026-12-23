/* N-284 calculators: extravcalc, bcgcalc, dizzycalc, footpaincalc, nescalc. Sources on each page (ESMO/EONS, ONS/ASCO, WHO TB platform/Cochrane, GRACE-3/HINTS, IWGDF/Ottawa, Allison 2010 NES criteria). */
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
    extravcalc(el, U) {
      build(el, U, "Extravasation action tool", [["vol", "Estimated volume extravasated (mL)", "e.g. 3"], ["hrs", "Hours since extravasation", "e.g. 1"]], [["anth", "Anthracycline (doxorubicin, epirubicin, daunorubicin, idarubicin)"], ["vinca", "Vinca alkaloid / paclitaxel / docetaxel"], ["press", "Vasopressor (noradrenaline, adrenaline, dopamine)"], ["other", "Other vesicant (calcium, concentrated K, dextrose ≥ 10%, bicarbonate, phenytoin, TPN)"], ["central", "Central line/port"], ["blister", "Blistering, necrosis or severe pain"]], (v, g) => {
        const vol = v("vol"), h = v("hrs"), L = [];
        if (!n(vol) || vol < 0 || vol > 1000 || !n(h) || h < 0 || h > 720) return null;
        L.push("STOP infusion; leave cannula, aspirate drug; mark, photograph, elevate; analgesia.");
        if (g("anth")) L.push(h <= 6 ? "Anthracycline: IV dexrazoxane within 6 h (days 1–3) — now within window; cold compresses (stop 15 min before/during dexrazoxane)." : "Anthracycline beyond 6 h: cold compresses, topical DMSO, plastics review.");
        if (g("vinca")) L.push("Vinca/taxane: hyaluronidase SC around site + warm compresses.");
        if (g("press")) L.push("Vasopressor: phentolamine locally (or topical nitroglycerin); resite line centrally.");
        if (g("other")) L.push("Other vesicant: elevate; hyaluronidase/saline flush-out per local (neonatal) protocol.");
        if (g("central") || g("blister") || vol >= 5) L.push("REFER plastic surgery urgently (" + [g("central") ? "central line" : "", g("blister") ? "blistering/necrosis" : "", vol >= 5 ? "volume " + vol + " mL" : ""].filter(Boolean).join(", ") + ").");
        L.push("Document, incident report, inform patient; review 24 h and 1 week" + (g("anth") ? ", monitor ≥ 3 weeks (DNA-binding)." : "."));
        return L;
      });
    },
    bcgcalc(el, U) {
      build(el, U, "BCG complication tool", [["age", "Age (months)", "e.g. 4"], ["node", "Largest node size (cm; 0 if none)", "e.g. 2"]], [["fluct", "Node fluctuant / skin thin, red"], ["sinus", "Discharging sinus"], ["ulcer", "Injection-site ulcer > 1 cm or abscess"], ["sys", "Fever, weight loss, hepatosplenomegaly or multiple sites"], ["bone", "Bone pain/swelling (osteitis)"], ["hiv", "HIV-exposed/infected or suspected immunodeficiency"]], (v, g) => {
        const a = v("age"), nd = v("node"), L = [];
        if (!n(a) || a < 0 || a > 216 || !n(nd) || nd < 0 || nd > 15) return null;
        if (g("sys") || g("bone")) L.push("DISSEMINATED/DISTANT BCG: urgent paediatric referral; HIV test and immunology (SCID, CGD, IFN-γ/IL-12 defects); isoniazid + rifampicin + ethambutol ± fluoroquinolone (M. bovis resists pyrazinamide).");
        if (g("hiv")) L.push("HIV/immunodeficiency: high risk of dissemination (> 70% fatality in HIV-infected infants) — specialist care, early ART (reduces BCG IRIS).");
        if (nd > 0) {
          if (g("sinus")) L.push("Draining sinus: surgical excision of node.");
          else if (g("fluct")) L.push("Suppurative lymphadenitis: needle aspiration (repeat if needed); avoid incision and drainage.");
          else L.push("Non-suppurative node " + nd + " cm: observe — regresses over weeks–months; antibiotics/anti-TB drugs do not help.");
        }
        if (g("ulcer")) L.push("Large ulcer/abscess: keep clean and dry; aspirate abscess if fluctuant; review injection technique (AEFI report).");
        if (!L.length) L.push("Normal reaction (papule → ulcer → scar over ~3 months): keep clean and dry, no ointment.");
        L.push("Report significant complications as AEFI.");
        return L;
      });
    },
    dizzycalc(el, U) {
      build(el, U, "Dizziness triage tool", [["age", "Age (years)", "e.g. 68"], ["dur", "Duration of current episode (hours)", "e.g. 24"], ["drop", "Systolic BP drop on standing (mmHg; 0 if not done)", "e.g. 10"]], [["cont", "Continuous since onset"], ["pos", "Brief episodes triggered by head/position change"], ["walk", "Cannot walk unaided"], ["neuro", "New headache/neck pain, diplopia, dysarthria, weakness or numbness"], ["hints", "Dangerous HINTS (normal head impulse, direction-changing nystagmus or skew)"], ["hear", "Hearing loss/tinnitus/aural fullness"], ["mig", "Migraine history with episodes"], ["card", "Palpitations, syncope or exertional symptoms"], ["vasc", "Vascular risk factors"], ["meds", "On ≥ 3 BP-lowering/sedating drugs"]], (v, g) => {
        const a = v("age"), d = v("dur"), dr = v("drop"), L = [];
        if (!n(a) || a < 16 || a > 110 || !n(d) || d < 0 || d > 8760 || !n(dr) || dr < -20 || dr > 120) return null;
        if (g("neuro") || g("hints") || (g("cont") && g("walk"))) L.push("RED FLAG — possible posterior circulation STROKE: stroke pathway, MRI-DWI (CT insensitive), urgent neurology.");
        else if (g("cont") && d >= 24) L.push("Acute vestibular syndrome: HINTS by trained examiner; " + (g("vasc") || a >= 60 ? "vascular risk — low threshold for MRI." : "vestibular neuritis likely if reassuring HINTS and can walk.") + (g("hear") ? " Hearing loss with AVS can indicate AICA stroke or labyrinthitis — urgent assessment." : ""));
        if (g("pos") && !g("cont")) L.push("Triggered episodic: Dix–Hallpike/supine roll test → repositioning manoeuvre (Epley) for BPPV.");
        if (dr >= 20) L.push("Orthostatic hypotension (SBP drop " + dr + "): review drugs, fluids, compression, consider autonomic causes.");
        if (g("card")) L.push("Cardiac features: ECG, consider Holter/echo — arrhythmia/structural disease.");
        if (g("hear") && !g("cont")) L.push("Episodic with ear symptoms: Ménière's — audiometry, ENT.");
        if (g("mig") && !g("cont")) L.push("Vestibular migraine possible: migraine management.");
        if (g("meds")) L.push("Polypharmacy: medication review/deprescribing.");
        if (d >= 2160) L.push("Chronic > 3 months: consider PPPD, medications, multifactorial causes — vestibular rehabilitation.");
        L.push("Avoid vestibular suppressants beyond 3 days.");
        return L;
      });
    },
    footpaincalc(el, U) {
      build(el, U, "Foot pain localiser", [["age", "Age (years)", "e.g. 45"], ["wk", "Duration (weeks)", "e.g. 6"]], [["heel", "Plantar heel pain, worse first steps"], ["post", "Posterior heel / Achilles pain"], ["mid", "Midfoot pain (± plantar bruising after injury)"], ["fore", "Forefoot/metatarsal pain"], ["web", "Burning between 3rd–4th toes ± click"], ["mtp", "Acute hot swollen big-toe joint"], ["burn", "Burning/numb feet, both sides"], ["hot", "Hot red swollen foot in diabetic neuropathy"], ["isch", "Rest pain at night, cold foot, absent pulses"], ["trauma", "Injury with bone tenderness / unable to bear weight"]], (v, g) => {
        const a = v("age"), w = v("wk"), L = [];
        if (!n(a) || a < 16 || a > 110 || !n(w) || w < 0 || w > 520) return null;
        if (g("hot")) L.push("RED FLAG — Charcot foot (or infection): offload/immobilise, X-ray, urgent diabetic foot team.");
        if (g("isch")) L.push("RED FLAG — critical limb ischaemia: ABI/duplex, urgent vascular referral.");
        if (g("mtp")) L.push("Acute monoarthritis: gout likely but exclude septic arthritis (aspirate if febrile/unwell).");
        if (g("trauma")) L.push("Trauma: Ottawa foot rules → X-ray (navicular/5th MT tenderness, can't bear weight); consider Lisfranc (weight-bearing views).");
        if (g("mid") && !g("trauma")) L.push("Midfoot: Lisfranc injury, navicular stress fracture, tibialis posterior dysfunction (single heel-raise), arthritis.");
        if (g("heel")) L.push("Plantar heel: plantar fasciitis — calf/fascia stretching, footwear, insoles; consider calcaneal stress fracture (squeeze test).");
        if (g("post")) L.push("Posterior heel: Achilles tendinopathy — eccentric loading; exclude rupture (Thompson test); no steroid injection.");
        if (g("web")) L.push("Morton's neuroma: wider shoes, metatarsal pad; ultrasound; injection if persistent.");
        if (g("fore") && !g("web")) L.push("Forefoot: metatarsalgia, stress fracture (if new activity), hallux disorders — X-ray if focal bony tenderness.");
        if (g("burn")) L.push("Bilateral burning: peripheral neuropathy — glucose/HbA1c, B12, alcohol history, monofilament.");
        if (!L.length) L.push("Select the pain location/features.");
        if (w >= 12) L.push("Persistent > 12 weeks: imaging and podiatry/orthopaedic referral.");
        return L;
      });
    },
    nescalc(el, U) {
      build(el, U, "Night eating screener", [["pct", "Percentage of daily food eaten after evening meal (%)", "e.g. 30"], ["wake", "Nights per week waking to eat", "e.g. 3"], ["mo", "Duration (months)", "e.g. 6"]], [["aware", "Aware of eating episodes"], ["morn", "Morning anorexia / skips breakfast"], ["urge", "Strong urge to eat between dinner and sleep or at night"], ["insom", "Insomnia (onset or maintenance)"], ["belief", "Believes must eat to get back to sleep"], ["mood", "Depressed mood, worse in evening"], ["binge", "Large binges with loss of control"], ["hyp", "Taking zolpidem/other hypnotic"]], (v, g) => {
        const p = v("pct"), w = v("wake"), m = v("mo"), L = [];
        if (!n(p) || p < 0 || p > 100 || !n(w) || w < 0 || w > 7 || !n(m) || m < 0 || m > 600) return null;
        const core = p >= 25 || w >= 2;
        const assoc = ["morn", "urge", "insom", "belief", "mood"].filter(k => g(k)).length;
        if (!g("aware") && w > 0) { L.push("Not aware of night eating: suspect sleep-related eating disorder (parasomnia)" + (g("hyp") ? " — likely hypnotic-induced; stop/change hypnotic" : "") + "; sleep medicine referral."); return L; }
        L.push("Core criterion: " + (core ? "MET" : "not met") + " (" + p + "% after dinner; " + w + " night awakenings/week). Associated features: " + assoc + "/5 (need ≥ 3). Duration " + m + " months (need ≥ 3).");
        L.push(core && assoc >= 3 && m >= 3 && g("aware") ? "Meets proposed NES criteria: psychoeducation, regular daytime meals, sleep hygiene, adapted CBT; consider SSRI (sertraline); screen mood, HbA1c, weight." : "Criteria not fully met — monitor with food/sleep diary; NEQ questionnaire.");
        if (g("binge")) L.push("Binges with loss of control: assess for binge eating disorder.");
        return L;
      });
    }
  });
})();
