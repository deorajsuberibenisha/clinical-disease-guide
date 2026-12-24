/* N-344 calculators: turftoecalc, haglundcalc, accnavcalc, sesamoidcalc, kohlercalc. Sources on each page (turf toe reviews, Haglund reviews, accessory navicular reviews, sesamoid reviews, StatPearls/MSD Kohler). */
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
    turftoecalc(el, U) {
      build(el, U, "Turf toe grade tool", [["arc", "Painless first MTP motion arc (degrees)", "e.g. 40"]], [["swell", "Marked swelling/bruising"], ["walk", "Cannot weight-bear normally"], ["vert", "Vertical instability (drawer)"], ["sesa", "Sesamoid displaced proximally on X-ray"], ["redhot", "Red hot joint without injury"]], (v, g) => {
        const a = v("arc"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("redhot")) { L.push("No injury, red hot joint: consider gout/septic arthritis."); return L; }
        const gr = (g("vert") || g("sesa")) ? 3 : (g("swell") || g("walk")) ? 2 : 1;
        L.push("Estimated grade " + gr + ".");
        L.push(gr === 1 ? "Ice, stiff-soled shoe, taping; return when minimal pain (usually 3–5 days)." : gr === 2 ? "MRI; walking boot / non-weight-bearing period; phased rehab (weeks)." : "Complete tear likely: MRI, foot and ankle surgical referral; return 10–16 weeks.");
        L.push(a >= 50 ? "Painless arc " + a + "°: meets 50–60° return-to-play criterion if other signs allow." : "Painless arc " + a + "°: not yet ready to return (aim 50–60°).");
        return L;
      });
    },
    haglundcalc(el, U) {
      build(el, U, "Haglund tool", [["months", "Months of conservative treatment", "e.g. 3"], ["pain", "Pain (0–10)", "e.g. 5"]], [["bump", "Posterior heel bony prominence"], ["shoe", "Rigid heel-counter shoes"], ["ins", "Insertional Achilles tenderness"], ["spa", "Inflammatory back pain / other enthesitis"], ["child", "Age under 15"]], (v, g) => {
        const m = v("months"), p = v("pain"), L = [];
        if (!n(m) || m < 0 || m > 240 || !n(p) || p < 0 || p > 10) return null;
        if (g("child")) L.push("Under 15: consider Sever disease first.");
        if (g("spa")) L.push("Consider spondyloarthritis (CRP, HLA-B27, rheumatology).");
        if (!g("bump")) L.push("No prominence: consider insertional tendinopathy or bursitis alone; lateral X-ray.");
        if (g("shoe")) L.push("Change to open-back/soft-heel shoes.");
        L.push("Heel lift, calf stretching, NSAID; image-guided bursal injection only (never tendon).");
        if (g("ins")) L.push("Treat insertional Achilles tendinopathy: loading without heel drop.");
        if (m >= 6 && p >= 4) L.push("Failed " + m + " months: refer for calcaneoplasty/osteotomy (conservative failure up to 40%).");
        return L;
      });
    },
    accnavcalc(el, U) {
      build(el, U, "Accessory navicular tool", [["months", "Months of symptoms despite treatment", "e.g. 3"]], [["bump", "Tender medial navicular prominence"], ["xray", "Accessory ossicle on oblique X-ray"], ["flat", "Flexible flatfoot"], ["rigid", "Rigid flatfoot"], ["dorsal", "Dorsal midfoot ('N-spot') pain in runner"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 240) return null;
        if (g("rigid")) L.push("Rigid flatfoot: CT for tarsal coalition.");
        if (g("dorsal")) L.push("Dorsal N-spot pain: MRI for navicular stress fracture (non-weight-bear).");
        if (g("bump") && g("xray")) L.push("Symptomatic accessory navicular likely.");
        else if (!g("dorsal")) L.push("Get external oblique X-ray to confirm.");
        L.push(m < 6 ? "Wider shoes, medial arch orthosis, NSAID; walking boot/cast 4–6 weeks for flares." : "Persistent " + m + " months: refer for excision or Kidner procedure" + (g("flat") ? " (flatfoot raises revision risk; correction may be added)." : "."));
        return L;
      });
    },
    sesamoidcalc(el, U) {
      build(el, U, "Sesamoid tool", [["weeks", "Weeks of symptoms", "e.g. 6"]], [["tender", "Tender under first metatarsal head"], ["df", "Pain on big toe dorsiflexion"], ["frac", "Fracture/AVN on MRI or bone scan"], ["both", "Both sesamoids involved"], ["red", "Red hot joint"], ["dm", "Diabetes with neuropathy"]], (v, g) => {
        const w = v("weeks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("red")) { L.push("Red hot joint: exclude gout/infection (aspirate, urate)."); return L; }
        if (g("dm")) L.push("Neuropathic foot: protect from ulceration; podiatry.");
        if (g("frac")) L.push("Fracture/AVN: walking boot 6–8 weeks, offloading; specialist" + (g("both") ? " — both involved: MTP fusion preferred over excision." : "; single sesamoidectomy if refractory."));
        else {
          L.push((g("tender") && g("df") ? "Sesamoiditis likely: " : "Possible sesamoid disorder: ") + "dancer's pad, thick-soled/rocker shoe, orthotic, activity modification.");
          L.push(w >= 12 ? "Over 12 weeks: MRI for occult fracture/AVN." : "X-ray with sesamoid axial view; review 6 weeks.");
        }
        return L;
      });
    },
    kohlercalc(el, U) {
      build(el, U, "Köhler tool", [["age", "Age (years)", "e.g. 5"], ["months", "Months of symptoms", "e.g. 2"]], [["medial", "Tender medial midfoot"], ["xray", "Dense flattened navicular on X-ray"], ["fever", "Fever or raised CRP"], ["joints", "Other joints swollen / morning stiffness"], ["severe", "Severe pain, cannot walk"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 18 || !n(m) || m < 0 || m > 240) return null;
        if (g("fever")) { L.push("Fever/raised CRP: exclude osteomyelitis/septic arthritis urgently."); return L; }
        if (g("joints")) L.push("Consider juvenile idiopathic arthritis.");
        if (a < 2 || a > 10) L.push("Age " + a + " is atypical for Köhler disease.");
        if (g("medial") && g("xray")) L.push("Köhler disease likely: reassure, analgesia, reduce weight-bearing" + (g("severe") ? "; below-knee walking cast 4–6 weeks." : "."));
        else L.push("Get bilateral foot X-rays (irregular ossification can be normal).");
        if (m > 24) L.push("Over 2 years: reconsider (coalition, accessory navicular).");
        return L;
      });
    }
  });
})();
