/* N-461 calculators: acslimbcalc, mtxtoxcalc, bleocalc, cisnephcalc, ppecalc */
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
    acslimbcalc(el, U) {
      build(el, U, "Acute compartment syndrome", [["dbp", "Diastolic pressure (mmHg)", "e.g. 70"], ["cp", "Compartment pressure (mmHg)", "e.g. 45"], ["hours", "Hours since injury or onset", "e.g. 5"], ["ck", "Creatine kinase (U/L)", "e.g. 8000"]], [["stretch", "Pain on PASSIVE STRETCH of the compartment"], ["dispro", "Pain out of proportion or escalating analgesic need"], ["cast", "Circumferential cast or dressing in place"], ["silent", "Obtunded, intubated, child, or regional block or epidural"], ["open", "Open fracture"], ["split", "Cast and padding already split to skin"]], (v, g) => {
        const d = v("dbp"), cp = v("cp"), h = v("hours"), ck = v("ck"), L = [];
        if (!n(d) || d < 0 || d > 200 || !n(cp) || cp < 0 || cp > 200 || !n(h) || h < 0 || h > 500 || !n(ck) || ck < 0 || ck > 500000) return null;
        const delta = d - cp;
        if (g("cast") && !g("split")) L.push("SPLIT THE CAST AND ALL PADDING DOWN TO SKIN NOW. That alone relieves a substantial proportion of the pressure, and more analgesia is the wrong response to rising pain under a plaster.");
        if (g("stretch")) L.push("PAIN ON PASSIVE STRETCH: this, with pain out of proportion, is the earliest and most reliable sign and is enough to act on. Pulselessness, pallor and paralysis are LATE — a limb with a good pulse and normal refill can be infarcting, because compartment pressure never needs to exceed arterial pressure to stop capillary perfusion.");
        if (g("dispro") && !g("stretch")) L.push("Pain out of proportion or escalating analgesia: test passive stretch deliberately before attributing it to the fracture.");
        L.push("Delta pressure " + delta + " mmHg (diastolic " + d + " minus compartment " + cp + "). " + (delta < 30 ? "BELOW 30 mmHg: this indicates increased risk and, with the clinical signs, supports urgent decompression." : "At or above 30 mmHg: less suggestive, but the diagnosis is clinical and a reassuring number does not override the signs."));
        if (cp > 40) L.push("Absolute compartment pressure " + cp + " mmHg is above 40: a trigger for which urgent surgical decompression should be considered. Note that thresholds differ between sources, from 30 to 45 mmHg, and there is no consensus.");
        if (g("silent")) L.push("PATIENT CANNOT REPORT PAIN (obtunded, intubated, child, or under block or epidural): the history is unavailable, so use serial pressure measurement or keep a very low threshold for fasciotomy. This is why regional anaesthesia after high-risk fractures deserves caution.");
        if (g("open")) L.push("Open fracture: the wound does NOT decompress the compartment. The syndrome occurs in open fractures too.");
        if (ck > 1000) L.push("Creatine kinase " + ck + " U/L: rhabdomyolysis is established. Give crystalloid, watch potassium and renal function.");
        if (h > 8 && !g("stretch")) L.push("Presented at " + h + " hours with no pain on stretch: muscle tolerates about 4 to 6 hours of ischaemia, and a delayed fasciotomy into dead muscle is harmful rather than neutral. Discuss with a senior before operating.");
        else if (g("stretch") || delta < 30) L.push("DECOMPRESS NOW: immediate surgical decompression should follow the diagnosis. Use a two-incision four-compartment decompression for the lower leg. Discuss with plastic surgery within 24 hours and re-explore within 72 hours or sooner, with a documented soft tissue plan.");
        else L.push("Not meeting criteria today: reassess hourly, repeat pressures if the picture changes, and keep the limb at heart level rather than elevated.");
        return L;
      });
    },
    mtxtoxcalc(el, U) {
      build(el, U, "Methotrexate toxicity", [["dose", "Dose taken (mg)", "e.g. 15"], ["days", "Days taken in a row", "e.g. 10"], ["wcc", "White cell count (x10^9/L)", "e.g. 1.2"], ["plt", "Platelets (x10^9/L)", "e.g. 40"], ["creat", "Creatinine (micromol/L)", "e.g. 150"]], [["ulcers", "Mouth ulceration or stomatitis"], ["daily", "Weekly dose taken DAILY"], ["interact", "Trimethoprim, co-trimoxazole, non-steroidal or proton pump inhibitor"], ["dehydrated", "Dehydrated or recent diarrhoeal illness"], ["folinic", "Folinic acid already started"], ["folic", "Folic acid given as the rescue"]], (v, g) => {
        const d = v("dose"), days = v("days"), w = v("wcc"), plt = v("plt"), cr = v("creat"), L = [];
        if (!n(d) || d < 0 || d > 5000 || !n(days) || days < 0 || days > 400 || !n(w) || w < 0 || w > 200 || !n(plt) || plt < 0 || plt > 2000 || !n(cr) || cr < 0 || cr > 3000) return null;
        if (g("folic")) L.push("FOLIC ACID IS NOT A RESCUE AGENT: methotrexate blocks dihydrofolate reductase, the enzyme folic acid needs. Change to FOLINIC acid now.");
        if (g("daily") || days > 2) L.push("WEEKLY DOSE TAKEN DAILY for " + days + " days at " + d + " mg: this dispensing or understanding error, not overdose, is the commonest cause of serious harm. The at-risk groups are the elderly, the cognitively impaired and patients whose prescription was transcribed on admission — so ask 'show me how you take it', not 'what dose are you on'.");
        if (g("ulcers")) L.push("MOUTH ULCERATION: mucositis usually precedes the fall in counts by days, so this is the warning that allows rescue before neutropenic sepsis. Check the full blood count the same day.");
        if (w < 2 || plt < 50) L.push("White cells " + w + " x10^9/L and platelets " + plt + " x10^9/L: significant marrow suppression. Neutropenic sepsis precautions, transfusion support as needed, and continue folinic acid until marrow recovery.");
        else if (w < 4 || plt < 150) L.push("White cells " + w + " and platelets " + plt + " x10^9/L: falling. Repeat daily.");
        if (cr > 120) L.push("Creatinine " + cr + " micromol/L: renal impairment is the key risk factor, since impaired clearance prolongs exposure which in turn worsens renal function. Hydrate, and consider GLUCARPIDASE, which converts extracellular drug to non-toxic DAMPA and must always be given WITH folinic acid for intracellular rescue. Hydration, high-dose folinic acid and glucarpidase usually allow recovery without dialysis.");
        if (g("interact")) L.push("Interacting drug present: trimethoprim and co-trimoxazole add antifolate effect, while non-steroidals and proton pump inhibitors reduce renal clearance. These precipitate toxicity at an UNCHANGED dose. Stop them.");
        if (g("dehydrated")) L.push("Dehydration or recent diarrhoea: a real risk at the usual dose. Rehydrate and recheck renal function.");
        L.push(g("folinic") ? "Folinic acid started: continue 6-hourly, dosed by body surface area, until signs of marrow recovery." : "START FOLINIC ACID NOW, 6-hourly by body surface area. Do NOT wait for the serum methotrexate level — and note that a low or undetectable level does not rule out toxicity.");
        L.push("Restart only with a clear plan: one tablet strength, a named weekly day, folic acid on the other days, a shared monitoring booklet, and counts before and after any dose change.");
        return L;
      });
    },
    bleocalc(el, U) {
      build(el, U, "Bleomycin lung toxicity", [["units", "Cumulative dose (1000 international units)", "e.g. 270"], ["dlco", "Fall in transfer factor from baseline (%)", "e.g. 28"], ["age", "Age (years)", "e.g. 34"], ["gfr", "Glomerular filtration rate (mL/min)", "e.g. 70"]], [["cough", "Dry cough or exertional breathlessness"], ["crackles", "Fine basal crackles"], ["ct", "Bibasal subpleural reticular change on computed tomography"], ["smoke", "Smoker, prior lung disease or thoracic radiation"], ["surgery", "Surgery or anaesthesia planned"], ["stopped", "Bleomycin already stopped"]], (v, g) => {
        const u = v("units"), dl = v("dlco"), a = v("age"), gfr = v("gfr"), L = [];
        if (!n(u) || u < 0 || u > 2000 || !n(dl) || dl < -50 || dl > 100 || !n(a) || a < 0 || a > 120 || !n(gfr) || gfr < 0 || gfr > 250) return null;
        let risk = 0;
        if (a > 40) risk++;
        if (gfr < 80) risk++;
        if (u > 300) risk++;
        if (g("smoke")) risk++;
        L.push("Risk features: " + risk + " of 4. Independent predictors were a glomerular filtration rate below 80 mL/min with a hazard ratio of 3.3, age over 40 with a hazard ratio of 2.3, stage IV disease and a cumulative dose above 300,000 international units; the highest risk is usually placed above 450 to 500 units, though damage occurs at lower doses with other cytotoxics or radiation.");
        if (gfr < 80) L.push("Glomerular filtration rate " + gfr + " mL/min: renal impairment prolongs exposure and is the strongest single predictor here.");
        if (u > 300) L.push("Cumulative dose " + u + " thousand international units: above the 300,000 unit threshold. Evidence is mixed, since one series found no difference in cumulative dose between fatal and non-fatal cases.");
        if (dl >= 25) L.push("TRANSFER FACTOR DOWN " + dl + "% FROM BASELINE: this falls before symptoms and before the radiograph, which is the whole point of serial surveillance. A fall of around 25% should prompt review of whether to continue. Remember these are young people with CURABLE disease, so a treatable cancer is being traded against irreversible fibrosis.");
        else L.push("Transfer factor down " + dl + "% from baseline: continue serial measurement, since this is the earliest detectable change.");
        if (g("cough") || g("crackles") || g("ct")) L.push("Clinical or radiographic change present: the picture is dry cough and exertional breathlessness with fine basal crackles, typically 1 to 6 months into treatment, with bibasal subpleural reticular change progressing to honeycombing. On computed tomography this is indistinguishable from other fibrosing lung disease, so the diagnosis rests on the DRUG HISTORY — which is why a young adult presenting years later with fibrosis should be asked about chemotherapy in adolescence. Exclude infection.");
        L.push(g("stopped") ? "Bleomycin stopped: that is the only intervention of proven value. Corticosteroids may be used for the inflammatory pneumonitis phase on weak evidence, but are of no value once fibrosis is established." : (dl >= 25 || g("ct") ? "STOP THE BLEOMYCIN. Stopping the drug is the only intervention of proven value." : "Continue with surveillance, repeating transfer factor before each cycle."));
        L.push(g("surgery") ? "SURGERY PLANNED: alert the anaesthetist to the bleomycin exposure and keep the inspired oxygen fraction as low as tolerable. Although the evidence is disputed, inspired concentrations below 30% were historically advised." : "Document the exposure for life and tell the patient to mention bleomycin before ANY future operation.");
        return L;
      });
    },
    cisnephcalc(el, U) {
      build(el, U, "Cisplatin nephrotoxicity", [["creat", "Creatinine (micromol/L)", "e.g. 140"], ["mg", "Magnesium (mmol/L)", "e.g. 0.55"], ["k", "Potassium (mmol/L)", "e.g. 3.1"], ["day", "Days since the dose", "e.g. 8"], ["urine", "Urine output (mL/kg/hour)", "e.g. 2.5"]], [["dextrose", "Dextrose-based hydration used"], ["diuretic", "Diuretic given"], ["nephrotoxin", "Non-steroidal, contrast or aminoglycoside around the dose"], ["oralmg", "Oral magnesium tried and failed"], ["nextcycle", "Next cycle being planned"], ["mgadded", "Magnesium and potassium added to hydration"]], (v, g) => {
        const cr = v("creat"), mg = v("mg"), k = v("k"), d = v("day"), uo = v("urine"), L = [];
        if (!n(cr) || cr < 0 || cr > 3000 || !n(mg) || mg < 0 || mg > 5 || !n(k) || k < 0 || k > 10 || !n(d) || d < 0 || d > 200 || !n(uo) || uo < 0 || uo > 20) return null;
        if (uo > 2 && cr > 110) L.push("Urine output " + uo + " mL/kg/hour with creatinine " + cr + " micromol/L: this is TUBULAR injury, so the picture is POLYURIA with electrolyte wasting, not oliguria. A good urine output reassures wrongly — function can fall steadily while the chart looks fine.");
        else if (uo < 0.5) L.push("Urine output " + uo + " mL/kg/hour is low: that is not the typical cisplatin pattern. Consider pre-renal injury, obstruction or another cause.");
        if (mg < 0.7) L.push("Magnesium " + mg + " mmol/L is low. Cisplatin and magnesium share sodium and water channels in the outer medulla, so depletion follows and itself ENHANCES the nephrotoxicity." + (g("oralmg") ? " Oral replacement has failed: give it intravenously." : " Replace it, intravenously if oral replacement fails."));
        if (k < 3.5) L.push("Potassium " + k + " mmol/L is low. Correct the MAGNESIUM FIRST — hypomagnesaemia causes refractory hypokalaemia and hypocalcaemia, and the potassium will not hold until the magnesium is restored.");
        L.push("Day " + d + " after the dose. " + (d >= 7 && d <= 14 ? "The creatinine rise is typically DELAYED to 7 to 10 days, often after discharge, so this timing fits." : d < 7 ? "The rise usually comes at 7 to 10 days, so a normal creatinine now does not reassure." : "Later than the usual window; reconsider other causes."));
        if (g("dextrose")) L.push("DEXTROSE-BASED HYDRATION: this does not attenuate the nephrotoxicity and should be avoided. Use saline.");
        if (g("diuretic")) L.push("Diuretic given: there is no good evidence that diuretics provide any added benefit. Mannitol forced diuresis is reserved for selected patients only.");
        if (g("nephrotoxin")) L.push("Non-steroidal, contrast or aminoglycoside around the dose: hold these, since they compound the injury.");
        L.push(g("mgadded") ? "Magnesium and potassium added to hydration: correct. Short-duration, low-volume hydration produced less nephrotoxicity than longer schemes in every study that compared them, though one consensus statement doubts the role of magnesium and restricts intravenous magnesium to below-normal levels." : "Use short-duration, low-volume saline hydration with magnesium and potassium supplementation added routinely.");
        if (g("nextcycle")) L.push("NEXT CYCLE BEING PLANNED: the renal function that matters is the one measured NOW, before the next dose, not the one at discharge. Consider substituting carboplatin where function is borderline, and tell the patient that magnesium wasting and a reduced filtration rate can persist for years.");
        return L;
      });
    },
    ppecalc(el, U) {
      build(el, U, "Palmar-plantar erythrodysaesthesia", [["grade", "Grade (1 to 3)", "e.g. 2"], ["cycle", "Cycle number", "e.g. 3"], ["days", "Days since this cycle started", "e.g. 10"]], [["capecitabine", "Capecitabine or liposomal doxorubicin"], ["tki", "Multikinase inhibitor such as sorafenib or sunitinib"], ["function", "Interfering with walking, gripping or daily activities"], ["urea", "Urea-containing cream in use from day one"], ["protect", "Avoiding heat, friction, tight shoes and manual work"], ["stopped", "Patient has stopped taking the tablets themselves"]], (v, g) => {
        const gr = v("grade"), cy = v("cycle"), d = v("days"), L = [];
        if (!n(gr) || gr < 0 || gr > 5 || !n(cy) || cy < 0 || cy > 100 || !n(d) || d < 0 || d > 400) return null;
        if (g("stopped")) L.push("PATIENT HAS STOPPED THE TABLETS THEMSELVES: this is the commonest reason patients abandon oral chemotherapy that is working, and it usually happens silently. Ask about hands and feet at EVERY review so this is caught first.");
        L.push("Grade " + gr + " at cycle " + cy + ", day " + d + ". " + (gr >= 2 ? "INTERRUPT THE DOSE until recovery, then restart at a reduced dose — treatment modification is the only proven management." : "Grade 1: act NOW rather than waiting for blistering. Prevention is far easier than rescue, and grade 1 is usually dismissed."));
        if (g("function")) L.push("Interfering with walking, gripping or daily activities: that raises the grade on scales that count function, and it disables a patient who is otherwise well. Interrupt the dose.");
        if (g("capecitabine")) L.push("Capecitabine or liposomal doxorubicin: expect the classic sequence — dysaesthesia and tingling, then symmetrical erythema and swelling confined to PRESSURE AREAS, then desquamation, fissuring and blistering. Explain this to the patient in advance.");
        if (g("tki")) L.push("Multikinase inhibitor: expect a different, more localised HYPERKERATOTIC reaction at pressure points, appearing earlier, which responds to callus paring.");
        L.push(g("urea") ? "Urea-containing cream in use from day one: continue. Topical pyridoxal and lactic acid have also been used prophylactically, on weak evidence." : "START A UREA-CONTAINING CREAM, which is standard preventive care from the first day of capecitabine, and pare any hyperkeratosis.");
        L.push(g("protect") ? "Mechanical protection in place: continue through the first weeks of each cycle." : "MECHANICAL PROTECTION COSTS NOTHING: avoid hot water, tight shoes, manual work, prolonged standing and friction in the first weeks of each cycle, and keep hands and feet cool and moisturised.");
        L.push("Concomitant diclofenac with capecitabine has been described as an effective strategy. Systemic corticosteroids and pyridoxine have weak or absent evidence, so do not rely on them in place of a dose change. In darker skin the erythema is harder to see, and a separate grading scale has been proposed — ask about symptoms and function rather than judging by colour.");
        return L;
      });
    }
  });
})();
