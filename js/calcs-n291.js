/* N-291 calculators: chemeyecalc, nystagcalc, lidmalcalc, hnanacalc, cyclocalc. Sources on each page (EyeWiki/RCOphth, HINTS recalled, AAO recalled, CDC hymenolepiasis, CDC cyclosporiasis). */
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
    chemeyecalc(el, U) {
      build(el, U, "Chemical eye injury tool", [["ph", "Current conjunctival pH", "e.g. 9"], ["vol", "Volume irrigated so far (L)", "e.g. 0.5"], ["clock", "Limbal ischaemia (clock hours, 0–12)", "e.g. 3"]], [["alkali", "Alkali (lime, cement, cleaner)"], ["particles", "Particles seen/possible"], ["haze", "Corneal haze (iris details blurred)"], ["epi", "Corneal epithelial defect"], ["iop", "IOP raised"]], (v, g) => {
        const p = v("ph"), vo = v("vol"), c = v("clock"), L = [];
        if (!n(p) || p < 0 || p > 14 || !n(vo) || vo < 0 || vo > 50 || !n(c) || c < 0 || c > 12) return null;
        if (p < 6.8 || p > 7.4 || vo < 1) L.push("CONTINUE IRRIGATION" + (vo < 1 ? " (≥ 1 L needed; " + vo + " L so far)" : "") + " until pH 7.0–7.2; recheck every 15 min for > 1 h.");
        else L.push("pH " + p + " neutral: recheck in 15 min (rebound means resume irrigation).");
        if (g("particles") || g("alkali")) L.push("Evert lids (double eversion), sweep fornices for particles.");
        const grade = c > 6 ? "IV (Roper-Hall: > 1/2 limbal ischaemia) — very poor prognosis" : c > 3 || g("haze") ? "III — guarded prognosis" : c > 0 ? "II — good prognosis" : g("epi") ? "I — good prognosis" : "I";
        L.push("Estimated grade " + grade + ".");
        L.push(c > 0 || g("haze") ? "URGENT ophthalmology today: antibiotic, cycloplegic, steroid (specialist), ascorbate/citrate" + (g("alkali") ? ", doxycycline" : "") + "; amniotic membrane if severe." : "Ophthalmology review within 24 h; chloramphenicol drops, lubricants.");
        if (g("iop")) L.push("Raised IOP: timolol ± acetazolamide.");
        return L;
      });
    },
    nystagcalc(el, U) {
      build(el, U, "Nystagmus localisation tool", [["age", "Age (years)", "e.g. 60"], ["hrs", "Hours since symptom onset (0 if chronic)", "e.g. 6"]], [["contin", "Continuous vertigo (acute vestibular syndrome)"], ["impulse", "Head impulse test NORMAL"], ["change", "Direction-changing gaze-evoked nystagmus"], ["vert", "Pure vertical or torsional nystagmus"], ["skew", "Skew deviation on cover test"], ["neuro", "Other neuro signs (ataxia, dysarthria, weakness, diplopia)"], ["fix", "Suppressed by fixation"], ["posit", "Only on positioning (Dix–Hallpike), fatigues"], ["drug", "On phenytoin/carbamazepine/alcohol/lithium"], ["infant", "Onset in infancy"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 100000) return null;
        if (g("infant") || a < 2) { L.push("Infantile nystagmus: urgent ophthalmology (albinism, cataract, optic nerve, retinal dystrophy); MRI if spasmus nutans or neuro signs."); return L; }
        const central = g("change") || g("vert") || g("skew") || g("neuro") || (g("contin") && g("impulse"));
        if (g("posit") && !central) L.push("BPPV pattern: Epley/repositioning manoeuvre.");
        if (central) L.push("CENTRAL features (" + [g("change") ? "direction-changing" : "", g("vert") ? "vertical/torsional" : "", g("skew") ? "skew" : "", g("neuro") ? "neuro signs" : "", g("contin") && g("impulse") ? "normal head impulse in AVS" : ""].filter(Boolean).join(", ") + "): treat as posterior circulation stroke — urgent MRI with DWI" + (h > 0 && h <= 24 ? "; stroke pathway (thrombolysis window?)." : "."));
        else if (g("contin")) L.push("Peripheral pattern (abnormal impulse, unidirectional" + (g("fix") ? ", suppressed by fixation" : "") + "): vestibular neuritis likely; vestibular rehabilitation.");
        if (g("drug")) L.push("Drug-induced gaze-evoked nystagmus: check levels.");
        if (!L.length) L.push("Characterise direction, fixation effect and associated signs.");
        L.push("Consider thiamine if alcohol use/malnutrition (Wernicke's).");
        return L;
      });
    },
    lidmalcalc(el, U) {
      build(el, U, "Eyelid malposition tool", [["age", "Age (years)", "e.g. 72"], ["snap", "Snap-back time (seconds)", "e.g. 2"]], [["inturn", "Lid margin turned in / lashes touching cornea"], ["outturn", "Lid margin turned out / watering"], ["scar", "Conjunctival scarring (trachoma, burns, SJS)"], ["vii", "Facial nerve weakness"], ["ulcer", "Corneal ulcer/staining"], ["poorbell", "Poor eye closure or Bell's phenomenon"], ["lesion", "Lid lump/notch/lash loss"]], (v, g) => {
        const a = v("age"), s = v("snap"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s < 0 || s > 60) return null;
        const lax = s > 1;
        if (g("inturn")) L.push("Entropion" + (g("scar") ? " (cicatricial — trachoma/burn/SJS; trichiasis surgery)" : lax ? " (involutional — lid laxity)" : "") + ": tape lid down and out, lubricants; surgery (everting sutures / lateral tarsal strip).");
        if (g("outturn")) L.push("Ectropion" + (g("vii") ? " (paralytic — facial palsy)" : lax ? " (involutional)" : "") + ": lubricants, tape up and out; surgery (lateral tarsal strip ± medial spindle).");
        if (lax) L.push("Snap-back " + s + " s: horizontal lid laxity present.");
        if (g("ulcer") || (g("vii") && g("poorbell"))) L.push("URGENT ophthalmology: corneal ulcer/exposure risk.");
        if (g("vii")) L.push("Facial palsy: lubricating ointment at night, taping; consider gold weight/tarsorrhaphy.");
        if (g("lesion")) L.push("Lid lesion: biopsy (basal cell carcinoma most common).");
        if (!L.length) L.push("Tick findings.");
        return L;
      });
    },
    hnanacalc(el, U) {
      build(el, U, "Dwarf tapeworm treatment tool", [["age", "Age (years)", "e.g. 8"], ["wt", "Weight (kg)", "e.g. 25"]], [["immuno", "Immunocompromised"], ["persist", "Eggs persist after previous treatment"], ["house", "Other household/institution cases"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 3 || w > 250) return null;
        L.push("Praziquantel 25 mg/kg ≈ " + Math.round(w * 25) + " mg single dose" + (g("persist") || g("immuno") ? "; repeat after 10 days." : " (some repeat at 10 days for autoinfection)."));
        L.push("Alternative: nitazoxanide " + (a >= 12 ? "500 mg bd 3 days." : a >= 4 ? "200 mg bd 3 days (suspension)." : a >= 1 ? "100 mg bd 3 days (suspension)." : "— specialist advice under 1 year."));
        if (g("house")) L.push("Screen and treat household/institution contacts.");
        L.push("Repeat stool microscopy 1 month after treatment; hand hygiene.");
        return L;
      });
    },
    cyclocalc(el, U) {
      build(el, U, "Cyclosporiasis treatment tool", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"], ["days", "Days of diarrhoea", "e.g. 14"]], [["hiv", "HIV/immunocompromised"], ["sulfa", "Sulfa allergy"], ["dehyd", "Signs of dehydration"], ["preg", "Pregnant (third trimester)"]], (v, g) => {
        const a = v("age"), w = v("wt"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 3 || w > 250 || !n(d) || d < 0 || d > 365) return null;
        if (d >= 7) L.push("Diarrhoea " + d + " days: request Cyclospora-specific test (modified acid-fast/PCR).");
        if (g("sulfa")) L.push("Sulfa allergy: ciprofloxacin 500 mg bd 7 days (modest activity) or nitazoxanide; weak evidence.");
        else {
          const dose = a >= 18 || w >= 40 ? "160/800 mg (1 DS tablet)" : Math.round(w * 5) + "/" + Math.round(w * 25) + " mg (5/25 mg/kg)";
          L.push("Co-trimoxazole " + dose + " twice daily for " + (g("hiv") ? "10 days (HIV: may need qds/longer, then secondary prophylaxis 3×/week)." : "7–10 days."));
        }
        if (g("preg")) L.push("Third trimester: specialist advice re co-trimoxazole near term.");
        if (g("dehyd")) L.push("Rehydrate: ORS or IV fluids.");
        L.push("Prevention: boil water; avoid unpeeled fruit/raw vegetables in endemic areas.");
        return L;
      });
    }
  });
})();
