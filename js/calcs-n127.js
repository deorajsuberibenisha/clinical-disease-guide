/* Calculators for batch N-127 (16 Dec 2026): inhtox, aptox, hgtox, lithtox, asdtox.
   Sources as named on each page: Merck Symptoms and treatment of specific poisons table — isoniazid (CNS stimulation, seizures, obtundation,
   coma, hepatotoxicity; pyridoxine IV mg for mg ingested, or 5 g if unknown; sodium bicarbonate for acidosis); antipsychotics 1st-generation
   (sedation, seizures, coma, dystonia, hypotension, tachycardia, VT/torsades, anticholinergic, hyper/hypothermia; diphenhydramine or benztropine
   for dystonia; noradrenaline for refractory hypotension; alkalinisation for ventricular arrhythmias) and 2nd-generation (CNS depression,
   miosis, anticholinergic, hypotension, dystonia, QT prolongation); lithium (nausea, vomiting, diarrhoea, tremor, fasciculation, drowsiness, DI,
   ataxia, seizures; hydration, diazepam, dialysis); carbamazepine (CNS depression, seizures, arrhythmia; supportive, bicarbonate); valproate
   (CNS/respiratory depression, hyperammonaemia ± hepatotoxicity; L-carnitine 100 mg/kg IV max 6 g then 15 mg/kg 4-hourly). EXTRIP lithium via
   search (recommended: impaired kidney function with Li > 4.0, decreased consciousness, seizures, life-threatening dysrhythmia; suggested: Li >
   5.0, significant confusion, expected > 36 h to reach < 1.0). Phenytoin reviews via search (ataxia, nystagmus, severe ataxia 30–40 mg/L;
   supportive). WHO Mercury and health fact sheet (forms; nervous, digestive, immune, lung, kidney, skin, eye effects; tremor, insomnia, memory
   loss, neuromuscular effects, headache; skin-lightening products; dental amalgam; thermometers). Marked: chelation choices, NMS/serotonin
   features, drug doses beyond Merck (expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    inhtox(el, U) {
      el.innerHTML = `<h4>Isoniazid overdose</h4>
<div class="row">${num("g", "Isoniazid ingested (g), if known", "e.g. 6")}${num("wt", "Weight (kg)", "e.g. 50")}${num("h", "Hours since ingestion", "e.g. 1")}</div>
<div class="checks">${chk("seiz", "Seizures")}${chk("coma", "Coma / drowsy")}${chk("acid", "Metabolic acidosis (low bicarbonate)")}${chk("liver", "Jaundice / raised ALT (chronic)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], gr = v("g"), wt = v("wt"), h = v("h");
        if (!isNaN(gr) && !(gr > 0 && gr <= 100)) { out.innerHTML = ul(["Check amount (g)."]); return; }
        const mgkg = gr > 0 && wt > 0 ? gr * 1000 / wt : NaN;
        if (!isNaN(mgkg)) L.push(`≈ ${Math.round(mgkg)} mg/kg — ${mgkg >= 20 ? "<b>toxic dose</b> (seizures expected ≥ 20–35 mg/kg)" : "below usual seizure threshold — observe"} (thresholds expert).`);
        const child = wt > 0 && wt < 40; const pyr = gr > 0 ? `${Math.round(gr * 10) / 10} g IV (gram for gram)` : child ? `${Math.round(Math.min(5, wt * 0.07) * 10) / 10} g IV (70 mg/kg, amount unknown — child dose expert)` : "5 g IV (amount unknown)";
        if (g("seiz") || g("coma") || mgkg >= 20) L.push(`<b>Pyridoxine ${pyr}</b> over 5–15 min (Merck); repeat if seizures continue. Crushed oral tablets via NG if IV not available (expert).`);
        if (g("seiz")) L.push("Seizures: benzodiazepine <b>with</b> pyridoxine — seizures are often refractory to benzodiazepines alone (Merck; expert).");
        if (g("acid")) L.push("Severe acidosis: sodium bicarbonate (Merck).");
        if (!isNaN(h) && h <= 1 && !g("seiz") && !g("coma")) L.push("Within 1 h, airway safe: activated charcoal (expert).");
        if (g("liver")) L.push("Hepatotoxicity — stop TB drugs; see dili-adult.");
        L.push("Observe ≥ 6 h even if well; deliberate overdose with family TB medicine is common in TB households — secure medicines and assess mood (expert/local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    aptox(el, U) {
      el.innerHTML = `<h4>Antipsychotic overdose / adverse reactions</h4>
<div class="row">${sel("d", "Drug", [["typ", "1st generation (haloperidol, chlorpromazine)"], ["atyp", "2nd generation (olanzapine, risperidone, quetiapine)"]])}${num("t", "Temperature (°C)", "e.g. 37")}${num("qtc", "QTc (ms)", "e.g. 470")}${num("sbp", "Systolic BP", "e.g. 95")}</div>
<div class="checks">${chk("dyst", "Acute dystonia (neck twist, eyes up, tongue)")}${chk("rig", "Rigidity + fever + confusion (± high CK)")}${chk("seiz", "Seizure")}${chk("coma", "Drowsy / coma")}${chk("anti", "Dry, flushed, retention (anticholinergic)")}${chk("qrs", "Broad QRS / VT / torsades")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("t"), qtc = v("qtc"), sbp = v("sbp");
        if (!isNaN(t) && !(t >= 30 && t <= 45)) { out.innerHTML = ul(["Check temperature."]); return; }
        if (g("dyst")) L.push("<b>Acute dystonia</b>: anticholinergic — diphenhydramine or benztropine (Merck); in Bhutan promethazine 25–50 mg IM/IV or trihexyphenidyl orally (local/expert; see dystonia).");
        if (g("rig") || t >= 38.5 && g("coma")) L.push("<b>Neuroleptic malignant syndrome?</b> — stop antipsychotic, active cooling, IV fluids, CK, benzodiazepines; ICU; dantrolene/bromocriptine where available (expert).");
        if (g("coma")) L.push("Airway protection; olanzapine causes marked CNS depression (Merck); observe until awake (expert).");
        if (sbp < 90) L.push("Hypotension: IV fluids, then noradrenaline if refractory (Merck).");
        if (qtc >= 500 || g("qrs")) L.push(`<b>${qtc >= 500 ? `QTc ${qtc} ms` : "Ventricular arrhythmia risk"}</b>: magnesium sulfate 2 g IV for torsades; sodium bicarbonate (alkalinisation) for broad-complex arrhythmias (Merck; magnesium expert); correct K/Mg; continuous ECG.`);
        if (g("seiz")) L.push("Seizures: benzodiazepines (expert).");
        if (g("anti")) L.push("Anticholinergic features: see datura-poisoning — benzodiazepines, cooling, catheter (expert).");
        if (t < 35) L.push("Hypothermia can occur (Merck) — warm.");
        L.push("Charcoal within 1 h if airway safe; ECG at presentation and 6 h; most overdoses need supportive care only (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hgtox(el, U) {
      el.innerHTML = `<h4>Mercury exposure</h4>
<div class="row">${sel("f", "Form / source", [["vap", "Elemental vapour (heated/spilled mercury, gold processing)"], ["liq", "Swallowed liquid mercury (broken thermometer)"], ["inorg", "Inorganic salts / skin-lightening creams / some remedies"], ["meth", "Methylmercury (fish)"]])}</div>
<div class="checks">${chk("resp", "Cough, breathless, chest tightness (after vapour)")}${chk("neuro", "Tremor, insomnia, memory loss, irritability, neuropathy")}${chk("renal", "Proteinuria / kidney injury")}${chk("gi", "Bloody diarrhoea, mouth ulcers, gum inflammation")}${chk("preg", "Pregnant / child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], f = v("f");
        if (f === "liq" && !g("gi") && !g("neuro")) L.push("Swallowed elemental mercury from a thermometer is poorly absorbed — usually no treatment needed (Merck).");
        if (f === "vap") L.push(`Mercury vapour: ${g("resp") ? "<b>pneumonitis risk</b> — oxygen, observe, supportive care (Merck)" : "remove from exposure, ventilate the room; supportive care (Merck)"}. Do not vacuum spills (spreads vapour) (expert).`);
        if (f === "inorg") L.push("Inorganic mercury (creams, salts): stop the product; check urine mercury and kidney function; GI and kidney toxicity (WHO; expert). Mercury-containing skin lighteners are banned in many countries (WHO).");
        if (f === "meth") L.push("Methylmercury: chronic neurological toxicity; fetal brain most vulnerable (WHO) — advise on fish choice in pregnancy (expert).");
        if (g("neuro")) L.push("Neurological symptoms (tremor, insomnia, memory loss, neuromuscular effects, headache) (WHO) — measure blood (methyl) or urine (inorganic/elemental) mercury (expert).");
        if (g("renal")) L.push("Kidney effects range from proteinuria to kidney failure (WHO) — monitor creatinine.");
        if (g("gi") || g("renal") || (g("neuro") && f !== "meth")) L.push("<b>Symptomatic inorganic/elemental poisoning</b>: chelation (DMSA/succimer orally, or dimercaprol IM if acutely ill) — toxicology/specialist advice (Merck chelation table; drug choice expert).");
        if (g("preg")) L.push("Pregnant women and children are most vulnerable (WHO) — remove source urgently.");
        L.push("Ask about traditional/herbal products, skin creams, gold extraction, broken thermometers/BP machines (WHO sources; local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lithtox(el, U) {
      el.innerHTML = `<h4>Lithium toxicity</h4>
<div class="row">${sel("t", "Pattern", [["chr", "Chronic (on lithium)"], ["acu", "Acute overdose (not on lithium)"], ["aoc", "Acute-on-chronic"]])}${num("li", "Lithium level (mmol/L)", "e.g. 2.4")}${num("cr", "Creatinine (µmol/L)", "e.g. 160")}</div>
<div class="checks">${chk("conf", "Confusion / drowsy")}${chk("seiz", "Seizure / coma")}${chk("arr", "Life-threatening arrhythmia")}${chk("tremor", "Coarse tremor, ataxia, vomiting, diarrhoea")}${chk("trig", "Recent ACEi/ARB, diuretic, NSAID, dehydration")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], li = v("li"), cr = v("cr"), t = U.$("[data-k=t]", el).value;
        if (!isNaN(li) && !(li >= 0 && li <= 20)) { out.innerHTML = ul(["Check lithium level (0–20)."]); return; }
        const renal = cr > 120;
        L.push("Stop lithium; IV 0.9% saline to restore volume and urine flow; avoid nephrotoxins (Merck: hydration; drugs expert).");
        if (!isNaN(li)) L.push(li >= 1.5 ? `Level ${li} mmol/L — <b>toxic</b>${t === "acu" ? " (acute overdose levels correlate poorly with brain toxicity — trend matters)" : ""} (expert).` : `Level ${li} mmol/L — ${li > 1.0 ? "above usual range" : "within range"}; chronic toxicity can occur at 'normal' levels if symptomatic (expert).`);
        const rec = (renal && li > 4) || g("conf") && g("seiz") || g("seiz") || g("arr");
        const sug = li > 5 || g("conf");
        if (rec) L.push("<b>Haemodialysis recommended</b> (EXTRIP: impaired kidney function with Li > 4.0, decreased consciousness, seizures or life-threatening dysrhythmia).");
        else if (sug) L.push("<b>Haemodialysis suggested</b> (EXTRIP: Li > 5.0, significant confusion, or expected > 36 h to fall below 1.0) — discuss with nephrology.");
        else L.push("No dialysis criteria now — repeat level every 6 h; continue fluids (expert).");
        if (g("seiz")) L.push("Seizures: diazepam (Merck).");
        if (t === "acu") L.push("Acute overdose: charcoal does NOT bind lithium; whole-bowel irrigation for large sustained-release ingestions (expert).");
        if (g("trig")) L.push("Triggers (ACEi/ARB, thiazide, NSAID, dehydration) raise levels — review after recovery (EXTRIP review: drug interactions; see drug-interactions).");
        L.push("Watch for nephrogenic diabetes insipidus (high urine output) and hypothyroidism (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    asdtox(el, U) {
      el.innerHTML = `<h4>Antiseizure drug toxicity</h4>
<div class="row">${sel("d", "Drug", [["phe", "Phenytoin"], ["cbz", "Carbamazepine"], ["vpa", "Sodium valproate"], ["pb", "Phenobarbital"]])}${num("lvl", "Drug level (mg/L)", "e.g. 35")}${num("wt", "Weight (kg)", "e.g. 60")}${num("mg", "Amount ingested (mg), if overdose", "e.g. 20000")}</div>
<div class="checks">${chk("ataxia", "Ataxia / nystagmus / slurred speech")}${chk("coma", "Coma / respiratory depression")}${chk("seiz", "Seizures (paradoxical)")}${chk("qrs", "Broad QRS / arrhythmia")}${chk("vom", "Vomiting / confusion with high ammonia (valproate)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = U.$("[data-k=d]", el).value, lvl = v("lvl"), wt = v("wt"), mg = v("mg");
        if (!isNaN(lvl) && !(lvl >= 0 && lvl <= 2000)) { out.innerHTML = ul(["Check level."]); return; }
        if (g("coma")) L.push("<b>Airway and breathing</b> — intubation may be needed (reviews).");
        if (d === "phe") {
          L.push(`Phenytoin: ${lvl >= 30 ? `level ${lvl} mg/L — severe ataxia expected (30–40 mg/L) (review)` : !isNaN(lvl) ? `level ${lvl} mg/L (range 10–20 — expert)` : "ataxia and nystagmus are the main signs (review)"}; supportive care, withhold doses, serial levels (review). Correct for low albumin (expert).`);
          L.push("IV phenytoin can cause hypotension/arrhythmia and 'purple glove' — slow infusion (expert).");
        }
        if (d === "cbz") {
          L.push("Carbamazepine: supportive; coma, seizures, respiratory depression, arrhythmias (review; Merck). Serial levels every 4 h — delayed peaks (StatPearls).");
          if (g("qrs")) L.push("Broad QRS: IV sodium bicarbonate (Merck).");
          L.push("Multiple-dose activated charcoal / extracorporeal removal for severe cases — toxicology advice (expert).");
        }
        if (d === "vpa") {
          const mgkg = mg > 0 && wt > 0 ? mg / wt : NaN;
          if (!isNaN(mgkg)) L.push(`≈ ${Math.round(mgkg)} mg/kg — ${mgkg > 400 ? "<b>massive overdose</b> (> 400 mg/kg: severe toxicity)" : "usually mild toxicity"} (cohort study).`);
          if (g("vom") || g("coma") || mgkg > 400) L.push(`Check ammonia and LFT; <b>L-carnitine</b> 100 mg/kg IV (max 6 g)${wt > 0 ? ` = ${Math.min(6000, Math.round(wt * 100))} mg` : ""} over 30 min, then 15 mg/kg 4-hourly for symptomatic hyperammonaemia (Merck).`);
        }
        if (d === "pb") L.push("Phenobarbital: supportive; urinary alkalinisation and multiple-dose charcoal enhance elimination (expert).");
        if (g("seiz")) L.push("Paradoxical seizures: benzodiazepines (expert).");
        L.push("Chronic toxicity: look for interactions (e.g. isoniazid, fluconazole raise phenytoin/carbamazepine) — see drug-interactions (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
