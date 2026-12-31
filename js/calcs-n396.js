/* N-396 calculators: fescalc, bpescalc, harcalc, tbecalc, ossncalc */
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
    fescalc(el, U) {
      build(el, U, "Floppy eyelid assessment", [["bmi", "BMI (kg/m²)", "e.g. 34"], ["neck", "Neck circumference (cm)", "e.g. 43"], ["age", "Age (years)", "e.g. 52"]], [["evert", "Upper lid everts with minimal pull"], ["morning", "Redness/mucus worse on waking"], ["snore", "Loud snoring"], ["tired", "Daytime tiredness"], ["apnoea", "Observed apnoeas"], ["bp", "High blood pressure"], ["male", "Male"], ["kc", "Keratoconus"]], (v, g) => {
        const b = v("bmi"), nk = v("neck"), a = v("age"), L = [];
        if (!n(b) || b < 10 || b > 90 || !n(nk) || nk < 20 || nk > 80 || !n(a) || a < 1 || a > 110) return null;
        const sb = ["snore", "tired", "apnoea", "bp", "male"].filter(k => g(k)).length + (b > 35 ? 1 : 0) + (a > 50 ? 1 : 0) + (nk > 40 ? 1 : 0);
        if (g("evert")) L.push("Lax upper lid" + (g("morning") ? " with morning symptoms" : "") + ": floppy eyelid syndrome likely — night shield or taping, lubricant ointment.");
        else L.push("Lid laxity not confirmed: consider other causes of chronic conjunctivitis.");
        L.push("STOP-BANG " + sb + "/8: " + (sb >= 5 ? "high OSA risk — sleep study." : sb >= 3 ? "intermediate OSA risk — sleep study advised." : "low OSA risk."));
        if (g("kc")) L.push("Keratoconus: discourage eye rubbing; corneal topography follow-up.");
        if (g("evert")) L.push("Persistent after 2–3 months of OSA treatment + shield: lid-tightening surgery referral.");
        return L;
      });
    },
    bpescalc(el, U) {
      build(el, U, "BPES priorities", [["age", "Age (years)", "e.g. 2"]], [["axis", "Lid covers pupil / chin-up posture"], ["ambly", "Amblyopia or squint found"], ["female", "Female"], ["irreg", "Irregular or absent periods"], ["conf", "FOXL2 variant / family history"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        if (g("axis") && a < 18) L.push("Visual axis blocked: early ptosis surgery to prevent deprivation amblyopia.");
        if (g("ambly")) L.push("Amblyopia/squint: glasses and patching now; frequent review.");
        if (a < 3 && !g("axis")) L.push("Plan canthoplasty at about 3–5 years, ptosis repair about 1 year later; amblyopia checks every 3–6 months.");
        else if (a >= 3 && a <= 6 && !g("axis")) L.push("Age " + a + ": suitable for medial canthoplasty now, ptosis repair ~1 year later.");
        if (g("female") && a >= 10) L.push(g("irreg") ? "Irregular/absent periods: FSH, oestradiol, AMH — POI (type I); HRT and fertility counselling." : "Monitor periods; FSH/AMH if irregular (type I risk).");
        if (g("conf")) L.push("Genetic counselling: 50% chance of passing on.");
        if (!L.length) L.push("Routine eye and lid review.");
        return L;
      });
    },
    harcalc(el, U) {
      build(el, U, "Altitude vision problem", [["alt", "Current altitude (m)", "e.g. 5000"], ["spo2", "SpO₂ (%)", "e.g. 82"]], [["blur", "Blurred or central patchy vision"], ["head", "Headache"], ["ataxia", "Unsteady walking (heel-toe)"], ["conf", "Confusion or drowsiness"], ["fundus", "Retinal haemorrhages seen"], ["nsaid", "Taking NSAIDs or anticoagulant"]], (v, g) => {
        const a = v("alt"), s = v("spo2"), L = [];
        if (!n(a) || a < 0 || a > 9000 || !n(s) || s < 30 || s > 100) return null;
        if (g("ataxia") || g("conf")) { L.push("Ataxia/confusion at " + a + " m: HACE — descend now, oxygen, dexamethasone, hyperbaric bag if descent delayed."); return L; }
        if (g("blur")) L.push("Visual symptoms: likely macular involvement — descend, eye examination; do not go higher.");
        else if (g("fundus")) L.push("Asymptomatic retinal haemorrhages: common above ~5,000 m; avoid further ascent until reviewed if extensive.");
        if (g("head") && a >= 2500) L.push("Headache at altitude: assess for acute mountain sickness; rest, analgesia, no further ascent.");
        if (s < 80) L.push("SpO₂ " + s + "%: hypoxaemia — oxygen/descent.");
        if (g("nsaid")) L.push("NSAIDs/anticoagulant may increase retinal bleeding risk.");
        if (!L.length) L.push(a >= 3000 ? "No warning signs: ascend gradually (300–500 m/day sleeping altitude above 3,000 m), acetazolamide prophylaxis if advised." : "Low altitude: altitude retinopathy unlikely — look for another cause.");
        return L;
      });
    },
    tbecalc(el, U) {
      build(el, U, "Tick-borne encephalitis", [["days", "Days since tick bite / exposure", "e.g. 14"], ["age", "Age (years)", "e.g. 45"]], [["endemic", "Exposure in endemic area (Europe, Russia, NE China, Japan, Mongolia)"], ["milk", "Raw goat/sheep/cow milk"], ["biph", "Fever settled then returned"], ["neuro", "Meningism, confusion, tremor or weakness"], ["em", "Expanding red rash (erythema migrans)"], ["vacc", "TBE (or other flavivirus) vaccinated"]], (v, g) => {
        const d = v("days"), a = v("age"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(a) || a < 0 || a > 110) return null;
        if (!g("endemic") && !g("milk")) { L.push("No endemic exposure: TBE unlikely — usual encephalitis work-up."); return L; }
        if (d > 35) L.push("Exposure " + d + " days ago: beyond usual incubation (about 7–28 days) — TBE less likely.");
        if (g("neuro")) {
          L.push("Neurological phase" + (g("biph") ? " after biphasic course" : "") + ": serum + CSF TBE IgM, CSF analysis, MRI; HSV PCR and aciclovir until negative.");
          if (a >= 50) L.push("Age ≥ 50: higher risk of severe disease — close monitoring.");
        } else L.push("Febrile phase: serology often negative now — PCR if available; repeat serology if neurological symptoms appear.");
        if (g("em")) L.push("Erythema migrans: Lyme disease — doxycycline.");
        if (g("vacc")) L.push("Vaccinated: IgG cross-reacts — rely on IgM, rising titres, CSF antibody index.");
        return L;
      });
    },
    ossncalc(el, U) {
      build(el, U, "Ocular surface lesion", [["age", "Age (years)", "e.g. 35"], ["clock", "Limbal extent (clock hours)", "e.g. 3"], ["base", "Basal diameter (mm)", "e.g. 8"]], [["gel", "Gelatinous, papilliform or white (keratin)"], ["vessels", "Feeder or intrinsic vessels"], ["fast", "Rapid growth or recurrence after surgery"], ["fixed", "Fixed to globe / intraocular signs"], ["hiv", "HIV positive"], ["hivunk", "HIV status unknown"]], (v, g) => {
        const a = v("age"), c = v("clock"), b = v("base"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(c) || c < 0 || c > 12 || !n(b) || b < 0 || b > 40) return null;
        const flags = ["gel", "vessels", "fast"].filter(k => g(k)).length + (a < 50 ? 1 : 0);
        if (flags >= 2 || g("fixed")) L.push("Suspicious for OSSN (" + flags + " red flags): refer to eye surgeon — excision with histology.");
        else L.push("Few red flags: may be pterygium/pinguecula — monitor with photographs; refer if changing.");
        if (g("fixed")) L.push("Fixed/intraocular signs: invasive disease — imaging, oncology, possible enucleation/exenteration.");
        else if (flags >= 2 && c > 0 && (c <= 4 && b <= 15)) L.push("Size " + c + " clock hours, " + b + " mm: suitable for no-touch excision + double cryotherapy, then adjuvant topical 5-FU.");
        else if (flags >= 2 && (c > 4 || b > 15)) L.push("Large lesion: topical chemotherapy (5-FU/MMC/interferon) to shrink before surgery.");
        if (g("hivunk")) L.push("Offer HIV test.");
        if (g("hiv")) L.push("HIV: ART optimisation; higher recurrence — follow up every 3 months.");
        return L;
      });
    }
  });
})();
