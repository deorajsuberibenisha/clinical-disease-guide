/* Calculators for batch N-52 (6 Dec 2026): cryptoplan, mycosisplan, branchplan, bartplan, toxocaraplan.
   Every dose and threshold comes from the sources named on the matching page (Merck, CDC, WHO, AMBITION NEJM 2022, Zaongo 2023,
   Kavalier 2026, Valour 2014, Puspitasari 2025). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r0 = x => Math.round(x);

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    cryptoplan(el, U) {
      el.innerHTML = `<h4>HIV cryptococcal meningitis: AMBITION / WHO 2022 regimen</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 55")}${num("op", "CSF opening pressure (cm H2O)", "e.g. 30")}</div>
<div class="checks" style="margin-top:8px">${chk("nofc", "Flucytosine not available")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = numv(el, U, "wt"), op = numv(el, U, "op");
        const L = [];
        if (w === null) { out.innerHTML = ul(["Enter the weight in kg."]); return; }
        if (isNaN(w) || w < 3 || w > 200) { out.innerHTML = ul(["Enter a weight between 3 and 200 kg."]); return; }
        if (w < 30) L.push("Child or very low weight: regimens may differ in children (CDC) — the doses below are the adult trial doses; get specialist paediatric dosing.");
        if (g("preg")) L.push("Pregnancy: excluded from AMBITION; regimens may differ (CDC) — specialist advice before flucytosine or high-dose fluconazole.");
        const amb = 10 * w;
        L.push(`Day 1: liposomal amphotericin B 10 mg/kg = <b>${r0(amb)} mg</b> (${Math.ceil(amb / 50)} × 50 mg vials) in 1 L 5% dextrose over 2 hours; give 1 L normal saline first (AMBITION).`);
        L.push(g("nofc") ? "Flucytosine not available (not on NEML): a regimen without it is not given in the sources read — refer; specialist advice." : `Flucytosine 100 mg/kg/day = <b>${r0(100 * w)} mg per day</b> for 14 days (AMBITION).`);
        L.push("Fluconazole <b>1200 mg/day</b> for 14 days, then <b>800 mg/day</b> for 8 weeks, then <b>200 mg/day</b> (AMBITION) until CD4 > 100 on ART (Merck).");
        if (op === null) L.push("Enter the opening pressure — measure it at every LP.");
        else if (isNaN(op) || op < 0 || op > 80) L.push("Enter an opening pressure between 0 and 80 cm H2O.");
        else if (op >= 20) L.push(`Opening pressure ${op} cm H2O: <b>raised</b> — therapeutic LP now and daily until below 20 cm H2O (AMBITION).`);
        else L.push(`Opening pressure ${op} cm H2O: below 20 — repeat LP if headache or vision worsens.`);
        L.push("Start ART 4–6 weeks after antifungal treatment begins (AMBITION). Check potassium and creatinine.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mycosisplan(el, U) {
      el.innerHTML = `<h4>Histoplasmosis / talaromycosis planner</h4>
<div class="row">${sel("sit", "Situation", [["none", "Choose…"], ["hmild", "Histoplasmosis: acute pulmonary, mild–moderate"], ["hcav", "Histoplasmosis: chronic cavitary"], ["hsev", "Histoplasmosis: severe or disseminated"], ["talaro", "Talaromycosis"], ["proph", "HIV in endemic area: prevention"]])}
${num("wt", "Weight (kg)", "e.g. 50")}${num("cd4", "CD4 (cells/µL)", "e.g. 40")}</div>
<div class="checks" style="margin-top:8px">${chk("immuno", "Immunocompromised (HIV, transplant, steroids, TNF inhibitor)")}${chk("noimprove", "Not improving after 1 month")}${chk("preg1", "Pregnant, first trimester")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const s = U.$("[data-k=sit]", el).value;
        const w = numv(el, U, "wt"), c = numv(el, U, "cd4");
        const L = [];
        if (s === "none") { out.innerHTML = ul(["Choose the situation."]); return; }
        if (c !== null && (isNaN(c) || c < 0 || c > 3000)) { out.innerHTML = ul(["Enter a CD4 count between 0 and 3000, or leave it blank."]); return; }
        const needW = s === "hsev" || s === "talaro";
        if (needW && w === null) { out.innerHTML = ul(["Enter the weight in kg."]); return; }
        if (w !== null && (isNaN(w) || w < 3 || w > 200)) { out.innerHTML = ul(["Enter a weight between 3 and 200 kg."]); return; }
        const itraLoad = "itraconazole 200 mg three times daily for 3 days, then 200 mg twice daily (Merck; Kavalier)";
        if (s === "hmild") {
          if (g("immuno") || g("noimprove")) L.push(`Treat: ${itraLoad} for 6–12 weeks (Merck).`);
          else L.push("Usually <b>no treatment</b> — most settle in about 2 weeks; treat if not improving after 1 month or immunocompromised (Merck).");
        } else if (s === "hcav") {
          L.push(`Chronic cavitary: ${itraLoad} for <b>12–24 months</b> (Merck). Exclude TB.`);
        } else if (s === "hsev") {
          L.push(`Liposomal amphotericin B 3 mg/kg/day = <b>${r0(3 * w)} mg/day</b> for 2 weeks or until stable (Merck; Kavalier).`);
          L.push(`Then ${itraLoad} for <b>12 months</b> (Merck).`);
          if (c !== null) L.push(c > 150 ? "CD4 above 150 on ART: itraconazole can stop after the 12 months (Merck)." : "CD4 150 or below: continue itraconazole until CD4 > 150 on ART (Merck).");
        } else if (s === "talaro") {
          L.push(`Induction 2 weeks: liposomal amphotericin B 3–5 mg/kg/day = <b>${r0(3 * w)}–${r0(5 * w)} mg/day</b>, or deoxycholate 0.6–1.0 mg/kg/day = ${Math.round(0.6 * w * 10) / 10}–${Math.round(w * 10) / 10} mg/day (Zaongo 2023).`);
          L.push("Then itraconazole <b>400 mg/day for 10 weeks</b>, then <b>200 mg/day</b> until CD4 > 100 (Zaongo 2023). Start ART early (mortality 2.2% vs 8.9%).");
          if (c !== null && c >= 100) L.push("CD4 ≥ 100 on ART: secondary prophylaxis may be stopped (Zaongo 2023).");
        } else {
          if (c === null) { out.innerHTML = ul(["Enter the CD4 count."]); return; }
          L.push(c < 100 ? "CD4 < 100 living in or travelling to a talaromycosis area: itraconazole <b>200 mg/day</b> until CD4 > 100 for more than 6 months (Zaongo 2023)." : "CD4 100 or more: primary prophylaxis not indicated (Zaongo 2023).");
        }
        if (g("preg1") && s !== "none") L.push("<b>First trimester</b>: avoid azoles — amphotericin is the only recommended antifungal (Merck; Kavalier).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    branchplan(el, U) {
      el.innerHTML = `<h4>Actinomycosis / nocardiosis treatment planner</h4>
<div class="row">${sel("sit", "Infection", [["none", "Choose…"], ["acf", "Actinomycosis: jaw/face"], ["ath", "Actinomycosis: chest"], ["aab", "Actinomycosis: abdomen or pelvis"], ["npul", "Nocardiosis: lung"], ["ncns", "Nocardiosis: brain"], ["nskin", "Nocardiosis: skin only"]])}</div>
<div class="checks" style="margin-top:8px">${chk("immuno", "Immunocompromised")}${chk("surg", "Complete surgical removal done")}${chk("sulfa", "Sulfa allergy")}${chk("iud", "Has an IUD")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const s = U.$("[data-k=sit]", el).value;
        const L = [];
        if (s === "none") { out.innerHTML = ul(["Choose the infection."]); return; }
        if (s[0] === "a") {
          L.push("Penicillin G <b>18–24 million units/day IV for 2–6 weeks</b>, then oral penicillin V or amoxicillin (Valour 2014; Merck).");
          L.push(g("surg") ? "After complete surgery the total may be shortened to about <b>3 months</b> (Valour 2014)." : "Total usually <b>6–12 months</b> (Valour 2014); at least 8 weeks, until lesions resolve (Merck).");
          if (s === "ath") L.push("Chest: avoid stopping before 3 months in medically treated disease (Valour 2014).");
          L.push("Drain abscesses, excise sinus tracts (Merck). Alternatives: doxycycline, clindamycin, erythromycin, ceftriaxone (Merck).");
          if (g("iud") || s === "aab") L.push("Pelvic disease with IUD: remove the IUD (Merck).");
        } else {
          L.push(g("sulfa") ? "Sulfa allergy: use amikacin, imipenem/meropenem, minocycline or linezolid combinations (Merck) — specialist." : "Cotrimoxazole every 6–12 hours depending on extent (Merck); mg/kg dose not in sources read — use formulary.");
          if (s === "ncns" || g("immuno") || s === "npul" && g("immuno")) L.push("Severe, CNS or immunocompromised: <b>add amikacin, imipenem or meropenem</b> until susceptibilities are known (Merck). In Bhutan amikacin is listed for drug-resistant TB only, and the other two are not on NEML 2025: call the referral hospital now. CNS mortality up to 80% (CDC).");
          if (s === "npul") L.push("Lung nocardia: MRI brain — brain abscess in about 37% (Merck).");
          if (s === "nskin") L.push(g("immuno") ? "Skin disease in immunocompromised host: combination therapy; image for spread (Merck)." : "Skin only: cotrimoxazole; duration often 6–24 months for cutaneous disease (Merck); DermNet 6 weeks for minor infection.");
          L.push("Send for susceptibility testing — N. farcinica often resists cotrimoxazole (CDC). Drain abscesses that do not respond.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bartplan(el, U) {
      el.innerHTML = `<h4>Bartonella treatment helper</h4>
<div class="row">${sel("sit", "Picture", [["none", "Choose…"], ["typ", "Typical cat-scratch node"], ["fluct", "Fluctuant, painful node"], ["sys", "Systemic: prolonged fever, liver/spleen"], ["eye", "Eye or brain involvement"], ["endo", "Endocarditis"], ["ba", "Bacillary angiomatosis (immunocompromised)"], ["trench", "Trench fever (body lice)"]])}
${num("wt", "Weight (kg)", "e.g. 20")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const s = U.$("[data-k=sit]", el).value;
        const w = numv(el, U, "wt");
        const L = [];
        if (s === "none") { out.innerHTML = ul(["Choose the picture."]); return; }
        if (w !== null && (isNaN(w) || w < 2 || w > 200)) { out.innerHTML = ul(["Enter a weight between 2 and 200 kg, or leave it blank."]); return; }
        const azi = w === null ? "enter weight for the child dose" : w < 50 ? `<b>${r0(10 * w)} mg</b> on day 1, then <b>${r0(5 * w)} mg</b> daily on days 2–5 (10 then 5 mg/kg; Puspitasari 2025)` : "adult dose not given in the sources read — use formulary";
        if (s === "typ" || s === "fluct") {
          L.push("Reassure: node subsides in 2–5 months (Merck). Local heat and analgesia.");
          L.push(`Azithromycin may shorten node swelling (Merck; CDC): ${azi}.`);
          if (s === "fluct") L.push("Needle aspiration relieves pain of a fluctuant node (Merck); CDC reserves it for severe pain or unclear diagnosis.");
        } else if (s === "sys" || s === "eye") {
          L.push(`Azithromycin (${azi}) or doxycycline; alternatives rifampicin, cotrimoxazole, fluoroquinolones; weeks to months (Merck).`);
          if (s === "eye") L.push("Neuroretinitis: combination therapy often used (Merck); urgent ophthalmology.");
        } else if (s === "endo") {
          L.push("Endocarditis: add IV gentamicin for the first 2 weeks to azithromycin or doxycycline (Merck); ID specialist (CDC).");
        } else if (s === "ba") {
          L.push("Erythromycin or doxycycline for <b>at least 3 months</b>; add rifampin if severe; alternatives azithromycin, clarithromycin, fluoroquinolones (Merck). Biopsy to exclude Kaposi sarcoma.");
        } else {
          L.push("Doxycycline for <b>4–6 weeks</b>; endocarditis add rifampin or gentamicin for the first 2 weeks; control body lice (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    toxocaraplan(el, U) {
      el.innerHTML = `<h4>Toxocariasis dose and referral tool</h4>
<div class="row">${sel("form", "Form", [["none", "Choose…"], ["mild", "Visceral, mild or no symptoms"], ["sev", "Visceral, moderate–severe"], ["eye", "Eye (ocular) disease"]])}${num("age", "Age (years)", "e.g. 4")}</div>
<div class="checks" style="margin-top:8px">${chk("leuko", "White pupil (leukocoria) or sudden vision loss")}${chk("preg", "Pregnant, first trimester")}${chk("liver", "Known liver disease")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const f = U.$("[data-k=form]", el).value;
        const a = numv(el, U, "age");
        const L = [];
        if (g("leuko")) L.push("<b>Urgent ophthalmology referral</b> — exclude retinoblastoma before calling it toxocariasis (Merck; CDC).");
        if (f === "none") { L.push("Choose the form."); out.innerHTML = ul(L); return; }
        if (a !== null && (isNaN(a) || a < 0 || a > 110)) { out.innerHTML = ul(["Enter an age between 0 and 110 years, or leave it blank."]); return; }
        if (f === "mild") L.push("Mild or no symptoms: <b>no anthelmintic needed</b>; antihistamine for itch; stop egg intake (Merck).");
        else {
          L.push("Albendazole <b>400 mg twice daily for 5 days</b> (adults and children), or mebendazole 100–200 mg twice daily for 5 days (CDC).");
          if (f === "sev") L.push("Severe inflammation: add corticosteroids (Merck) — dose per specialist.");
          if (f === "eye") L.push("Eye: ophthalmologist leads — local and oral steroids; antiparasitic may help active disease (Merck; CDC).");
        }
        if (a !== null && f !== "mild") {
          if (a < 1) L.push("Under 1 year: albendazole not covered by the WHO age range quoted by CDC — specialist advice.");
          else if (a < 6) L.push("Age 1–5: albendazole safety less certain under 6 years, though WHO uses it from age 1 (CDC). Mebendazole only from age 2.");
        }
        if (g("preg") && f !== "mild") L.push("First trimester: avoid; WHO allows albendazole in 2nd and 3rd trimesters (CDC).");
        if (g("liver")) L.push("Liver disease: prolonged albendazole has caused pancytopenia — check FBC (CDC).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
