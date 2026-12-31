/* N-391 calculators: pcgcalc, toncalc, socalc, vkhcalc, leucalc */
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
    pcgcalc(el, U) {
      build(el, U, "Congenital glaucoma features", [["age", "Age (months)", "e.g. 4"], ["cd", "Horizontal corneal diameter (mm), larger eye", "e.g. 12.5"]], [["tear", "Watering"], ["photo", "Photophobia"], ["bleph", "Squeezing lids (blepharospasm)"], ["haze", "Corneal haze or cloudiness"], ["sticky", "Sticky discharge with clear cornea"], ["asym", "One eye visibly larger"]], (v, g) => {
        const a = v("age"), d = v("cd"), L = [];
        if (!n(a) || a < 0 || a > 216 || !n(d) || d < 5 || d > 20) return null;
        const lim = a < 1 ? 11 : a < 12 ? 12 : 13;
        const big = d > lim, triad = (g("tear") ? 1 : 0) + (g("photo") ? 1 : 0) + (g("bleph") ? 1 : 0);
        if (big) L.push("Corneal diameter " + d + " mm exceeds about " + lim + " mm for age: suspect buphthalmos.");
        if (g("haze") || big || g("photo") || triad >= 2 || g("asym")) L.push("Features of congenital glaucoma: urgent paediatric ophthalmology referral for examination under anaesthesia (pressure, gonioscopy, disc).");
        else if (g("tear") || g("sticky")) L.push("Watering/sticky eye with clear normal cornea and no photophobia: likely nasolacrimal duct obstruction — massage, review; refer if haze or photophobia appear.");
        else L.push("No features selected.");
        if (L.length && (g("haze") || big)) L.push("While awaiting surgery: timolol 0.25% (watch for apnoea/bradycardia) ± oral acetazolamide on specialist advice; avoid brimonidine under 2 years.");
        return L;
      });
    },
    toncalc(el, U) {
      build(el, U, "Traumatic optic neuropathy", [["gcs", "GCS", "e.g. 15"], ["va", "Vision: lines lost vs other eye (0–10; 10 = no light)", "e.g. 4"]], [["rapd", "Relative afferent pupillary defect"], ["tense", "Proptosis with tense orbit or high IOP"], ["pen", "Penetrating injury"], ["frag", "CT: bone fragment in optic canal"], ["fundus", "Abnormal fundus/no red reflex"]], (v, g) => {
        const gc = v("gcs"), va = v("va"), L = [];
        if (!n(gc) || gc < 3 || gc > 15 || !n(va) || va < 0 || va > 10) return null;
        if (g("tense")) { L.push("Possible retrobulbar haemorrhage: lateral canthotomy and cantholysis now (within 90 minutes), then imaging."); return L; }
        if (g("pen")) L.push("Penetrating injury: shield, no pressure, urgent ophthalmology/neurosurgery.");
        if (g("fundus")) L.push("Abnormal fundus: consider globe injury, retinal detachment or vitreous haemorrhage.");
        if (g("rapd") && !g("fundus")) L.push("RAPD with normal-looking eye: traumatic optic neuropathy likely — CT orbit/optic canal fine cuts.");
        if (g("frag")) L.push("Bone fragment impinging canal: specialist discussion about decompression.");
        L.push(gc < 13 ? "Significant head injury (GCS " + gc + "): do NOT give high-dose steroids (CRASH: higher mortality)." : "Observation with serial vision checks is reasonable; high-dose steroids are not recommended.");
        if (va >= 10) L.push("No light perception: poor but not hopeless prognosis; some recover spontaneously.");
        return L;
      });
    },
    socalc(el, U) {
      build(el, U, "Sympathetic ophthalmia check", [["wk", "Weeks since penetrating injury/surgery", "e.g. 8"], ["wt", "Weight (kg)", "e.g. 60"]], [["photo", "Photophobia or blurred near vision in fellow eye"], ["both", "Inflammation in both eyes"], ["hyp", "Hypopyon/pain in injured eye only"], ["blind", "Injured eye blind and disorganised"], ["inf", "TB or syphilis excluded"]], (v, g) => {
        const w = v("wk"), wt = v("wt"), L = [];
        if (!n(w) || w < 0 || w > 5000 || !n(wt) || wt < 2 || wt > 250) return null;
        if (g("hyp") && !g("both")) L.push("One-eye pain/hypopyon after injury: think endophthalmitis — same-day ophthalmology, vitreous tap, intravitreal antibiotics.");
        if (g("blind") && w <= 2 && !g("both")) L.push("Blind disorganised eye within 2 weeks: discuss enucleation to reduce (not eliminate) risk; prophylactic steroids do not prevent SO.");
        if (g("photo") || g("both")) {
          L.push("Possible sympathetic ophthalmia: urgent ophthalmology.");
          L.push(g("inf") ? "Prednisolone " + Math.round(Math.min(wt * 1, 80)) + "–" + Math.round(Math.min(wt * 1.5, 100)) + " mg/day (1–1.5 mg/kg), slow taper; early steroid-sparing therapy." : "Exclude TB and syphilis before high-dose steroids (specialist may start urgently).");
          if (w > 52) L.push("Over a year after injury: SO can still occur.");
        }
        if (!L.length) L.push("No features selected: advise urgent review if fellow eye becomes red, painful, light-sensitive or blurred.");
        return L;
      });
    },
    vkhcalc(el, U) {
      build(el, U, "VKH assessment", [["wt", "Weight (kg)", "e.g. 55"]], [["trauma", "Penetrating injury or eye surgery before"], ["bil", "Both eyes affected"], ["srd", "Serous retinal detachments"], ["neuro", "Headache, meningism or tinnitus"], ["skin", "Vitiligo, poliosis or alopecia"], ["sunset", "Sunset-glow fundus"], ["inf", "TB and syphilis excluded"]], (v, g) => {
        const w = v("wt"), L = [];
        if (!n(w) || w < 5 || w > 250) return null;
        if (g("trauma")) { L.push("Trauma/surgery history: consider sympathetic ophthalmia rather than VKH."); return L; }
        if (!["bil","srd","neuro","skin","sunset"].some(k => g(k))) { L.push("Select the eye, neurological and skin features present."); return L; }
        if (!g("bil")) { L.push("VKH is bilateral: one-eye disease suggests another cause."); return L; }
        if (g("srd") || g("neuro")) L.push("Early-stage VKH features (bilateral serous detachments ± neurological signs).");
        if (g("sunset") || g("skin")) L.push("Late-stage features (depigmentation): chronic/recurrent VKH.");
        if (!g("srd") && !g("neuro") && !g("sunset") && !g("skin")) { L.push("Bilateral uveitis without VKH-specific features: broad uveitis work-up."); return L; }
        L.push(g("inf") ? "Prednisolone " + Math.round(w) + "–" + Math.round(Math.min(w * 1.5, 100)) + " mg/day (or IV methylprednisolone 1 g × 3 days if severe), taper over ≥ 6 months; add early steroid-sparing agent." : "Screen TB (IGRA/chest X-ray) and syphilis first; treat latent TB alongside steroids.");
        return L;
      });
    },
    leucalc(el, U) {
      build(el, U, "Leukocoria referral", [["age", "Age (months)", "e.g. 14"]], [["white", "White reflex or visible white mass"], ["yellow", "Yellow reflex"], ["asym", "Dim or unequal reflex only"], ["squint", "Squint"], ["red", "Red, painful or enlarged eye"], ["fh", "Family history of retinoblastoma"], ["preterm", "Born preterm"], ["photo", "White glow in photos only"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 216) return null;
        const urgent = g("white") || g("red") || g("fh");
        if (urgent) L.push("Urgent ophthalmology (within days): exclude retinoblastoma — B-scan ultrasound, examination under anaesthesia, MRI (not CT).");
        else if (g("yellow") || g("asym") || g("squint") || g("photo")) L.push("Refer to paediatric ophthalmology within 1 week.");
        else L.push("No abnormal finding selected: repeat red reflex at each visit until age 3.");
        const c = [];
        if (a <= 3) c.push("congenital cataract (surgery in first weeks)");
        if (a >= 6 && a <= 60) c.push("retinoblastoma");
        if (g("yellow") || a > 36) c.push("Coats disease");
        if (g("preterm")) c.push("retinopathy of prematurity");
        if (a > 24) c.push("toxocariasis");
        if (c.length && L[0].indexOf("Normal") < 0) L.push("Think of: " + c.join(", ") + ".");
        if (g("fh")) L.push("Family history: screen siblings too.");
        return L;
      });
    }
  });
})();
