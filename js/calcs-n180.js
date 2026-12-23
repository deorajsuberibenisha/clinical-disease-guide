/* Calculators for batch N-180 (23 Dec 2026): wilmscheck, nbcheck, rbcheck, stscheck, kscheck.
   Sources as named on each page: SIOP/COG Wilms reviews; INRG neuroblastoma; Global Retinoblastoma Study Group;
   ESMO–EURACAN sarcoma; WHO 2014 HIV skin/oral conditions (Kaposi). */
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

    wilmscheck(el, U) {
      build(el, U, "Childhood renal mass tool", [["age", "Age (months)", "e.g. 36"], ["sbp", "Systolic BP (mmHg)", "e.g. 120"]],
        [["mid", "Mass crosses midline / calcified"], ["cat", "Raised urinary VMA/HVA"], ["bil", "Bilateral renal tumours"], ["lung", "Lung nodules on CT chest"], ["ivc", "IVC / renal vein thrombus"], ["syn", "Predisposition syndrome (WAGR, BWS, Denys–Drash, hemihypertrophy)"], ["rupt", "Suspected rupture / acute pain, falling Hb"]],
        (v, g) => {
          const a = v("age"), s = v("sbp"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 216)) || (!isNaN(s) && (s < 40 || s > 250))) return null;
          if (g("cat") || g("mid")) L.push("Midline/calcified mass or raised catecholamines: <b>consider neuroblastoma</b>.");
          if (g("rupt")) L.push("<b>Suspected rupture: resuscitate, urgent surgical review.</b>");
          L.push("Examine gently once — avoid repeated palpation; urgent oncology referral.");
          if (!isNaN(a)) L.push(a < 6 ? "Age &lt; 6 months: SIOP recommends direct surgery (exclude mesoblastic nephroma)." : "SIOP: preoperative vincristine + actinomycin D (4 weeks), then nephrectomy; COG: upfront nephrectomy.");
          if (g("lung")) L.push("Lung metastases (stage IV): add doxorubicin, 6 weeks preoperative (SIOP); lung RT if incomplete response.");
          if (g("bil")) L.push("Bilateral (stage V): chemotherapy then nephron-sparing surgery.");
          if (g("ivc")) L.push("Venous thrombus: cardiac/vascular surgical planning.");
          if (!isNaN(s) && s >= 120) L.push(`SBP ${s}: check against age centiles — hypertension (renin) common; treat (e.g. amlodipine).`);
          if (g("syn")) L.push("Syndrome: genetics referral; screen contralateral kidney and siblings as advised.");
          return L;
        });
    },

    nbcheck(el, U) {
      build(el, U, "Neuroblastoma risk tool (simplified INRG)", [["age", "Age (months)", "e.g. 24"]],
        [["mycn", "MYCN amplified"], ["met", "Metastatic (M)"], ["ms", "Stage MS (&lt; 18 months; skin, liver, marrow only)"], ["l2", "Image-defined risk factors (L2)"], ["l1", "Localised without IDRFs (L1)"], ["q11", "11q aberration"], ["unfav", "Undifferentiated / poorly differentiated, high MKI"], ["cord", "Signs of cord compression"], ["oms", "Opsoclonus–myoclonus"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 300)) return null;
          if (g("cord")) L.push("<b>Cord compression: emergency</b> — dexamethasone, urgent chemotherapy or neurosurgery.");
          if (g("oms")) L.push("OMS: tumour often favourable but neuro sequelae — steroids/ACTH, IVIG, rituximab.");
          if (!["mycn", "met", "ms", "l2", "l1"].some(g)) { if (!L.length) L.push("Tick stage/biology."); return L; }
          let grp;
          if (g("mycn")) grp = "high (MYCN amplified)";
          else if (g("met") && !isNaN(a) && a >= 18) grp = "high (metastatic ≥ 18 months)";
          else if (g("ms")) grp = g("q11") ? "high/intermediate (MS with 11q)" : "very low/low (MS — often regresses)";
          else if (g("met")) grp = "intermediate (metastatic &lt; 18 months, MYCN not amplified)";
          else if (g("l1")) grp = "very low/low (L1)";
          else grp = g("unfav") || g("q11") || (!isNaN(a) && a >= 18) ? "intermediate (L2, unfavourable features)" : "low (L2, favourable)";
          L.push(`Simplified INRG risk: <b>${grp}</b>.`);
          L.push(/^high/.test(grp) ? "Induction chemotherapy, surgery, high-dose chemo + autologous transplant, RT, anti-GD2 immunotherapy." : /intermediate/.test(grp) ? "Moderate-intensity chemotherapy + surgery." : "Observation or surgery alone.");
          return L;
        });
    },

    rbcheck(el, U) {
      build(el, U, "Leukocoria / retinoblastoma tool", [["age", "Age (months)", "e.g. 14"]],
        [["leuk", "White pupil (incl. in photos) / absent red reflex"], ["sq", "New squint"], ["bil", "Both eyes affected"], ["fh", "Family history of retinoblastoma"], ["prop", "Proptosis / orbital mass"], ["red", "Painful red eye / buphthalmos"], ["conf", "Retinoblastoma confirmed by ophthalmologist"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 216)) return null;
          if (g("prop")) L.push("<b>Proptosis/orbital mass: extraocular disease</b> — urgent MRI and oncology.");
          if (g("leuk") || g("red")) L.push("<b>Urgent ophthalmology (within days)</b>: dilated exam under anaesthesia, ultrasound, MRI (avoid CT).");
          else if (g("sq")) L.push("New squint: dilated fundus exam to exclude retinoblastoma before squint treatment.");
          if (g("bil") || g("fh")) L.push("Bilateral or familial: heritable (germline RB1) — genetic testing, sibling screening, avoid radiation, lifelong second-cancer surveillance.");
          if (g("fh") && !g("leuk")) L.push("At-risk infant: fundus exams from birth per schedule (or RB1 testing).");
          if (g("conf")) L.push("Treatment by group: focal therapy/chemotherapy for eye salvage; enucleation for advanced unilateral disease. Support family to complete treatment.");
          if (!isNaN(a) && a > 60 && g("leuk")) L.push("Older child: also consider Coats disease, toxocara.");
          if (!L.length) L.push("Tick findings.");
          return L;
        });
    },

    stscheck(el, U) {
      build(el, U, "Soft-tissue lump triage (sarcoma red flags)", [["size", "Size (cm)", "e.g. 6"]],
        [["deep", "Deep to fascia"], ["grow", "Increasing in size"], ["pain", "Painful"], ["rec", "Recurred after excision"], ["rp", "Retroperitoneal / intra-abdominal"], ["rt", "Prior radiotherapy to area / NF1 / Li–Fraumeni"], ["haem", "'Haematoma' without clear trauma or not resolving"]],
        (v, g) => {
          const s = v("size"), L = [];
          if (!isNaN(s) && (s < 0.1 || s > 60)) return null;
          const flags = [!isNaN(s) && s > 5 ? "&gt; 5 cm" : "", g("deep") ? "deep" : "", g("grow") ? "growing" : "", g("pain") ? "painful" : "", g("rec") ? "recurrent" : "", g("rp") ? "retroperitoneal" : "", g("rt") ? "risk factor" : "", g("haem") ? "unexplained haematoma" : ""].filter(Boolean);
          if (isNaN(s) && !flags.length) return ["Enter size or tick features."];
          if (flags.length) {
            L.push(`Red flags: ${flags.join(", ")}.`);
            L.push("<b>Refer to sarcoma centre: MRI (CT if retroperitoneal), then core needle biopsy before any excision.</b> Do not 'shell out'.");
          } else L.push("No red flags: likely benign (e.g. lipoma) — ultrasound if uncertain; review if grows.");
          return L;
        });
    },

    kscheck(el, U) {
      build(el, U, "Kaposi sarcoma treatment tier", [["cd4", "CD4 count (cells/µL)", "e.g. 150"]],
        [["bx", "Biopsy-confirmed"], ["hiv", "HIV-associated"], ["art", "Already on ART ≥ 6 months"], ["ext", "Extensive skin disease / oedema / ulceration"], ["visc", "Visceral (lung, GI) disease"], ["prog", "Progressing despite ART"], ["preg", "Pregnant (first trimester)"], ["tx", "Transplant recipient"]],
        (v, g) => {
          const c = v("cd4"), L = [];
          if (!isNaN(c) && (c < 0 || c > 3000)) return null;
          if (!g("bx")) L.push("<b>Confirm with biopsy</b> — 23–42% of clinical diagnoses are not KS.");
          if (g("hiv") && !g("art")) L.push("Start ART now (watch for KS-IRIS).");
          const adv = g("ext") || g("visc") || g("prog");
          if (adv) L.push(g("preg") ? "Advanced KS in first trimester: avoid chemotherapy if possible; specialist discussion." : "<b>Advanced/progressive: paclitaxel or pegylated liposomal doxorubicin + ART</b> (ABV/BV or oral etoposide if unavailable).");
          else if (g("hiv")) L.push("Limited cutaneous: ART alone ± local therapy (RT, intralesional, cryotherapy).");
          if (g("visc")) L.push("Pulmonary KS has poor prognosis — urgent oncology.");
          if (g("tx")) L.push("Transplant: reduce immunosuppression, switch to sirolimus/everolimus.");
          if (!isNaN(c) && c < 200) L.push(`CD4 ${c}: cotrimoxazole prophylaxis; screen opportunistic infections.`);
          L.push("Avoid systemic steroids where possible (worsen KS).");
          return L;
        });
    }
  });
})();
