/* Calculators for batch N-161 (22 Dec 2026): bzdcheck, tcacalc, stimplan, cncalc, taperplan.
   Sources as named on each page: CMAJ 2016/Calgary CPT flumazenil contraindications; StatPearls/CHOP/UCSF TCA bicarbonate (1–2 mmol/kg,
   pH 7.45–7.55); MSD/UCSF/WikEM stimulants; European consensus/LITFL cyanide (lactate thresholds; paediatric doses recalled);
   NICE NG215/bpac tapering principles (taper rates and diazepam equivalents recalled, approximate). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    bzdcheck(el, U) {
      el.innerHTML = `<h4>Benzodiazepine overdose — flumazenil check</h4>
<div class="checks">${chk("mixed", "Unknown or mixed overdose")}${chk("tca", "TCA, cocaine or other proconvulsant possible")}${chk("dep", "Regular benzodiazepine use / dependence")}${chk("sz", "Seizure disorder")}${chk("qrs", "QRS &gt; 100 ms or arrhythmia")}${chk("naive", "Benzodiazepine-naive (e.g. procedural oversedation)")}${chk("airway", "Airway not protected / hypoventilating")}${chk("vit", "Abnormal vital signs (BP, HR, temp)")}${chk("op", "Pinpoint pupils / opioid possible")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ci = ["mixed", "tca", "dep", "sz", "qrs"].filter(g);
        if (g("op")) L.push("Opioid possible: <b>naloxone</b> 0.4 mg IV/IM, titrate.");
        if (g("vit")) L.push("Abnormal vital signs suggest a co-ingestant — look for TCA, opioid, alcohol, antipsychotic; check ECG and paracetamol.");
        if (ci.length) L.push(`<b>Flumazenil contraindicated</b> (${ci.length} contraindication${ci.length > 1 ? "s" : ""}): supportive care${g("airway") ? "; airway support/intubation if not improving" : ""}.`);
        else if (g("naive") && g("airway")) L.push("Benzodiazepine-naive, pure ingestion, airway compromise: <b>flumazenil may be considered</b> 0.2 mg IV increments (max ~1 mg); monitor for re-sedation 2 h; poison centre advice.");
        else L.push("Supportive care: recovery position, oxygen, monitor SpO₂ and GCS, observe 4–6 h (longer for long-acting drugs).");
        L.push("Paracetamol level, glucose, ECG; psychosocial assessment if intentional.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tcacalc(el, U) {
      el.innerHTML = `<h4>TCA overdose — risk and bicarbonate</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("dose", "Amount ingested (mg)", "e.g. 1500")}${num("qrs", "QRS (ms)", "e.g. 120")}${num("ph", "pH (VBG)", "e.g. 7.32")}${num("na", "Sodium (mmol/L)", "e.g. 140")}${num("hrs", "Hours since ingestion", "e.g. 2")}</div>
<div class="checks">${chk("avr", "Terminal R in aVR &gt; 3 mm")}${chk("sz", "Seizure")}${chk("hypo", "Hypotension")}${chk("arr", "Ventricular arrhythmia")}${chk("gcs", "GCS ≤ 8")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const wt = v("wt"), d = v("dose"), q = v("qrs"), ph = v("ph"), na = v("na"), h = v("hrs"), L = [];
        if ((!isNaN(wt) && (wt < 2 || wt > 250)) || (!isNaN(d) && (d < 0 || d > 50000)) || (!isNaN(q) && (q < 50 || q > 300)) || (!isNaN(ph) && (ph < 6.5 || ph > 7.8)) || (!isNaN(na) && (na < 100 || na > 180)) || (!isNaN(h) && (h < 0 || h > 72))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(wt) && !isNaN(d)) { const mk = d / wt; L.push(`Ingested ≈ <b>${mk.toFixed(1)} mg/kg</b>${mk > 10 ? " — potentially severe" : mk > 5 ? " — admit/observe with ECG (children: any &gt; 5 mg/kg)" : ""}.`); }
        const ind = (!isNaN(q) && q > 100) || g("sz") || g("hypo") || g("arr");
        if (ind) {
          const b1 = !isNaN(wt) ? Math.min(wt * 1, 100) : NaN, b2 = !isNaN(wt) ? Math.min(wt * 2, 150) : NaN;
          L.push(`<b>Give sodium bicarbonate</b>${!isNaN(wt) ? `: ${Math.round(b1)}–${Math.round(b2)} mmol IV bolus (1–2 mmol/kg = ${Math.round(b1)}–${Math.round(b2)} mL of 8.4%)` : " 1–2 mmol/kg IV"}; repeat every 3–5 min until QRS narrows/BP improves, then infusion.`);
          L.push("Target pH 7.45–7.55; keep Na &lt; 150–155; watch K.");
          if (!isNaN(ph) && ph >= 7.55) L.push("pH already ≥ 7.55: avoid further bicarbonate — consider hypertonic saline, lidocaine, lipid; toxicology advice.");
          if (!isNaN(na) && na >= 155) L.push("Sodium ≥ 155: stop bicarbonate boluses.");
        } else L.push("No bicarbonate indication now: ECG every 1–2 h for ≥ 6 h.");
        if (!isNaN(q) && q > 160) L.push("QRS &gt; 160 ms: high risk of ventricular arrhythmia.");
        if (g("avr")) L.push("Terminal R in aVR &gt; 3 mm: higher seizure/arrhythmia risk.");
        if (g("sz")) L.push("Seizures: benzodiazepine; avoid phenytoin.");
        if (g("gcs")) L.push("GCS ≤ 8: intubate, hyperventilate (avoid acidosis).");
        if (!isNaN(h) && h <= 2 && !g("gcs") && !g("sz")) L.push("Within 2 h: activated charcoal 50 g if airway protected.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    stimplan(el, U) {
      el.innerHTML = `<h4>Stimulant toxicity — priorities</h4>
<div class="row">${num("t", "Temperature (°C)", "e.g. 40.2")}${num("sbp", "Systolic BP", "e.g. 190")}${num("hr", "Heart rate", "e.g. 140")}${num("na", "Sodium (mmol/L)", "e.g. 135")}${num("ck", "CK (U/L)", "e.g. 3000")}${num("qrs", "QRS (ms)", "e.g. 100")}</div>
<div class="checks">${chk("agit", "Severe agitation / violence")}${chk("cp", "Chest pain")}${chk("ste", "ST elevation")}${chk("sz", "Seizure")}${chk("focal", "Focal neurology or thunderclap headache")}${chk("coc", "Cocaine involved")}${chk("mdma", "MDMA involved")}${chk("pack", "Body packing / stuffing")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const t = v("t"), sbp = v("sbp"), hr = v("hr"), na = v("na"), ck = v("ck"), q = v("qrs"), L = [];
        if ((!isNaN(t) && (t < 30 || t > 45)) || (!isNaN(sbp) && (sbp < 40 || sbp > 300)) || (!isNaN(hr) && (hr < 20 || hr > 250)) || (!isNaN(na) && (na < 100 || na > 180)) || (!isNaN(ck) && (ck < 0 || ck > 500000)) || (!isNaN(q) && (q < 50 || q > 300))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("agit") || g("sz") || (sbp >= 180) || (hr >= 130)) L.push("<b>IV benzodiazepine</b>, titrated (diazepam 5–10 mg or midazolam 2.5–5 mg every 5–10 min).");
        if (!isNaN(t) && t >= 41) L.push("<b>Temp ≥ 41 °C</b>: ice-water immersion/evaporative cooling now; if not falling, rocuronium paralysis + ventilation (no succinylcholine).");
        else if (!isNaN(t) && t >= 39) L.push("Hyperthermia: active cooling, sedation, IV fluids.");
        if (!isNaN(sbp) && sbp >= 180) L.push("If BP stays high after sedation: GTN, phentolamine or calcium-channel blocker" + (g("coc") ? "; avoid beta-blocker alone (cocaine)" : "") + ".");
        if (g("cp")) L.push("Chest pain: ECG, troponin, aspirin, nitrates, benzodiazepine" + (g("ste") ? "; <b>ST elevation → primary PCI</b>" : "") + "; consider dissection.");
        if (g("coc") && !isNaN(q) && q > 100) L.push("Cocaine with QRS &gt; 100 ms: sodium bicarbonate 1–2 mmol/kg.");
        if (g("focal")) L.push("Focal signs/thunderclap headache: CT head (haemorrhage, infarct).");
        if (!isNaN(na) && na < 130) L.push(`Sodium ${na}${g("mdma") ? " (MDMA)" : ""}: fluid restrict; hypertonic saline if seizures/coma.`);
        if (!isNaN(ck) && ck > 5000) L.push("CK &gt; 5000: rhabdomyolysis — IV fluids, urine output &gt; 1 mL/kg/h, monitor K and creatinine.");
        if (g("pack")) L.push("Body packer: imaging, toxicology/surgical review; symptomatic cocaine packer → surgery.");
        if (!L.length) L.push("Monitor vitals, temperature, ECG; benzodiazepines if agitation develops.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cncalc(el, U) {
      el.innerHTML = `<h4>Suspected cyanide poisoning</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 70")}${num("lac", "Lactate (mmol/L)", "e.g. 11")}${sel("src", "Exposure", [["fire", "Closed-space fire smoke"], ["ing", "Cyanide salt ingestion"], ["plant", "Cassava / apricot kernels"], ["snp", "Nitroprusside infusion"], ["oth", "Other / unknown"]])}</div>
<div class="checks">${chk("ams", "Altered consciousness / seizures")}${chk("hypo", "Hypotension or arrest")}${chk("soot", "Soot in mouth/nose")}${chk("hcn", "Hydroxocobalamin available")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const wt = parseFloat(U.$("[data-k=wt]", el).value), lac = parseFloat(U.$("[data-k=lac]", el).value), src = U.$("[data-k=src]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(wt) && (wt < 1 || wt > 250)) || (!isNaN(lac) && (lac < 0 || lac > 40))) { out.innerHTML = ul(["Check values."]); return; }
        const sev = g("ams") || g("hypo"), hl = !isNaN(lac) && lac >= 8;
        let likely = false;
        if (src === "fire") likely = (sev && (g("soot") || hl)) || (!isNaN(lac) && lac >= 10);
        else if (src === "ing") likely = sev || hl;
        else likely = sev && hl;
        L.push(likely ? "<b>Cyanide toxicity likely — give antidote now</b> (do not wait for levels)." : "Cyanide less likely now: 100% oxygen, repeat lactate in 1–2 h, observe" + (src === "fire" ? "; treat carbon monoxide" : "") + ".");
        if (!isNaN(lac)) L.push(`Lactate ${lac}${lac >= 10 ? " — strongly supports cyanide in context" : lac >= 8 ? " — supports cyanide (8–10 threshold)" : ""}.`);
        if (likely) {
          const child = !isNaN(wt) && wt < 40;
          const hd = !isNaN(wt) ? (child ? Math.min(wt * 70 / 1000, 5) : 5) : 5;
          if (g("hcn")) L.push(`Hydroxocobalamin <b>${child ? hd.toFixed(1) + " g (70 mg/kg)" : "5 g"}</b> IV over 15 min; repeat once if severe. Draw bloods first (lab interference).`);
          const td = !isNaN(wt) ? (child ? Math.min(wt * 0.4, 12.5) : 12.5) : 12.5;
          L.push(`${g("hcn") ? "Adjunct / if no hydroxocobalamin" : "No hydroxocobalamin"}: sodium thiosulfate <b>${child ? td.toFixed(1) + " g (400 mg/kg)" : "12.5 g"}</b> IV over 10–20 min.`);
          if (src === "fire") L.push("Smoke inhalation: <b>avoid nitrites</b> (methaemoglobin + CO).");
        }
        L.push("100% oxygen; treat seizures; vasopressors for shock.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    taperplan(el, U) {
      const D = { alp: ["Alprazolam", 0.5, 20], clz: ["Clonazepam", 0.5, 20], lor: ["Lorazepam", 1, 10], nit: ["Nitrazepam", 10, 10], zop: ["Zopiclone", 7.5, 10], zol: ["Zolpidem", 10, 10], dia: ["Diazepam", 10, 10] };
      el.innerHTML = `<h4>Gradual taper outline (individualise)</h4>
<div class="row">${sel("d", "Drug", [["alp", "Alprazolam"], ["clz", "Clonazepam"], ["lor", "Lorazepam"], ["nit", "Nitrazepam"], ["zop", "Zopiclone"], ["zol", "Zolpidem"], ["dia", "Diazepam"], ["pgb", "Pregabalin"], ["gbp", "Gabapentin"], ["tra", "Tramadol"]])}${num("dose", "Current total daily dose (mg)", "e.g. 2")}${sel("sp", "Speed", [["std", "Standard"], ["slow", "Slow (long use, anxious, elderly)"]])}</div>
<div class="checks">${chk("sz", "History of withdrawal seizures")}${chk("alc", "Alcohol or other drug dependence")}${chk("ill", "Illicit / unprescribed supply")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const d = U.$("[data-k=d]", el).value, dose = parseFloat(U.$("[data-k=dose]", el).value), slow = U.$("[data-k=sp]", el).value === "slow", g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (isNaN(dose)) { out.innerHTML = ul(["Enter current daily dose."]); return; }
        if (dose <= 0 || dose > 5000) { out.innerHTML = ul(["Check dose."]); return; }
        if (g("sz") || g("alc") || g("preg")) L.push("<b>Specialist or supervised withdrawal advised</b> (seizure history, other dependence or pregnancy).");
        if (D[d]) {
          const [nm, eq, ] = D[d], dz = d === "dia" ? dose : dose / eq * 10;
          if (dz > 120) { out.innerHTML = ul(["Diazepam-equivalent &gt; 120 mg/day: check dose; specialist inpatient withdrawal."]); return; }
          L.push(`${nm} ${dose} mg/day ≈ <b>diazepam ${Math.round(dz)} mg/day</b> (approximate equivalence; switch gradually over 1–2 weeks${d === "dia" ? " — already diazepam" : ""}).`);
          if (dz > 40) L.push("&gt; 40 mg diazepam-equivalent: high-dose dependence — specialist input.");
          const step = Math.max(1, Math.round(dz * (slow ? 0.05 : 0.1))), wk = slow ? 4 : 2, n = Math.ceil(dz / step);
          L.push(`Reduce by about <b>${step} mg</b> every <b>${wk} weeks</b> (≈ ${slow ? 5 : 10}%), smaller steps near the end; ~${Math.round(n * wk / 4.3)} months total — pause if severe symptoms.`);
        } else if (d === "pgb" || d === "gbp") {
          const max = d === "pgb" ? 600 : 3600;
          if (dose > max * 1.5) L.push(`Above licensed maximum (${max} mg) — likely misuse; specialist support.`);
          const step = Math.max(d === "pgb" ? 25 : 100, Math.round(dose * (slow ? 0.1 : 0.2) / (d === "pgb" ? 25 : 100)) * (d === "pgb" ? 25 : 100));
          L.push(`Reduce by about <b>${step} mg/day</b> every <b>${slow ? 2 : 1} week(s)</b>; never stop abruptly (seizures).`);
        } else {
          if (dose > 400) L.push("Above tramadol maximum (400 mg/day) — likely misuse; seizure risk.");
          L.push(`Reduce by about <b>${Math.max(25, Math.round(dose * 0.1 / 25) * 25)} mg/day</b> every ${slow ? 2 : 1}–${slow ? 4 : 2} weeks; opioid use disorder → buprenorphine/methadone programme.`);
        }
        if (g("ill")) L.push("Illicit supply: verify actual intake; consider supervised dispensing and harm reduction (naloxone if opioids).");
        L.push("Review every 2–4 weeks; CBT and treatment of anxiety/insomnia alongside.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
