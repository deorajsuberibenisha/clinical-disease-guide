/* N-302 calculators: swscalc, cdlscalc, tcscalc, cfmcalc, kabukicalc. Sources on each page (SWS consensus 2021/2025, CdLS consensus 2018, TCS reviews, CFM recalled, Kabuki recalled). */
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
    swscalc(el, U) {
      build(el, U, "SWS risk tool", [["age", "Age (months)", "e.g. 3"], ["iop", "Intraocular pressure (mmHg; 0 if not done)", "e.g. 0"]], [["forehead", "Port-wine birthmark on forehead/upper eyelid (V1)"], ["hemi", "Hemifacial or bilateral birthmark"], ["seiz", "Seizures"], ["weak", "Hemiparesis/stroke-like episodes"], ["mri", "MRI shows leptomeningeal enhancement"], ["buph", "Enlarged/cloudy cornea (buphthalmos)"]], (v, g) => {
        const a = v("age"), i = v("iop"), L = [];
        if (!n(a) || a < 0 || a > 1000 || !n(i) || i < 0 || i > 80) return null;
        const high = g("forehead") || g("hemi");
        if (g("mri")) L.push("SWS confirmed (leptomeningeal angiomatosis).");
        else if (high) L.push("HIGH-risk birthmark: contrast MRI (repeat if early scan normal — low early sensitivity); seizure action plan.");
        else L.push("Low-risk distribution: dermatology/laser; monitor.");
        if (high || g("mri")) L.push(i > 21 || g("buph") ? "Raised IOP/buphthalmos: urgent ophthalmology — glaucoma." : "Ophthalmology IOP checks regularly (lifelong).");
        if (g("seiz")) L.push("Seizures: antiseizure medication (levetiracetam), rescue plan; consider low-dose aspirin.");
        if (g("weak")) L.push("Stroke-like episodes: low-dose aspirin, hydration, neurology.");
        L.push("Pulsed dye laser early for the birthmark.");
        return L;
      });
    },
    cdlscalc(el, U) {
      build(el, U, "CdLS score tool", [["age", "Age (years)", "e.g. 2"]], [["syn", "Synophrys/thick eyebrows (cardinal)"], ["nose", "Short nose, concave ridge, upturned tip (cardinal)"], ["philtrum", "Long smooth philtrum (cardinal)"], ["lip", "Thin upper lip, downturned mouth (cardinal)"], ["limb", "Hand oligodactyly/adactyly (cardinal)"], ["cdh", "Congenital diaphragmatic hernia (cardinal)"], ["gdd", "Developmental delay/ID (suggestive)"], ["growth", "Prenatal growth restriction (suggestive)"], ["postgrowth", "Postnatal growth retardation (suggestive)"], ["micro", "Microcephaly (suggestive)"], ["hands", "Small hands/feet (suggestive)"], ["finger5", "Short fifth finger (suggestive)"], ["hirsute", "Hirsutism (suggestive)"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        const card = ["syn", "nose", "philtrum", "lip", "limb", "cdh"].filter(k => g(k)).length;
        const sug = ["gdd", "growth", "postgrowth", "micro", "hands", "finger5", "hirsute"].filter(k => g(k)).length;
        const sc = card * 2 + sug;
        L.push("Score " + sc + " (cardinal " + card + " ×2 + suggestive " + sug + ").");
        if (sc >= 11 && card >= 3) L.push("Classic CdLS — confirm with gene panel (NIPBL etc.).");
        else if (sc >= 9 && card >= 2) L.push("Non-classic CdLS — molecular testing indicated.");
        else if (sc >= 4) L.push("Molecular testing indicated (consider CdLS and other syndromes).");
        else L.push("CdLS unlikely; consider other diagnoses.");
        if (sc >= 4) L.push("Screen: GORD (assume), hearing, eyes, echo, renal US, malrotation awareness.");
        return L;
      });
    },
    tcscalc(el, U) {
      build(el, U, "TCS care tool", [["age", "Age (months)", "e.g. 1"], ["spo2", "Lowest SpO₂ asleep (%)", "e.g. 92"]], [["obst", "Snoring/obstruction/retractions"], ["feed", "Feeding difficulty/poor weight gain"], ["cleft", "Cleft palate"], ["atresia", "Bilateral ear canal atresia/microtia"], ["coloboma", "Lower eyelid coloboma/exposure"], ["anaes", "Anaesthesia planned"], ["trach", "Has tracheostomy"]], (v, g) => {
        const a = v("age"), s = v("spo2"), L = [];
        if (!n(a) || a < 0 || a > 600 || !n(s) || s < 50 || s > 100) return null;
        if (s < 90 || g("obst")) L.push("Airway priority" + (s < 90 ? " (SpO₂ " + s + "%)" : "") + ": prone/lateral positioning, nasopharyngeal airway; sleep study; consider mandibular distraction/tracheostomy.");
        if (g("anaes")) L.push("Difficult airway plan: experienced anaesthetist, videolaryngoscope/fibreoptic, supraglottic rescue.");
        if (g("feed")) L.push("Feeding support: specialist bottles/NG; dietitian.");
        if (g("cleft")) L.push("Cleft team: palate repair ~9–12 months (airway-dependent).");
        if (g("atresia") || a < 6) L.push("Hearing: ABR; bone-conduction aid (softband) early for speech.");
        if (g("coloboma")) L.push("Eye protection: lubricants; oculoplastic review.");
        if (g("trach")) L.push("Tracheostomy care training; plan decannulation after mandibular growth/surgery.");
        L.push("Genetic counselling (TCOF1 AD, 50% risk if parent affected).");
        return L;
      });
    },
    cfmcalc(el, U) {
      build(el, U, "OMENS tool", [["o", "Orbit (0–3)", "e.g. 1"], ["m", "Mandible (0–3; Pruzansky-Kaban I=1, IIA=2, IIB/III=3)", "e.g. 2"], ["e", "Ear (0–3)", "e.g. 3"], ["nn", "Nerve (0–3)", "e.g. 1"], ["s", "Soft tissue (0–3)", "e.g. 1"]], [["bilat", "Bilateral"], ["dermoid", "Epibulbar dermoid"], ["spine", "Vertebral anomalies"], ["airway", "Airway/feeding problems"]], (v, g) => {
        const ks = ["o", "m", "e", "nn", "s"], vals = ks.map(k => v(k)), L = [];
        if (vals.some(x => !n(x) || x < 0 || x > 3)) return null;
        const t = vals.reduce((p, c) => p + c, 0);
        L.push("OMENS total " + t + "/15" + (t >= 10 ? " — severe." : t >= 5 ? " — moderate." : " — mild."));
        if (g("airway") || g("bilat")) L.push("Airway/feeding assessment (sleep study) — may need distraction/tracheostomy.");
        if (vals[1] === 3) L.push("Severe mandible (IIB/III): costochondral graft or distraction.");
        if (vals[2] >= 2) L.push("Microtia: ABR both ears; ear reconstruction ~6–10 years; bone-conduction aid if needed.");
        if (vals[3] >= 1) L.push("Facial nerve weakness: eye protection, facial reanimation options.");
        if (g("dermoid") || g("spine")) L.push("Goldenhar features: ophthalmology, spine imaging.");
        L.push("Screen echo + renal ultrasound; craniofacial team.");
        return L;
      });
    },
    kabukicalc(el, U) {
      build(el, U, "Kabuki screening tool", [["age", "Age (months)", "e.g. 18"], ["igg", "IgG (g/L; 0 if not done)", "e.g. 0"], ["plt", "Platelets (×10⁹/L)", "e.g. 250"]], [["eyes", "Long palpebral fissures with lateral lower lid eversion"], ["brows", "Arched, laterally sparse eyebrows"], ["pads", "Persistent fetal fingertip pads"], ["hypo", "Hypotonia/developmental delay"], ["heart", "Congenital heart disease"], ["infect", "Recurrent infections"], ["glu", "Neonatal hypoglycaemia"], ["gene", "KMT2D/KDM6A pathogenic variant"]], (v, g) => {
        const a = v("age"), ig = v("igg"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 1200 || !n(ig) || ig < 0 || ig > 50 || !n(p) || p < 0 || p > 2000) return null;
        const face = [g("eyes"), g("brows"), g("pads")].filter(Boolean).length;
        if (g("gene") && g("hypo")) L.push("Kabuki syndrome confirmed (consensus criteria).");
        else if (g("hypo") && face >= 2) L.push("Clinically suggestive — KMT2D/KDM6A testing.");
        else L.push("Features " + face + "/3 facial/hand; consider microarray/exome.");
        if (!g("heart")) L.push("Echo (coarctation, septal defects) and renal ultrasound.");
        if (ig > 0 && ig < 4) L.push("IgG " + ig + " g/L low: immunology; IVIG if infections.");
        else if (g("infect")) L.push("Recurrent infections: check immunoglobulins/vaccine responses.");
        if (p < 100) L.push("Platelets " + p + ": consider autoimmune ITP.");
        if (g("glu")) L.push("Hypoglycaemia: hyperinsulinism work-up (KDM6A).");
        L.push("Hearing, vision, feeding and developmental review.");
        return L;
      });
    }
  });
})();
