/* Calculators for batch N-55 (9 Dec 2026): fluplan, qfeverplan, lymeplan, clplan, vvcplan.
   Doses and thresholds from the sources named on each page (CDC influenza antivirals 2026, CDC Q fever 2025, CDC Lyme EM 2026,
   Merck Lyme (IDSA 2020) table, CDC leishmaniasis 2024, Merck, CDC STI 2021 VVC, Bhutan STG 2024, Bhutan EPI). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r0 = x => Math.round(x);
  const ageWt = (el, U) => {
    const a = numv(el, U, "age"), w = numv(el, U, "wt");
    if (a === null || w === null) return { err: "Enter age (years) and weight (kg)." };
    if (isNaN(a) || a < 0 || a > 110) return { err: "Enter an age between 0 and 110 years (e.g. 0.5 for 6 months)." };
    if (isNaN(w) || w < 1 || w > 200) return { err: "Enter a weight between 1 and 200 kg." };
    return { a, w };
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    fluplan(el, U) {
      el.innerHTML = `<h4>Influenza: who to treat and oseltamivir dose (CDC)</h4>
<div class="row">${sel("use", "Use", [["tx", "Treatment (5 days)"], ["px", "Prophylaxis after exposure (7 days)"]])}</div>
<div class="row">${num("age", "Age (years; 0.5 = 6 months)", "e.g. 4")}${num("wt", "Weight (kg)", "e.g. 16")}${num("crcl", "Creatinine clearance (mL/min) — adults, optional", "e.g. 50")}</div>
<div class="checks" style="margin-top:8px">${chk("hosp", "In hospital / severe or worsening")}${chk("preg", "Pregnant or up to 2 weeks postpartum")}${chk("chronic", "Chronic heart, lung, kidney, liver, diabetes, neuro disease")}${chk("immuno", "Immunosuppressed / HIV")}${chk("early", "Illness began ≤ 2 days ago")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, use = U.$("[data-k=use]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, c = numv(el, U, "crcl"), L = [];
        const high = g("preg") || g("chronic") || g("immuno") || a < 5 || a >= 65;
        if (use === "tx") {
          if (g("hosp")) L.push("<b>Treat now</b> — hospitalised/severe: start as soon as possible, even after 48 hours; do not wait for test (CDC).");
          else if (high) L.push("<b>Treat now</b> — higher-risk patient (CDC; WHO).");
          else if (g("early")) L.push("Otherwise healthy, within 2 days: treatment optional on clinical judgement (CDC).");
          else L.push("Otherwise healthy and > 2 days: antivirals not routinely needed — symptomatic care; return if worse.");
        }
        let dose;
        if (a < 1) {
          if (use === "px" && a < 0.25) { L.push("Prophylaxis under 3 months: no dose in the sources read — paediatric specialist."); out.innerHTML = ul(L); return; }
          dose = `${Math.round(3 * w * 10) / 10} mg (3 mg/kg)`;
        } else dose = w <= 15 ? "30 mg" : w <= 23 ? "45 mg" : w <= 40 ? "60 mg" : "75 mg";
        let freq = use === "tx" ? "twice daily for 5 days" : "once daily for 7 days";
        if (a >= 18 && c !== null) {
          if (isNaN(c) || c < 0 || c > 200) L.push("Enter a creatinine clearance between 0 and 200 mL/min.");
          else if (c <= 60) L.push(`<b>CrCl ${c} mL/min: dose reduction needed</b> — use the renal table in the oseltamivir product label (the dose below is the normal-kidney dose).`);
        }
        L.push(`<b>Oseltamivir ${dose} ${freq}</b> (CDC).`);
        if (g("preg")) L.push("Pregnancy: oseltamivir preferred, same dose; not baloxavir (CDC).");
        L.push("Paracetamol for fever; no aspirin under 18 years (Reye — Merck). Oseltamivir is not on the NEML.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    qfeverplan(el, U) {
      el.innerHTML = `<h4>Q fever: CDC regimen</h4>
<div class="row">${sel("form", "Disease", [["acute", "Acute Q fever"], ["chronic", "Endocarditis / vascular infection"]])}</div>
<div class="row">${num("age", "Age (years)", "e.g. 40")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("valve", "Heart valve disease, aneurysm or vascular graft")}${chk("severe", "Child: hospitalised, severe, heart disease, immunocompromised or delayed > 2 weeks")}</div>
<div class="row">${num("gest", "Weeks of pregnancy (if pregnant)", "e.g. 20")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, f = U.$("[data-k=form]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        const dx = `${r0(Math.min(2.2 * w, 100))} mg`;
        if (f === "chronic") {
          if (g("preg") || a < 18) L.push("Pregnancy or child with chronic Q fever: no current CDC recommendation — infectious-disease specialist.");
          else L.push("<b>Doxycycline 100 mg every 12 h + hydroxychloroquine 200 mg every 8 h for at least 18 months</b> (CDC); eye exam every 6 months and ECG (Merck); valve surgery often needed.");
        } else if (g("preg")) {
          const gw = numv(el, U, "gest");
          if (gw !== null && (isNaN(gw) || gw < 0 || gw > 42)) L.push("Enter weeks of pregnancy between 0 and 42.");
          else if (gw !== null && gw > 32) L.push("Beyond 32 weeks: consult an infectious-disease specialist (CDC).");
          else L.push("<b>Co-trimoxazole 160/800 mg every 12 hours</b> until 32 weeks of pregnancy (CDC).");
        } else if (a >= 18) L.push("<b>Doxycycline 100 mg every 12 hours for 14 days</b> (CDC) — best within 3 days of symptoms.");
        else if (a >= 8 || g("severe")) L.push(`<b>Doxycycline ${dx} every 12 hours for 14 days</b> (2.2 mg/kg, max 100 mg) (CDC).`);
        else L.push(`<b>Doxycycline ${dx} every 12 hours for 5 days</b> (mild, under 8) (CDC). Still febrile after 5 days: co-trimoxazole ${r0(Math.min(4 * w, 320))}–${r0(Math.min(20 * w, 320))} mg/day trimethoprim in 2 doses (max 320 mg/day).`);
        if (g("valve") && f === "acute") L.push("Valve disease/aneurysm/graft: ~40% with valve disease develop endocarditis (Merck) — echocardiography and serological follow-up.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lymeplan(el, U) {
      el.innerHTML = `<h4>Lyme disease: treatment by manifestation</h4>
<div class="row">${sel("man", "Manifestation", [["em", "Erythema migrans / early Lyme"], ["palsy", "Facial palsy only"], ["mening", "Meningitis / radiculoneuritis"], ["card", "Carditis"], ["arth", "Arthritis"]])}</div>
<div class="row">${num("age", "Age (years)", "e.g. 10")}${num("wt", "Weight (kg)", "e.g. 30")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("pen", "Penicillin/beta-lactam allergy")}${chk("severe", "Carditis: PR ≥ 300 ms, 2nd/3rd-degree block or symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, m = U.$("[data-k=man]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        const child = a < 18;
        if (m === "em") {
          if (g("preg")) L.push("<b>Amoxicillin 500 mg three times daily for 14 days</b> (Merck).");
          else if (child) {
            const dox = `${r0(Math.min(2.2 * w, 100))} mg twice daily for 10–14 days`;
            const amx = `${r0(Math.min(50 * w / 3, 500))} mg three times daily for 14 days`;
            L.push(a < 8 ? `<b>Amoxicillin ${amx}</b> (50 mg/kg/day; CDC). Merck avoids doxycycline under 8.` : `<b>Doxycycline ${dox}</b> (4.4 mg/kg/day; CDC) or amoxicillin ${amx}.`);
            if (g("pen") && a < 8) L.push(`Beta-lactam allergy under 8: doxycycline ${dox} (CDC lists it for children) — discuss with specialist.`);
            else L.push(`Alternative: cefuroxime ${r0(Math.min(15 * w, 500))} mg twice daily for 14 days (30 mg/kg/day; CDC).`);
          } else L.push("<b>Doxycycline 100 mg twice daily for 10–14 days</b>; or amoxicillin 500 mg three times daily or cefuroxime 500 mg twice daily for 14 days (CDC).");
          if (g("pen") && !child) L.push("Allergy and doxycycline not possible: azithromycin 500 mg daily for 7 days — less effective (Merck).");
        } else if (child) L.push("Children with neurological, cardiac or joint Lyme: the sources read give adult doses only — paediatric infectious-disease advice.");
        else if (m === "palsy") L.push("<b>Doxycycline 100 mg twice daily for 14–21 days</b> (Merck/IDSA).");
        else if (m === "mening") L.push("<b>Ceftriaxone 2 g IV once daily for 14–21 days</b>, or doxycycline 100–200 mg twice daily (Merck/IDSA).");
        else if (m === "card") L.push(g("severe") ? "<b>Admit; ECG monitoring; ceftriaxone 2 g IV daily</b>, total 14–21 days; temporary pacing for complete block (Merck)." : "Mild (first-degree block, PR &lt; 300 ms): oral doxycycline 100 mg twice daily or amoxicillin 500 mg three times daily for 14–21 days (Merck).");
        else L.push("<b>Doxycycline 100 mg twice daily or amoxicillin 500 mg three times daily for 28 days</b>; IV ceftriaxone if no response (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    clplan(el, U) {
      el.innerHTML = `<h4>Cutaneous leishmaniasis: observe, local or systemic?</h4>
<div class="checks">${chk("face", "Lesion on face, ears or over a joint")}${chk("many", "Many, large or disfiguring lesions")}${chk("mucosal", "Acquired in South/Central America (mucosal-risk species) or nose/mouth symptoms")}${chk("immuno", "Immunosuppressed / HIV")}${chk("healing", "Lesion already healing")}${chk("pkdl", "Rash after treated kala-azar (possible PKDL)")}${chk("preg", "Pregnant")}</div>
<div class="row">${num("age", "Age (years)", "e.g. 30")}${num("wt", "Weight (kg)", "e.g. 55")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        if (g("pkdl")) L.push("<b>Possible PKDL</b>: smear/biopsy and treatment under the national kala-azar programme (STG; WHO).");
        const sys = g("mucosal") || g("many") || g("immuno") || g("face");
        if (!sys) L.push(g("healing") ? "Small, healing, uncomplicated lesion: <b>observe</b> (Merck)." : "Uncomplicated lesion: <b>local treatment</b> (cryotherapy, heat, topical paromomycin, intralesional antimony) or observation (CDC; Merck).");
        else {
          L.push("<b>Systemic treatment suggested</b> (Merck; CDC) — expert advice.");
          if (g("preg")) L.push(`Pregnancy: liposomal amphotericin B (Merck) 3 mg/kg/day = <b>${r0(3 * w)} mg/day</b> × 6–10 doses (CDC; on NEML).`);
          else {
            L.push(`Pentavalent antimony 20 mg Sb/kg/day = <b>${r0(20 * w)} mg Sb/day</b> IV/IM × 20 days (CDC).`);
            if (a >= 12 && w >= 30) L.push(`Miltefosine: <b>50 mg ${w >= 45 ? "three" : "two"} times daily × 28 days</b> (CDC); pregnancy test first, contraception for 5 months after.`);
            else L.push("Miltefosine: labelled only for ≥ 12 years and ≥ 30 kg (CDC).");
            L.push(`Liposomal amphotericin B 3 mg/kg/day = ${r0(3 * w)} mg/day × 6–10 doses (CDC).`);
          }
        }
        if (g("face") && !g("mucosal") && !g("many") && !g("immuno")) L.push("Face/ear/joint lesion: CDC lists this as a reason to treat — local therapy by an expert may suffice for a single small lesion.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vvcplan(el, U) {
      el.innerHTML = `<h4>Vulvovaginal candidiasis: regimen (STG; CDC)</h4>
<div class="checks">${chk("preg", "Pregnant")}${chk("severe", "Severe: extensive redness, swelling, fissures")}${chk("recur", "≥ 3 episodes in the past year")}${chk("dm", "Diabetes or immunosuppression")}${chk("nonalb", "Culture shows non-albicans (e.g. C. glabrata)")}${chk("nosx", "Yeast on swab but no symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("nosx")) { out.innerHTML = ul(["Yeast without symptoms: <b>no treatment</b> (CDC)."]); return; }
        const comp = g("severe") || g("recur") || g("dm") || g("nonalb");
        L.push(comp ? "<b>Complicated VVC</b> (CDC) — culture if possible; check blood glucose." : "<b>Uncomplicated VVC</b> (CDC).");
        if (g("preg")) L.push("Pregnancy: <b>clotrimazole pessary nightly for 7 days</b> (topical azole 7 days — CDC); no oral fluconazole.");
        else if (g("nonalb")) L.push("Non-albicans: 7–14 days of a non-fluconazole azole; if it recurs, boric acid 600 mg vaginally daily for 3 weeks (CDC).");
        else if (g("recur")) L.push("Recurrent: induction 7–14 days topical azole or <b>fluconazole 150 mg on days 1, 4 and 7</b>, then <b>fluconazole 150 mg weekly for 6 months</b> (CDC).");
        else if (g("severe") || g("dm")) L.push("<b>Fluconazole 150 mg, repeat after 72 hours</b>, or topical azole for 7–14 days (CDC).");
        else L.push("<b>Clotrimazole pessary 200 mg at night for 3 nights</b> (STG; NEML 100 mg — use 2) <b>or fluconazole 150 mg once</b> (STG; CDC).");
        L.push("Discharge: STG syndromic approach also covers gonorrhoea, chlamydia and trichomonas. Partners not treated (CDC).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
