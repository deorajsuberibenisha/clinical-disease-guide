/* Calculators for batch N-49 (6 Dec 2026): apsplan, pbcresponse, nipahcheck, parvoroseola, myoplan.
   Every threshold comes from the sources named on the matching page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    apsplan(el, U) {
      el.innerHTML = `<h4>APS risk and treatment planner</h4>
<div class="row">${sel("ab", "Antibody pattern", [["none", "Choose…"], ["single", "One antibody, low/moderate titre"], ["la", "Lupus anticoagulant positive"], ["double", "Two antibody types positive"], ["triple", "All three positive (triple)"], ["hightitre", "Persistently high titres"]])}
${sel("ev", "Clinical situation", [["carrier", "No clot, not pregnant (carrier)"], ["venous", "Venous clot (DVT/PE)"], ["arterial", "Arterial clot (stroke/MI)"], ["preg", "Pregnant / planning pregnancy"], ["caps", "Clots in ≥ 3 organs within days"]])}</div>
<div class="checks" style="margin-top:8px">${chk("rep", "Positive again ≥ 12 weeks apart")}${chk("sle", "Has SLE")}${chk("doac", "Currently on a DOAC (rivaroxaban, apixaban…)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el);
        const ab = g("ab").value, ev = g("ev").value, rep = g("rep").checked, sle = g("sle").checked, doac = g("doac").checked;
        if (ab === "none") { out.innerHTML = ul(["Choose the antibody pattern."]); return; }
        const high = ab !== "single";
        const L = [`Antibody profile: <b>${high ? "HIGH risk" : "lower risk"}</b> (EULAR review: LA, double/triple positivity or persistently high titres = high risk).`];
        if (!rep && ev !== "caps") L.push("Not yet confirmed — repeat the antibodies at least 12 weeks after the first test (Merck).");
        if (ev === "carrier") {
          L.push(high ? "High-risk carrier: low-dose aspirin is protective (EULAR review)." : "Lower-risk carrier: no routine drug; control other clot risks (smoking, oestrogen pills, immobility).");
          if (sle) L.push("SLE with antibodies: thrombosis 4% on aspirin vs 33% without (EULAR review). Hydroxychloroquine is used in SLE.");
        } else if (ev === "venous") {
          L.push("Heparin/enoxaparin then warfarin, target INR 2–3, usually indefinitely (Merck; EULAR review).");
        } else if (ev === "arterial") {
          L.push("Warfarin INR 2–3. INR 3–4 or warfarin + aspirin only on specialist advice (weak evidence; EULAR review found INR 3–4 no better).");
        } else if (ev === "preg") {
          L.push("Heparin (UFH or LMWH) + low-dose aspirin; continue heparin 6 weeks after delivery (Merck). Better live births than aspirin alone (EULAR review).");
          L.push("Warfarin is not used in pregnancy — switch to heparin. High pre-eclampsia risk (Bhutan STG).");
        } else if (ev === "caps") {
          L.push("<b>Possible catastrophic APS — emergency.</b> ICU; heparin + high-dose glucocorticoid + plasma exchange and/or IVIG; rituximab or eculizumab if refractory (Merck). Treat triggers such as infection.");
        }
        if (doac && (ab === "triple" || ev === "arterial")) L.push("<b>Switch the DOAC to warfarin</b>: DOACs are not for triple-positive or arterial APS (Merck; TRAPS 12% vs 0% clots).");
        else if (doac && high && ev !== "carrier") L.push("DOAC in high-risk APS: review with a specialist; warfarin is preferred.");
        L.push("Treatment decisions with a physician or rheumatologist.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pbcresponse(el, U) {
      el.innerHTML = `<h4>PBC: UDCA dose and response (Paris II)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 55")}${num("alp", "ALP (× upper limit of normal)", "e.g. 1.4")}${num("ast", "AST (× upper limit of normal)", "e.g. 1.2")}${num("meld", "MELD score (if known)", "e.g. 10")}</div>
<div class="checks" style="margin-top:8px">${chk("bili", "Bilirubin is normal")}${chk("months", "On UDCA for 6–12 months or more")}${chk("itch", "Itch not controlled by cholestyramine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const wt = numv(el, U, "wt"), alp = numv(el, U, "alp"), ast = numv(el, U, "ast"), meld = numv(el, U, "meld");
        const g = k => U.$(`[data-k=${k}]`, el);
        const bili = g("bili").checked, months = g("months").checked, itch = g("itch").checked;
        const L = [];
        if (wt === null) L.push("Enter weight for the UDCA dose.");
        else if (isNaN(wt) || wt < 30 || wt > 200) L.push("Weight must be 30–200 kg (adult tool).");
        else {
          const lo = Math.round(wt * 13), hi = Math.round(wt * 15);
          L.push(`UDCA 13–15 mg/kg/day = <b>${lo}–${hi} mg per day</b> (Merck; APASL). Not on NEML.`);
        }
        const bad = v => v !== null && (isNaN(v) || v <= 0 || v > 50);
        if (bad(alp) || bad(ast)) L.push("ALP and AST must be entered as a multiple of the upper limit of normal, between 0.1 and 50.");
        else if (alp !== null && ast !== null) {
          if (!months) L.push("Response is judged after 6–12 months of UDCA (APASL; Merck ≥ 12 months).");
          const ok = alp <= 1.5 && ast <= 1.5 && bili;
          L.push(ok ? "<b>Adequate response</b> by Paris II (ALP and AST ≤ 1.5× ULN with normal bilirubin). Continue UDCA for life." : "<b>Inadequate response</b> by Paris II — refer to a hepatologist for second-line treatment (30–40% of patients; APASL).");
        } else L.push("Enter ALP and AST (× ULN) to check the response.");
        if (meld !== null) {
          if (isNaN(meld) || meld < 6 || meld > 40) L.push("MELD must be 6–40.");
          else if (meld >= 15) L.push("<b>MELD ≥ 15: refer for liver transplant assessment</b> (Merck; APASL).");
        }
        if (itch) L.push("Itch: rifampicin 150–300 mg twice daily (APASL) with liver test checks; intractable itch is a transplant indication.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nipahcheck(el, U) {
      el.innerHTML = `<h4>Nipah suspicion and action</h4>
<div class="row">${num("days", "Days since exposure", "e.g. 7")}</div>
<div class="checks" style="margin-top:8px">${chk("area", "Lives in / travelled to an area with a current Nipah outbreak")}${chk("sap", "Drank raw date palm sap or ate bat-bitten fruit")}${chk("animal", "Contact with sick pigs, horses or bats")}${chk("contact", "Close contact with a suspected/confirmed case")}${chk("fever", "Fever")}${chk("neuro", "Confusion, drowsiness, seizures or coma")}${chk("resp", "Cough or breathlessness")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const d = numv(el, U, "days");
        const exp = g("area") || g("sap") || g("animal") || g("contact");
        const ill = g("fever") && (g("neuro") || g("resp"));
        const L = [];
        if (d !== null && (isNaN(d) || d < 0 || d > 365)) { out.innerHTML = ul(["Days since exposure must be 0–365."]); return; }
        if (!exp) { L.push("No Nipah exposure ticked — Nipah unlikely. Investigate the usual causes of encephalitis or pneumonia."); out.innerHTML = ul(L); return; }
        if (d !== null) {
          if (d <= 14) L.push(`Day ${d}: inside the usual incubation period (3–14 days WHO; 4–14 CDC).`);
          else if (d <= 45) L.push(`Day ${d}: beyond 14 days but within the longest reported incubation (45 days, WHO).`);
          else L.push(`Day ${d}: beyond the reported incubation; late-onset or relapse encephalitis can still occur months later (CDC).`);
        }
        if (ill || (g("fever") && exp)) {
          L.push(`<b>${ill ? "Suspect Nipah" : "Possible Nipah"}</b> — isolate in a single room now; standard + contact + droplet precautions, N95 for aerosol procedures (WHO); CDC: N95, gown, gloves, eye protection.`);
          L.push("Notify the Royal Centre for Disease Control immediately; ask how to send throat/nasal swab, blood, urine and CSF for RT-PCR (high-containment lab).");
          L.push("Keep treating treatable causes (meningitis, malaria, scrub typhus, HSV) while waiting.");
          if (g("neuro")) L.push("Encephalitis can progress to coma within 24–48 h (CDC) — ICU review.");
        } else {
          L.push("Exposed but well: monitor for fever and symptoms through the incubation period; report if illness starts.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    parvoroseola(el, U) {
      el.innerHTML = `<h4>Fever-and-rash / parvovirus in pregnancy</h4>
<div class="row">${sel("pat", "Pattern", [["none", "Choose…"], ["roseola", "High fever 3–7 days, rash as fever falls (age 6 m–3 y)"], ["fifth", "Slapped cheeks then lacy rash"], ["exposed", "Contact with a slapped-cheek case"]])}${num("ga", "If pregnant: weeks of gestation", "e.g. 16")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("haem", "Sickle cell, spherocytosis or other haemolytic anaemia")}${chk("immuno", "Immunocompromised")}${chk("seiz", "Seizure with the fever")}${chk("red", "Non-blanching rash or very unwell")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const pat = U.$("[data-k=pat]", el).value, ga = numv(el, U, "ga");
        const L = [];
        if (g("red")) L.push("<b>Non-blanching rash or very unwell: treat as possible sepsis/meningococcal disease — emergency.</b>");
        if (pat === "none") { L.push("Choose the pattern."); out.innerHTML = ul(L); return; }
        if (pat === "roseola") {
          L.push("Fits <b>roseola (HHV-6B)</b>: comfort care, fluids, paracetamol; no antibiotics (Merck).");
          if (g("seiz")) L.push("Febrile seizures can occur with roseola (Merck) — manage as febrile seizure; exclude meningitis if atypical.");
        } else {
          if (pat === "fifth") L.push("Fits <b>fifth disease (parvovirus B19)</b>: comfort care. Once the rash appears the child is unlikely to be infectious (Dittmer).");
          else L.push("Parvovirus exposure: incubation 4–14 days, up to 3 weeks (Merck; Dittmer).");
          if (g("haem")) L.push("<b>Haemolytic anaemia: risk of transient aplastic crisis</b> — urgent Hb and reticulocyte count; transfuse if severe (Merck).");
          if (g("immuno")) L.push("Immunocompromised: risk of chronic anaemia — PCR, specialist; IVIG may be used (Merck).");
          if (g("preg")) {
            L.push("Pregnant: check parvovirus IgG and IgM (about half are already immune; Merck).");
            if (ga === null) L.push("Enter weeks of gestation for the risk estimate.");
            else if (isNaN(ga) || ga < 1 || ga > 42) L.push("Gestation must be 1–42 weeks.");
            else {
              if (ga < 20) L.push(`At ${ga} weeks: <b>higher-risk window</b> — miscarriage 13% before 20 weeks; fetal transmission highest at 9–20 weeks (Dittmer).`);
              else L.push(`At ${ga} weeks: lower risk — miscarriage 0.5% and hydrops ≤ 1% after 20 weeks (Dittmer).`);
              L.push("If infection is confirmed: fetal ultrasound with MCA Doppler every 1–2 weeks for 8–12 weeks; MCA-PSV > 1.5 MoM or hydrops → fetal medicine for intrauterine transfusion (18–35 weeks) (Dittmer).");
            }
          } else if (ga !== null) L.push("Tick 'Pregnant' to use the gestation.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    myoplan(el, U) {
      el.innerHTML = `<h4>Myocarditis risk sorter (ESC 2025 definitions)</h4>
<div class="row">${num("ef", "LVEF on echo (%)", "e.g. 55")}</div>
<div class="checks" style="margin-top:8px">${chk("trop", "Troponin raised")}${chk("ecg", "ECG changes")}${chk("acs", "Coronary disease not yet excluded / ACS likely")}${chk("va", "Sustained ventricular arrhythmia")}${chk("avb", "High-grade AV block")}${chk("hf", "Heart failure")}${chk("shock", "Shock / needs inotropes")}${chk("drug", "On clozapine or a checkpoint inhibitor")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const ef = numv(el, U, "ef");
        const L = [];
        if (ef !== null && (isNaN(ef) || ef < 5 || ef > 85)) { out.innerHTML = ul(["LVEF must be 5–85%."]); return; }
        if (g("acs")) L.push("First exclude acute coronary syndrome — coronary angiography or CT depending on ACS likelihood (Merck; ESC).");
        const lowEf = ef !== null && ef < 50;
        if (g("shock")) {
          L.push("<b>Fulminant myocarditis</b> (needs inotropes/mechanical support; ESC). ICU, dobutamine, urgent transfer for mechanical support and biopsy (Merck).");
        } else if (lowEf || g("va") || g("avb") || g("hf")) {
          L.push("<b>Complicated myocarditis</b> (LVEF < 50%, sustained VA, high-grade AV block or heart failure; ESC).");
          if (lowEf || g("hf")) L.push("Start heart-failure therapy (ACE inhibitor, beta-blocker, MRA, diuretic). Avoid NSAIDs while LVEF is reduced (Merck).");
          if (g("va") || g("avb")) L.push("Biopsy indicated for ventricular arrhythmia or heart block; temporary pacing for block (Merck). Think giant cell myocarditis.");
          L.push("Refer to a cardiac centre for MRI and possible biopsy.");
        } else if (g("trop") || g("ecg")) {
          L.push("<b>Uncomplicated</b> (no ESC complicated features ticked): admit with monitoring; NSAID or colchicine for chest pain if LVEF normal (Merck).");
          if (ef === null) L.push("Enter LVEF from the echo — echo is the basic imaging test (ESC).");
        } else {
          L.push("Tick troponin/ECG findings — a normal ECG does not exclude myocarditis (ESC).");
        }
        if (g("drug")) L.push("Stop the suspected drug with the prescriber; checkpoint-inhibitor myocarditis needs specialist immunosuppression (Merck).");
        if (g("trop") || g("ecg") || g("shock") || lowEf || g("va") || g("avb") || g("hf")) L.push("No strenuous exercise for 3–6 months; return after MRI/Holter/exercise ECG (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
