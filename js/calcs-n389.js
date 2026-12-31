/* N-389 calculators: vestmcalc, tracheitiscalc, cmvrcalc, cabrcalc, cgdcalc */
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
    vestmcalc(el, U) {
      build(el, U, "Vestibular migraine criteria", [["eps", "Number of vertigo episodes", "e.g. 6"], ["dur", "Typical episode length (minutes)", "e.g. 120"], ["pct", "% of episodes with migraine features", "e.g. 60"], ["age", "Age (years)", "e.g. 34"]], [["hx", "Current or past migraine"], ["hear", "Fluctuating hearing loss/tinnitus/fullness"], ["pos", "Only seconds, with head position change"], ["focal", "Diplopia, dysarthria, weakness, ataxia or numbness"], ["vasc", "New vertigo with vascular risk factors"]], (v, g) => {
        const e = v("eps"), d = v("dur"), p = v("pct"), a = v("age"), L = [];
        if (!n(e) || e < 1 || e > 10000 || !n(d) || d <= 0 || d > 100000 || !n(p) || p < 0 || p > 100 || !n(a) || a < 2 || a > 110) return null;
        if (g("focal")) { L.push("Focal neurological features: urgent stroke assessment and imaging — not vestibular migraine until excluded."); return L; }
        if (g("vasc") && a >= 50) L.push("Age " + a + " with vascular risk: exclude posterior circulation TIA/stroke first.");
        if (g("pos")) L.push("Brief positional vertigo: do Dix–Hallpike for BPPV.");
        if (g("hear")) L.push("Hearing symptoms: audiometry — consider Ménière disease (can overlap).");
        const durOk = d >= 5 && d <= 4320, mig = g("hx");
        if (e >= 5 && durOk && mig && p >= 50) L.push("Meets definite vestibular migraine criteria (if not better explained): attack treatment, trigger control; preventive if frequent.");
        else if (e >= 5 && durOk && (mig || p >= 50)) L.push("Probable vestibular migraine (Bárány): treat as migraine and review.");
        else L.push("Criteria not met: " + [e < 5 ? "fewer than 5 episodes" : "", !durOk ? "duration outside 5 min–72 h" : "", !mig ? "no migraine history" : "", p < 50 ? "migraine features in under 50%" : ""].filter(x => x).join(", ") + ".");
        return L;
      });
    },
    tracheitiscalc(el, U) {
      build(el, U, "Bacterial tracheitis concern", [["temp", "Temperature (°C)", "e.g. 39.5"], ["spo2", "SpO2 on air (%)", "e.g. 93"], ["age", "Age (years)", "e.g. 4"]], [["croup", "Preceding croup/viral illness"], ["toxic", "Toxic appearance"], ["noresp", "Poor response to nebulised adrenaline"], ["secr", "Thick secretions/brassy cough"], ["drool", "Drooling, sitting forward, no cough"], ["tired", "Exhaustion, reduced consciousness or silent chest"]], (v, g) => {
        const t = v("temp"), s = v("spo2"), a = v("age"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(s) || s < 40 || s > 100 || !n(a) || a < 0 || a > 100) return null;
        if (g("tired") || s < 90) L.push("Imminent airway failure: oxygen, bag-mask ready, most senior airway help now.");
        if (g("drool")) L.push("Drooling and sitting forward: think epiglottitis — do not lie flat or examine throat.");
        let sc = (t >= 38.5 ? 1 : 0) + (g("toxic") ? 1 : 0) + (g("noresp") ? 1 : 0) + (g("secr") ? 1 : 0) + (g("croup") ? 1 : 0);
        if (sc >= 3) L.push("High concern for bacterial tracheitis (" + sc + "/5): keep calm, oxygen, anaesthesia/ENT for airway in theatre, IV anti-staphylococcal antibiotic + ceftriaxone, ICU.");
        else if (sc === 2) L.push("Possible bacterial tracheitis (2/5): senior review, close monitoring, low threshold for airway team.");
        else L.push("Low concern (" + sc + "/5): manage as croup; reassess if no response.");
        return L;
      });
    },
    cmvrcalc(el, U) {
      build(el, U, "CMV retinitis plan", [["cd4", "CD4 count (cells/µL)", "e.g. 30"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 80"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 1.8"], ["weeks", "Weeks of anti-CMV treatment so far", "e.g. 0"]], [["zone1", "Lesion near macula/optic disc (zone 1)"], ["art", "On ART"], ["inactive", "Lesions inactive on fundoscopy"], ["cd4hi", "CD4 above 100 for 3–6 months"]], (v, g) => {
        const c = v("cd4"), cr = v("crcl"), an = v("anc"), w = v("weeks"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(cr) || cr <= 0 || cr > 200 || !n(an) || an < 0 || an > 50 || !n(w) || w < 0 || w > 1000) return null;
        if (an < 0.5) L.push("Neutrophils under 0.5: hold/reduce valganciclovir, consider G-CSF or foscarnet — specialist.");
        if (cr < 60) L.push("CrCl " + cr + ": reduce valganciclovir dose per label (renal table).");
        if (w < 3) { L.push("Induction: valganciclovir 900 mg twice daily with food for 14–21 days" + (cr < 60 ? " (renally adjusted)" : "") + "; blood count twice weekly."); if (g("zone1")) L.push("Zone 1: add intravitreal ganciclovir/foscarnet now."); }
        else if (g("inactive") && g("art") && g("cd4hi") && w >= 12) L.push("Stopping criteria met: may stop maintenance; fundoscopy every 3 months.");
        else L.push("Maintenance: valganciclovir 900 mg once daily; blood count weekly; fundoscopy monthly.");
        if (!g("art")) L.push("Not on ART: start within 2 weeks of anti-CMV therapy.");
        if (c >= 100 && !g("cd4hi")) L.push("CD4 now " + c + ": keep maintenance until above 100 for 3–6 months.");
        return L;
      });
    },
    cabrcalc(el, U) {
      build(el, U, "Corneal abrasion", [["va", "Visual acuity line lost vs other eye (lines)", "e.g. 1"], ["size", "Abrasion size (% of cornea)", "e.g. 10"]], [["lens", "Contact lens wearer"], ["veg", "Plant/vegetable matter or farm injury"], ["pen", "Irregular pupil, Seidel positive, or hyphaema"], ["chem", "Chemical exposure"], ["infil", "White infiltrate/opacity"], ["hv", "High-velocity injury (hammering, grinding)"], ["lines", "Vertical linear scratches"]], (v, g) => {
        const va = v("va"), s = v("size"), L = [];
        if (!n(va) || va < 0 || va > 20 || !n(s) || s < 0 || s > 100) return null;
        if (g("chem")) { L.push("Chemical injury: irrigate at least 15–30 minutes until pH neutral, then urgent ophthalmology."); return L; }
        if (g("pen")) { L.push("Possible penetrating injury: shield (no pressure), no drops, nil by mouth, urgent ophthalmology."); return L; }
        if (g("hv")) L.push("High-velocity injury: X-ray/CT orbit for intraocular foreign body.");
        if (g("infil")) L.push("Infiltrate: keratitis — same-day ophthalmology, scrape for culture.");
        if (va >= 2) L.push("Vision reduced by " + va + " lines: ophthalmology review.");
        if (g("lines")) L.push("Linear scratches: evert upper lid and remove subtarsal foreign body.");
        L.push(g("lens") ? "Contact lens: antipseudomonal drops (ciprofloxacin 0.3%), no lens until healed, review daily." : "Chloramphenicol or erythromycin ointment 4 times daily for 3–5 days.");
        L.push("Oral analgesia; no patch; never prescribe topical anaesthetic.");
        if (s > 25 || g("veg") || g("lens")) L.push("Review in 24 hours" + (g("veg") ? " (fungal risk)" : "") + ".");
        else L.push("Review if not clearly better in 48 hours.");
        return L;
      });
    },
    cgdcalc(el, U) {
      build(el, U, "CGD prophylaxis", [["wt", "Weight (kg)", "e.g. 18"]], [["dhr", "Abnormal DHR/NBT test"], ["fever", "Fever with lung nodules or pneumonia"], ["liver", "Liver abscess"], ["bcg", "Severe/disseminated BCG reaction"], ["sib", "Affected sibling or maternal male relative"]], (v, g) => {
        const w = v("wt"), L = [];
        if (!n(w) || w < 1 || w > 200) return null;
        if (!g("dhr")) L.push((g("bcg") || g("sib") || g("liver")) ? "Features suggest CGD: request DHR flow cytometry (or NBT) and refer to immunology." : "Diagnosis not confirmed: DHR test if recurrent deep infections.");
        const tmp = Math.min(Math.round(w * 5), 320), itr = Math.min(Math.round(w * 5), 200);
        L.push("Co-trimoxazole: trimethoprim " + tmp + " mg/day in 2 doses (5 mg/kg/day, max 320 mg).");
        L.push("Itraconazole: " + itr + " mg once daily (5 mg/kg, max 200 mg), with food; check levels.");
        if (g("fever")) L.push("Fever with lung lesions: assume Aspergillus — CT chest, bronchoscopy, voriconazole.");
        if (g("liver")) L.push("Liver abscess: drainage/culture, prolonged antibiotics; specialist may add steroids.");
        if (g("dhr")) L.push("Confirmed CGD: avoid BCG and live oral typhoid; refer for stem cell transplant assessment; screen family.");
        return L;
      });
    }
  });
})();
