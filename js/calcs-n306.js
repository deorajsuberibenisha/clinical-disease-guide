/* N-306 calculators: stgdcalc, coatscalc, pfvcalc, vsscalc, cogancalc. Sources on each page (BJO 2023 Stargardt, AAO Coats/Shields, PEDIG PFV, ICHD-3 VSS, Cogan reviews). */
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
    stgdcalc(el, U) {
      build(el, U, "Stargardt tool", [["age", "Age (years)", "e.g. 14"], ["va", "Better-eye acuity (Snellen denominator, e.g. 36 for 6/36)", "e.g. 24"]], [["flecks", "Macular flecks/atrophy on FAF/OCT"], ["gene", "Biallelic ABCA4 variants"], ["vita", "Taking vitamin A supplements"], ["smoke", "Smoker"], ["school", "In school/university"], ["drive", "Wishes to drive"]], (v, g) => {
        const a = v("age"), va = v("va"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(va) || va < 5 || va > 600) return null;
        if (g("gene")) L.push("Stargardt disease confirmed (ABCA4).");
        else if (g("flecks")) L.push("Phenotype suggests Stargardt — ABCA4 genetic testing.");
        else L.push("Consider OCT/FAF for unexplained central vision loss.");
        if (va >= 60) L.push("Acuity 6/" + va + ": severe sight impairment range — low-vision registration.");
        else if (va >= 18) L.push("Acuity 6/" + va + ": low-vision aids, magnification, eccentric viewing training.");
        if (g("vita")) L.push("Stop vitamin A supplements (normal diet fine).");
        if (g("smoke")) L.push("Stop smoking.");
        if (g("school")) L.push("Education support: large print, seating, exam extra time.");
        if (g("drive")) L.push("Check national driving vision standard (6/12 typical) — acuity 6/" + va + (va > 12 ? " fails." : " may pass; fields needed."));
        L.push("UV-protective sunglasses; genetic counselling (AR, 25% sibling risk); trial registries.");
        return L;
      });
    },
    coatscalc(el, U) {
      build(el, U, "Coats tool", [["age", "Age (years)", "e.g. 6"]], [["calc", "Calcification on ultrasound/CT"], ["tel", "Retinal telangiectasia"], ["exud", "Exudation"], ["fovea", "Foveal exudate"], ["srf", "Subretinal fluid/exudative RD"], ["total", "Total retinal detachment"], ["glauc", "Raised IOP/neovascular glaucoma"], ["blind", "Blind painful eye"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("calc")) { L.push("Calcification: treat as retinoblastoma until proven otherwise — urgent ocular oncology."); return L; }
        let st = 0, lab = "";
        if (g("tel")) { st = 1; lab = "1"; }
        if (g("exud")) { st = 2; lab = g("fovea") ? "2B" : "2A"; }
        if (g("srf")) { st = 3; lab = g("total") ? "3B" : "3A"; }
        if (g("glauc")) { st = 4; lab = "4"; }
        if (g("blind")) { st = 5; lab = "5"; }
        if (!st) { L.push("No Coats features entered."); return L; }
        L.push("Shields stage " + lab + ".");
        if (st === 1) L.push("Observe or laser telangiectasia.");
        else if (st === 2) L.push("Laser photoablation (± anti-VEGF); amblyopia management.");
        else if (st === 3) L.push(g("total") ? "Total RD: cryotherapy ± drainage/vitreoretinal surgery (specialist)." : "Laser/cryotherapy ± anti-VEGF (avoid cryo + anti-VEGF combination — TRD risk).");
        else if (st === 4) L.push("Glaucoma: IOP control; globe-salvage vs enucleation discussion.");
        else L.push("End-stage: comfort; enucleation if painful.");
        if (a < 8 && st <= 3) L.push("Amblyopia therapy (age " + a + ").");
        L.push("Lifelong follow-up for recurrence.");
        return L;
      });
    },
    pfvcalc(el, U) {
      build(el, U, "PFV tool", [["age", "Age (weeks)", "e.g. 6"]], [["leuko", "Leukocoria/absent red reflex"], ["calc", "Calcification on ultrasound"], ["cat", "Visually significant cataract/retrolental plaque"], ["stalk", "Stalk from disc/retinal fold"], ["rd", "Tractional retinal detachment"], ["iop", "Raised IOP/shallow AC"], ["micro", "Small eye"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 1000) return null;
        if (g("calc")) { L.push("Calcification: retinoblastoma pathway — urgent."); return L; }
        if (g("leuko")) L.push("Leukocoria: urgent ophthalmology + B-scan/Doppler ultrasound.");
        const ant = g("cat") || g("iop"), post = g("stalk") || g("rd");
        if (ant || post) L.push("PFV form: " + (ant && post ? "mixed" : ant ? "anterior" : "posterior") + ".");
        if (g("cat")) L.push(a <= 13 ? "Cataract surgery soon (before ~3 months improves outcome; age " + a + " weeks)." : "Cataract: surgery as soon as feasible; amblyopia risk high.");
        if (g("iop")) L.push("Angle-closure/glaucoma risk: urgent surgery/IOP control.");
        if (g("rd")) L.push("Tractional RD: vitreoretinal assessment; guarded prognosis.");
        if (g("micro")) L.push("Microphthalmia: counsel guarded visual outcome.");
        L.push("Post-op: contact lens/glasses, patching; lifelong glaucoma surveillance.");
        return L;
      });
    },
    vsscalc(el, U) {
      build(el, U, "VSS criteria tool", [["months", "Duration of visual static (months)", "e.g. 6"]], [["dots", "Dynamic tiny dots across entire field"], ["pal", "Palinopsia (afterimages/trails)"], ["ent", "Enhanced entoptic phenomena"], ["photo", "Photophobia"], ["nyct", "Impaired night vision"], ["eyenorm", "Normal eye examination"], ["episodic", "Symptoms only episodic with headache"], ["drugs", "Hallucinogen use before onset"], ["neuro", "Other neurological signs"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 1200) return null;
        const add = ["pal", "ent", "photo", "nyct"].filter(k => g(k)).length;
        if (g("neuro")) L.push("Neurological signs: MRI brain/neurology before labelling VSS.");
        if (g("episodic")) L.push("Episodic only: consider migraine aura.");
        if (g("drugs")) L.push("Consider hallucinogen persisting perception disorder.");
        if (!g("eyenorm")) L.push("Full eye exam (± OCT/ERG) needed to exclude retinal disease.");
        const met = g("dots") && m > 3 && add >= 2;
        L.push(met ? "Criteria met: visual snow syndrome (dots > 3 months + " + add + " additional symptoms)." : "Criteria not met (need dots > 3 months + ≥ 2 of palinopsia, entoptic, photophobia, nyctalopia; " + add + " present).");
        if (met) L.push("Explain/reassure; treat migraine, anxiety, sleep; FL-41 tint for photophobia; lamotrigine helps ~20% only.");
        return L;
      });
    },
    cogancalc(el, U) {
      build(el, U, "Cogan tool", [["age", "Age (years)", "e.g. 28"], ["db", "Worst hearing threshold drop (dB)", "e.g. 40"]], [["ik", "Interstitial keratitis"], ["other", "Scleritis/uveitis"], ["avd", "Vertigo/tinnitus/sensorineural hearing loss"], ["syph", "Syphilis serology negative"], ["aorta", "Aortitis/aortic regurgitation/claudication"], ["fail", "Worsening despite steroids"]], (v, g) => {
        const a = v("age"), d = v("db"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(d) || d < 0 || d > 120) return null;
        const eye = g("ik") || g("other");
        if (eye && g("avd")) L.push((g("ik") ? "Typical" : "Atypical") + " Cogan syndrome pattern." + (g("syph") ? "" : " Send syphilis serology first."));
        else L.push("Need both ocular inflammation and audiovestibular involvement for Cogan pattern.");
        if (g("ik")) L.push("Keratitis: topical steroids (usually responsive).");
        if (g("avd")) L.push("Audiovestibular disease" + (d >= 30 ? " (" + d + " dB loss)" : "") + ": high-dose systemic prednisolone urgently (~1 mg/kg).");
        if (g("aorta")) L.push("Aortitis: imaging, cardiology; systemic immunosuppression.");
        if (g("fail")) L.push("Refractory: methotrexate/cyclophosphamide/infliximab (specialist).");
        if (d >= 90) L.push("Profound loss: cochlear implant assessment.");
        return L;
      });
    }
  });
})();
