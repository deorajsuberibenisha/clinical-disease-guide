/* Calculators for batch N-181 (23 Dec 2026): cupcheck, iraecalc, rttoxcheck, thymcheck, rmscheck.
   Sources as named on each page: ESMO/SEOM CUP; irAE reviews, CCO and SITC; MASCC radiation toxicity;
   ESMO thymic epithelial tumours; COG/EpSSG rhabdomyosarcoma reviews. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    cupcheck(el, U) {
      build(el, U, "CUP favourable subset finder", [["ps", "ECOG performance status (0–4)", "e.g. 1"]],
        [["ax", "Woman, isolated axillary node adenocarcinoma"], ["perit", "Woman, peritoneal serous carcinoma (raised CA-125)"], ["neck", "Squamous carcinoma in cervical nodes"], ["colon", "IHC CK20+/CK7−/CDX2+ (colon profile)"], ["germ", "Young man, midline nodes, raised AFP/hCG"], ["psa", "Man with osteoblastic bone mets / raised PSA"], ["ne", "Neuroendocrine carcinoma"], ["single", "Single small potentially resectable metastasis"]],
        (v, g) => {
          const p = v("ps"), L = [];
          if (!isNaN(p) && (p < 0 || p > 4 || p % 1)) return null;
          const map = { ax: "Treat as stage II–III breast cancer (breast MRI).", perit: "Treat as stage III ovarian cancer (cytoreduction + platinum).", neck: "Treat as head and neck cancer (PET-CT, neck dissection/chemoradiotherapy).", colon: "Treat with colorectal regimens.", germ: "Treat as germ cell tumour (cisplatin-based) — potentially curable.", psa: "Treat as prostate cancer (androgen deprivation).", ne: "Treat by grade: well-differentiated as NET; poorly differentiated platinum–etoposide.", single: "Local radical therapy (surgery/RT) ± systemic therapy." };
          const hits = Object.keys(map).filter(g);
          if (hits.length) { L.push("<b>Favourable subset</b> — curative/site-specific intent:"); hits.forEach(k => L.push(map[k])); }
          else L.push("No favourable feature ticked: <b>unfavourable CUP</b> — molecular profiling if available; platinum-based doublet if fit.");
          if (!isNaN(p)) L.push(p >= 3 ? `PS ${p}: best supportive/palliative care is usually most appropriate.` : `PS ${p}: fit for systemic therapy if indicated.`);
          return L;
        });
    },

    iraecalc(el, U) {
      el.innerHTML = `<h4>Immune-related adverse event action</h4><div class="row"><label>Organ<select data-k="org"><option value="">Select…</option><option value="colitis">Diarrhoea/colitis</option><option value="hep">Hepatitis</option><option value="pneu">Pneumonitis</option><option value="skin">Skin</option><option value="endo">Thyroid/pituitary/adrenal</option><option value="dm">New diabetes</option><option value="myo">Myocarditis</option></select></label><label>CTCAE grade<select data-k="gr"><option value="">Select…</option><option>1</option><option>2</option><option>3</option><option>4</option></select></label></div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const o = U.$("[data-k=org]", el).value, gr = parseInt(U.$("[data-k=gr]", el).value, 10), L = [];
        if (!o || !gr) { out.innerHTML = ul(["Select organ and grade."]); return; }
        if (o === "endo") { L.push("Endocrinopathy: hormone replacement (thyroxine; hydrocortisone — give before thyroxine if both low). Hold ICI only while symptomatic; high-dose steroids only for hypophysitis with mass effect."); if (gr >= 3) L.push("Grade ≥ 3 / adrenal crisis: IV hydrocortisone, admit."); }
        else if (o === "dm") L.push("New insulin-deficient diabetes: insulin, check for DKA; steroids not helpful. Hold ICI until stable." + (gr >= 3 ? " <b>Admit if DKA.</b>" : ""));
        else if (o === "myo") L.push("<b>Myocarditis — any grade: stop ICI, admit, cardiology; methylprednisolone 1 g/day IV ×3–5 days;</b> check for myositis/myasthenia overlap.");
        else {
          if (gr === 1) L.push(o === "pneu" ? "Grade 1 pneumonitis: consider holding; repeat imaging in 3–4 weeks." : "Grade 1: continue ICI, symptomatic care, monitor.");
          else if (gr === 2) L.push("Grade 2: <b>hold ICI</b>; prednisolone 0.5–1 mg/kg/day (pneumonitis 1–2 mg/kg); resume when ≤ grade 1 and prednisolone ≤ 10 mg.");
          else L.push(`Grade ${gr}: <b>hold ICI${gr === 4 ? " (permanently discontinue)" : ""}; admit; methylprednisolone 1–2 mg/kg/day IV</b>; specialist input.`);
          if (gr >= 2) {
            if (o === "hep") L.push("No response 48–72 h: <b>mycophenolate</b> (avoid infliximab in hepatitis).");
            else if (o === "colitis" || o === "pneu") L.push("No response 48–72 h: infliximab 5 mg/kg" + (o === "colitis" ? " (or vedolizumab)." : "."));
            if (o === "colitis") L.push("Exclude C. difficile/infection; sigmoidoscopy.");
            if (o === "pneu") L.push("Exclude infection/PE; empirical antibiotics if uncertain.");
          }
          if (gr >= 2) L.push("Taper steroids over ≥ 4–6 weeks; PCP prophylaxis if ≥ 20 mg prednisolone for ≥ 4 weeks.");
        }
        out.innerHTML = ul(L);
      };
      el.addEventListener("change", go); go();
    },

    rttoxcheck(el, U) {
      build(el, U, "Radiotherapy toxicity helper", [["wk", "Weeks since radiotherapy started", "e.g. 12"]],
        [["skin", "Skin reaction in field"], ["moist", "Moist desquamation"], ["cough", "Cough/dyspnoea after thoracic RT"], ["fever", "Fever"], ["bleed", "Rectal bleeding after pelvic RT"], ["diar", "Diarrhoea during pelvic RT"], ["neck", "Neck/head RT in the past"], ["jaw", "Jaw pain/exposed bone after head–neck RT"]],
        (v, g) => {
          const w = v("wk"), L = [];
          if (!isNaN(w) && (w < 0 || w > 3000)) return null;
          if (!isNaN(w)) L.push(w <= 13 ? "Within ~90 days: <b>acute</b> toxicity likely — usually resolves." : "Beyond ~90 days: <b>late</b> effect — exclude recurrence/second cancer.");
          if (g("skin")) L.push("Skin: gentle washing, moisturiser; topical steroid for itch/erythema.");
          if (g("moist")) L.push("Moist desquamation: non-adherent dressings, infection watch.");
          if (g("cough")) L.push(!isNaN(w) && w >= 4 && w <= 30 ? "Timing fits <b>radiation pneumonitis</b> (1–6 months): CT, exclude infection/PE; prednisolone if symptomatic." : "Cough after thoracic RT: CT; consider fibrosis, infection, recurrence.");
          if (g("cough") && g("fever")) L.push("Fever: cover infection while assessing.");
          if (g("diar")) L.push("Acute RT enteritis: loperamide, fluids, low-residue diet.");
          if (g("bleed")) L.push("Chronic radiation proctitis: sigmoidoscopy to exclude cancer; sucralfate/steroid enemas; APC/formalin/hyperbaric oxygen if refractory.");
          if (g("neck")) L.push("After neck RT: yearly TSH; dental care; consider carotid disease.");
          if (g("jaw")) L.push("<b>Possible osteoradionecrosis</b> — maxillofacial referral; avoid extractions without planning.");
          if (!L.length) L.push("Enter timing or tick findings.");
          return L;
        });
    },

    thymcheck(el, U) {
      build(el, U, "Anterior mediastinal mass helper", [["age", "Age (years)", "e.g. 50"]],
        [["mg", "Myasthenic symptoms / AChR antibodies positive"], ["afp", "Raised AFP or β-hCG"], ["ldh", "Raised LDH, B symptoms, nodes elsewhere"], ["thy", "Continuous with thyroid / goitre"], ["anaem", "Anaemia with low reticulocytes (PRCA)"], ["inf", "Recurrent infections, low immunoglobulins"], ["inv", "Invasion of great vessels/pleura on CT"], ["svc", "SVC obstruction / stridor"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 110)) return null;
          if (g("svc")) L.push("<b>SVC obstruction/airway compromise: urgent — avoid general anaesthesia/sedation until airway plan.</b>");
          if (g("afp")) L.push("Raised AFP/hCG: <b>germ cell tumour</b> — cisplatin-based chemotherapy.");
          if (g("ldh")) L.push("Lymphoma features: biopsy (core/excision) for Hodgkin/NHL.");
          if (g("thy")) L.push("Retrosternal goitre — thyroid work-up.");
          const thym = g("mg") || g("anaem") || g("inf");
          if (thym) L.push("Paraneoplastic features favour <b>thymoma</b>.");
          if (g("mg")) L.push("Optimise myasthenia before surgery (pyridostigmine, IVIG/PLEX); anaesthetist aware.");
          if (thym || (!g("afp") && !g("ldh") && !g("thy") && !isNaN(a) && a >= 40)) L.push(g("inv") ? "Invasive: biopsy, then multimodal (induction chemo, surgery, RT)." : "Likely resectable: <b>complete thymectomy</b> without prior biopsy.");
          if (g("anaem")) L.push("PRCA: ciclosporin-based immunosuppression after/with thymectomy.");
          if (g("inf")) L.push("Good syndrome: IVIG replacement.");
          if (!L.length) L.push("Enter age and tick findings.");
          return L;
        });
    },

    rmscheck(el, U) {
      build(el, U, "Rhabdomyosarcoma risk (simplified, COG-style)", [["age", "Age (years)", "e.g. 5"]],
        [["met", "Metastatic disease"], ["fus", "FOXO1 fusion positive"], ["fav", "Favourable site (orbit, non-parameningeal head/neck, GU non-bladder/prostate, biliary)"], ["res", "Completely resected (group I) or microscopic residual (group II)"], ["nodes", "Regional node involvement"], ["big", "Tumour &gt; 5 cm"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 40)) return null;
          if (!["met", "fus", "fav", "res", "nodes", "big"].some(g)) return ["Tick features."];
          let grp;
          if (g("met")) grp = (g("fus") || isNaN(a) || a >= 10 || a < 1) ? "high" : "intermediate (metastatic, fusion-negative, age 1–9 — some protocols)";
          else if (g("fus")) grp = "intermediate";
          else if (g("fav") || (g("res") && !g("nodes"))) grp = "low";
          else grp = "intermediate";
          L.push(`Simplified risk: <b>${grp}</b>.`);
          L.push(/^high/.test(grp) ? "Intensive multi-agent chemotherapy, local control, trials; outcomes ~20%." : /^intermediate/.test(grp) ? "VAC/IVA ~42 weeks + local control (surgery/RT); maintenance per protocol." : "Reduced-intensity VA(C) + local control; &gt; 90% cure.");
          if (g("big") || g("nodes")) L.push("Size &gt; 5 cm / nodes: unfavourable features within group.");
          return L;
        });
    }
  });
})();
