/* N-289 calculators: tsscalc, hevcalc, gudcalc, urethcalc, myiasiscalc. Sources on each page (MSD/CDC TSS, WHO hepatitis E, WHO 2021 STI guidelines, myiasis reviews). */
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
    tsscalc(el, U) {
      build(el, U, "TSS criteria and action tool", [["temp", "Temperature (°C)", "e.g. 39.4"], ["sbp", "Systolic BP (mmHg)", "e.g. 82"], ["wt", "Weight (kg)", "e.g. 60"]], [["rash", "Diffuse macular erythroderma"], ["desq", "Desquamation (palms/soles)"], ["gi", "Vomiting/diarrhoea"], ["organ", "Organ dysfunction (AKI, liver, platelets < 100, confusion, CK raised)"], ["tampon", "Tampon/packing/foreign body"], ["soft", "Severe pain/necrotising soft tissue infection"], ["gas", "Group A strep isolated"], ["vzv", "Recent chickenpox/burn"]], (v, g) => {
        const t = v("temp"), s = v("sbp"), w = v("wt"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(s) || s < 30 || s > 260 || !n(w) || w < 1 || w > 250) return null;
        const feat = [t >= 38.9, s < 90, g("rash"), g("organ") || g("gi")].filter(Boolean).length;
        L.push("TSS features " + feat + "/4 (fever ≥ 38.9, SBP < 90, erythroderma, organ involvement)" + (feat >= 3 ? " — TSS LIKELY." : feat >= 2 ? " — consider TSS." : "."));
        if (feat >= 2 || g("soft")) {
          if (s < 90) L.push("Shock: fluid resuscitation (30 mL/kg ≈ " + Math.round(w * 30) + " mL), vasopressors, ICU.");
          if (g("tampon")) L.push("REMOVE tampon/packing/foreign body now.");
          if (g("soft")) L.push("Necrotising infection suspected: urgent surgical debridement.");
          L.push(g("gas") ? "Group A strep: benzylpenicillin + clindamycin; consider IVIG in severe STSS." : "Empirical: clindamycin (toxin suppression) + vancomycin; switch to flucloxacillin/cefazolin + clindamycin if MSSA.");
          if (g("gas") || g("soft") || g("vzv")) L.push("Notify invasive group A strep; assess household contacts for prophylaxis.");
        }
        if (g("desq")) L.push("Desquamation 1–2 weeks later supports retrospective diagnosis.");
        return L;
      });
    },
    hevcalc(el, U) {
      build(el, U, "HEV risk and admission tool", [["alt", "ALT (U/L)", "e.g. 900"], ["bili", "Bilirubin (µmol/L)", "e.g. 120"], ["inr", "INR", "e.g. 1.3"], ["ga", "Gestational age (weeks; 0 if not pregnant)", "e.g. 0"]], [["igm", "Anti-HEV IgM or HEV RNA positive"], ["enceph", "Confusion/drowsiness (encephalopathy)"], ["vomit", "Persistent vomiting/unable to drink"], ["cld", "Known chronic liver disease"], ["immuno", "Transplant/immunosuppressed"], ["chronic", "Raised ALT > 3 months"], ["cluster", "Others in household/village with jaundice"]], (v, g) => {
        const a = v("alt"), b = v("bili"), i = v("inr"), ga = v("ga"), L = [];
        if (!n(a) || a < 0 || a > 20000 || !n(b) || b < 0 || b > 1500 || !n(i) || i < 0.5 || i > 15 || !n(ga) || ga < 0 || ga > 45) return null;
        L.push(g("igm") ? "Hepatitis E confirmed/likely." : "Send anti-HEV IgM (and HEV RNA if immunosuppressed); also hepatitis A/B serology.");
        const adm = [];
        if (ga > 0) adm.push("pregnancy (" + ga + " weeks" + (ga >= 28 ? ", third trimester — highest risk" : "") + ")");
        if (i > 1.5) adm.push("INR " + i); if (g("enceph")) adm.push("encephalopathy"); if (g("vomit")) adm.push("persistent vomiting"); if (g("cld")) adm.push("chronic liver disease"); if (b > 300) adm.push("bilirubin " + b);
        L.push(adm.length ? "ADMIT (" + adm.join(", ") + ")" + (g("enceph") || i > 2 ? " — acute liver failure: HDU/ICU, liver unit referral." : "; monitor INR, glucose, mental state.") : "Outpatient supportive care: fluids, rest, avoid alcohol/hepatotoxins; review LFT/INR in 1 week.");
        if (g("immuno") || g("chronic")) L.push("Chronic HEV risk: HEV RNA PCR; reduce immunosuppression; ribavirin ~3 months (specialist).");
        if (g("cluster")) L.push("Cluster: notify district health/RCDC; investigate water source; boil/chlorinate water.");
        return L;
      });
    },
    gudcalc(el, U) {
      build(el, U, "Genital ulcer triage tool", [["n", "Number of ulcers", "e.g. 1"], ["wk", "Duration (weeks)", "e.g. 1"]], [["pain", "Painful"], ["ves", "Vesicles/recurrent episodes"], ["indur", "Indurated, clean base"], ["ragged", "Ragged, purulent, undermined edge"], ["bubo", "Fluctuant inguinal bubo/large tender nodes"], ["beefy", "Beefy-red, bleeds easily, painless"], ["oral", "Recurrent oral ulcers/eye inflammation"], ["drug", "Same site recurs with a particular drug"], ["test", "Lab tests (PCR/serology) available today"], ["preg", "Pregnant"]], (v, g) => {
        const k = v("n"), w = v("wk"), L = [];
        if (!n(k) || k < 1 || k > 50 || !n(w) || w < 0 || w > 520) return null;
        const likely = [];
        if (g("ves") || (g("pain") && k > 1)) likely.push("herpes simplex");
        if (g("indur") && !g("pain")) likely.push("primary syphilis");
        if (g("ragged") || (g("pain") && g("bubo"))) likely.push("chancroid");
        if (g("bubo") && !g("pain")) likely.push("LGV");
        if (g("beefy")) likely.push("donovanosis");
        if (g("oral")) likely.push("Behçet's disease");
        if (g("drug")) likely.push("fixed drug eruption");
        L.push("Likely: " + (likely.length ? likely.join(", ") : "undetermined") + ".");
        L.push("Tests: HSV PCR, syphilis serology, HIV (offer PrEP/PEP)" + (g("bubo") ? ", LGV NAAT" : "") + ".");
        if (!g("test")) L.push("Syndromic: benzathine penicillin 2.4 MU IM" + (g("preg") ? " (penicillin essential in pregnancy)" : "") + " + aciclovir 400 mg tds 7–10 days" + (g("ragged") || g("bubo") ? " + azithromycin 1 g (chancroid)." : "."));
        if (g("bubo")) L.push("Bubo: aspirate (do not incise); LGV: doxycycline 100 mg bd 21 days" + (g("preg") ? " (pregnancy: azithromycin)." : "."));
        if (w >= 4) L.push("Ulcer ≥ 4 weeks: biopsy (malignancy, donovanosis, atypical HSV in HIV).");
        L.push("Partner notification; review in 7 days.");
        return L;
      });
    },
    urethcalc(el, U) {
      build(el, U, "Urethritis treatment tool", [["pmn", "Urethral smear PMNs per high-power field (0 if not done)", "e.g. 8"], ["wk", "Weeks since last treatment (0 if first episode)", "e.g. 0"]], [["pus", "Purulent discharge"], ["gnid", "Gram-negative intracellular diplococci seen"], ["gc", "NAAT positive gonorrhoea"], ["ct", "NAAT positive chlamydia"], ["mg", "Mycoplasma genitalium positive"], ["tv", "Trichomonas positive"], ["testis", "Testicular pain/swelling"], ["joint", "Joint pain/conjunctivitis"]], (v, g) => {
        const p = v("pmn"), w = v("wk"), L = [];
        if (!n(p) || p < 0 || p > 200 || !n(w) || w < 0 || w > 520) return null;
        if (p >= 5) L.push("Urethritis confirmed on smear (" + p + " PMN/hpf ≥ 5).");
        const known = g("gc") || g("ct") || g("mg") || g("tv") || g("gnid");
        if (g("gc") || g("gnid")) L.push("Gonorrhoea: ceftriaxone 1 g IM single dose (culture for sensitivities; test of cure).");
        if (g("ct")) L.push("Chlamydia: doxycycline 100 mg bd 7 days.");
        if (g("mg")) L.push("M. genitalium: doxycycline 7 days then moxifloxacin 400 mg daily 7 days (resistance-guided).");
        if (g("tv")) L.push("Trichomonas: metronidazole 400–500 mg bd 7 days.");
        if (!known) L.push(w > 0 ? "Persistent/recurrent after treatment: check adherence/re-exposure; test M. genitalium and Trichomonas; consider moxifloxacin or metronidazole per result." : "Syndromic urethral discharge: ceftriaxone 1 g IM + doxycycline 100 mg bd 7 days.");
        if (g("testis")) L.push("Epididymo-orchitis: extend doxycycline to 10–14 days; exclude torsion.");
        if (g("joint")) L.push("Reactive arthritis/DGI: assess joints, blood cultures if febrile.");
        L.push("No sex until 7 days after treatment and partners treated; HIV/syphilis tests; retest at 3 months.");
        return L;
      });
    },
    myiasiscalc(el, U) {
      build(el, U, "Myiasis management tool", [["age", "Age (years)", "e.g. 75"], ["wt", "Weight (kg)", "e.g. 50"]], [["furunc", "Boil-like lesion with central pore"], ["wound", "Larvae in wound/ulcer"], ["cavity", "Nose, ear, mouth or eye involved"], ["destr", "Bleeding, bone/cartilage destruction"], ["tumour", "Underlying tumour/fungating lesion"], ["diab", "Diabetes"], ["neglect", "Lives alone/bedridden/neglect concerns"], ["tet", "Tetanus vaccination not up to date"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 2 || w > 250) return null;
        const iv = Math.round(w * 0.2 * 10) / 10;
        if (g("furunc")) L.push("Furuncular: occlude pore (petroleum jelly/tape) 12–24 h, then express larva with lateral pressure or excise; remove intact.");
        if (g("wound")) L.push("Wound myiasis: mechanical removal of all larvae, irrigation, debridement; repeat daily until clear.");
        if (g("cavity") || g("destr")) L.push("Cavity myiasis: URGENT ENT/ophthalmology; CT for extent; removal under anaesthesia.");
        if (g("wound") || g("cavity") || g("destr")) L.push("Ivermectin 200 µg/kg orally ≈ " + iv + " mg single dose (repeat per specialist); avoid in pregnancy and children < 15 kg.");
        if (g("tumour")) L.push("Underlying tumour: biopsy if undiagnosed; palliative wound care.");
        if (g("diab")) L.push("Check glucose control; diabetic foot care.");
        if (g("tet")) L.push("Tetanus vaccine ± immunoglobulin.");
        if (g("neglect") || a >= 70) L.push("Assess self-care, nutrition and safeguarding; involve social/community health workers.");
        if (!L.length) L.push("Tick findings for a management plan.");
        return L;
      });
    }
  });
})();
