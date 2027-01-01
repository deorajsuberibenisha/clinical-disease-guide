/* N-436 calculators: bbscalc, alstcalc, aaacalc, aadccalc, cdgcalc */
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
    bbscalc(el, U) {
      build(el, U, "Bardet–Biedl syndrome", [["age", "Age (years)", "e.g. 9"], ["cr", "Creatinine (µmol/L)", "e.g. 70"], ["bmi", "BMI (kg/m2)", "e.g. 32"]], [["ret", "Rod–cone dystrophy or night blindness"], ["poly", "Polydactyly now or scars from removal"], ["ld", "Learning difficulty"], ["gen", "Hypogonadism or genitourinary anomaly"], ["ren", "Renal anomaly on ultrasound"], ["gene", "BBS variant confirmed"]], (v, g) => {
        const a = v("age"), c = v("cr"), b = v("bmi"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(c) || c < 10 || c > 1500 || !n(b) || b < 8 || b > 80) return null;
        const maj = ["ret", "poly", "ld", "gen", "ren"].filter(k => g(k)).length + (b >= 30 ? 1 : 0);
        L.push("Major features present: " + maj + " of 6 (rod–cone dystrophy, polydactyly, obesity, learning difficulty, hypogonadism, renal anomaly).");
        if (maj >= 4 || g("gene")) L.push("Diagnosis supported: four major features, or a confirmed BBS variant, meets the criteria.");
        else if (maj >= 2) L.push("Criteria not yet met, but clinical criteria are insensitive in young children — send a BBS gene panel, since variants are found in over 90% of those meeting criteria.");
        else L.push("Few features: consider other causes of obesity with retinal disease.");
        if (!g("ret") && a < 8) L.push("Retinal signs may not yet be visible at " + a + " years: electroretinography can show dysfunction early.");
        if (!g("poly")) L.push("Ask specifically about extra digits at birth and examine hands and feet for surgical scars.");
        if (g("ren") || c > 100) L.push("Creatinine " + c + " µmol/L or a renal anomaly: follow chronic kidney disease pathways — renal disease is what shortens life here.");
        else L.push("Creatinine " + c + " µmol/L: recheck annually with blood pressure, urinalysis and ultrasound.");
        if (b >= 30) L.push("BMI " + b + ": structured diet and activity programme; setmelanotide is licensed for genetically confirmed disease where available.");
        L.push("Arrange annual ophthalmology with low-vision services, diabetes and lipid screening, educational support and genetic counselling.");
        return L;
      });
    },
    alstcalc(el, U) {
      build(el, U, "Alström syndrome", [["age", "Age (years)", "e.g. 12"], ["a1c", "HbA1c (%)", "e.g. 8"], ["tg", "Triglycerides (mmol/L)", "e.g. 6"], ["ef", "Ejection fraction (%)", "e.g. 55"]], [["nys", "Infantile nystagmus or photophobia"], ["deaf", "Hearing loss"], ["cardio", "Cardiomyopathy now or in infancy"], ["acan", "Acanthosis nigricans"], ["liver", "Raised transaminases or fatty liver"], ["gene", "ALMS1 variants confirmed"]], (v, g) => {
        const a = v("age"), h = v("a1c"), t = v("tg"), e = v("ef"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(h) || h < 3 || h > 20 || !n(t) || t < 0 || t > 100 || !n(e) || e < 5 || e > 80) return null;
        if (g("nys") && g("deaf")) L.push("Infantile eye signs with hearing loss and no polydactyly: test ALMS1 — this separates the syndrome from Bardet–Biedl.");
        if (g("cardio")) L.push("Cardiomyopathy recorded: continue annual echocardiography lifelong even if an infantile cardiomyopathy resolved — a second cardiomyopathy commonly appears later.");
        else L.push("No cardiomyopathy yet: annual echocardiography and natriuretic peptide anyway.");
        if (e < 50) L.push("Ejection fraction " + e + "%: heart failure treatment and cardiology review.");
        if (h >= 6.5) L.push("HbA1c " + h + "%: diabetes — expect extreme insulin resistance, so metformin and insulin sensitisers with very large insulin doses if needed.");
        else if (h >= 5.7) L.push("HbA1c " + h + "%: prediabetes — lifestyle programme and 6-monthly testing.");
        if (t > 5) L.push("Triglycerides " + t + " mmol/L: risk of pancreatitis — fibrate, strict diet and alcohol avoidance.");
        if (g("liver")) L.push("Liver involvement: annual liver function and elastography for accelerated fatty liver disease.");
        L.push("Audiology at diagnosis and annually, with hearing aids or cochlear implants when appropriate; dietetic review every 6–12 months.");
        L.push("Intelligence is usually normal — arrange mainstream education with visual and hearing support, and early Braille teaching while vision remains.");
        return L;
      });
    },
    aaacalc(el, U) {
      build(el, U, "Triple A (Allgrove) syndrome", [["cort", "Morning cortisol (nmol/L)", "e.g. 90"], ["glu", "Glucose (mmol/L)", "e.g. 2.5"], ["na", "Sodium (mmol/L)", "e.g. 138"]], [["tears", "Cries without tears or dry eyes"], ["acha", "Achalasia or dysphagia"], ["collapse", "Collapse or seizure during illness"], ["neuro", "Neuropathy, ataxia or optic atrophy"], ["surg", "Surgery or procedure planned"], ["repl", "On hydrocortisone replacement"]], (v, g) => {
        const c = v("cort"), gl = v("glu"), na = v("na"), L = [];
        if (!n(c) || c < 0 || c > 2000 || !n(gl) || gl < 0 || gl > 40 || !n(na) || na < 90 || na > 180) return null;
        if (gl < 3) L.push("Glucose " + gl + " mmol/L: give dextrose now, then hydrocortisone — hypoglycaemic collapse is the classic lethal presentation.");
        if (c < 140) L.push("Morning cortisol " + c + " nmol/L is low: start hydrocortisone replacement and confirm with a short Synacthen test.");
        else if (c < 400) L.push("Morning cortisol " + c + " nmol/L is indeterminate: do a short Synacthen test.");
        else L.push("Morning cortisol " + c + " nmol/L is reassuring, but retest if symptoms recur — adrenal failure can develop later.");
        if (na >= 135) L.push("Sodium " + na + " mmol/L is normal — this does NOT exclude adrenal insufficiency, because glucocorticoid deficiency usually precedes mineralocorticoid deficiency.");
        else L.push("Sodium " + na + " mmol/L is low: assess mineralocorticoid function and consider fludrocortisone.");
        if (g("tears") && g("acha")) L.push("Alacrima with achalasia: test adrenal function and sequence AAAS, found in over 90% of families.");
        else if (g("acha")) L.push("Achalasia: ask about tears and do a Schirmer test before accepting isolated achalasia.");
        if (g("surg")) L.push("Perioperative stress-dose glucocorticoids are necessary for every procedure, including dilatation for achalasia.");
        if (g("neuro")) L.push("Neurological features develop later: nerve conduction studies, ophthalmology and physiotherapy.");
        L.push(g("repl") ? "On replacement: review the written stress-dose plan and emergency card at every visit." : "Provide hydrocortisone with a written stress-dose plan and an emergency card.");
        L.push("Screen siblings with a Schirmer test and adrenal assessment.");
        return L;
      });
    },
    aadccalc(el, U) {
      build(el, U, "AADC deficiency", [["age", "Age (months)", "e.g. 24"], ["crises", "Oculogyric crises per week", "e.g. 4"]], [["sit", "Cannot sit unsupported"], ["hypo", "Hypotonia and developmental delay"], ["auto", "Ptosis, sweating or temperature instability"], ["aed", "On antiseizure medicines"], ["omd", "3-O-methyldopa raised"], ["gene", "DDC variants confirmed"]], (v, g) => {
        const a = v("age"), c = v("crises"), L = [];
        if (!n(a) || a < 0 || a > 300 || !n(c) || c < 0 || c > 100) return null;
        if (c > 0) L.push(c + " oculogyric crises a week: these are not seizures — record a video, since the pattern is unmistakable once seen.");
        if (g("omd") || g("gene")) L.push("Diagnosis supported: confirm with DDC sequencing or plasma AADC enzyme activity with a neurotransmitter profile.");
        else L.push("Send a dried blood spot for 3-O-methyldopa — it is cheap, postable and the practical biomarker; cerebrospinal fluid metabolites confirm.");
        if (g("aed") && (g("omd") || g("gene"))) L.push("Stop antiseizure medicines that are not treating true seizures — they do not help oculogyric crises.");
        if (g("sit") && a >= 18) L.push("Aged " + a + " months and unable to sit: this meets the severe phenotype criterion for eladocagene exuparvovec, approved from 18 months — refer now.");
        else if (g("sit")) L.push("Unable to sit at " + a + " months: gene therapy is approved from 18 months — plan referral.");
        else L.push("Able to sit: a milder phenotype, which often responds better to drug treatment.");
        L.push("Symptomatic options: dopamine agonists, monoamine oxidase inhibitors, pyridoxine or pyridoxal phosphate, and anticholinergics for crises.");
        if (g("auto")) L.push("Autonomic features: check glucose during episodes, manage temperature and nasal congestion, and support sleep.");
        if (g("hypo")) L.push("Feeding, physiotherapy and developmental support; watch for aspiration.");
        return L;
      });
    },
    cdgcalc(el, U) {
      build(el, U, "Congenital disorders of glycosylation", [["age", "Age (months)", "e.g. 8"], ["alb", "Albumin (g/L)", "e.g. 25"], ["at3", "Antithrombin III (%)", "e.g. 45"]], [["nip", "Inverted nipples or abnormal fat pads"], ["hypo", "Hypotonia and developmental delay"], ["cereb", "Cerebellar hypoplasia on MRI"], ["tf", "Transferrin isoforms abnormal"], ["proc", "Procedure or surgery planned"], ["stroke", "Stroke-like episodes"]], (v, g) => {
        const a = v("age"), al = v("alb"), at = v("at3"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(al) || al < 5 || al > 60 || !n(at) || at < 0 || at > 200) return null;
        if (g("nip") && g("hypo")) L.push("Inverted nipples or abnormal fat pads with hypotonia and delay: send serum transferrin isoform analysis now — it is the cheap screening test.");
        if (g("tf")) L.push("Abnormal transferrin isoforms: subtype with a CDG gene panel. PMM2-CDG is commonest and has no specific treatment, but MPI-CDG responds to mannose, SLC35C1-CDG to fucose and PIGM-CDG to butyrate — subtyping matters.");
        else L.push("Transferrin isoforms can be normal in some subtypes and falsely abnormal in galactosaemia, fructosaemia and alcohol use — proceed to a gene panel if suspicion stays high.");
        if (at < 80) L.push("Antithrombin III " + at + "%: low, as expected — thrombosis and bleeding both occur. Involve haematology before any procedure.");
        if (g("proc")) L.push("Before the procedure, check clotting, antithrombin III, protein C and protein S and plan cover with haematology.");
        if (al < 30) L.push("Albumin " + al + " g/L: assess for protein-losing enteropathy and pericardial effusion; nutritional support.");
        if (g("cereb")) L.push("Cerebellar hypoplasia: expect ataxia and neuropathy; arrange physiotherapy and developmental support.");
        if (g("stroke")) L.push("Stroke-like episodes are often triggered by fever or minor trauma: supportive care, hydration and exclusion of true thrombosis.");
        if (a < 36) L.push("Infancy carries mortality of around 20% — close multidisciplinary follow-up with liver, thyroid, cardiac and eye review.");
        L.push("Use caution with liver-metabolised drugs where liver function is impaired.");
        return L;
      });
    }
  });
})();
