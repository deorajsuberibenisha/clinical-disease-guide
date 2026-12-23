/* Calculators for batch N-204 (23 Dec 2026): hsvcalc, wartscalc, adultvax, opioidcalc, cfscalc.
   Sources as named on each page: BASHH/RCOG 2024 HSV; BASHH 2024 warts; CDC adult schedule;
   ESMO 2018 / WHO cancer pain; Rockwood CFS / ICFSR frailty. */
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

    hsvcalc(el, U) {
      build(el, U, "Genital herpes treatment helper", [["rec", "Recurrences in past year", "e.g. 7"], ["ga", "Weeks pregnant (0 if not)", "e.g. 0"]],
        [["first", "First clinical episode"], ["hiv", "HIV / immunosuppressed"], ["ret", "Unable to pass urine"], ["neuro", "Headache, neck stiffness, confusion"], ["high", "Pregnancy: high-risk (e.g. HIV, frequent recurrences)"]],
        (v, g) => {
          const r = v("rec"), ga = v("ga"), L = [];
          if ((!isNaN(r) && (r < 0 || r > 60)) || (!isNaN(ga) && (ga < 0 || ga > 43))) return null;
          if (g("neuro")) L.push("<b>Neurological features: admit — IV aciclovir, consider meningitis/encephalitis work-up.</b>");
          if (g("ret")) L.push("<b>Urinary retention: catheterise (suprapubic preferred) and treat.</b>");
          if (g("first")) L.push(`First episode: aciclovir 400 mg TDS for ${g("hiv") ? "10" : "5"} days (extend if new lesions); saline bathing, analgesia, topical anaesthetic.`);
          else if (!isNaN(r)) L.push(r >= 6 ? "≥ 6 recurrences/year: offer suppressive aciclovir 400 mg BD; review after 12 months." : "Recurrences: episodic aciclovir 800 mg TDS for 2 days at prodrome, or supportive care.");
          if (!isNaN(ga) && ga > 0) {
            if (g("first") && ga >= 28) L.push("<b>First episode in third trimester: treat and offer caesarean (especially within 6 weeks of delivery); inform neonatal team.</b>");
            L.push(`Pregnancy: suppressive aciclovir (or valaciclovir) from ${g("high") ? "22" : "32"} weeks${ga >= (g("high") ? 22 : 32) ? " — start now" : ""}.`);
          }
          if (!L.length) L.push("Tick episode type or enter recurrences.");
          L.push("Offer HIV, syphilis, chlamydia and gonorrhoea testing.");
          return L;
        });
    },

    wartscalc(el, U) {
      build(el, U, "Anogenital warts treatment helper", [["n", "Number of warts", "e.g. 4"], ["wk", "Weeks of current treatment", "e.g. 8"], ["red", "Reduction in wart volume so far (%)", "e.g. 30"]],
        [["ker", "Keratinised (hard) warts"], ["preg", "Pregnant / may be pregnant"], ["atyp", "Pigmented, ulcerated, indurated or bleeding"], ["imm", "HIV / immunosuppressed"], ["child", "Child"], ["imiq", "Currently on imiquimod"]],
        (v, g) => {
          const n = v("n"), w = v("wk"), rd = v("red"), L = [];
          if ((!isNaN(n) && (n < 0 || n > 500)) || (!isNaN(w) && (w < 0 || w > 100)) || (!isNaN(rd) && (rd < 0 || rd > 100))) return null;
          if (g("atyp")) L.push("<b>Atypical lesion: biopsy to exclude intraepithelial neoplasia/cancer.</b>");
          if (g("child")) L.push("<b>Child: safeguarding assessment (consider non-sexual transmission too).</b>");
          if (g("preg")) L.push("Pregnancy: avoid podophyllotoxin and imiquimod; use cryotherapy or excision.");
          else if (g("ker")) L.push("Keratinised warts: cryotherapy (weekly), excision or electrocautery.");
          else L.push(!isNaN(n) && n > 10 ? "Many soft warts: imiquimod or podophyllotoxin; consider ablation." : "Soft warts: podophyllotoxin (cycles) or imiquimod.");
          if (g("imiq") && !isNaN(w) && w >= 8 && !isNaN(rd) && rd < 50) L.push("<b>&lt; 50% reduction at 8 weeks on imiquimod: switch treatment.</b>");
          else if (!isNaN(w) && w >= 4 && !isNaN(rd) && rd < 50 && !g("imiq")) L.push("Poor response: change modality or combine with ablation.");
          if (g("imm")) L.push("Immunosuppressed: refractory warts common — low threshold for biopsy and specialist care.");
          L.push("STI screen (HIV, syphilis); HPV vaccination if eligible.");
          return L;
        });
    },

    adultvax(el, U) {
      build(el, U, "Adult vaccines due (CDC-based, adapt locally)", [["age", "Age (years)", "e.g. 67"], ["td", "Years since last Td/Tdap", "e.g. 12"], ["ga", "Weeks pregnant (0 if not)", "e.g. 0"]],
        [["imm", "Immunocompromised (incl. HIV, steroids, chemo)"], ["chronic", "Chronic heart/lung/liver/kidney disease or diabetes"], ["asplenia", "Asplenia"], ["hcw", "Health worker"], ["nohbv", "Not vaccinated against hepatitis B"], ["nommr", "No MMR/measles immunity"], ["pcv", "Already had PCV20/PCV21"]],
        (v, g) => {
          const a = v("age"), t = v("td"), ga = v("ga"), L = [];
          if ((!isNaN(a) && (a < 18 || a > 110)) || (!isNaN(t) && (t < 0 || t > 100)) || (!isNaN(ga) && (ga < 0 || ga > 43))) return null;
          if (isNaN(a)) { L.push("Enter age."); return L; }
          const preg = !isNaN(ga) && ga > 0;
          L.push("Influenza: annually.");
          if (preg) L.push(`Pregnancy: Tdap (ideally 27–36 weeks${ga >= 27 && ga <= 36 ? " — now" : ""}), influenza; RSV vaccine per local policy (32–36 weeks).`);
          else if (isNaN(t) || t >= 10) L.push("Td/Tdap booster due (≥ 10 years or unknown).");
          if ((a >= 50 || g("chronic") || g("imm") || g("asplenia")) && !g("pcv")) L.push("Pneumococcal: PCV20 or PCV21 (or PCV15 then PPSV23).");
          if ((a >= 50 || (g("imm") && a >= 19)) && !preg) L.push("Recombinant zoster vaccine: 2 doses (2–6 months apart).");
          if (a >= 75 || (a >= 60 && (g("chronic") || g("imm")))) L.push("RSV vaccine: single dose (older adults).");
          if (g("nohbv") && (a < 60 || g("chronic") || g("hcw") || g("imm"))) L.push("Hepatitis B: 2–3-dose series; check anti-HBs in health workers.");
          if (a <= 26) L.push("HPV: catch-up to age 26 (shared decision to 45).");
          if (g("asplenia")) L.push("Asplenia: meningococcal ACWY + B, Hib.");
          if (g("nommr")) L.push(preg || g("imm") ? "<b>MMR is live: not in pregnancy/immunosuppression — defer.</b>" : "MMR: 2 doses if non-immune.");
          if (g("imm")) L.push("Immunocompromised: avoid live vaccines (MMR, varicella, yellow fever, live zoster).");
          return L;
        });
    },

    opioidcalc(el, U) {
      build(el, U, "Opioid equivalence and breakthrough dose", [["mo", "Oral morphine (mg/24 h)", "e.g. 60"], ["ox", "Oral oxycodone (mg/24 h)", "e.g. 0"], ["tr", "Oral tramadol (mg/24 h)", "e.g. 0"], ["cod", "Oral codeine (mg/24 h)", "e.g. 0"], ["fen", "Fentanyl patch (micrograms/h)", "e.g. 0"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 60"]],
        [["sc", "Needs subcutaneous route"], ["tox", "Myoclonus, hallucinations, drowsiness"], ["neuro", "Neuropathic features"], ["lax", "Laxative prescribed"]],
        (v, g) => {
          const mo = v("mo"), ox = v("ox"), tr = v("tr"), cd = v("cod"), fe = v("fen"), e = v("egfr"), L = [];
          const vals = [mo, ox, tr, cd, fe];
          if (vals.some(x => !isNaN(x) && (x < 0 || x > 5000)) || (!isNaN(e) && (e < 0 || e > 200))) return null;
          const ome = (isNaN(mo) ? 0 : mo) + (isNaN(ox) ? 0 : ox * 1.5) + (isNaN(tr) ? 0 : tr / 10) + (isNaN(cd) ? 0 : cd / 10) + (isNaN(fe) ? 0 : fe * 2.4);
          if (!ome) { L.push("Enter current opioid doses (opioid-naive: start IR morphine 2.5–5 mg 4-hourly PRN/regular)."); return L; }
          L.push(`Oral morphine equivalent ≈ <b>${Math.round(ome)} mg/24 h</b> (approximate ratios: oxycodone 1.5, tramadol/codeine 0.1, fentanyl patch µg/h × 2.4).`);
          L.push(`Breakthrough: IR oral morphine ≈ <b>${Math.max(2.5, Math.round(ome / 6 * 2) / 2)} mg</b> PRN (~1/6 of daily dose).`);
          if (g("sc")) L.push(`SC morphine ≈ ${Math.round(ome / 2)} mg/24 h via syringe driver (half oral); SC breakthrough ≈ ${Math.max(1, Math.round(ome / 12))} mg.`);
          if (!isNaN(e) && e < 30) L.push("<b>eGFR &lt; 30: avoid morphine/codeine/tramadol — use fentanyl or buprenorphine (or reduced oxycodone with specialist advice).</b>");
          if (g("tox")) L.push("<b>Opioid toxicity: reduce dose 25–50%, check renal function/hydration, consider switch; naloxone only for respiratory depression.</b>");
          if (g("neuro")) L.push("Neuropathic component: add gabapentinoid, amitriptyline or duloxetine; dexamethasone if nerve compression.");
          if (!g("lax")) L.push("<b>Prescribe a regular laxative (stimulant + softener).</b>");
          L.push("When switching opioids, reduce calculated dose by 25–50% for incomplete cross-tolerance.");
          return L;
        });
    },

    cfscalc(el, U) {
      build(el, U, "Clinical Frailty Scale (Rockwood) estimate", [["gait", "Gait speed over 4 m (m/s), optional", "e.g. 0.7"]],
        [["active", "Robust, exercises regularly"], ["symp", "Symptoms limit activity (slowed up, tired) but independent"], ["iadl", "Needs help with outside activities (shopping, finances, transport)"], ["bath", "Needs help with bathing / stairs"], ["padl", "Dependent for personal care (dressing, eating)"], ["bed", "Completely dependent / approaching end of life"], ["term", "Life expectancy &lt; 6 months (not otherwise frail)"], ["fall", "Falls in past year"], ["wtl", "Unintended weight loss"]],
        (v, g) => {
          const gs = v("gait"), L = [];
          if (!isNaN(gs) && (gs < 0 || gs > 3)) return null;
          let s = 0;
          if (g("term")) s = 9; else if (g("bed")) s = 8; else if (g("padl")) s = 7; else if (g("bath")) s = 6; else if (g("iadl")) s = 5; else if (g("symp")) s = 4; else if (g("active")) s = 2;
          if (!s) { L.push("Tick the description that best fits the person 2 weeks before illness."); if (!isNaN(gs)) L.push(gs < 0.8 ? "Gait speed &lt; 0.8 m/s: suggests frailty/sarcopenia." : "Gait speed ≥ 0.8 m/s."); return L; }
          const lab = { 2: "Well", 4: "Living with very mild frailty", 5: "Mild frailty", 6: "Moderate frailty", 7: "Severe frailty", 8: "Very severe frailty", 9: "Terminally ill" }[s];
          L.push(`<b>CFS ≈ ${s}: ${lab}.</b>`);
          if (s >= 5 && s <= 8) L.push("Frail: comprehensive geriatric assessment; resistance/balance exercise, protein, deprescribing, falls review, advance care planning.");
          if (s >= 7) L.push("Severe frailty: discuss ceilings of care and goals; palliative approach where appropriate.");
          if (s === 4) L.push("Very mild frailty: exercise and nutrition to prevent progression; review medications.");
          if (g("fall")) L.push("Falls: multifactorial falls assessment.");
          if (g("wtl")) L.push("Weight loss: nutrition screen (MUST), exclude depression, malignancy, thyroid.");
          if (!isNaN(gs) && gs < 0.8) L.push("Gait speed &lt; 0.8 m/s supports frailty/sarcopenia.");
          return L;
        });
    }
  });
})();
