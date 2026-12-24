/* N-299 calculators: cinducalc, eosfcalc, lvcalc, groovecalc, tmlcalc. Sources on each page (EAACI urticaria 2022, EF reviews, LV reviews, groove pancreatitis recalled, ESUR microlithiasis recalled). */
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
    cinducalc(el, U) {
      build(el, U, "Inducible urticaria tool", [["weeks", "Duration (weeks)", "e.g. 12"], ["mult", "Current antihistamine dose (× standard; 0 if none)", "e.g. 1"]], [["scratch", "Wheals after scratching/rubbing"], ["cold", "Wheals with cold air/water"], ["sys", "Systemic reaction (collapse, throat swelling) with cold/swimming"], ["heat", "Tiny wheals with exercise/heat/sweating"], ["press", "Deep painful swelling hours after pressure"], ["sun", "Wheals in sunlight"], ["prov", "Provocation test positive"], ["spont", "Also wheals without trigger"]], (v, g) => {
        const w = v("weeks"), m = v("mult"), L = [];
        if (!n(w) || w < 0 || w > 2000 || !n(m) || m < 0 || m > 4) return null;
        if (w < 6) L.push("< 6 weeks: acute urticaria — CIndU requires > 6 weeks.");
        const t = [];
        if (g("scratch")) t.push("symptomatic dermographism (dermographometer)");
        if (g("cold")) t.push("cold urticaria (ice cube/TempTest 5 min)");
        if (g("heat")) t.push("cholinergic urticaria (exercise test)");
        if (g("press")) t.push("delayed pressure urticaria");
        if (g("sun")) t.push("solar urticaria (phototest)");
        if (t.length) L.push("Likely " + t.join("; ") + (g("prov") ? " — confirmed by provocation." : " — confirm with provocation."));
        if (g("spont")) L.push("Coexistent chronic spontaneous urticaria possible.");
        if (g("sys")) L.push("Systemic reactions: prescribe adrenaline auto-injector; never swim alone/in cold water.");
        if (g("press")) L.push("Delayed pressure urticaria responds poorly to antihistamines.");
        L.push(m === 0 ? "Start a second-generation H1 antihistamine at standard dose." : m < 4 ? "Increase H1 antihistamine (up to ×4 standard)." : "Uncontrolled on ×4: refer for omalizumab.");
        return L;
      });
    },
    eosfcalc(el, U) {
      build(el, U, "Eosinophilic fasciitis tool", [["eos", "Eosinophils (×10⁹/L)", "e.g. 1.8"], ["esr", "ESR (mm/h)", "e.g. 40"]], [["sym", "Symmetrical limb oedema → induration"], ["groove", "Groove sign"], ["hands", "Fingers/hands involved (sclerodactyly)"], ["raynaud", "Raynaud phenomenon/abnormal nailfold capillaries"], ["exer", "Onset after strenuous exertion"], ["mri", "MRI fascial thickening/enhancement"], ["biopsy", "Full-thickness biopsy shows fasciitis"], ["cyto", "Cytopenias/abnormal film"]], (v, g) => {
        const e = v("eos"), s = v("esr"), L = [];
        if (!n(e) || e < 0 || e > 100 || !n(s) || s < 0 || s > 200) return null;
        if (g("hands") || g("raynaud")) L.push("Hand involvement/Raynaud favour systemic sclerosis — ANA, Scl-70, centromere, capillaroscopy.");
        const sc = [g("sym"), g("groove"), !g("hands"), !g("raynaud"), e > 0.5, g("exer"), g("mri")].filter(Boolean).length;
        L.push("Eosinophilia " + (e > 0.5 ? "present (" + e + ")" : "absent (may be absent)") + "; features " + sc + "/7.");
        if (g("biopsy")) L.push("Confirmed: prednisolone ~1 mg/kg (± IV methylprednisolone pulses) + methotrexate; physiotherapy.");
        else if (sc >= 5) L.push("EF likely: MRI-guided full-thickness biopsy; start steroids early.");
        if (g("cyto")) L.push("Haematological association (aplastic anaemia, MDS, lymphoma): film ± marrow.");
        if (e > 1.5) L.push("Exclude parasites/hypereosinophilic syndrome.");
        return L;
      });
    },
    lvcalc(el, U) {
      build(el, U, "Livedoid vasculopathy tool", [["age", "Age (years)", "e.g. 32"], ["abpi", "ABPI", "e.g. 1.05"], ["pain", "Pain score (0–10)", "e.g. 8"]], [["ulcer", "Painful small ulcers around ankles/feet"], ["ab", "White stellate scars (atrophie blanche)"], ["livedo", "Livedo racemosa"], ["fibrin", "Biopsy: fibrin thrombi, no vasculitis"], ["vasc", "Biopsy shows true vasculitis"], ["thromb", "Thrombophilia found"], ["aps", "Antiphospholipid syndrome"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), ab = v("abpi"), p = v("pain"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(ab) || ab < 0.1 || ab > 2 || !n(p) || p < 0 || p > 10) return null;
        if (ab < 0.8) L.push("ABPI " + ab + ": arterial disease — vascular assessment; avoid compression.");
        if (g("vasc")) { L.push("True vasculitis on biopsy — not LV; vasculitis work-up."); return L; }
        const sc = [g("ulcer"), g("ab"), g("livedo"), g("fibrin")].filter(Boolean).length;
        L.push("LV features " + sc + "/4" + (sc >= 3 ? " — livedoid vasculopathy likely." : " — biopsy fresh lesion edge."));
        if (sc >= 3) {
          L.push(g("aps") ? "APS: warfarin (not DOAC)." : g("preg") ? "Pregnancy: LMWH." : "Anticoagulate: rivaroxaban (10–20 mg daily) or LMWH; alternatives aspirin/pentoxifylline.");
          L.push("Refractory: IVIG.");
        }
        if (!g("thromb") && sc >= 3) L.push("Thrombophilia screen (FVL, PT mutation, protein C/S, aPL, Lp(a), homocysteine).");
        if (p >= 7) L.push("Severe pain: neuropathic agents + opioid-sparing analgesia; wound care.");
        return L;
      });
    },
    groovecalc(el, U) {
      build(el, U, "Groove pancreatitis tool", [["age", "Age (years)", "e.g. 48"], ["alc", "Alcohol (units/week)", "e.g. 60"], ["ca", "CA19-9 (U/mL)", "e.g. 20"], ["wt", "Weight loss (kg)", "e.g. 7"]], [["male", "Male"], ["smoke", "Current smoker"], ["sheet", "Sheet-like tissue in pancreaticoduodenal groove"], ["cysts", "Duodenal wall thickening with cysts"], ["vomit", "Vomiting/duodenal stenosis"], ["enc", "Vascular encasement/double duct sign"], ["eus", "EUS-FNA benign"], ["jaund", "Jaundice"]], (v, g) => {
        const a = v("age"), al = v("alc"), c = v("ca"), w = v("wt"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(al) || al < 0 || al > 500 || !n(c) || c < 0 || c > 100000 || !n(w) || w < 0 || w > 80) return null;
        const gp = [g("male"), al >= 35, g("smoke"), g("sheet"), g("cysts"), a >= 35 && a <= 60].filter(Boolean).length;
        L.push("Groove pancreatitis features " + gp + "/6.");
        if (g("enc") || c > 100) L.push("RED FLAGS for cancer (" + (g("enc") ? "vascular encasement/double duct" : "") + (g("enc") && c > 100 ? "; " : "") + (c > 100 ? "CA19-9 " + c : "") + ") — oncology MDT, EUS-FNA.");
        else if (gp >= 4 && g("eus")) L.push("Groove pancreatitis likely (benign EUS-FNA): abstinence, smoking cessation, nutrition, enzymes.");
        else if (gp >= 4) L.push("Groove pancreatitis likely — EUS-FNA to exclude malignancy.");
        if (g("vomit")) L.push("Duodenal stenosis: nutrition support; endoscopic stenting/cyst drainage; Whipple if persistent.");
        if (g("jaund")) L.push("Biliary obstruction: ERCP stenting.");
        if (w >= 10) L.push("Weight loss " + w + " kg: dietitian; enteral feeding.");
        return L;
      });
    },
    tmlcalc(el, U) {
      build(el, U, "Microlithiasis risk tool", [["age", "Age (years)", "e.g. 30"], ["vol", "Smaller testis volume (mL)", "e.g. 15"]], [["mass", "Focal testicular mass on US"], ["gct", "Previous germ cell tumour"], ["crypt", "Cryptorchidism/orchidopexy"], ["infert", "Infertility/abnormal semen"], ["fhx", "First-degree relative with testicular cancer"], ["gcnis", "Known contralateral GCNIS"]], (v, g) => {
        const a = v("age"), vol = v("vol"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(vol) || vol < 0 || vol > 60) return null;
        if (g("mass")) { L.push("Focal mass: tumour markers (AFP, hCG, LDH) and urgent urology referral."); return L; }
        const atrophy = vol > 0 && vol < 12;
        const rf = [g("gct"), g("crypt"), g("infert"), g("fhx"), g("gcnis"), atrophy].filter(Boolean).length;
        L.push(rf + " risk factor(s)" + (atrophy ? " (atrophy < 12 mL)" : "") + ".");
        if (a < 16) L.push("Child/adolescent: no routine US follow-up; teach self-examination from puberty.");
        else if (rf === 0) L.push("No risk factors: no routine US follow-up; monthly self-examination.");
        else L.push("Risk factors present: annual scrotal US until age 55 + self-examination.");
        if (g("infert") && atrophy) L.push("Infertile with atrophy: consider testicular biopsy for GCNIS (EAU).");
        return L;
      });
    }
  });
})();
