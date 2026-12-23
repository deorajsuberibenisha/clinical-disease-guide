/* N-264 calculators: preschoolwheezecalc, childpaincalc, facepaincalc, dapitcalc, opioidconvcalc. Sources on each page (ERS 2024/GINA, FDA 2017/AAP 2024/BNFC, ICHD-3/ICOP, ESC 2023/AHA 2021, NICE CG140/FPM Opioids Aware). */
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
    preschoolwheezecalc(el, U) {
      build(el, U, "Preschool wheeze", [["age", "Age (years)", "e.g. 3"], ["eps", "Wheeze episodes in past 12 months", "e.g. 4"], ["spo2", "SpO₂ now (%; 0 if well)", "e.g. 0"], ["eos", "Blood eosinophils (× 10⁹/L; 0 if unknown)", "e.g. 0"]], [["interval", "Symptoms between colds (night cough, exercise wheeze)"], ["atopy", "Eczema, food/aeroallergen sensitisation or parental asthma"], ["red", "Red flag: wheeze from birth, wet cough, faltering growth, choking episode, focal signs"], ["severe", "Severe attack (can't feed/talk, marked recession)"]], (v, g) => {
        const a = v("age"), e = v("eps"), s = v("spo2"), eo = v("eos"), L = [];
        if (!n(a) || a < 0 || a >= 6 || !n(e) || e < 0 || e > 50 || !n(s) || s < 0 || s > 100 || !n(eo) || eo < 0 || eo > 20) return null;
        if (a < 1 && e <= 1) L.push("Under 1 with first episode: likely bronchiolitis — supportive care, bronchodilators not routine.");
        if (g("red")) L.push("RED FLAGS: consider foreign body, CF, PBB, aspiration, structural or cardiac disease — CXR and paediatric referral.");
        if (s > 0) {
          if (g("severe") || s < 92) L.push("ACUTE " + (g("severe") ? "SEVERE " : "") + "ATTACK: oxygen to SpO₂ 94–98%, salbutamol 10 puffs via spacer/mask (or nebuliser) every 20 min, ipratropium; consider prednisolone 1–2 mg/kg (max 20 mg if < 2 y, 30 mg 2–5 y) for admission-level attacks; senior review.");
          else L.push("Mild–moderate attack: salbutamol 2–10 puffs via spacer every 4 h as needed; oral steroid not routinely needed.");
        }
        const traits = g("atopy") || eo >= 0.3;
        if (e >= 3 || g("interval") || traits) L.push("Prevention: trial daily low-dose ICS (e.g. budesonide 100–200 µg bd via spacer) for 8–12 weeks" + (traits ? " — atopic/eosinophilic traits predict response" : "") + "; stop if no benefit and reconsider diagnosis.");
        else L.push("Infrequent episodes, well between: as-needed salbutamol only; review if episodes increase.");
        if (traits && (e >= 3 || g("interval"))) L.push("Higher risk of persistent asthma: follow up into school age.");
        L.push("Avoid tobacco and household smoke; check spacer technique; influenza vaccine.");
        return L;
      });
    },
    childpaincalc(el, U) {
      build(el, U, "Child analgesia doses", [["wt", "Weight (kg)", "e.g. 20"], ["age", "Age (years)", "e.g. 6"], ["score", "Pain score (0–10)", "e.g. 7"]], [["renal", "Dehydration, renal impairment, bleeding risk or varicella (avoid NSAID)"], ["osa", "Obesity, OSA, or post-tonsillectomy"], ["procedure", "Procedure planned (cannula, LP)"]], (v, g) => {
        const w = v("wt"), a = v("age"), sc = v("score"), L = [];
        if (!n(w) || w < 2 || w > 120 || !n(a) || a < 0 || a > 18 || !n(sc) || sc < 0 || sc > 10) return null;
        const pmax = Math.min(w * 15, 1000), imax = Math.min(w * 10, 400);
        L.push("Paracetamol " + Math.round(pmax) + " mg every 4–6 h (15 mg/kg; max 4 doses/24 h, ≤ 60–75 mg/kg/day)" + (a < 0.25 ? " — neonates/young infants: lower doses per BNFC." : "."));
        if (g("renal") || a < 0.25 || w < 5) L.push("Ibuprofen: AVOID (" + (g("renal") ? "contraindication present" : "under 3 months / < 5 kg") + ").");
        else L.push("Ibuprofen " + Math.round(imax) + " mg every 6–8 h (10 mg/kg; max 30–40 mg/kg/day, ≤ 2.4 g).");
        if (sc >= 7) {
          L.push("Severe pain: intranasal fentanyl " + Math.round(Math.min(w * 1.5, 100)) + " µg (1.5 µg/kg) OR oral morphine " + (Math.min(w * 0.3, 15)).toFixed(1) + " mg (0.2–0.4 mg/kg) OR IV morphine " + (Math.min(w * 0.1, 10)).toFixed(1) + " mg (0.1 mg/kg) titrated.");
          L.push("Monitor sedation score, RR, SpO₂; naloxone " + Math.round(Math.min(w * 10, 400)) + " µg (10 µg/kg) available. Co-prescribe laxative if ongoing.");
        } else if (sc >= 4) L.push("Moderate pain: regular paracetamol + ibuprofen together; add oral morphine if inadequate.");
        if (a < 12 || g("osa")) L.push("NO codeine or tramadol (" + (a < 12 ? "under 12" : "obesity/OSA/post-tonsillectomy") + ").");
        if (g("procedure")) L.push("Procedure: topical anaesthetic cream 30–60 min before, distraction, parent present" + (a < 1 ? ", oral sucrose/breastfeeding" : "") + ".");
        return L;
      });
    },
    facepaincalc(el, U) {
      build(el, U, "Facial pain triage", [["age", "Age (years)", "e.g. 55"], ["dur", "Duration of each attack (minutes; 0 if constant)", "e.g. 0"]], [["tooth", "Tooth pain with hot/cold or biting"], ["nasal", "Nasal blockage/discharge after a cold"], ["jaw", "Pain in front of ear, worse chewing, clicking"], ["shock", "Electric-shock pains triggered by touch/eating"], ["auto", "Tearing, red eye, runny nose, restlessness"], ["gca", "Jaw claudication, scalp tenderness or visual symptoms"], ["redeye", "Red painful eye with halos/vomiting"], ["swell", "Facial swelling with fever or trismus"], ["numb", "Numbness or cranial nerve deficit"]], (v, g) => {
        const a = v("age"), d = v("dur"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(d) || d < 0 || d > 10000) return null;
        if (g("gca") || (a >= 50 && g("jaw") && g("gca"))) L.push("URGENT: possible giant cell arteritis — ESR/CRP today, start prednisolone 40–60 mg (60 if visual symptoms), fast-track referral.");
        if (g("redeye")) L.push("URGENT: possible acute angle-closure glaucoma — same-day ophthalmology.");
        if (g("swell")) L.push("Spreading infection (dental/orbital): urgent drainage, antibiotics; airway if trismus/floor-of-mouth swelling.");
        if (g("numb")) L.push("Numbness/cranial nerve signs: MRI and ENT/neurology — exclude tumour (nasopharyngeal, skull base) or MS.");
        if (g("shock") && d > 0 && d < 2) L.push("Trigeminal neuralgia pattern: carbamazepine; MRI " + (a < 40 ? "(young — exclude MS)" : "(exclude secondary cause)") + ".");
        else if (g("shock")) L.push("Shock-like pain: trigeminal neuralgia likely (attacks usually seconds) — carbamazepine, MRI.");
        if (g("auto") && d >= 15 && d <= 180) L.push("Cluster headache pattern: high-flow oxygen 100% 12–15 L/min, SC sumatriptan; verapamil prevention (specialist).");
        if (g("tooth")) L.push("Dental cause likely: dental review (pulpitis/abscess); analgesia; antibiotics only for spreading infection.");
        if (g("nasal")) L.push("Acute rhinosinusitis likely: saline, analgesia; antibiotics only if > 10 days, worsening or severe.");
        if (g("jaw")) L.push("Temporomandibular disorder likely: soft diet, NSAID, jaw exercises, splint for bruxism.");
        if (!L.length) L.push("No clear pattern: dental exam, consider migraine, persistent idiopathic facial pain (diagnosis of exclusion), referred cardiac pain if exertional.");
        return L;
      });
    },
    dapitcalc(el, U) {
      build(el, U, "Antiplatelet planner", [["age", "Age (years)", "e.g. 64"], ["weeks", "Weeks since event/PCI", "e.g. 2"]], [["acs", "Acute coronary syndrome (± PCI)"], ["ccs", "Elective PCI for chronic coronary syndrome"], ["stroke", "Minor stroke (NIHSS ≤ 3) or high-risk TIA"], ["oac", "Needs oral anticoagulant (AF, VTE)"], ["hbr", "High bleeding risk (prior major bleed, CKD, anaemia, age ≥ 75, cancer)"], ["prior", "Prior stroke/TIA (for prasugrel)"], ["primary", "No vascular disease (primary prevention)"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (g("primary") && !g("acs") && !g("ccs") && !g("stroke")) { L.push("Primary prevention: aspirin NOT routinely recommended (bleeding ≥ benefit); focus on BP, lipids, smoking."); return L; }
        if (g("oac") && (g("acs") || g("ccs"))) {
          L.push("OAC + PCI: triple therapy (OAC + aspirin + clopidogrel) ≤ 1 week (up to 30 days if high thrombotic risk), then OAC + clopidogrel to " + (g("acs") ? "12" : "6") + " months, then OAC alone.");
        } else if (g("acs")) {
          const dur = g("hbr") ? "1–3 months then single antiplatelet" : "12 months";
          L.push("ACS: aspirin 75 mg + " + (g("hbr") || a >= 75 ? "clopidogrel 75 mg" : g("prior") ? "ticagrelor 90 mg bd (prasugrel contraindicated)" : "ticagrelor 90 mg bd or prasugrel 10 mg") + " for " + dur + "; aspirin (or P2Y12) lifelong after.");
          if (w < 52 && !g("hbr")) L.push("Week " + w + " of DAPT: do not stop without cardiology advice; postpone elective surgery.");
        } else if (g("ccs")) L.push("Elective PCI: aspirin + clopidogrel for " + (g("hbr") ? "1–3" : "6") + " months, then single antiplatelet lifelong.");
        if (g("stroke") && !g("oac")) L.push("Minor stroke/high-risk TIA: aspirin + clopidogrel (loading 300 mg) for 21 days, then clopidogrel 75 mg alone" + (w > 3 ? " (21-day window has passed — single agent now)." : "."));
        if (g("oac") && g("stroke")) L.push("Cardioembolic stroke on OAC: anticoagulant alone (no routine antiplatelet).");
        if (!g("acs") && !g("ccs") && !g("stroke")) L.push("Select the indication (ACS, elective PCI, minor stroke/TIA, or primary prevention). Established vascular disease without recent event: aspirin 75 mg (or clopidogrel) lifelong.");
        L.push("GI protection: PPI (pantoprazole preferred with clopidogrel) with DAPT or if age > 65/ulcer history/steroids/OAC.");
        if (g("prior")) L.push("Prior stroke/TIA: avoid prasugrel.");
        return L;
      });
    },
    opioidconvcalc(el, U) {
      build(el, U, "Opioid conversion (oral morphine equivalent)", [["pom", "Oral morphine (mg/24 h)", "e.g. 60"], ["scm", "SC/IV morphine (mg/24 h)", "e.g. 0"], ["oxy", "Oral oxycodone (mg/24 h)", "e.g. 0"], ["fent", "Fentanyl patch (µg/h)", "e.g. 0"], ["tram", "Oral tramadol or codeine (mg/24 h)", "e.g. 0"], ["egfr", "eGFR (mL/min)", "e.g. 70"]], [["switch", "Switching to a different opioid (not just route)"], ["frail", "Frail / elderly"]], (v, g) => {
        const pm = v("pom"), sm = v("scm"), ox = v("oxy"), fe = v("fent"), tr = v("tram"), e = v("egfr"), L = [];
        if (![pm, sm, ox, fe, tr].every(x => n(x) && x >= 0 && x <= 5000) || !n(e) || e < 0 || e > 200) return null;
        const ome = pm + sm * 2 + ox * 1.5 + fe * 2.7 + tr * 0.1;
        if (ome <= 0) { L.push("Opioid-naive: oral morphine IR 2.5–5 mg every 4 h as needed (" + (g("frail") || e < 30 ? "start 1.25–2.5 mg; " : "") + "with laxative and antiemetic available)."); return L; }
        L.push("Total ≈ " + Math.round(ome) + " mg oral morphine equivalent (OME)/24 h.");
        const red = g("switch") ? (g("frail") ? 0.5 : 0.7) : 1;
        if (g("switch")) L.push("Switching drugs: reduce by " + Math.round((1 - red) * 100) + "% for incomplete cross-tolerance → target ≈ " + Math.round(ome * red) + " mg OME.");
        const t = ome * red;
        L.push("Equivalents: SC morphine " + Math.round(t / 2) + " mg/24 h; oral oxycodone " + Math.round(t / 1.5) + " mg/24 h; SC oxycodone ≈ " + Math.round(t / 3) + " mg/24 h; fentanyl patch ≈ " + Math.round(t / 2.7) + " µg/h (nearest patch, opioid-tolerant & stable only).");
        L.push("Breakthrough dose: " + Math.round(ome / 10) + "–" + Math.round(ome / 6) + " mg oral morphine (1/10–1/6 of 24-h dose), or equivalent.");
        if (e < 30) L.push("eGFR " + e + ": avoid morphine (metabolite accumulation) — prefer reduced oxycodone, fentanyl/alfentanil; specialist advice.");
        L.push("Always co-prescribe laxative (stimulant + softener); review within 24–72 h; watch for toxicity (myoclonus, pinpoint pupils, drowsiness).");
        return L;
      });
    }
  });
})();
