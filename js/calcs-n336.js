/* N-336 calculators: etdcalc, aurhaemcalc, csfleakcalc, exostcalc, otomyccalc. Sources on each page (ETD consensus 2015/2019, MSD/Cochrane, CSF leak reviews, CMAJ, otomycosis studies). */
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
    etdcalc(el, U) {
      build(el, U, "Eustachian tube dysfunction tool", [["weeks", "Duration (weeks)", "e.g. 6"], ["age", "Age (years)", "e.g. 35"]], [["block", "Blocked/full ear, muffled hearing"], ["autoph", "Hears own voice/breathing loudly, better lying down"], ["unilat", "One side only with middle-ear effusion"], ["sudden", "Sudden hearing loss (within 72 h)"], ["rhin", "Rhinitis / recent cold"], ["typec", "Tympanogram type B or C"]], (v, g) => {
        const w = v("weeks"), a = v("age"), L = [];
        if (!n(w) || w < 0 || w > 1000 || !n(a) || a < 0 || a > 110) return null;
        if (g("sudden")) { L.push("Sudden hearing loss: do tuning forks/audiometry today — SSNHL is an emergency (steroids), not ETD."); return L; }
        if (g("unilat") && a >= 18) L.push("Adult unilateral effusion: nasendoscopy to exclude nasopharyngeal carcinoma.");
        if (g("autoph") && !g("block")) { L.push("Pattern suggests patulous ETD: reassure, hydrate, avoid decongestants; ENT if disabling."); return L; }
        if (!g("block") && !g("typec")) { L.push("Features of ETD not entered: examine ear, tympanogram."); return L; }
        L.push("Obstructive ETD likely" + (g("typec") ? " (supported by tympanogram)" : "") + ".");
        if (g("rhin")) L.push("Treat rhinitis: nasal steroid ± antihistamine; decongestant ≤ 5 days only.");
        L.push(w >= 12 ? "≥ 3 months: ENT referral (ETDQ-7; options include grommets or balloon dilation)." : "Autoinflation/Valsalva; review at 12 weeks.");
        return L;
      });
    },
    aurhaemcalc(el, U) {
      build(el, U, "Auricular haematoma tool", [["days", "Days since injury", "e.g. 2"]], [["fluct", "Fluctuant swelling of anterior pinna"], ["infect", "Redness, heat, fever, pus"], ["recur", "Re-accumulated after previous drainage"], ["anticoag", "Anticoagulant or bleeding disorder"], ["child", "Child with unclear mechanism"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 365) return null;
        if (g("child")) L.push("Unclear mechanism in a child: consider non-accidental injury.");
        if (!g("fluct")) { L.push("No fluctuant collection: likely bruising — analgesia, review in 24–48 h."); return L; }
        if (d > 7) L.push("Over 7 days: may be organised — ENT/plastics for open evacuation.");
        else L.push(g("recur") ? "Recurrent: incision and drainage with bolster (or ENT for open debridement)." : "Drain now: incision and drainage preferred; conforming bolster/pressure dressing.");
        if (g("infect")) L.push("Infected: drain, antipseudomonal antibiotic (e.g. ciprofloxacin), urgent ENT.");
        if (g("anticoag")) L.push("Bleeding risk: check coagulation, closer review.");
        L.push("Review at 24 h; no contact sport until healed; headgear.");
        return L;
      });
    },
    csfleakcalc(el, U) {
      build(el, U, "CSF rhinorrhoea tool", [["days", "Days of leak", "e.g. 5"], ["bmi", "BMI (kg/m²)", "e.g. 32"]], [["clear", "Clear watery unilateral drip, worse leaning forward"], ["trauma", "After head/facial trauma"], ["surg", "After sinus/pituitary/skull-base surgery"], ["b2t", "Beta-2 transferrin positive"], ["mening", "Fever, neck stiffness, confusion"], ["ich", "Headache, papilloedema, pulsatile tinnitus"]], (v, g) => {
        const d = v("days"), b = v("bmi"), L = [];
        if (!n(d) || d < 0 || d > 3650 || !n(b) || b < 10 || b > 80) return null;
        if (g("mening")) L.push("Possible meningitis: blood cultures, LP if safe, IV antibiotics now.");
        if (!g("clear") && !g("b2t")) { L.push("Not typical of CSF leak: consider rhinitis."); return L; }
        L.push(g("b2t") ? "Confirmed CSF leak: HRCT skull base ± MRI cisternography; ENT/neurosurgery." : "Suspected leak: collect fluid for beta-2 transferrin; HRCT skull base.");
        if (g("trauma") && !g("surg")) L.push(d <= 10 ? "Traumatic: conservative — head up, no nose-blowing/straining, stool softener; most close by 7–10 days." : "Traumatic leak > 10 days: surgical repair.");
        else L.push("Spontaneous/iatrogenic: usually endoscopic repair.");
        if (g("ich") || (!g("trauma") && !g("surg") && b >= 30)) L.push("Possible raised ICP (BMI " + b + "): fundoscopy, consider acetazolamide, weight loss.");
        L.push("Pneumococcal vaccination; no routine prophylactic antibiotics.");
        return L;
      });
    },
    exostcalc(el, U) {
      build(el, U, "Ear canal exostoses tool", [["occl", "Canal occlusion (%)", "e.g. 60"], ["oe", "Otitis externa episodes per year", "e.g. 1"]], [["bilat", "Bilateral, multiple, broad-based"], ["chl", "Conductive hearing loss on audiometry"], ["water", "Ongoing cold-water/wind exposure"]], (v, g) => {
        const o = v("occl"), e = v("oe"), L = [];
        if (!n(o) || o < 0 || o > 100 || !n(e) || e < 0 || e > 50) return null;
        if (!g("bilat")) L.push("Single/unilateral lesion: consider osteoma or other mass — ENT/imaging.");
        if (o >= 90 || g("chl") || e >= 3) L.push("Surgical referral: " + [o >= 90 ? "occlusion " + o + "%" : "", g("chl") ? "conductive loss" : "", e >= 3 ? e + " infections/year" : ""].filter(Boolean).join(", ") + ".");
        else L.push("Observe (occlusion " + o + "%); treat wax/infections with microsuction and drops.");
        if (g("water")) L.push("Earplugs, hood/cap to slow progression and prevent recurrence after surgery.");
        return L;
      });
    },
    otomyccalc(el, U) {
      build(el, U, "Otomycosis treatment tool", [["weeks", "Weeks of symptoms", "e.g. 2"]], [["debris", "Black/grey/white fungal debris or hyphae"], ["abx", "Recent antibiotic/steroid ear drops"], ["perf", "Perforated drum (or not visible)"], ["dm", "Diabetes / immunosuppression"], ["pain", "Severe pain, granulation, cranial nerve palsy"], ["recur", "Recurrent episode"]], (v, g) => {
        const w = v("weeks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("pain") && g("dm")) { L.push("Diabetic/immunosuppressed with severe pain: exclude necrotising otitis externa — urgent ENT, ESR/CRP, CT."); return L; }
        if (!g("debris")) { L.push("No fungal debris entered: consider bacterial otitis externa or eczema."); return L; }
        L.push("Aural toilet (microsuction/dry mop) first" + (g("abx") ? "; stop antibacterial drops" : "") + ".");
        L.push(g("perf") ? "Drum perforated/unseen: ENT — clotrimazole solution commonly used; avoid ototoxic drops." : "Clotrimazole 1% drops 2–3 times daily for 14–21 days; keep ear dry.");
        if (g("recur") || g("dm")) L.push("Check glucose, stop cotton buds; consider culture; oral antifungal only if refractory (specialist).");
        return L;
      });
    }
  });
})();
