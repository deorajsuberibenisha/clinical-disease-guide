/* N-287 calculators for 9 earlier-drafted chapters (cerebral palsy, C. difficile, epididymo-orchitis, hantavirus, hydrocele/varicocele, paronychia, pediculosis, plantar fasciitis, tularaemia). Logic recalled from GMFCS (Palisano 2008), IDSA/SHEA 2021 C. difficile, BASHH 2020 epididymo-orchitis, CDC hantavirus/tularaemia, EAU varicocele, NICE CKS paronychia/head lice/plantar fasciitis. */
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
    cpalsycalc(el, U) {
      build(el, U, "Cerebral palsy GMFCS and care planner", [["age", "Age (years)", "e.g. 6"], ["gm", "GMFCS level (1–5)", "e.g. 3"]], [["sz", "Seizures"], ["feed", "Feeding difficulty/weight faltering/aspiration"], ["hip", "Hip migration risk (not X-rayed in 12 months)"], ["spas", "Spasticity limiting function or causing pain"], ["comm", "Communication difficulty"], ["drool", "Drooling"], ["const", "Constipation"]], (v, g) => {
        const a = v("age"), l = v("gm"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(l) || l < 1 || l > 5 || l % 1) return null;
        const d = ["", "walks without limitations", "walks with limitations", "walks with a hand-held mobility device", "self-mobility limited; powered mobility", "transported in a manual wheelchair"][l];
        L.push("GMFCS " + l + ": " + d + ".");
        if (l >= 3) L.push("Hip surveillance: pelvic X-ray every 6–12 months (migration percentage); orthopaedic referral if > 30–40%.");
        else if (g("hip")) L.push("Hip X-ray now (surveillance overdue).");
        if (l >= 4) L.push("Higher risk: scoliosis, osteopenia (vitamin D), aspiration pneumonia, pain — 24-hour postural care.");
        if (g("feed")) L.push("Feeding: SLP swallow assessment, dietitian; consider gastrostomy if unsafe swallow/poor growth.");
        if (g("spas")) L.push("Spasticity: physiotherapy, orthoses; botulinum toxin for focal; baclofen/selective dorsal rhizotomy specialist.");
        if (g("sz")) L.push("Epilepsy (common): EEG, antiseizure medication, rescue plan.");
        if (g("comm")) L.push("Communication: AAC assessment; check hearing and vision.");
        if (g("drool")) L.push("Drooling: positioning, glycopyrronium, botulinum toxin to salivary glands.");
        if (g("const")) L.push("Constipation: fluids, fibre, osmotic laxative.");
        L.push("Multidisciplinary team; school support; carer respite.");
        return L;
      });
    },
    cdiffcalc(el, U) {
      build(el, U, "C. difficile severity and treatment", [["wbc", "White cell count (×10⁹/L)", "e.g. 16"], ["cr", "Creatinine (µmol/L)", "e.g. 140"], ["ep", "Number of previous episodes in 12 months", "e.g. 0"]], [["shock", "Hypotension/shock"], ["ileus", "Ileus or toxic megacolon"], ["lact", "Lactate > 2.2 mmol/L"], ["abx", "Still on precipitating antibiotic"]], (v, g) => {
        const w = v("wbc"), c = v("cr"), e = v("ep"), L = [];
        if (!n(w) || w < 0 || w > 200 || !n(c) || c < 10 || c > 2000 || !n(e) || e < 0 || e > 10 || e % 1) return null;
        const fulm = g("shock") || g("ileus") || g("lact"), sev = w > 15 || c > 133;
        L.push(fulm ? "FULMINANT CDI." : sev ? "SEVERE CDI (WBC > 15 or creatinine > 133 µmol/L)." : "Non-severe CDI.");
        if (fulm) L.push("Oral vancomycin 500 mg qds (rectal if ileus) + IV metronidazole 500 mg tds; urgent surgical review (colectomy/diverting ileostomy); ICU.");
        else if (e >= 1) L.push("RECURRENCE (" + e + " prior): fidaxomicin (or extended/pulsed vancomycin); consider bezlotoxumab; " + (e >= 2 ? "faecal microbiota transplant." : "FMT if further recurrence."));
        else L.push("First episode: fidaxomicin 200 mg bd 10 days (preferred) or oral vancomycin 125 mg qds 10 days; metronidazole only if neither available (non-severe).");
        if (g("abx")) L.push("Stop the precipitating antibiotic if possible.");
        L.push("Contact precautions, soap-and-water hand hygiene (alcohol does not kill spores); stop PPIs if not needed; avoid antimotility drugs.");
        return L;
      });
    },
    hantacalc(el, U) {
      build(el, U, "Hantavirus triage", [["plt", "Platelets (×10⁹/L)", "e.g. 80"], ["cr", "Creatinine (µmol/L)", "e.g. 180"], ["spo2", "SpO2 (%)", "e.g. 95"]], [["rodent", "Rodent exposure (grain stores, cleaning sheds, fields)"], ["fever", "Fever, myalgia, headache"], ["oligo", "Oliguria/proteinuria"], ["haem", "Bleeding/petechiae"], ["resp", "Cough/breathlessness/pulmonary oedema"], ["hypo", "Hypotension"]], (v, g) => {
        const p = v("plt"), c = v("cr"), s = v("spo2"), L = [];
        if (!n(p) || p < 0 || p > 1500 || !n(c) || c < 10 || c > 3000 || !n(s) || s < 40 || s > 100) return null;
        const sus = g("rodent") && g("fever") && (p < 150 || c > 110 || g("resp"));
        L.push(sus ? "Hantavirus suspected — send serology/PCR; notify public health; also test for leptospirosis, scrub typhus and dengue." : "Hantavirus less likely from entries — consider leptospirosis, scrub typhus, dengue, malaria.");
        if (g("resp") || s < 92 || g("hypo")) L.push("Cardiopulmonary syndrome features: ICU now — cautious fluids, early vasopressors, oxygen/ventilation, ECMO referral if available.");
        if (c > 300 || g("oligo")) L.push("HFRS renal phase (creatinine " + c + "): fluid balance, dialysis if indicated; expect polyuric phase.");
        if (p < 50 || g("haem")) L.push("Thrombocytopenia " + p + "/bleeding: monitor; platelets if bleeding.");
        L.push("Supportive care; ribavirin may help early HFRS (specialist). Prevention: rodent control, wet-mop (not sweep) droppings.");
        return L;
      });
    },
    tularcalc(el, U) {
      build(el, U, "Tularaemia treatment planner", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"]], [["ulcer", "Ulcer + regional lymphadenopathy (ulceroglandular)"], ["pneum", "Pneumonia"], ["typh", "Typhoidal/systemic, very ill"], ["mening", "Meningitis"], ["preg", "Pregnant"], ["expo", "Rabbit/rodent handling, tick bite or contaminated water"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 2 || w > 250) return null;
        const severe = g("pneum") || g("typh") || g("mening");
        L.push((g("expo") ? "Exposure compatible. " : "") + "Send serology/PCR; warn laboratory (biohazard — culture risk).");
        if (severe) L.push("SEVERE: gentamicin 5 mg/kg/day IV (≈ " + Math.round(w * 5) + " mg) or streptomycin, 10 days" + (g("mening") ? "; meningitis: add ciprofloxacin/chloramphenicol (specialist)." : "."));
        else if (a < 18) L.push("Mild (child): ciprofloxacin 15 mg/kg bd (max 400 mg, ≈ " + Math.min(Math.round(w * 15), 400) + " mg) 10 days, or gentamicin.");
        else L.push("Mild: ciprofloxacin 500 mg bd for 10 days or doxycycline 100 mg bd for 14–21 days.");
        if (g("preg")) L.push("Pregnancy: gentamicin or ciprofloxacin (benefit outweighs risk); avoid doxycycline.");
        if (g("ulcer")) L.push("Suppurative node may need drainage.");
        L.push("No person-to-person spread; notify public health.");
        return L;
      });
    },
    epiorchcalc(el, U) {
      build(el, U, "Acute scrotal pain: epididymo-orchitis vs torsion", [["age", "Age (years)", "e.g. 28"], ["hrs", "Hours since onset", "e.g. 48"]], [["sudden", "Sudden severe onset"], ["vomit", "Nausea/vomiting"], ["high", "High-riding/horizontal testis or absent cremasteric reflex"], ["dys", "Dysuria/urethral discharge"], ["sti", "STI risk (new partner)"], ["anal", "Insertive anal sex"], ["luts", "LUTS, recent catheter/instrumentation"], ["fever", "Fever, swelling, gradual onset"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 720) return null;
        const tor = g("sudden") || g("high") || (g("vomit") && a < 25);
        if (tor) { L.push("TORSION cannot be excluded — urgent urology/surgical exploration (do not wait for ultrasound); best salvage < 6 h."); }
        if (a < 18 && !tor) L.push("Child/adolescent: torsion and torsion of appendix testis more likely than infection — urgent surgical assessment.");
        if (!tor || g("fever")) {
          L.push("Investigations: first-void urine NAAT for gonorrhoea/chlamydia, MSU culture, urine dipstick.");
          if (g("sti") || g("dys") || (a < 35 && !g("luts"))) L.push("STI-related likely: ceftriaxone 1 g IM single dose + doxycycline 100 mg bd 10–14 days; partner notification" + (g("anal") ? "; enteric organisms also possible — ofloxacin/levofloxacin regimen per BASHH." : "."));
          if (g("luts") || a >= 35) L.push("Enteric organisms likely: ofloxacin 200 mg bd or levofloxacin 500 mg daily for 10–14 days (per culture); investigate urinary tract.");
        }
        L.push("Scrotal support, analgesia; review in 3 days — if no improvement, reassess (abscess, tumour, TB, mumps).");
        return L;
      });
    },
    scrotswcalc(el, U) {
      build(el, U, "Scrotal swelling: hydrocele vs varicocele planner", [["age", "Age (years)", "e.g. 30"], ["size", "Testicular volume difference (%) or 0", "e.g. 25"]], [["trans", "Transilluminates, and you can get above it"], ["bag", "'Bag of worms', larger on standing, reduces lying"], ["right", "Right-sided or non-reducing varicocele"], ["pain", "Dragging pain"], ["infert", "Subfertility"], ["firm", "Hard testicular mass / testis not palpable"], ["inf", "Infant with communicating (fluctuating) hydrocele"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s < 0 || s > 100) return null;
        if (g("firm")) L.push("Testis not felt separately or hard mass: urgent ultrasound — exclude tumour (hydrocele can be secondary).");
        if (g("trans")) {
          if (a < 2 || g("inf")) L.push("Infant hydrocele: most resolve by 1–2 years; refer if persists > 2 years, large/tense, or inguinal hernia.");
          else L.push("Adult hydrocele: ultrasound to confirm normal testis; surgery (Jaboulay/Lord) if symptomatic; avoid aspiration alone (recurs).");
        }
        if (g("bag")) {
          L.push("Varicocele: ultrasound grading; usually left-sided.");
          if (g("right")) L.push("Right-sided, new in older man or non-reducing: imaging for renal/retroperitoneal mass.");
          if ((a < 21 && s >= 20) || g("pain") || g("infert")) L.push("Treatment indicated (" + [a < 21 && s >= 20 ? "adolescent testicular volume deficit ≥ 20%" : "", g("pain") ? "pain" : "", g("infert") ? "subfertility with abnormal semen" : ""].filter(Boolean).join(", ") + "): microsurgical ligation or embolisation.");
          else L.push("Asymptomatic: reassure, scrotal support, review.");
        }
        if (!L.length) L.push("Tick findings to classify the swelling.");
        return L;
      });
    },
    parocalc(el, U) {
      build(el, U, "Paronychia planner", [["days", "Duration (days)", "e.g. 3"]], [["abscess", "Fluctuant pus collection"], ["wet", "Wet work, frequent hand washing"], ["diab", "Diabetes/immunosuppression"], ["spread", "Spreading cellulitis/lymphangitis/fever"], ["herpes", "Vesicles (herpetic whitlow)"], ["drug", "On retinoids, EGFR inhibitors or antiretrovirals"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 3650) return null;
        const chronic = d >= 42;
        if (g("herpes")) { L.push("Herpetic whitlow: do NOT incise; aciclovir if early/severe; cover lesion."); return L; }
        if (!chronic) {
          L.push(g("abscess") ? "Acute paronychia with pus: lift the nail fold off the nail to let the pus out (no skin incision), send pus for culture, wick 24–48 h, then soaks. Antibiotic if cellulitis spreads beyond the fold, or diabetes." : "Acute paronychia without pus: warm soaks 3–4×/day and oral cloxacillin or cefalexin 500 mg 6-hourly (adult) for 5–7 days; review in 2–3 days.");
          if (g("spread") || g("diab")) L.push("Oral cloxacillin or cefalexin 500 mg 6-hourly (adult) for 5–7 days. Penicillin allergy: cotrimoxazole. Finger-sucking or bite: co-amoxiclav.");
        } else {
          L.push("Chronic paronychia (> 6 weeks): irritant/eczema — keep dry, cotton-under-rubber gloves, emollients; potent topical steroid ± topical antifungal.");
          if (g("drug")) L.push("Drug-induced: discuss with prescriber; topical steroid, silver nitrate for granulation.");
          L.push("Persistent single-digit chronic paronychia: biopsy to exclude squamous cell carcinoma/melanoma.");
        }
        if (g("wet")) L.push("Reduce wet work and hand washing exposure.");
        return L;
      });
    },
    licecalc(el, U) {
      build(el, U, "Head lice treatment planner", [["age", "Age (years)", "e.g. 7"]], [["live", "Live louse seen on wet combing"], ["eggs", "Only nits/eggs seen"], ["fail", "Two previous treatments failed"], ["preg", "Pregnant/breastfeeding"], ["scalp", "Broken or infected scalp skin"], ["asthma", "Asthma/eczema"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        if (!g("live")) { L.push(g("eggs") ? "Nits alone do not confirm active infestation — detection combing; treat only if a live louse is found." : "No live louse: no treatment; detection comb if itchy."); return L; }
        if (a < 0.5) L.push("Infant < 6 months: wet combing only (or specialist advice).");
        else L.push("Options: dimeticone 4% (2 applications 7 days apart) or wet combing with conditioner on days 1, 5, 9, 13 (and 17); check all household contacts and treat only those infested.");
        if (g("fail")) L.push("Failure: check technique and reinfestation; switch class (e.g. dimeticone ↔ isopropyl myristate/malathion) or bug-busting combing.");
        if (g("preg")) L.push("Pregnancy/breastfeeding: dimeticone or wet combing.");
        if (g("scalp")) L.push("Infected scalp: treat impetigo; avoid alcohol-based products.");
        if (g("asthma")) L.push("Asthma/eczema: avoid alcohol-based lotions and sprays.");
        L.push("Detection comb 2–3 days after treatment ends; no need to exclude child from school.");
        return L;
      });
    },
    heelpaincalc(el, U) {
      build(el, U, "Plantar heel pain planner", [["mo", "Duration (months)", "e.g. 4"], ["bmi", "BMI (kg/m²)", "e.g. 31"]], [["first", "Pain on first steps in morning/after rest"], ["med", "Tender medial calcaneal tubercle"], ["squeeze", "Pain on calcaneal squeeze / runner"], ["burn", "Burning/numbness, Tinel positive"], ["infl", "Inflammatory back pain, enthesitis elsewhere"], ["night", "Night/rest pain, systemic symptoms"]], (v, g) => {
        const m = v("mo"), b = v("bmi"), L = [];
        if (!n(m) || m < 0 || m > 240 || !n(b) || b < 10 || b > 80) return null;
        if (g("night")) L.push("RED FLAG: night/rest pain or systemic features — X-ray/MRI (tumour, infection).");
        if (g("squeeze")) L.push("Calcaneal stress fracture possible: rest, MRI if X-ray normal.");
        if (g("burn")) L.push("Tarsal tunnel/nerve entrapment: nerve conduction, footwear, refer if persistent.");
        if (g("infl")) L.push("Inflammatory enthesitis: check for spondyloarthritis (HLA-B27, CRP, rheumatology).");
        if (g("first") || g("med")) {
          L.push("Plantar fasciitis: plantar-fascia and calf stretching, supportive cushioned footwear, heel cups/insoles, activity modification, paracetamol/short NSAID.");
          if (b >= 30) L.push("BMI " + b + ": weight loss helps.");
          if (m >= 3) L.push("Persistent > 3 months: podiatry/physiotherapy, night splints, taping; extracorporeal shockwave therapy; steroid injection short-term only (fat-pad atrophy, rupture risk).");
          if (m >= 12) L.push("> 12 months refractory: orthopaedic/foot surgeon referral; imaging to confirm.");
        }
        if (!L.length) L.push("Tick features to localise heel pain.");
        L.push("Most cases resolve within 12 months.");
        return L;
      });
    }
  });
})();
