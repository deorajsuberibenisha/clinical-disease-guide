/* Calculators for batch N-54 (6 Dec 2026): giardiaplan, amoebaplan, choleraplan, listeriaplan, cmvdose.
   Every dose and threshold comes from the sources named on the matching page (Bhutan STG 2024, Bhutan IMNCI 2024, Merck, CDC, WHO,
   MSF cholera guide as used on the adult gastroenteritis page, FDA labels for tinidazole, nitazoxanide, valganciclovir, ganciclovir). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r0 = x => Math.round(x);
  // shared age + weight reader: returns {err} or {a, w}
  const ageWt = (el, U) => {
    const a = numv(el, U, "age"), w = numv(el, U, "wt");
    if (a === null || w === null) return { err: "Enter age (years) and weight (kg)." };
    if (isNaN(a) || a < 0 || a > 110) return { err: "Enter an age between 0 and 110 years." };
    if (isNaN(w) || w < 1 || w > 200) return { err: "Enter a weight between 1 and 200 kg." };
    return { a, w };
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    giardiaplan(el, U) {
      el.innerHTML = `<h4>Giardiasis: treatment options by age and weight</h4>
<div class="row">${num("age", "Age (years)", "e.g. 7")}${num("wt", "Weight (kg)", "e.g. 22")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("dehyd", "Dehydrated")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        if (g("dehyd")) L.push("Treat dehydration first with ORS (STG) — pregnant women and infants dehydrate easily (Merck).");
        if (g("preg")) L.push("Pregnancy: the sources read give no preferred drug — rehydrate and get specialist/obstetric advice before any antiparasitic.");
        if (a >= 12) L.push("<b>Bhutan STG</b>: metronidazole 400 mg 8-hourly for 5 days (NEML).");
        else L.push(`<b>Bhutan hospital IMNCI</b>: metronidazole <b>${Math.min(400, r0(5 * w))} mg 8-hourly for 5 days</b> (5 mg/kg, max 400 mg). The STG gives the adult dose only.`);
        if (a > 3) L.push(`Tinidazole (not on NEML): <b>${a >= 18 ? 2000 : r0(Math.min(50 * w, 2000))} mg once</b> with food (FDA: adults 2 g; children over 3 years 50 mg/kg, max 2 g). No alcohol for 3 days after.`);
        else L.push("Tinidazole: FDA label covers children over 3 years only.");
        if (a >= 1) { const d = a >= 12 ? 500 : a >= 4 ? 200 : 100; L.push(`Nitazoxanide (not on NEML): <b>${d} mg every 12 hours for 3 days</b> with food (FDA, by age band).`); }
        else L.push("Under 1 year: nitazoxanide not labelled; specialist advice.");
        L.push("If symptoms persist: retest — failures and resistance occur with every drug; consider lactose intolerance (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    amoebaplan(el, U) {
      el.innerHTML = `<h4>Amoebiasis: what to give</h4>
<div class="row">${sel("form", "Situation", [["dispar", "Cysts on microscopy, no symptoms, species unknown"], ["carrier", "E. histolytica confirmed (antigen/PCR), no symptoms"], ["colitis", "Colitis — mild to moderate"], ["severe", "Dysentery — severe"], ["liver", "Amoebic liver abscess"]])}</div>
<div class="row">${num("age", "Age (years)", "e.g. 30")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks" style="margin-top:8px">${chk("periton", "Abdominal distension, peritonitis signs")}${chk("noresp", "No improvement after several days of treatment")}${chk("rupture", "Abscess looks close to rupture / pyogenic abscess possible")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, f = U.$("[data-k=form]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        if (f === "dispar") L.push("Microscopy cannot tell E. histolytica from the harmless E. dispar (Merck) — do stool antigen/PCR if available. E. dispar needs no treatment.");
        else if (f === "carrier") L.push("Asymptomatic E. histolytica: <b>luminal drug only</b> — paromomycin 7 days, iodoquinol 20 days or diloxanide 10 days (Merck); none on NEML.");
        else {
          L.push(a >= 12 ? "<b>Bhutan STG</b>: metronidazole 400 mg 8-hourly for 5 days. Merck gives 7–10 days." : "Metronidazole: STG gives the adult dose only — use the paediatric formulary mg/kg dose.");
          const days = f === "colitis" ? "3 days" : f === "severe" ? "5 days (Merck)" : "3–5 days";
          if (a > 3) L.push(`Tinidazole alternative (not on NEML): <b>${a >= 18 ? 2000 : r0(Math.min(50 * w, 2000))} mg once daily for ${days}</b> with food (FDA; Merck durations).`);
          L.push("Then a <b>luminal drug</b> to clear cysts (Merck) if obtainable" + (g("preg") ? " — paromomycin is safe in pregnancy (Merck)." : "."));
          L.push("No alcohol during treatment (Merck). Rehydrate.");
        }
        if (f === "liver") {
          L.push("Ultrasound (STG). Aspirate only if a pyogenic or fungal abscess is likely, rupture seems imminent or response is poor (Merck).");
          if (g("rupture") || g("noresp")) L.push("<b>Aspiration criteria met</b> — refer to a surgeon/radiologist for drainage (Merck).");
        } else if (g("noresp")) L.push("Poor response: recheck the diagnosis (shigella, IBD, cancer) and the species.");
        if (g("periton")) L.push("<b>Possible fulminant colitis — toxic megacolon or perforation</b> (Merck): IV metronidazole, surgical review now.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    choleraplan(el, U) {
      el.innerHTML = `<h4>Cholera: fluids, zinc and antibiotic</h4>
<div class="row">${sel("deh", "Dehydration", [["severe", "Severe (lethargic, can't drink, weak/absent pulse)"], ["some", "Some dehydration"], ["none", "No dehydration"]])}</div>
<div class="row">${num("age", "Age (years, e.g. 0.5 for 6 months)", "e.g. 3")}${num("wt", "Weight (kg)", "e.g. 13")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("doxyres", "Local strains resistant to doxycycline")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, deh = U.$("[data-k=deh]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        if (deh === "severe") {
          const t = a < 1 ? ["1 hour", "5 hours"] : ["30 minutes", "2½ hours"];
          L.push(`<b>Ringer's lactate 100 mL/kg = ${r0(100 * w)} mL</b>: ${r0(30 * w)} mL in ${t[0]}, then ${r0(70 * w)} mL over ${t[1]} (Plan C — Bhutan IMNCI for children; same plan for adults in the MSF cholera guide). Repeat the first part if the pulse is still weak.`);
          L.push("Start ORS as soon as the patient can drink. Severe malnutrition: use the malnutrition fluid protocol instead.");
        } else if (deh === "some") L.push(`<b>ORS about 75 mL/kg over 4 hours = ${r0(75 * w)} mL</b> (Merck); nasogastric if needed.`);
        else L.push("ORS after each loose stool; continue feeding (Plan A).");
        L.push("Then replace ongoing losses stool-for-stool; reassess pulse, skin turgor and urine (Merck). Potassium: 10–15 mmol/L in IV fluid (Merck).");
        const big = a >= 12;
        if (!g("doxyres")) L.push(big ? `<b>Doxycycline 300 mg once</b>${g("preg") ? " — Merck includes pregnant patients" : ""} (Merck).` : `<b>Doxycycline ${r0(2 * w)}–${r0(Math.min(4 * w, 300))} mg once</b> (2–4 mg/kg) (Merck).`);
        L.push(`${g("doxyres") ? "<b>Doxycycline resistance</b> — use: " : "Alternatives: "}azithromycin ${big ? "1 g" : r0(Math.min(20 * w, 1000)) + " mg (20 mg/kg, max 1 g)"} once, or ciprofloxacin ${big ? "1 g" : r0(Math.min(20 * w, 1000)) + " mg (20 mg/kg, max 1 g)"} once (Merck).`);
        if (a < 5) L.push(`Zinc ${a < 0.5 ? "10" : "20"} mg daily for 10–14 days (Bhutan IMNCI).`);
        else if (a < 12) L.push("Zinc reduces severity in children (Merck) — dose per national IMNCI/STG.");
        L.push("Notify suspected cholera. No antibiotic prophylaxis for contacts (WHO; Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    listeriaplan(el, U) {
      el.innerHTML = `<h4>Listeria: exposure and treatment</h4>
<div class="row">${sel("sit", "Situation", [["ate", "Ate a recalled / high-risk food, no symptoms"], ["mild", "Mild diarrhoea or aches, no fever"], ["fever", "Fever > 38.1 °C with compatible symptoms"], ["bact", "Listeria bacteraemia (blood culture positive)"], ["men", "Listeria meningitis / rhombencephalitis"]])}</div>
<div class="row">${num("age", "Age (years)", "e.g. 70")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks" style="margin-top:8px">${chk("preg", "Pregnant")}${chk("pen", "Penicillin allergy")}${chk("ic", "Immunocompromised")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, s = U.$("[data-k=sit]", el).value;
        const v = ageWt(el, U); if (v.err) { out.innerHTML = ul([v.err]); return; }
        const { a, w } = v, L = [];
        const risk = g("preg") || g("ic") || a >= 65;
        if (s === "ate") L.push("No testing or treatment (CDC). Return if symptoms develop within 2 months of eating the food.");
        else if (s === "mild") L.push(risk ? "High-risk person, afebrile mild symptoms: watch closely or take a blood culture (CDC). Immunocompromised or ≥ 60 with gastroenteritis: oral amoxicillin or co-trimoxazole (Merck)." : "Healthy person: febrile gastroenteritis settles in 1–3 days — no antibiotic (Merck).");
        else {
          if (s === "fever") L.push("Take <b>blood cultures</b> (and CSF if neurological signs). Treat as presumed listeriosis; stop if cultures negative and symptoms resolve (CDC).");
          if (a < 1 / 12) L.push("Neonate: ampicillin + gentamicin — 14 days, 21 for meningitis (Merck); use the neonatal formulary for doses.");
          else if (g("pen")) L.push("Penicillin allergy: <b>co-trimoxazole</b> (Merck) — specialist dosing. Do not use cephalosporins (Merck).");
          else {
            const amp = a >= 18 ? "2–3 g IV every 4 hours" : `${r0(Math.min(75 * w, 3000))} mg IV every 6 hours (75 mg/kg)`;
            const gen = a >= 18 ? `${r0(2 * w)} mg IV every 8 hours (2 mg/kg)` : `${r0(2.5 * w)} mg IV every 8 hours (2.5 mg/kg)`;
            L.push(`<b>Ampicillin ${amp}</b> + <b>gentamicin ${gen}</b> — check kidney function (Merck doses).`);
          }
          const dur = s === "men" ? "at least 21 days (Merck)" : g("preg") ? "at least 2 weeks (Merck); 14–21 days (CDC)" : s === "bact" ? "1–2 weeks after fever settles (Merck); 14–21 days invasive (CDC)" : "14–21 days if confirmed (CDC)";
          L.push(`Duration: ${dur}. Cephalosporins do not work (Merck).`);
        }
        if (g("preg")) L.push("Pregnancy: listeriosis can cause miscarriage, stillbirth and newborn infection — nearly 25% of pregnancy cases end in fetal loss or newborn death (CDC). Inform the obstetric and paediatric teams.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cmvdose(el, U) {
      el.innerHTML = `<h4>CMV antivirals: FDA-label doses (adults)</h4>
<div class="row">${sel("drug", "Drug and phase", [["gi", "Ganciclovir IV — induction"], ["gm", "Ganciclovir IV — maintenance"], ["vi", "Valganciclovir oral — induction"], ["vm", "Valganciclovir oral — maintenance"]])}</div>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("crcl", "Creatinine clearance (mL/min)", "e.g. 80")}</div>
<div class="row">${num("anc", "Neutrophils (cells/µL) — optional", "e.g. 1500")}${num("plt", "Platelets (/µL) — optional", "e.g. 150000")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const d = U.$("[data-k=drug]", el).value, w = numv(el, U, "wt"), c = numv(el, U, "crcl"), anc = numv(el, U, "anc"), plt = numv(el, U, "plt");
        if (w === null || c === null) { out.innerHTML = ul(["Enter weight and creatinine clearance."]); return; }
        if (isNaN(w) || w < 30 || w > 200) { out.innerHTML = ul(["Adult tool: enter a weight between 30 and 200 kg. Newborn congenital CMV: valganciclovir for 6 months (Merck) — specialist dosing."]); return; }
        if (isNaN(c) || c < 0 || c > 200) { out.innerHTML = ul(["Enter a creatinine clearance between 0 and 200 mL/min."]); return; }
        const L = [];
        if (d === "gi" || d === "gm") {
          const ind = d === "gi";
          const t = c >= 70 ? [5, "every 12 h", 5, "every 24 h"] : c >= 50 ? [2.5, "every 12 h", 2.5, "every 24 h"] : c >= 25 ? [2.5, "every 24 h", 1.25, "every 24 h"] : c >= 10 ? [1.25, "every 24 h", 0.625, "every 24 h"] : [1.25, "3 times a week after haemodialysis", 0.625, "3 times a week after haemodialysis"];
          const mgkg = ind ? t[0] : t[2], fr = ind ? t[1] : t[3];
          L.push(`<b>Ganciclovir ${mgkg} mg/kg = ${Math.round(mgkg * w)} mg IV ${fr}</b>, infused over 1 hour (FDA, CrCl ${c}).`);
          L.push(ind ? "Induction for 14–21 days (retinitis)." : (c >= 70 ? "Or 6 mg/kg once daily 5 days a week. " : "") + "Maintenance until immune recovery.");
        } else {
          const ind = d === "vi";
          if (c < 10) L.push("<b>Valganciclovir not recommended</b> for CrCl &lt; 10 / haemodialysis (FDA) — use IV ganciclovir with dialysis dosing.");
          else {
            const t = c >= 60 ? ["900 mg twice daily", "900 mg once daily"] : c >= 40 ? ["450 mg twice daily", "450 mg once daily"] : c >= 25 ? ["450 mg once daily", "450 mg every 2 days"] : ["450 mg every 2 days", "450 mg twice weekly"];
            L.push(`<b>Valganciclovir ${ind ? t[0] : t[1]}</b> with food (FDA, CrCl ${c}).${ind ? " Induction for 21 days." : ""}`);
          }
        }
        if (anc !== null && (isNaN(anc) || anc < 0 || anc > 100000)) L.push("Enter neutrophils between 0 and 100,000.");
        else if (anc !== null && anc < 500) L.push(`<b>Neutrophils ${anc}: below 500 — do not give</b> (FDA); specialist review.`);
        else if (anc !== null && anc < 1000) L.push(`Neutrophils ${anc}: below 1000 — check counts frequently (FDA).`);
        if (plt !== null && (isNaN(plt) || plt < 0 || plt > 2000000)) L.push("Enter platelets between 0 and 2,000,000.");
        else if (plt !== null && plt < 25000) L.push(`<b>Platelets ${plt}: below 25,000 — do not give</b> (FDA).`);
        L.push("Also avoid if haemoglobin &lt; 8 g/dL (FDA). Check blood counts and creatinine regularly.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
