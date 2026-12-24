/* N-346 calculators: bppcalc, discoidcalc, pecmajcalc, iselincalc, lleblowcalc. Sources on each page (bipartite patella reviews, discoid meniscus reviews, pectoralis major reviews, Iselin references, StatPearls medial epicondyle apophysitis). */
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
    bppcalc(el, U) {
      build(el, U, "Bipartite patella tool", [["months", "Months of symptoms", "e.g. 3"]], [["sl", "Fragment superolateral, smooth margins"], ["trauma", "Acute fall/direct blow"], ["sharp", "Sharp, irregular fragment edges"], ["bilat", "Same appearance in other knee"], ["athlete", "Competitive athlete"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 240) return null;
        if (g("sharp") || (g("trauma") && !g("bilat") && !g("sl"))) { L.push("Possible patellar fracture: immobilise, orthopaedic review."); return L; }
        L.push((g("sl") || g("bilat")) ? "Symptomatic bipartite patella likely." : "Atypical: MRI to assess synchondrosis / fracture.");
        L.push(m < 6 ? "Activity modification, quadriceps stretching, physiotherapy, NSAID; brief brace/immobilisation if severe." : "Persistent " + m + " months: refer for arthroscopic excision or lateral release" + (g("athlete") ? " (athletes return quickly)." : "."));
        return L;
      });
    },
    discoidcalc(el, U) {
      build(el, U, "Discoid meniscus tool", [["age", "Age (years)", "e.g. 9"]], [["clunk", "Clunk/snapping on movement"], ["lock", "Locked knee / cannot fully extend"], ["pain", "Lateral joint line pain"], ["effusion", "Effusion"], ["mri", "Discoid meniscus confirmed on MRI"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 40) return null;
        if (g("lock")) L.push("Locked knee: urgent orthopaedic referral.");
        const sym = g("pain") || g("effusion") || g("lock");
        if (g("mri")) L.push(sym ? "Symptomatic discoid meniscus: arthroscopic saucerisation ± repair/stabilisation (avoid total meniscectomy)." : (g("clunk") ? "Painless clunk only: observe; review if pain or locking." : "Incidental discoid meniscus: observe."));
        else L.push((g("clunk") || sym) ? "Suspected: X-ray and MRI." : "Features not suggestive.");
        if (a < 10 && g("clunk") && !g("pain")) L.push("Young child with snapping: consider Wrisberg (unstable) variant.");
        return L;
      });
    },
    pecmajcalc(el, U) {
      build(el, U, "Pectoralis major tool", [["age", "Age (years)", "e.g. 30"], ["weeks", "Weeks since injury", "e.g. 1"]], [["pop", "Pop during bench press / eccentric load"], ["fold", "Loss of anterior axillary fold"], ["weak", "Weak adduction/internal rotation"], ["active", "Active, high-demand patient"], ["belly", "MRI shows muscle-belly (not tendon) tear"], ["aas", "Anabolic steroid use"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(w) || w < 0 || w > 520) return null;
        const likely = g("pop") && (g("fold") || g("weak"));
        L.push(likely ? "Tendon rupture likely: MRI." : "Possible strain: MRI if weakness or fold change.");
        if (g("belly")) L.push("Muscle-belly tear: non-operative rehab.");
        else if (!likely) L.push("If MRI confirms tendon rupture in an active patient: early surgical repair.");
        else if (g("active") || a < 50) L.push(w < 6 ? "Refer for early surgical repair (" + w + (w === 1 ? " week" : " weeks") + " since injury)." : "Chronic tear (" + w + " weeks): repair or graft reconstruction still possible — refer.");
        else L.push("Low-demand/older: non-operative option reasonable.");
        if (g("aas")) L.push("Anabolic steroid use: counsel; higher re-rupture and other tendon risk.");
        return L;
      });
    },
    iselincalc(el, U) {
      build(el, U, "Iselin tool", [["age", "Age (years)", "e.g. 11"], ["pain", "Pain with activity (0–10)", "e.g. 4"]], [["tender", "Tender fifth metatarsal tuberosity"], ["inversion", "Acute inversion injury"], ["trans", "Transverse lucent line on X-ray"], ["parallel", "Apophysis parallel to shaft on X-ray"], ["distal", "Pain 1.5 cm or more distal to tuberosity"]], (v, g) => {
        const a = v("age"), p = v("pain"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(p) || p < 0 || p > 10) return null;
        if (g("trans")) { L.push("Transverse line: fracture — " + (g("distal") ? "possible Jones/proximal diaphyseal fracture: non-weight-bear, orthopaedics." : "tuberosity avulsion: boot, usually heals.")); return L; }
        if (g("inversion")) L.push("Acute inversion: X-ray to exclude avulsion fracture.");
        if (a > 16) L.push("Age " + a + ": apophysis likely fused — think fracture.");
        if (g("tender") && (g("parallel") || !g("inversion"))) L.push("Iselin disease likely: activity modification, ice, analgesia" + (p >= 6 ? "; walking boot 2–4 weeks." : "; peroneal stretching/strengthening."));
        if (L.length === 0) L.push("Not typical: X-ray (oblique) and review.");
        return L;
      });
    },
    lleblowcalc(el, U) {
      build(el, U, "Little League elbow tool", [["age", "Age (years)", "e.g. 12"], ["weeks", "Weeks of rest from throwing so far", "e.g. 0"]], [["medial", "Medial epicondyle tenderness"], ["avulsion", "Displaced avulsion on X-ray"], ["lateral", "Lateral elbow pain / locking"], ["ulnar", "Tingling in ring/little fingers"], ["recur", "Pain recurred after returning"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 5 || a > 20 || !n(w) || w < 0 || w > 104) return null;
        if (g("avulsion")) { L.push("Displaced avulsion: orthopaedic referral (surgery if widely displaced)."); return L; }
        if (g("lateral")) L.push("Lateral pain/locking: MRI for capitellar OCD.");
        if (g("ulnar")) L.push("Ulnar nerve symptoms: assess ulnar neuritis.");
        if (g("recur")) L.push("Recurrence: stop throwing for the rest of the season.");
        else if (g("medial")) L.push(w < 4 ? "Rest from throwing (" + w + " of 4–6 weeks); ice, analgesia; bilateral X-rays." : "Pain-free after " + w + " weeks: graded interval throwing programme with mechanics coaching and pitch-count limits.");
        else L.push("Atypical: bilateral X-rays, consider other causes.");
        return L;
      });
    }
  });
})();
