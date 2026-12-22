/* Calculators for batch N-141 (22 Dec 2026): candplan, sfgplan, pepcheck, vdcheck, haprx.
   Sources as named on each page: IDSA 2016 candidiasis (echinocandin; fluconazole if not critical and low resistance risk; step-down 5–7 days;
   remove CVC; ≥ 14 days from first negative culture; eye exam ~1 week per UCSF handbook); DHR-ICMR 2015 rickettsial (doxycycline all ages,
   empirical); WHO PEP 2024 (&lt; 72 h; TDF+3TC/FTC+DTG 28 days; &lt; 30 kg ABC+3TC+DTG); WHO STI 2021 (approach; regimens/pH/Amsel marked expert);
   IDSA/ATS 2016 HAP/VAP (MRSA risk criteria; double antipseudomonal if high mortality risk; 7 days). Doses marked expert. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    candplan(el, U) {
      el.innerHTML = `<h4>Candidaemia plan</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("day", "Days since first negative blood culture", "e.g. 4")}</div>
<div class="checks">${chk("crit", "Critically ill / septic shock")}${chk("azole", "Recent azole exposure or C. glabrata/krusei/auris risk")}${chk("cvc", "Central line in place")}${chk("neut", "Neutropenic")}${chk("stable", "Now clinically stable")}${chk("susc", "Isolate fluconazole-susceptible")}${chk("neg", "Repeat blood cultures negative")}${chk("eye", "Eye involvement / endocarditis / metastatic focus")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = n("wt"), d = n("day");
        if ((!isNaN(wt) && (wt < 0.5 || wt > 250)) || (!isNaN(d) && (d < 0 || d > 120))) { out.innerHTML = ul(["Check values."]); return; }
        L.push(g("crit") || g("azole") || g("neut") ? "Start an <b>echinocandin</b> (e.g. caspofungin 70 mg then 50 mg daily); liposomal amphotericin if unavailable (IDSA 2016; doses expert)." : "Echinocandin preferred; <b>fluconazole</b> acceptable (not critically ill, low resistance risk).");
        if (!isNaN(wt)) L.push(`Fluconazole: load ${Math.min(Math.round(wt * 12), 800)} mg, then ${Math.min(Math.round(wt * 6), 400)} mg daily (12/6 mg/kg, adult 800/400 mg — expert).`);
        if (g("cvc")) L.push("Remove the central line as early as safely possible (presumed source).");
        if (g("stable") && g("susc") && g("neg")) L.push("<b>Step down to fluconazole</b> now (stable, susceptible, cultures negative).");
        L.push("Dilated eye examination (within ~1 week); repeat cultures until negative.");
        if (g("eye")) L.push("Complicated disease: longer course (weeks) — specialist ID/ophthalmology/cardiology.");
        else if (!isNaN(d)) L.push(d >= 14 ? "Day ≥ 14 after first negative culture: can stop if symptoms resolved (uncomplicated)." : `Continue: ${14 - d} more day(s) to reach 14 days after first negative culture.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sfgplan(el, U) {
      el.innerHTML = `<h4>Spotted fever / rickettsial treatment</h4>
<div class="row">${num("age", "Age (years)", "e.g. 8")}${num("wt", "Weight (kg)", "e.g. 25")}</div>
<div class="checks">${chk("preg", "Pregnant")}${chk("sev", "Severe: shock, confusion, gangrene, ARDS, AKI")}${chk("esch", "Eschar present")}${chk("neg", "Test result negative")}${chk("fev48", "Still febrile 48 h after doxycycline")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = n("age"), wt = n("wt");
        if ((!isNaN(age) && (age < 0 || age > 110)) || (!isNaN(wt) && (wt < 2 || wt > 200))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("preg")) L.push("Pregnancy: azithromycin (e.g. 500 mg daily) — doxycycline if life-threatening (expert).");
        else if (!isNaN(wt) && wt < 45) L.push(`Doxycycline <b>${Math.round(wt * 2.2)} mg</b> twice daily (2.2 mg/kg, max 100 mg) — recommended at all ages (ICMR; dose expert).`);
        else L.push("Doxycycline <b>100 mg twice daily</b>.");
        L.push("Continue until afebrile ≥ 3 days (usually 5–7 days total; expert).");
        if (g("sev")) L.push("<b>Severe</b>: admit/ICU; IV doxycycline if available; supportive care.");
        if (g("esch")) L.push("Eschar favours scrub typhus — doxycycline treats both.");
        if (g("neg")) L.push("Do <b>not</b> stop treatment for a negative test (ICMR 2015).");
        if (g("fev48")) L.push("No response at 48 h: reconsider diagnosis (dengue, malaria, enteric, leptospirosis, bacterial sepsis).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pepcheck(el, U) {
      el.innerHTML = `<h4>HIV PEP decision</h4>
<div class="row">${num("hrs", "Hours since exposure", "e.g. 6")}${num("wt", "Weight (kg)", "e.g. 55")}${sel("type", "Exposure", [["ns", "Needlestick / sharp with blood"], ["mm", "Blood splash on mucosa / broken skin"], ["sex", "Condomless anal or vaginal sex"], ["assault", "Sexual assault"], ["low", "Intact skin, saliva/urine without blood"]])}${sel("src", "Source", [["unk", "Unknown status"], ["pos", "HIV positive, viraemic/unknown VL"], ["und", "HIV positive on ART, undetectable"], ["neg", "Tested negative now"]])}</div>
<div class="checks">${chk("hivpos", "Exposed person already HIV positive")}${chk("preg", "Pregnant / may be pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, h = parseFloat(v("hrs")), wt = parseFloat(v("wt")), L = [];
        if ((!isNaN(h) && (h < 0 || h > 2000)) || (!isNaN(wt) && (wt < 2 || wt > 250))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("hivpos")) { out.innerHTML = ul(["Already HIV positive: start full ART, not PEP (see hiv-adult)."]); return; }
        const t = v("type"), s = v("src");
        if (t === "low") { out.innerHTML = ul(["Low-risk exposure: PEP not indicated; reassure, first aid."]); return; }
        if (!isNaN(h) && h > 72) { out.innerHTML = ul(["&gt; 72 h: PEP not effective — HIV test now, 6 weeks and 3 months; offer PrEP if ongoing risk."]); return; }
        if (s === "neg") L.push("Source tested HIV negative (no recent risk): PEP usually not needed; if started, stop.");
        else if (s === "und" && t === "sex") L.push("Source on ART with undetectable viral load: sexual transmission risk negligible (U=U) — PEP usually not needed (discuss).");
        else L.push("<b>PEP indicated</b> — give first dose now, baseline HIV test (WHO 2024).");
        L.push(!isNaN(wt) && wt < 30 ? "Regimen (&lt; 30 kg): abacavir + lamivudine + dolutegravir (weight-band dosing) for 28 days." : "Regimen: TDF + 3TC (or FTC) + DTG (TLD tablet once daily) for 28 days.");
        if (!isNaN(h)) L.push(h <= 24 ? "Within 24 h: optimal timing." : "24–72 h: still start now — efficacy falls with delay.");
        if (t === "sex" || t === "assault") L.push("Also: STI screen/prophylaxis, emergency contraception, HBV vaccination.");
        if (t === "ns" || t === "mm") L.push("Wash with soap and water; HBV status/vaccine; report occupational exposure.");
        if (g("preg")) L.push("Pregnancy: TLD is used; DTG preferred.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vdcheck(el, U) {
      el.innerHTML = `<h4>Vaginal discharge — likely cause</h4>
<div class="row">${num("ph", "Vaginal pH", "e.g. 5")}</div>
<div class="checks">${chk("fishy", "Fishy odour / positive whiff test")}${chk("clue", "Clue cells")}${chk("thin", "Thin grey homogeneous discharge")}${chk("itch", "Itch / soreness, curdy discharge")}${chk("hyph", "Hyphae/budding yeast on KOH")}${chk("froth", "Frothy yellow-green discharge")}${chk("trich", "Motile trichomonads seen")}${chk("cerv", "Mucopurulent cervix / contact bleeding")}${chk("pain", "Lower abdominal pain / cervical motion tenderness")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, ph = parseFloat(U.$("[data-k=ph]", el).value), L = [];
        if (!isNaN(ph) && (ph < 3 || ph > 8)) { out.innerHTML = ul(["Check pH (3–8)."]); return; }
        const amsel = [ph > 4.5, g("fishy"), g("clue"), g("thin")].filter(Boolean).length;
        if (g("pain")) L.push("<b>Possible PID</b>: treat for PID (ceftriaxone + doxycycline + metronidazole) — see pid-adult.");
        if (g("cerv")) L.push("Cervicitis: treat gonorrhoea + chlamydia (ceftriaxone + doxycycline/azithromycin); partner notification.");
        if (g("trich") || (g("froth") && ph > 4.5)) L.push("<b>Trichomonas</b>: metronidazole 400–500 mg BD 7 days; treat partner(s).");
        if (amsel >= 3) L.push(`<b>Bacterial vaginosis</b> (Amsel ${amsel}/4): metronidazole 400–500 mg BD 7 days (expert).`);
        else if (amsel === 2) L.push("Possible BV (2/4 Amsel) — microscopy to confirm.");
        if (g("hyph") || (g("itch") && (isNaN(ph) || ph <= 4.5))) L.push(g("preg") ? "<b>Candida</b>: clotrimazole pessary (7 days in pregnancy); avoid oral fluconazole." : "<b>Candida</b>: clotrimazole pessary or fluconazole 150 mg oral single dose.");
        if (!L.length) L.push(isNaN(ph) ? "Enter pH and findings." : "No clear vaginitis pattern: may be physiological — consider NAAT for GC/CT/TV, cervical screening, foreign body.");
        L.push("Offer HIV and syphilis testing (WHO 2021 approach; regimens expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    haprx(el, U) {
      el.innerHTML = `<h4>HAP/VAP empirical cover</h4>
<div class="checks">${chk("vap", "On ventilator (VAP)")}${chk("iv90", "IV antibiotics in past 90 days")}${chk("mrsa20", "Unit MRSA prevalence &gt; 20% or unknown")}${chk("mrsa", "Prior MRSA colonisation/infection")}${chk("shock", "Septic shock / needs ventilation for pneumonia")}${chk("bronch", "Structural lung disease (bronchiectasis, CF)")}${chk("cre", "Known carbapenem-resistant organism / high local CRE")}${chk("pen", "Severe penicillin allergy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const highMort = g("shock");
        const mrsa = g("iv90") || g("mrsa20") || g("mrsa") || g("shock");
        const dbl = highMort || g("iv90") || g("bronch");
        L.push("Take blood and respiratory cultures first.");
        L.push(g("pen") ? "Antipseudomonal base: aztreonam or ciprofloxacin/levofloxacin (allergy) — per antibiogram." : "Antipseudomonal beta-lactam: piperacillin-tazobactam, cefepime or meropenem — choose by local antibiogram.");
        if (dbl) L.push("<b>Add a second antipseudomonal agent</b> of a different class (aminoglycoside or fluoroquinolone) — high risk/mortality (IDSA/ATS 2016).");
        if (mrsa) L.push("<b>Add MRSA cover</b>: vancomycin or linezolid.");
        if (g("cre")) L.push("Carbapenem resistance: discuss with microbiology (polymyxin/colistin, newer agents).");
        L.push("Reassess at 48–72 h: de-escalate to culture results; total <b>7 days</b> if improving.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
