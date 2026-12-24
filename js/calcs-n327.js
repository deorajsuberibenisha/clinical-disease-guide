/* N-327 calculators: mronjcalc, eiacalc, aitcalc, pfscalc, fgmcalc. Sources on each page (AAOMS 2022 MRONJ, FDEIA reviews, EAACI AIT, pollen food syndrome reviews, WHO FGM 2016). */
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
    mronjcalc(el, U) {
      build(el, U, "MRONJ tool", [["years", "Years on antiresorptive", "e.g. 3"], ["weeks", "Weeks of exposed/probeable bone (0 if none)", "e.g. 0"]], [["onc", "Oncology dose (zoledronic acid / denosumab 120 mg)"], ["angio", "Antiangiogenic drug"], ["rt", "Jaw radiotherapy history"], ["pain", "Jaw pain/symptoms without exposed bone"], ["infect", "Pain, pus or infection with exposed bone"], ["severe", "Fracture, fistula or extensive necrosis"], ["extract", "Extraction planned"]], (v, g) => {
        const y = v("years"), w = v("weeks"), L = [];
        if (!n(y) || y < 0 || y > 40 || !n(w) || w < 0 || w > 520) return null;
        if (g("rt")) L.push("Prior jaw radiotherapy: consider osteoradionecrosis, not MRONJ.");
        const risk = g("onc") || g("angio") ? "high" : y > 2 ? "moderate" : "low";
        if (w >= 8 && !g("rt")) {
          const st = g("severe") ? 3 : g("infect") ? 2 : 1;
          L.push("MRONJ stage " + st + ": " + (st === 1 ? "chlorhexidine rinse, review; surgery if progressive." : st === 2 ? "antibiotics + chlorhexidine + debridement/resection to viable bone." : "resection to viable bone (maxillofacial surgery)."));
        } else if (w > 0) L.push("Exposed bone < 8 weeks: monitor; re-evaluate at 8 weeks.");
        else if (g("pain")) L.push("Stage 0 (symptoms, no exposed bone): OPG/CT; exclude other causes.");
        if (g("extract")) L.push("Extraction (" + risk + " risk): atraumatic technique, primary closure, chlorhexidine; " + (g("onc") ? "liaise with oncology." : "do not stop denosumab abruptly; BP holiday controversial."));
        L.push("Risk level: " + risk + ". 6-monthly dental review.");
        return L;
      });
    },
    eiacalc(el, U) {
      build(el, U, "Exercise anaphylaxis tool", [["hours", "Hours between eating and exercise", "e.g. 2"]], [["skin", "Urticaria/itch during exercise"], ["airway", "Throat tightness / wheeze"], ["bp", "Collapse / hypotension"], ["wheat", "Ate wheat before"], ["nsaid", "NSAID before exercise"], ["alc", "Alcohol before exercise"], ["wheezeonly", "Wheeze only, no skin/systemic features"]], (v, g) => {
        const h = v("hours"), L = [];
        if (!n(h) || h < 0 || h > 48) return null;
        if (g("wheezeonly") && !g("skin") && !g("bp")) { L.push("Isolated wheeze: likely exercise-induced bronchoconstriction — spirometry, pre-exercise salbutamol."); return L; }
        const ana = (g("skin") ? 1 : 0) + (g("airway") ? 1 : 0) + (g("bp") ? 1 : 0);
        if (ana >= 2 || g("bp")) L.push("Anaphylaxis: IM adrenaline 0.5 mg (adult) now; tryptase within 1–4 h.");
        else if (ana === 1) L.push("Possible exercise-related allergy: allergy assessment.");
        if (h <= 4 && (g("wheat") || g("nsaid") || g("alc"))) L.push("Food/cofactor within 4 h: FDEIA likely — test ω5-gliadin (wheat) and food IgE; avoid food (or separate from exercise), avoid NSAIDs/alcohol pre-exercise.");
        else if (ana) L.push("No food link: exercise-induced anaphylaxis — reduce intensity, exercise with partner, stop at first symptoms.");
        if (ana) L.push("Carry adrenaline; written action plan.");
        if (!L.length) L.push("Tick the symptoms and exposures around the episode.");
        return L;
      });
    },
    aitcalc(el, U) {
      build(el, U, "Allergen immunotherapy tool", [["age", "Age (years)", "e.g. 25"], ["fev1", "FEV1 % predicted (0 if no asthma)", "e.g. 90"]], [["uncontrolled", "Rhinitis uncontrolled despite adherent optimal therapy"], ["sens", "Matching sensitisation (SPT/sIgE) to relevant allergen"], ["venom", "Systemic reaction to insect sting"], ["asthmaunc", "Asthma uncontrolled"], ["preg", "Pregnant (not yet started)"], ["autoimm", "Active autoimmune disease / malignancy"]], (v, g) => {
        const a = v("age"), f = v("fev1"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(f) || f < 0 || f > 150) return null;
        const contra = [];
        if (g("asthmaunc") || (f > 0 && f < 70)) contra.push("uncontrolled/severe asthma");
        if (g("preg")) contra.push("pregnancy (do not start)");
        if (g("autoimm")) contra.push("active autoimmune disease/malignancy");
        if (a < 5) contra.push("age < 5");
        if (g("venom") && g("sens")) L.push("Venom anaphylaxis with sensitisation: venom immunotherapy indicated (allergy specialist).");
        if (g("uncontrolled") && g("sens")) L.push("Eligible for AIT for rhinitis: SLIT (home) or SCIT (clinic with 30–60 min observation), 3–5 years.");
        else if (!g("venom")) L.push("Not yet eligible: optimise adherent medication; confirm matching sensitisation.");
        if (contra.length) L.push("Contraindication/defer: " + contra.join(", ") + ".");
        return L;
      });
    },
    pfscalc(el, U) {
      build(el, U, "Pollen food syndrome tool", [["mins", "Minutes from eating to symptoms", "e.g. 5"]], [["pollen", "Hay fever / pollen allergy"], ["oral", "Symptoms limited to mouth/throat itch"], ["systemic", "Urticaria, wheeze, vomiting or collapse"], ["cooked", "Cooked form tolerated"], ["ltp", "LTP sensitisation (e.g. Pru p 3)"], ["nut", "Peanut, tree nut or soy-milk reactions"]], (v, g) => {
        const m = v("mins"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        if (g("systemic")) L.push("Systemic features: not simple PFS — allergy clinic, components, adrenaline auto-injector.");
        else if (g("pollen") && g("oral") && m <= 30) L.push("Typical pollen food syndrome" + (g("cooked") ? " (cooked tolerated — PR-10 pattern)." : "."));
        else L.push("Atypical: consider primary food allergy; allergy testing.");
        if (g("ltp") || g("nut")) L.push("Higher-risk profile (LTP / nut / soy): adrenaline auto-injector and action plan.");
        if (!g("systemic")) L.push("Avoid raw trigger; peeling/cooking often helps; antihistamine for symptoms.");
        return L;
      });
    },
    fgmcalc(el, U) {
      build(el, U, "FGM care tool", [["type", "WHO type (1–4)", "e.g. 3"], ["gest", "Weeks pregnant (0 if not)", "e.g. 0"], ["age", "Age (years)", "e.g. 25"]], [["uti", "Recurrent UTI / retention"], ["sex", "Dyspareunia / sexual difficulties"], ["mental", "Anxiety, depression or flashbacks"], ["labour", "In labour"], ["daughter", "Daughter(s) at risk"]], (v, g) => {
        const t = v("type"), gw = v("gest"), a = v("age"), L = [];
        if (!n(t) || ![1, 2, 3, 4].includes(t) || !n(gw) || gw < 0 || gw > 44 || !n(a) || a < 0 || a > 110) return null;
        if (a < 18) L.push("Under 18: safeguarding referral per national law; paediatric gynaecology.");
        if (t === 3) {
          if (g("labour")) L.push("Type III in labour: intrapartum deinfibulation (anterior incision); do not re-infibulate.");
          else if (gw > 0) L.push("Type III in pregnancy: plan deinfibulation (often 2nd trimester or in labour); birth in obstetric unit.");
          else L.push("Type III: offer elective deinfibulation (WHO).");
        }
        if (g("uti")) L.push("Urinary symptoms: culture; deinfibulation if type III.");
        if (g("sex")) L.push("Sexual counselling; treat cysts/keloids.");
        if (g("mental")) L.push("Psychological support / CBT; screen for PTSD.");
        if (g("daughter")) L.push("Girls at risk: safeguarding duties; education.");
        L.push("Trained interpreter; respectful language; document type.");
        return L;
      });
    }
  });
})();
