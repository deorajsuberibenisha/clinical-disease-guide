/* N-283 calculators: atrcalc, aeficalc, catchupcalc, latexcalc, infrxcalc. Sources on each page (BSH/SHOT ATR, WHO AEFI 2018, WHO catch-up tables, WAO latex, ESMO infusion reactions). */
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
    atrcalc(el, U) {
      build(el, U, "Acute transfusion reaction tool", [["temp", "Temperature rise from baseline (°C)", "e.g. 1.2"], ["sbp", "Systolic BP (mmHg)", "e.g. 110"], ["min", "Minutes since transfusion started", "e.g. 30"]], [["itch", "Itch/urticaria only"], ["wheeze", "Wheeze, angioedema or stridor"], ["pain", "Loin/back/chest pain, rigors, dark urine"], ["dysp", "Breathlessness / hypoxia"], ["htn", "Hypertension, raised JVP, positive fluid balance"], ["plt", "Platelet transfusion / very high fever soon after start"]], (v, g) => {
        const t = v("temp"), s = v("sbp"), m = v("min"), L = [];
        if (!n(t) || t < -2 || t > 6 || !n(s) || s < 30 || s > 260 || !n(m) || m < 0 || m > 1440) return null;
        const severe = s < 90 || g("wheeze") || g("pain") || g("dysp") || t >= 2 || g("plt");
        if (!severe && (g("itch") || (t >= 1 && t < 2)) ) {
          L.push("MILD reaction (" + (g("itch") ? "itch/urticaria" : "isolated fever +" + t + " °C") + "): pause, check identity, " + (g("itch") ? "antihistamine" : "paracetamol") + "; restart slowly with close observation if stable.");
          return L;
        }
        if (!severe) { L.push("No reaction criteria met — continue with routine observations."); return L; }
        L.push("STOP transfusion; keep line open with saline (new set); bedside identity check; ABC; do NOT restart; inform transfusion lab; return unit.");
        if (g("wheeze") || (s < 90 && g("itch"))) L.push("Anaphylaxis: IM adrenaline 0.5 mg (adult), oxygen, fluids; consider IgA deficiency.");
        if (g("pain")) L.push("Suspected ACUTE HAEMOLYTIC (ABO) reaction: fluids for urine output > 1 mL/kg/h, DAT, LDH, haptoglobin, bilirubin, coagulation (DIC); alert lab immediately — another patient may be at risk.");
        if (g("dysp") && g("htn")) L.push("TACO likely: sit up, oxygen, IV furosemide; NT-proBNP (rise > 1.5× supports); CXR.");
        else if (g("dysp")) L.push("TRALI possible (≤ 6 h, hypoxia, infiltrates, often hypotension): oxygen/ventilation, avoid diuretics if hypovolaemic; CXR, echo.");
        if (g("plt") || t >= 2) L.push("Possible bacterial contamination: blood cultures from patient and unit, broad-spectrum antibiotics.");
        L.push("Report to hospital transfusion team and haemovigilance.");
        return L;
      });
    },
    aeficalc(el, U) {
      build(el, U, "AEFI assessment tool", [["hrs", "Hours since vaccination", "e.g. 24"], ["temp", "Temperature (°C)", "e.g. 38.2"]], [["local", "Local pain/swelling/redness"], ["ana", "Urticaria with breathing difficulty, hypotension or collapse"], ["faint", "Fainting/dizziness at vaccination (adolescent)"], ["seiz", "Seizure"], ["hhe", "Limp, pale, unresponsive episode"], ["abd", "Infant colicky pain, vomiting, red jelly stool (after rotavirus)"], ["bleed", "Petechiae/bruising"], ["abscess", "Abscess/lymphadenitis at site"], ["cluster", "Several similar events after same session/batch"], ["death", "Hospitalisation, disability or death"]], (v, g) => {
        const h = v("hrs"), t = v("temp"), L = [];
        if (!n(h) || h < 0 || h > 2160 || !n(t) || t < 34 || t > 43) return null;
        if (g("ana")) L.push("ANAPHYLAXIS: IM adrenaline now, lie flat, oxygen, call help; serious AEFI — report.");
        if (g("faint") && !g("ana")) L.push("Immunisation stress-related response (syncope): lie down, reassure; vaccinate seated in future.");
        if (g("seiz")) L.push("Seizure: manage per protocol; " + (t >= 38 ? "likely febrile seizure (e.g. MMR day 7–10)" : "assess for other causes") + "; report.");
        if (g("hhe")) L.push("Hypotonic–hyporesponsive episode: supportive, usually full recovery; report.");
        if (g("abd")) L.push("Possible intussusception: urgent ultrasound and surgical review; report.");
        if (g("bleed")) L.push("Possible thrombocytopenia (e.g. MMR): FBC/platelets; report.");
        if (g("abscess")) L.push("Injection-site abscess/BCG lymphadenitis: assess technique/sterility; drain if fluctuant; report.");
        if (g("local") && !g("ana")) L.push("Local reaction: expected; cold compress, paracetamol if needed.");
        if (t >= 38 && !g("seiz")) L.push("Fever " + t + " °C: paracetamol, fluids; if > 48 h or unwell, look for coincidental infection.");
        const serious = g("ana") || g("seiz") || g("hhe") || g("abd") || g("bleed") || g("death") || g("cluster");
        L.push(serious ? "SERIOUS/CLUSTER: report promptly to the national immunisation programme; investigation + WHO causality assessment." : "Minor AEFI: record, reassure, continue schedule.");
        if (h <= 0.5 && !g("ana")) L.push("Within observation window: keep under observation for 15 minutes post-vaccination.");
        return L;
      });
    },
    catchupcalc(el, U) {
      build(el, U, "Catch-up planner", [["age", "Child's age (months)", "e.g. 30"], ["dtp", "Documented DTP-containing doses", "e.g. 1"], ["mmr", "Documented measles/MMR doses", "e.g. 0"], ["hepb", "Documented hepatitis B doses", "e.g. 1"]], [["norec", "No reliable records"], ["immuno", "Immunocompromised"], ["girl9", "Girl aged 9–14 (HPV)"], ["bcg", "No BCG scar/record"]], (v, g) => {
        const a = v("age"), d = v("dtp"), m = v("mmr"), hb = v("hepb"), L = [];
        if (!n(a) || a < 0 || a > 216 || !n(d) || d < 0 || d > 6 || !n(m) || m < 0 || m > 3 || !n(hb) || hb < 0 || hb > 4) return null;
        if (g("norec")) L.push("No reliable records: treat as unvaccinated; start age-appropriate schedule (serology selectively).");
        else L.push("Never restart — count documented doses.");
        const yrs = a / 12;
        const dneed = yrs >= 7 ? 3 : 3;
        if (d < dneed) L.push("DTP/Td: give " + (dneed - d) + " more primary dose(s) " + (yrs >= 7 ? "as Td/Tdap (age ≥ 7)" : "as DTP-containing (pentavalent/hexavalent)") + ", ≥ 4 weeks apart; boosters per schedule.");
        else L.push("DTP primary series complete — boosters per national schedule.");
        if (a >= 9) L.push(g("immuno") ? "MMR/measles: LIVE — avoid if severely immunocompromised (specialist)." : (m < 2 ? "Measles/MMR: give " + (2 - m) + " dose(s), ≥ 4 weeks apart; other live vaccines same day or ≥ 4 weeks apart." : "MMR complete."));
        if (hb < 3) L.push("Hepatitis B: give " + (3 - hb) + " more dose(s) (minimum intervals 4 weeks, then 8 weeks; ≥ 16 weeks from first).");
        if (yrs < 5) L.push("Under 5: Hib and PCV catch-up per age; polio (IPV/OPV) to complete series.");
        else L.push("Age ≥ 5: Hib/PCV not needed if healthy; complete polio series.");
        if (a > 8) L.push("Rotavirus: beyond upper age limit — do not give.");
        else if (a < 8) L.push("Rotavirus: give if within age limits (check national limits).");
        if (g("bcg") && !g("immuno")) L.push("BCG: give per national age policy if TB common (test first in older children where required).");
        if (g("girl9")) L.push("HPV: 1–2 doses per national programme.");
        L.push("Give all due vaccines today at separate sites; written schedule and reminder.");
        return L;
      });
    },
    latexcalc(el, U) {
      build(el, U, "Latex allergy assessment", [["min", "Minutes from latex contact to symptoms", "e.g. 15"]], [["urt", "Urticaria/itch at contact site"], ["resp", "Rhinitis, wheeze or asthma"], ["ana", "Anaphylaxis / hypotension"], ["derm", "Eczematous rash 24–72 h after glove use"], ["dry", "Dry, cracked hands without vesicles"], ["sb", "Spina bifida or multiple surgeries"], ["hcw", "Healthcare/rubber worker"], ["fruit", "Reactions to banana, avocado, kiwi or chestnut"]], (v, g) => {
        const m = v("min"), L = [];
        if (!n(m) || m < 0 || m > 10080) return null;
        const immed = (g("urt") || g("resp") || g("ana")) && m <= 120;
        if (g("ana")) L.push("ANAPHYLAXIS history: adrenaline auto-injector, medical alert, allergy referral.");
        if (immed) L.push("Likely TYPE I (IgE) latex allergy: latex-specific IgE ± components (Hev b 5, 6.01), skin prick (specialist); strict latex avoidance, flag records/theatre.");
        if (g("derm")) L.push("Delayed eczema: TYPE IV allergy to rubber accelerators — patch testing; accelerator-free gloves.");
        if (g("dry") && !immed && !g("derm")) L.push("Irritant contact dermatitis likely: emollients, glove liners, hand care.");
        if (g("sb") || g("hcw")) L.push("High-risk group: latex-free care pathway" + (g("hcw") ? "; occupational health review (powder-free latex-free gloves for colleagues)." : "."));
        if (g("fruit")) L.push("Latex–fruit syndrome: discuss avoidance of reacting foods.");
        if (!L.length) L.push("Tick features for an assessment.");
        return L;
      });
    },
    infrxcalc(el, U) {
      build(el, U, "Infusion reaction tool", [["sbp", "Systolic BP (mmHg)", "e.g. 115"], ["spo2", "SpO2 (%)", "e.g. 97"], ["dose", "Infusion number (1 = first dose)", "e.g. 1"]], [["flush", "Flushing, itch, rash"], ["rig", "Fever/rigors"], ["wheeze", "Wheeze, angioedema or throat tightness"], ["chest", "Chest/back pain"], ["vanc", "Vancomycin"], ["plat", "Platinum agent (carboplatin/oxaliplatin)"], ["recur", "Symptoms recurred after restarting"]], (v, g) => {
        const s = v("sbp"), o = v("spo2"), d = v("dose"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(o) || o < 50 || o > 100 || !n(d) || d < 1 || d > 100) return null;
        const g34 = s < 90 || o < 92 || g("wheeze") || g("recur");
        L.push("PAUSE/STOP infusion; ABC; vital signs.");
        if (g34) {
          L.push("Grade 3–4 / anaphylaxis: IM adrenaline 0.5 mg (adult), oxygen, IV fluids, salbutamol; tryptase at 1–2 h; do NOT rechallenge without specialist review (consider desensitisation).");
        } else {
          L.push("Grade 1–2: antihistamine (chlorphenamine IV) + paracetamol ± hydrocortisone; when resolved restart at HALF the previous rate, increase slowly.");
        }
        if (g("vanc")) L.push("Vancomycin infusion reaction: restart over ≥ 2 h (≤ 10 mg/min) after antihistamine — not true allergy.");
        if (g("plat") && d >= 6) L.push("Platinum after several cycles: IgE hypersensitivity likely — allergy referral, skin testing, desensitisation.");
        if (d === 1 && !g("plat")) L.push("First-dose reaction (cytokine-type, e.g. rituximab/taxane): usually less on later doses with premedication and slower rate.");
        L.push("Document and report to pharmacovigilance.");
        return L;
      });
    }
  });
})();
