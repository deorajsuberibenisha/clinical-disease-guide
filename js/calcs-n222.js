/* Calculators for batch N-222 (23 Dec 2026): iepcalc, bpmcalc, npcalc, dlbcalc, pnhcalc.
   Sources as named on each page: AHA 2021/ESC 2023 IE prophylaxis; AHA/ESH BP measurement; NICE CG173; McKeith 2017; PNH reviews. */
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

    iepcalc(el, U) {
      build(el, U, "Endocarditis prophylaxis decision", [["wt", "Weight (kg, children)", "e.g. 20"]],
        [["pv", "Prosthetic valve / valve repair with prosthetic material / TAVI"], ["prior", "Previous infective endocarditis"], ["cchd", "Unrepaired cyanotic CHD or repaired CHD with residual defect/prosthesis < 6 months"], ["vad", "Ventricular assist device"], ["rhdnat", "Native rheumatic valve disease only"], ["mvp", "MVP / bicuspid / other native valve disease"], ["dental", "Extraction, scaling, root canal, implant or gum surgery"], ["giu", "GI / GU / respiratory / skin procedure (non-infected)"], ["pen", "Penicillin allergy"], ["oral", "Unable to take oral"]],
        (v, g) => {
          const w = v("wt"), L = [];
          if (!isNaN(w) && (w < 2 || w > 250)) return null;
          const high = g("pv") || g("prior") || g("cchd") || g("vad");
          if (!g("dental") && !g("giu")) return [high ? "Highest-risk patient: tick the planned procedure." : "Tick cardiac condition and planned procedure."];
          if (!high) { L.push("Not highest risk" + (g("rhdnat") || g("mvp") ? " (native valve disease)" : "") + ": <b>no antibiotic prophylaxis</b>; emphasise oral hygiene."); if (g("rhdnat")) L.push("RHD: continue secondary rheumatic fever prophylaxis (benzathine penicillin) — separate indication."); return L; }
          if (g("giu") && !g("dental")) return ["Highest risk but GI/GU/respiratory/skin procedure: routine prophylaxis not recommended (treat established infection appropriately)."];
          const child = !isNaN(w) && w < 40;
          let reg;
          if (g("pen")) reg = child ? `azithromycin 15 mg/kg (${Math.round(Math.min(15 * w, 500))} mg) or doxycycline (≥ 8 y)` : "azithromycin or clarithromycin 500 mg, or doxycycline 100 mg";
          else if (g("oral")) reg = child ? `ampicillin 50 mg/kg IV (${Math.round(Math.min(50 * w, 2000))} mg) or cefazolin` : "ampicillin 2 g IV/IM or cefazolin 1 g IV";
          else reg = child ? `amoxicillin 50 mg/kg (${Math.round(Math.min(50 * w, 2000))} mg) orally` : "amoxicillin 2 g orally";
          L.push(`<b>Prophylaxis indicated: ${reg}, 30–60 minutes before the procedure.</b>`);
          L.push("No clindamycin (AHA 2021). Note: NICE (UK) does not advise routine prophylaxis — follow local policy.");
          return L;
        });
    },

    bpmcalc(el, U) {
      build(el, U, "BP classification and phenotype", [["s1", "Office systolic reading 1", "e.g. 152"], ["s2", "Office systolic reading 2", "e.g. 146"], ["d1", "Office diastolic (average)", "e.g. 92"], ["hs", "Home/ABPM daytime systolic", "e.g. 128"], ["hd", "Home/ABPM daytime diastolic", "e.g. 80"], ["arm", "Mid-arm circumference (cm)", "e.g. 36"], ["stand", "Systolic after 3 min standing", "e.g. 130"]],
        [["acc", "Use ACC/AHA 130/80 office threshold"]],
        (v, g) => {
          const s1 = v("s1"), s2 = v("s2"), d = v("d1"), hs = v("hs"), hd = v("hd"), a = v("arm"), st = v("stand"), L = [];
          if ([s1, s2, hs, st].some(x => !isNaN(x) && (x < 50 || x > 300)) || [d, hd].some(x => !isNaN(x) && (x < 20 || x > 200)) || (!isNaN(a) && (a < 10 || a > 70))) return null;
          if (!isNaN(a)) L.push(`Cuff: ${a < 22 ? "small adult/child" : a <= 32 ? "standard adult" : a <= 42 ? "large adult" : "thigh/extra-large"} (bladder ≥ 80% of ${a} cm).`);
          const so = !isNaN(s1) && !isNaN(s2) ? (s1 + s2) / 2 : !isNaN(s1) ? s1 : NaN;
          if (isNaN(so) && isNaN(hs)) { if (!L.length) L.push("Enter office and/or home readings."); return L; }
          const ts = g("acc") ? 130 : 140, td = g("acc") ? 80 : 90;
          const offHigh = !isNaN(so) && (so >= ts || (!isNaN(d) && d >= td));
          if (!isNaN(so)) L.push(`Office average ${so.toFixed(0)}${!isNaN(d) ? "/" + d : ""}: ${offHigh ? "<b>raised</b>" : "normal"} (threshold ${ts}/${td}).${isNaN(s2) ? " Take a second reading." : ""}`);
          if (!isNaN(hs)) {
            const outHigh = hs >= 135 || (!isNaN(hd) && hd >= 85);
            L.push(`Out-of-office ${hs}${!isNaN(hd) ? "/" + hd : ""}: ${outHigh ? "<b>hypertension (≥ 135/85)</b>" : "normal"}.`);
            if (!isNaN(so)) L.push(offHigh && !outHigh ? "<b>White-coat hypertension</b> — no drug treatment for BP alone; monitor." : !offHigh && outHigh ? "<b>Masked hypertension</b> — treat as hypertension." : offHigh && outHigh ? "<b>Sustained hypertension</b> confirmed." : "Normotension.");
          } else if (offHigh) L.push("Confirm with home BP (3–7 days) or ABPM before diagnosis.");
          if (!isNaN(st) && !isNaN(so) && so - st >= 20) L.push(`<b>Orthostatic hypotension (systolic fall ${(so - st).toFixed(0)} mmHg).</b>`);
          return L;
        });
    },

    npcalc(el, U) {
      build(el, U, "Neuropathic pain (DN4) and options", [["age", "Age (years)", "e.g. 66"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 55"]],
        [["burn", "Burning"], ["cold", "Painful cold"], ["shock", "Electric shocks"], ["ting", "Tingling"], ["pins", "Pins and needles"], ["numb", "Numbness"], ["itch", "Itching"], ["hypot", "Hypoaesthesia to touch (exam)"], ["hypop", "Hypoaesthesia to pinprick (exam)"], ["brush", "Brushing increases pain (exam)"], ["tn", "Facial paroxysms (trigeminal)"], ["local", "Localised small area"], ["cardiac", "IHD / arrhythmia / falls risk"], ["opioid", "Taking opioids"]],
        (v, g) => {
          const a = v("age"), e = v("egfr"), L = [];
          if ((!isNaN(a) && (a < 12 || a > 110)) || (!isNaN(e) && (e < 1 || e > 200))) return null;
          const dn = ["burn", "cold", "shock", "ting", "pins", "numb", "itch", "hypot", "hypop", "brush"].filter(g).length;
          if (g("tn")) return ["<b>Trigeminal neuralgia: carbamazepine first line; MRI; neurology if atypical or failing.</b>"];
          if (!dn) return ["Tick DN4 items (7 symptoms + 3 examination)."];
          L.push(`DN4 ${dn}/10 — ${dn >= 4 ? "<b>neuropathic pain likely</b>" : "neuropathic pain less likely (consider nociceptive/nociplastic)"}.`);
          if (dn < 4) return L;
          const old = !isNaN(a) && a >= 65;
          if (g("local")) L.push("Localised: capsaicin cream (or lidocaine plaster per local policy) if avoiding oral drugs.");
          L.push(g("cardiac") || old ? "Prefer duloxetine or a gabapentinoid; amitriptyline only at low dose with caution." : "Choose amitriptyline 10 mg nocte (titrate), duloxetine 60 mg, gabapentin or pregabalin.");
          if (!isNaN(e) && e < 60) L.push(`eGFR ${e}: reduce gabapentin/pregabalin doses.`);
          if (g("opioid")) L.push("<b>Opioid + gabapentinoid: respiratory depression risk — lowest doses, review.</b>");
          L.push("Review at 2–4 weeks; switch if &lt; 30% benefit. Tramadol only for acute rescue.");
          return L;
        });
    },

    dlbcalc(el, U) {
      build(el, U, "DLB criteria (McKeith 2017)", [],
        [["dem", "Progressive dementia (essential)"], ["fluc", "Fluctuating cognition/alertness"], ["vh", "Recurrent well-formed visual hallucinations"], ["rbd", "REM sleep behaviour disorder"], ["park", "Parkinsonism (bradykinesia, rest tremor or rigidity)"], ["dat", "Reduced DaT uptake (SPECT/PET)"], ["mibg", "Low MIBG cardiac uptake"], ["psg", "PSG-confirmed REM sleep without atonia"], ["parkfirst", "Parkinsonism > 1 year before dementia"]],
        (v, g) => {
          if (!g("dem")) return ["Dementia is the essential feature — tick to apply criteria."];
          if (g("parkfirst")) return ["Parkinsonism &gt; 1 year before dementia: <b>Parkinson's disease dementia</b> (same management principles)."];
          const core = ["fluc", "vh", "rbd", "park"].filter(g).length, bio = ["dat", "mibg", "psg"].filter(g).length, L = [];
          L.push(`Core features ${core}/4; indicative biomarkers ${bio}.`);
          if (core >= 2 || (core === 1 && bio >= 1)) L.push("<b>Probable DLB.</b>");
          else if (core === 1 || bio >= 1) L.push("Possible DLB.");
          else L.push("DLB criteria not met — consider other dementias.");
          if (core || bio) L.push("<b>Avoid haloperidol/typical antipsychotics; cholinesterase inhibitor (rivastigmine/donepezil).</b>");
          return L;
        });
    },

    pnhcalc(el, U) {
      build(el, U, "PNH assessment", [["ldh", "LDH (× upper limit of normal)", "e.g. 4"], ["clone", "Granulocyte PNH clone (%)", "e.g. 45"], ["hb", "Haemoglobin (g/dL)", "e.g. 8"]],
        [["dat", "DAT negative"], ["dark", "Dark urine / haemoglobinuria"], ["thromb", "Thrombosis (esp. hepatic, portal, cerebral)"], ["aa", "Aplastic anaemia / MDS / cytopenias"], ["trans", "Transfusion-dependent"], ["vacc", "Meningococcal vaccines (MenACWY + MenB) given"]],
        (v, g) => {
          const ldh = v("ldh"), c = v("clone"), h = v("hb"), L = [];
          if ((!isNaN(ldh) && (ldh < 0 || ldh > 50)) || (!isNaN(c) && (c < 0 || c > 100)) || (!isNaN(h) && (h < 2 || h > 22))) return null;
          const susp = (g("dat") && ((!isNaN(ldh) && ldh > 1.5) || g("dark"))) || g("thromb") || g("aa");
          if (isNaN(c)) { L.push(susp ? "<b>Indication to test: high-sensitivity flow cytometry (FLAER/CD24/CD14 granulocytes/monocytes, CD59 red cells).</b>" : "Tick features or enter clone size."); return L; }
          if (c < 1) return ["No significant PNH clone."];
          const sympt = (!isNaN(ldh) && ldh >= 1.5 && (g("dark") || (!isNaN(h) && h < 10))) || g("thromb") || g("trans");
          L.push(`PNH clone ${c}%: ${c >= 10 && sympt ? "<b>haemolytic/thrombotic PNH — complement inhibitor indicated</b> (eculizumab/ravulizumab, or iptacopan)" : c < 10 ? "small clone — monitor (often with aplastic anaemia)" : "clone present without major symptoms — monitor 6-monthly"}.`);
          if (c >= 10 && sympt && !g("vacc")) L.push("<b>Before complement inhibitor: MenACWY + MenB ≥ 2 weeks prior or antibiotic cover; alert card.</b>");
          if (g("thromb")) L.push("Thrombosis: therapeutic anticoagulation + complement inhibition.");
          L.push("Folate; iron if deficient; haematology referral.");
          return L;
        });
    }
  });
})();
