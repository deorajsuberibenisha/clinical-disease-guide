/* N-267 calculators: picscalc, paraneocalc, healthanxietycalc, mrsacalc, parasomniacalc. Sources on each page (SCCM/NICE CG83, PNS-Care 2021, DSM-5-TR/ICD-11, IDSA MRSA 2011/SSTI 2014, AASM RBD 2023). */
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
    picscalc(el, U) {
      build(el, U, "PICS screen (after ICU)", [["hadsa", "HADS anxiety (0–21)", "e.g. 9"], ["hadsd", "HADS depression (0–21)", "e.g. 7"], ["pcl", "PCL-5 (0–80; 0 if not done)", "e.g. 30"], ["moca", "MoCA (0–30)", "e.g. 24"], ["walk", "6-minute walk (m; 0 if not done)", "e.g. 300"]], [["adl", "New dependence in daily activities"], ["swallow", "Swallowing or voice problems"], ["stridor", "Noisy breathing/stridor after tracheostomy or intubation"], ["work", "Unable to return to work/role"], ["carer", "Family carer distressed"]], (v, g) => {
        const a = v("hadsa"), d = v("hadsd"), p = v("pcl"), m = v("moca"), w = v("walk"), L = [];
        if (![a, d].every(x => n(x) && x >= 0 && x <= 21) || !n(p) || p < 0 || p > 80 || !n(m) || m < 0 || m > 30 || !n(w) || w < 0 || w > 1500) return null;
        const dom = [];
        if (g("adl") || (w > 0 && w < 400)) dom.push("PHYSICAL: physiotherapy/rehabilitation programme, OT" + (w > 0 && w < 400 ? " (6MWT " + w + " m — reduced)" : ""));
        if (m < 26) dom.push("COGNITIVE: MoCA " + m + " — cognitive rehabilitation, OT, memory aids; recheck at 6–12 months");
        if (a >= 8 || d >= 8) dom.push("MENTAL: HADS " + (a >= 8 ? "anxiety " + a + " " : "") + (d >= 8 ? "depression " + d : "") + " — psychological therapy ± SSRI");
        if (p >= 31) dom.push("PTSD likely (PCL-5 " + p + "): trauma-focused CBT or EMDR; ICU diary review");
        if (g("swallow")) dom.push("SLT: swallow and voice assessment");
        if (g("stridor")) dom.push("URGENT ENT: possible laryngotracheal stenosis");
        if (g("work")) dom.push("Vocational: phased return-to-work plan, fit note, social support");
        if (g("carer")) dom.push("PICS-F: carer assessment, support groups, psychology for family");
        if (!dom.length) L.push("No significant impairment on screening: give information, self-management plan, review at 12 months.");
        else dom.forEach(x => L.push(x + "."));
        L.push("Review medicines started in ICU (PPI, antipsychotics, sedatives) and deprescribe.");
        return L;
      });
    },
    paraneocalc(el, U) {
      build(el, U, "Paraneoplastic pointer", [["age", "Age (years)", "e.g. 62"], ["pack", "Smoking (pack-years)", "e.g. 30"]], [["siadh", "Euvolaemic hyponatraemia (SIADH)"], ["acth", "Hypokalaemic alkalosis with oedema/hypertension"], ["ca", "Hypercalcaemia with low PTH"], ["lems", "Proximal weakness improving with exercise, dry mouth, areflexia"], ["cereb", "Subacute severe cerebellar syndrome"], ["limbic", "Subacute memory loss, seizures, psychiatric change"], ["dm", "Dermatomyositis"], ["acan", "Sudden extensive acanthosis nigricans"], ["trous", "Migratory thrombophlebitis"]], (v, g) => {
        const a = v("age"), p = v("pack"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(p) || p < 0 || p > 200) return null;
        if (g("siadh")) L.push("SIADH: small-cell lung cancer — CT chest; fluid restriction/tolvaptan.");
        if (g("acth")) L.push("Ectopic ACTH: SCLC, carcinoid — cortisol, ACTH (very high), CT chest/abdomen.");
        if (g("ca")) L.push("Hypercalcaemia with suppressed PTH: PTHrP (squamous lung, head and neck, renal, breast) or calcitriol (lymphoma) — PTHrP, myeloma screen, CT.");
        if (g("lems")) L.push("LEMS: anti-VGCC; SCLC in ~50–60% — CT chest, PET if negative; repeat screening for 2 years.");
        if (g("cereb")) L.push("Cerebellar degeneration: anti-Yo (ovary/breast), anti-Hu (SCLC), anti-Tr (Hodgkin) — antibodies, CT CAP, mammogram, pelvic US.");
        if (g("limbic")) L.push("Limbic encephalitis: MRI, CSF, EEG; anti-Hu/Ma2 (SCLC/testis), NMDAR (ovarian teratoma), LGI1 (rarely tumour).");
        if (g("dm")) L.push("Dermatomyositis: cancer screen (CT CAP, gynaecological, colonoscopy, mammogram; PSA/testicular in men).");
        if (g("acan")) L.push("Malignant acanthosis nigricans: gastric adenocarcinoma — endoscopy.");
        if (g("trous")) L.push("Trousseau: pancreatic or other mucin-secreting adenocarcinoma — CT abdomen; LMWH.");
        if (!L.length) L.push("Select a syndrome to see likely tumours and tests.");
        if (p >= 20 && a >= 40) L.push("Heavy smoker: lung cancer (SCLC/squamous) is the leading suspect.");
        L.push("If initial search negative with a high-risk antibody: FDG-PET, then repeat screening every 6 months for 2–4 years.");
        return L;
      });
    },
    healthanxietycalc(el, U) {
      build(el, U, "Health anxiety screen", [["months", "Duration of worry (months)", "e.g. 8"], ["visits", "Health-related visits in past 6 months", "e.g. 6"]], [["preocc", "Preoccupied most days with having/getting a serious illness"], ["check", "Frequent body checking or online symptom searching"], ["reass", "Seeks reassurance, relief brief"], ["avoid", "Avoids doctors/health information"], ["somatic", "Distressing physical symptoms are prominent"], ["dep", "Low mood / anhedonia"], ["panic", "Panic attacks"], ["red", "New objective finding (weight loss, bleeding, mass, abnormal test)"]], (v, g) => {
        const m = v("months"), vi = v("visits"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(vi) || vi < 0 || vi > 200) return null;
        if (g("red")) L.push("New objective finding: assess and investigate on its merits — health anxiety does not protect against real disease.");
        const core = g("preocc") && (g("check") || g("reass") || g("avoid"));
        if (core && m >= 6) L.push((g("somatic") ? "Pattern fits somatic symptom disorder (with health anxiety)" : "Pattern fits illness anxiety disorder / hypochondriasis") + " (≥ 6 months).");
        else if (core) L.push("Health anxiety features < 6 months: likely reactive — explain, monitor, offer self-help CBT materials.");
        else L.push("Core features not met: consider other anxiety, depression, or reasonable concern.");
        if (core) {
          L.push("Plan: one named clinician, scheduled (not symptom-driven) visits, agree limits on tests, explain the checking–reassurance cycle.");
          L.push("CBT for health anxiety (face-to-face or internet-delivered) first line" + (vi >= 6 || g("dep") || g("panic") ? "; add SSRI (e.g. fluoxetine) given severity/comorbidity" : "") + ".");
        }
        if (g("dep")) L.push("Screen depression (PHQ-9) and suicide risk.");
        if (g("panic")) L.push("Comorbid panic disorder: include interoceptive exposure in CBT.");
        if (vi >= 6) L.push(vi + " visits in 6 months: high health-care use — coordinate care, avoid duplicate investigations.");
        return L;
      });
    },
    mrsacalc(el, U) {
      build(el, U, "MRSA treatment helper", [["size", "Abscess diameter (cm; 0 if none)", "e.g. 3"], ["egfr", "eGFR (mL/min)", "e.g. 80"], ["age", "Age (years)", "e.g. 40"]], [["cell", "Extensive surrounding cellulitis"], ["sys", "Fever/systemic features or sepsis"], ["immuno", "Immunosuppressed / diabetic"], ["site", "Face, hand or genital site"], ["bact", "MRSA in blood cultures"], ["pneum", "MRSA pneumonia"], ["recur", "Recurrent boils / household cases"], ["preg", "Pregnant"]], (v, g) => {
        const s = v("size"), e = v("egfr"), a = v("age"), L = [];
        if (!n(s) || s < 0 || s > 50 || !n(e) || e < 0 || e > 200 || !n(a) || a < 0 || a > 110) return null;
        if (g("bact")) L.push("MRSA BACTERAEMIA: IV vancomycin (AUC 400–600, levels" + (e < 60 ? "; renal dosing — eGFR " + e : "") + ") or daptomycin; remove lines/source; repeat cultures 48–72 h; echo (TTE ± TOE); ≥ 14 days (4–6 weeks if complicated); ID consult.");
        if (g("pneum")) L.push("MRSA pneumonia: vancomycin or linezolid — NOT daptomycin" + (g("recur") ? "; if necrotising/PVL, add toxin suppression (linezolid or clindamycin)" : "") + ".");
        if (s > 0) {
          const abx = s >= 2 || g("cell") || g("sys") || g("immuno") || g("site") || a < 1 || a > 75;
          L.push("Abscess: incision and drainage + culture" + (abx ? " PLUS antibiotic." : " — antibiotic often not required (small, uncomplicated); some trials show modest benefit."));
          if (abx && !g("sys")) {
            const opts = [];
            if (!(g("preg") || a < 8)) opts.push("doxycycline 100 mg bd");
            opts.push("co-trimoxazole 960 mg–1.92 g bd" + (g("preg") ? " (avoid in 1st trimester/near term)" : ""));
            opts.push("clindamycin 300–450 mg qds (if susceptible)");
            L.push("Oral 5–10 days: " + opts.join(" OR ") + ".");
          } else if (g("sys")) L.push("Systemic illness: IV vancomycin (or linezolid/teicoplanin) until improving.");
        }
        if (g("recur")) L.push("Recurrent: PVL testing; decolonise patient + household — nasal mupirocin bd 5 days + chlorhexidine 4% wash daily 5 days; wash towels/bedding; don't share razors.");
        if (!L.length) L.push("Enter abscess size or tick an infection type.");
        L.push("Contact precautions and hand hygiene; reserve vancomycin/linezolid (AWaRe Watch/Reserve).");
        return L;
      });
    },
    parasomniacalc(el, U) {
      build(el, U, "Parasomnia classifier", [["age", "Age (years)", "e.g. 66"]], [["early", "Episodes in first third of the night"], ["late", "Episodes in second half of night / early morning"], ["dream", "Acts out vivid dreams, wakes quickly with recall"], ["norecall", "Little or no recall, confused if woken"], ["stereo", "Brief, stereotyped, clustered episodes (any time)"], ["snore", "Loud snoring/witnessed apnoeas"], ["antidep", "Taking SSRI/SNRI/TCA/mirtazapine"], ["zdrug", "Taking zolpidem/zopiclone or sedatives"], ["injury", "Injury to self or bed partner"], ["park", "Smell loss, constipation, tremor or slowness"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 12 || a > 110) return null;
        if (g("stereo")) L.push("Brief, stereotyped, clustered events: consider nocturnal (frontal lobe) seizures — video-EEG/PSG.");
        if (g("dream") || (g("late") && !g("norecall"))) {
          L.push("Probable REM sleep behaviour disorder" + (a >= 50 ? " (typical age)" : " (young — consider narcolepsy, antidepressants)") + ": confirm with video-PSG (REM without atonia).");
          L.push("Treatment: bedroom safety; melatonin 3–12 mg at bedtime first line" + (a >= 65 ? " (clonazepam risks falls/confusion in older adults)" : "; clonazepam 0.25–1 mg alternative") + (g("snore") ? "; avoid clonazepam until OSA excluded" : "") + ".");
          if (g("antidep")) L.push("Antidepressant may be provoking RBD: review/switch (bupropion is less implicated).");
          L.push("Isolated RBD is a synucleinopathy prodrome (~6%/year phenoconversion)" + (g("park") ? " — prodromal features present: neurology review" : "") + "; discuss sensitively, follow up yearly.");
        } else if (g("early") || g("norecall")) {
          L.push("Probable NREM parasomnia (sleepwalking, sleep terrors, confusional arousals).");
          L.push("Remove triggers: sleep deprivation, alcohol, stress" + (g("zdrug") ? ", STOP Z-drug/sedative" : "") + (g("snore") ? ", treat OSA" : "") + "; scheduled awakenings; secure doors/windows.");
        } else L.push("Pattern unclear: bed-partner history or home video, sleep diary; PSG if injurious or frequent.");
        if (g("snore")) L.push("OSA can mimic or trigger parasomnias — sleep study.");
        if (g("injury")) L.push("Injury: safety measures now (mattress on floor, partner sleeps separately, pad furniture).");
        return L;
      });
    }
  });
})();
