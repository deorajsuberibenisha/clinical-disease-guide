/* N-337 calculators: ppdcalc, eaicalc, ighcalc, otacalc, edpcalc. Sources on each page (PPD reviews, EAI clinical review, IGH review, NOTA laser reviews, EDP systematic review). */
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
    ppdcalc(el, U) {
      build(el, U, "Capillaritis vs mimics tool", [["plt", "Platelets (×10⁹/L)", "e.g. 250"], ["months", "Duration (months)", "e.g. 6"]], [["palp", "Palpable purpura"], ["systemic", "Fever, joint pain, abdominal pain, haematuria"], ["drug", "New drug (paracetamol, NSAID, antibiotic, antidiabetic)"], ["venous", "Varicose veins / leg oedema"], ["widespread", "Widespread trunk involvement / atrophy"]], (v, g) => {
        const p = v("plt"), m = v("months"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(m) || m < 0 || m > 600) return null;
        if (p < 100) { L.push("Platelets " + p + ": thrombocytopenia — not capillaritis; see thrombocytopenia pathway."); return L; }
        if (g("palp") || g("systemic")) { L.push("Palpable purpura/systemic features: vasculitis work-up (urinalysis, renal function, biopsy)."); return L; }
        L.push("Pattern fits pigmented purpuric dermatosis: reassure; topical steroid for itch.");
        if (g("drug")) L.push("Consider stopping the suspected drug.");
        if (g("venous")) L.push("Compression and leg elevation.");
        if (g("widespread") || m >= 12) L.push("Persistent/widespread: biopsy to exclude mycosis fungoides; consider NB-UVB.");
        return L;
      });
    },
    eaicalc(el, U) {
      build(el, U, "Erythema ab igne tool", [["months", "Months of heat exposure", "e.g. 4"]], [["stopped", "Heat source already stopped"], ["pain", "Uses heat for chronic pain (abdomen/back)"], ["cold", "Feels cold all the time / fatigue"], ["nodule", "Nodule, ulcer, scaling or bleeding in patch"], ["neuro", "Reduced sensation (diabetes, neuropathy)"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        if (g("nodule")) L.push("Nodule/ulcer: biopsy to exclude squamous cell or Merkel cell carcinoma.");
        L.push(g("stopped") ? "Heat stopped: expect fading over months; persistent pigment likely after " + m + " months." : "Remove/distance the heat source (stove, hot water bottle, pad, laptop).");
        if (g("pain")) L.push("Investigate the pain (e.g. chronic pancreatitis, spinal disease).");
        if (g("cold")) L.push("Check TSH and FBC (hypothyroidism, anaemia).");
        if (g("neuro")) L.push("Reduced sensation: high burn risk — avoid direct heat.");
        return L;
      });
    },
    ighcalc(el, U) {
      build(el, U, "White spots differential tool", [["size", "Typical spot size (mm)", "e.g. 4"], ["age", "Age (years)", "e.g. 60"]], [["sun", "Sun-exposed shins/forearms"], ["numb", "Reduced sensation in patch"], ["scale", "Fine scale (trunk)"], ["grow", "Enlarging / new patches, periorificial"], ["inflam", "Followed a rash/inflammation"]], (v, g) => {
        const s = v("size"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 300 || !n(a) || a < 0 || a > 120) return null;
        if (g("numb")) { L.push("Sensory loss: suspect leprosy — slit-skin smear/biopsy, refer to leprosy programme."); return L; }
        if (g("scale")) L.push("Scaly: scrape for tinea versicolor (KOH).");
        if (g("grow")) L.push("Enlarging/periorificial: consider vitiligo (Wood's lamp).");
        if (g("inflam")) L.push("Post-inflammatory hypopigmentation likely; treat underlying cause.");
        if (s <= 10 && g("sun") && a >= 30 && !g("grow") && !g("scale")) L.push("Typical idiopathic guttate hypomelanosis: reassure, sun protection; cryotherapy/tacrolimus only if cosmetic concern.");
        if (!L.length) L.push("Not typical: consider dermatology review.");
        return L;
      });
    },
    otacalc(el, U) {
      build(el, U, "Naevus of Ota follow-up tool", [["age", "Age (years)", "e.g. 20"], ["iop", "Intraocular pressure (mmHg; 0 if not measured)", "e.g. 0"]], [["sclera", "Scleral/ocular pigmentation"], ["nodule", "New nodule or change in patch/eye"], ["bilat", "Bilateral, onset in adulthood"], ["laser", "Wants laser treatment"]], (v, g) => {
        const a = v("age"), i = v("iop"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(i) || i < 0 || i > 80) return null;
        if (g("bilat")) L.push("Bilateral adult-onset: consider Hori naevus or melasma.");
        if (g("nodule")) L.push("New nodule/change: urgent biopsy/ophthalmology — exclude melanoma.");
        if (g("sclera")) L.push(i === 0 ? "Ocular involvement: ophthalmology for IOP and fundus — yearly." : i > 21 ? "IOP " + i + " mmHg: raised — glaucoma assessment." : "IOP " + i + " mmHg normal; continue yearly eye checks.");
        if (g("laser")) L.push("Q-switched 1064 nm Nd:YAG or picosecond laser, multiple sessions; warn about pigment change.");
        if (!L.length) L.push("Skin-only naevus of Ota: camouflage or laser if wanted; periodic eye check.");
        return L;
      });
    },
    edpcalc(el, U) {
      build(el, U, "Grey pigmentation differential tool", [["months", "Duration (months)", "e.g. 8"]], [["drug", "Recurs at same site after a drug"], ["face", "Face/flexures, itchy"], ["addison", "Fatigue, weight loss, low BP, buccal pigment"], ["numb", "Numb patches"], ["border", "Raised red border early"], ["trunk", "Symmetrical trunk/neck/arms, asymptomatic"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        if (g("addison")) L.push("Possible Addison disease: 9 am cortisol, ACTH, electrolytes.");
        if (g("numb")) L.push("Numb patches: leprosy work-up.");
        if (g("drug")) L.push("Fixed drug eruption: identify and avoid the drug.");
        if (g("face")) L.push("Facial/flexural itchy grey-brown: lichen planus pigmentosus.");
        if (g("trunk") && !g("drug") && !g("face")) L.push("Fits erythema dyschromicum perstans" + (g("border") ? " (active border)" : "") + ": biopsy if unsure; topical tacrolimus or NB-UVB; clofazimine specialist.");
        if (!L.length) L.push("Pattern unclear: dermatology review ± biopsy.");
        return L;
      });
    }
  });
})();
