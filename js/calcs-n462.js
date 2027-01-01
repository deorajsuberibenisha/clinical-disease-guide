/* N-462 calculators: dilinjcalc, vancnephcalc, linezcalc, icicolcalc, dpdcalc */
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
    dilinjcalc(el, U) {
      build(el, U, "Drug-induced liver injury", [["alt", "ALT (times upper limit)", "e.g. 12"], ["alp", "Alkaline phosphatase (times upper limit)", "e.g. 1.5"], ["bili", "Bilirubin (times upper limit)", "e.g. 3"], ["inr", "INR", "e.g. 1.4"], ["age", "Age (years)", "e.g. 38"]], [["herbal", "Herbal, traditional or bodybuilding supplement taken"], ["coamox", "Co-amoxiclav, antituberculous drug, flucloxacillin or non-steroidal in the past two months"], ["cholestasis", "Pre-existing cholestasis"], ["autoimmune", "Autoimmune features or checkpoint inhibitor"], ["chronic", "Known chronic liver disease"], ["enceph", "Encephalopathy"]], (v, g) => {
        const alt = v("alt"), alp = v("alp"), bili = v("bili"), inr = v("inr"), a = v("age"), L = [];
        if (!n(alt) || alt < 0 || alt > 500 || !n(alp) || alp <= 0 || alp > 200 || !n(bili) || bili < 0 || bili > 200 || !n(inr) || inr < 0.5 || inr > 20 || !n(a) || a < 0 || a > 120) return null;
        const R = alt / alp;
        L.push("R ratio " + R.toFixed(1) + ": " + (R >= 5 ? "HEPATOCELLULAR injury, which behaves like a viral hepatitis." : R <= 2 ? "CHOLESTATIC injury — image the biliary tree to exclude obstruction." : "MIXED injury.") + " This single calculation directs the imaging and the differential better than the drug list does.");
        const hy = alt > 3 && bili > 2 && !g("cholestasis");
        if (hy) L.push("HY'S LAW RANGE: transaminase above three times normal with bilirubin above twice normal and no initial cholestasis, which a teaching summary puts at about 10% mortality. Admit, check coagulation, and do not manage this as an outpatient repeat test.");
        if (inr > 1.5) L.push("INR " + inr + ": a rising INR is the signal for TRANSPLANT REFERRAL" + (g("enceph") ? ", and encephalopathy makes that urgent." : "."));
        else if (g("enceph")) L.push("Encephalopathy present: refer for transplant assessment urgently whatever the INR.");
        L.push(g("herbal") ? "HERBAL, TRADITIONAL OR BODYBUILDING SUPPLEMENT: these cause a large share of cases and patients do not regard them as medicines, so they are denied unless asked about by name." : "ASK BY NAME about herbal and traditional remedies and bodybuilding or weight-loss supplements — patients will not volunteer them.");
        if (g("coamox")) L.push("Co-amoxiclav, antituberculous drug, flucloxacillin or non-steroidal in the past two months: co-amoxiclav characteristically causes a CHOLESTATIC injury beginning one to six weeks AFTER the course has finished, so nobody connects the two. Take the drug history back two months.");
        L.push("This is a diagnosis of EXCLUSION: send viral serology, autoantibodies and immunoglobulins, and image the liver" + (a < 40 ? ". At " + a + " years, screen for Wilson disease with caeruloplasmin." : ". Consider Wilson disease and Budd-Chiari syndrome where the picture fits."));
        if (g("chronic")) L.push("Known chronic liver disease: exclude a flare of the underlying disease and other common causes of acute injury first.");
        L.push("STOP the suspected agent promptly, particularly as biochemistries rise." + (g("autoimmune") ? " With autoimmune features or a checkpoint inhibitor, corticosteroids are reasonable." : " Corticosteroids are of no proven value without autoimmune features."));
        L.push(hy || alt > 5 ? "NEVER RECHALLENGE after injury of this severity — the second reaction is typically faster and more severe. Record it as a documented reaction in the notes and tell the patient." : "Record the drug as a suspected cause and avoid re-exposure.");
        return L;
      });
    },
    vancnephcalc(el, U) {
      build(el, U, "Vancomycin nephrotoxicity", [["dose", "Total daily dose (mg)", "e.g. 4000"], ["wt", "Weight (kg)", "e.g. 110"], ["creat", "Creatinine (micromol/L)", "e.g. 150"], ["trough", "Trough concentration (mg/L)", "e.g. 22"], ["day", "Day of treatment", "e.g. 6"]], [["piptazo", "Piperacillin-tazobactam co-prescribed"], ["othertox", "Aminoglycoside, contrast, non-steroidal or diuretic"], ["auc", "Area-under-the-curve estimation available"], ["rising", "Creatinine rising from baseline"], ["ckd", "Pre-existing renal impairment"], ["escalate", "Dose being escalated to reach a trough"]], (v, g) => {
        const d = v("dose"), w = v("wt"), cr = v("creat"), tr = v("trough"), day = v("day"), L = [];
        if (!n(d) || d < 0 || d > 20000 || !n(w) || w < 1 || w > 400 || !n(cr) || cr < 0 || cr > 3000 || !n(tr) || tr < 0 || tr > 200 || !n(day) || day < 0 || day > 200) return null;
        if (g("escalate")) L.push("DOSE BEING ESCALATED TO REACH A TROUGH: stop. Trough monitoring has been linked to MORE nephrotoxicity, and the 2020 consensus moved away from it in favour of an area under the curve of 400 to 600. Chasing a trough upward is one of the three avoidable contributors to this injury.");
        L.push(g("auc") ? "Area-under-the-curve estimation available: target 400 to 600, assuming a broth microdilution minimum inhibitory concentration of 1 mg/L. This approach reduced nephrotoxicity, odds ratio 0.53." : "No area-under-the-curve service: keep the trough at the LOWER end of any target range, check creatinine daily, and review every other nephrotoxic drug explicitly rather than trough-chasing.");
        if (tr > 20) L.push("Trough " + tr + " mg/L is high. The superseded 2009 guideline advised 15 to 20 mg/L as a surrogate, but total exposure, not peak, drives the injury.");
        if (g("piptazo")) L.push("PIPERACILLIN-TAZOBACTAM CO-PRESCRIBED: this combination carries a substantially higher rate of acute kidney injury than vancomycin with cefepime or meropenem. In a patient needing both Gram-positive and antipseudomonal cover, the choice of second agent is a real clinical decision, not a formulary detail — change it if you can.");
        if (g("othertox")) L.push("Another nephrotoxin present: stop or substitute it. A concurrently prescribed nephrotoxin is the second avoidable contributor.");
        if (d / w > 45 || d > 4000) L.push("Total daily dose " + d + " mg at " + w + " kg: above about 4 grams a day, or a high weight-based dose, raises risk. CAP the dose in obesity and review rather than escalating.");
        if (g("rising") && cr > 110) L.push("Creatinine " + cr + " micromol/L and rising on day " + day + ": the injury typically appears in the FIRST WEEK, is usually non-oliguric and is reversible if the drug is stopped or reduced. REDUCE OR STOP — a dose never reduced as the creatinine climbs is the third avoidable contributor.");
        else L.push("Creatinine " + cr + " micromol/L on day " + day + ": check it daily, since the rise usually comes in the first week.");
        if (day > 7) L.push("Day " + day + ": courses beyond 7 days carry higher risk. Review whether the course can be shortened or the agent changed.");
        if (g("ckd") || (g("rising") && cr > 200)) L.push("Consider substituting teicoplanin, daptomycin or linezolid according to the site of infection, since the target cannot be met safely here.");
        return L;
      });
    },
    linezcalc(el, U) {
      build(el, U, "Linezolid toxicity", [["days", "Days of treatment", "e.g. 40"], ["plt", "Platelets (x10^9/L)", "e.g. 90"], ["hb", "Haemoglobin (g/L)", "e.g. 95"], ["lactate", "Lactate (mmol/L)", "e.g. 3.5"]], [["colour", "Loss of colour vision or reduced acuity"], ["numb", "Numbness, burning or sensory loss"], ["ssri", "Serotonergic drug co-prescribed"], ["liverrenal", "Chronic liver or renal disease"], ["weekly", "Weekly full blood count being done"], ["well", "Patient looks too well for sepsis"]], (v, g) => {
        const d = v("days"), plt = v("plt"), hb = v("hb"), lac = v("lactate"), L = [];
        if (!n(d) || d < 0 || d > 2000 || !n(plt) || plt < 0 || plt > 2000 || !n(hb) || hb < 0 || hb > 250 || !n(lac) || lac < 0 || lac > 40) return null;
        L.push("Day " + d + " of treatment. " + (d > 28 ? "BEYOND 28 DAYS: a course this long converts a safe antibiotic into one needing a formal monitoring schedule. Essentially all the serious toxicity belongs to long courses such as those used in drug-resistant tuberculosis." : d > 14 ? "Beyond 2 weeks, which is when myelosuppression usually appears." : "Within the duration the licence anticipated; toxicity is uncommon this early."));
        L.push(g("weekly") ? "Weekly full blood count in place: correct, because the platelet count falls before the patient notices anything." : "START WEEKLY FULL BLOOD COUNTS. The platelet count falls silently, and weekly monitoring is recommended to reduce haematological risk.");
        if (plt < 100 || hb < 100) L.push("Platelets " + plt + " and haemoglobin " + hb + " g/L: myelosuppression, the toxicity that ends treatment most often. It recovers within 1 to 2 weeks of stopping. Thrombocytopenia was 2.4% in pooled trials but is much more frequent in post-marketing data.");
        if (g("numb")) L.push("PERIPHERAL NEUROPATHY: this is the toxicity that causes PERMANENT harm and may be irreversible or take months to recover. STOP the drug rather than reducing the dose. Pyridoxine does not prevent it.");
        if (g("colour")) L.push("LOSS OF COLOUR VISION OR ACUITY: never dismiss this. Optic neuropathy usually recovers IF the drug is stopped promptly and may not if it is continued. Stop now and arrange ophthalmology review.");
        if (!g("colour") && d > 28) L.push("Ask about COLOUR VISION and numbness at every review, and tell the patient explicitly to report them.");
        if (lac > 2.5) L.push("Lactate " + lac + " mmol/L" + (g("well") ? " in a patient who looks too well for sepsis: review the LINEZOLID rather than escalating antimicrobials." : ": consider linezolid as the cause alongside sepsis.") + " The drug inhibits mitochondrial protein synthesis, which is also why the neuropathies occur; the acidosis usually resolves rapidly on discontinuation.");
        if (g("liverrenal")) L.push("Chronic liver or renal disease: higher risk of lactic acidosis, along with higher doses and longer courses.");
        if (g("ssri")) L.push("Serotonergic drug co-prescribed: linezolid is a weak monoamine oxidase inhibitor. Reports of serotonin syndrome are few but the drug class is very widely prescribed, so monitor closely and warn the patient about agitation, tremor and fever.");
        if (g("numb") || g("colour") || plt < 80 || lac > 4) L.push("Stop the drug and discuss an alternative agent with microbiology.");
        return L;
      });
    },
    icicolcalc(el, U) {
      build(el, U, "Checkpoint inhibitor colitis", [["stools", "Stools above baseline per day", "e.g. 6"], ["weeks", "Weeks since starting immunotherapy", "e.g. 7"], ["crp", "C-reactive protein (mg/L)", "e.g. 60"], ["hours", "Hours since starting steroid", "e.g. 60"]], [["ipi", "Ipilimumab or combination therapy"], ["stool", "Stool tested for C difficile and pathogens"], ["cmv", "Cytomegalovirus assessed"], ["ulcer", "Mucosal ulceration or extensive colitis at sigmoidoscopy"], ["antimot", "Antimotility agent given"], ["improving", "Improving on steroid"]], (v, g) => {
        const s = v("stools"), w = v("weeks"), crp = v("crp"), h = v("hours"), L = [];
        if (!n(s) || s < 0 || s > 60 || !n(w) || w < 0 || w > 300 || !n(crp) || crp < 0 || crp > 600 || !n(h) || h < 0 || h > 1000) return null;
        if (g("antimot")) L.push("ANTIMOTILITY AGENT GIVEN: stop it. This colitis is treated by IMMUNOSUPPRESSION, and an antimotility drug given for presumed traveller's diarrhoea can precipitate toxic megacolon and perforation.");
        const grade = s >= 7 ? 3 : s >= 4 ? 2 : 1;
        L.push("About " + s + " stools above baseline per day: grade " + grade + ". " + (grade >= 2 ? "Treat any grade 2 or worse diarrhoea in a patient on immunotherapy as COLITIS until proved otherwise, and hold the checkpoint inhibitor." : "Grade 1: supportive care without antimotility drugs, and review within 48 hours."));
        L.push("Week " + w + " of treatment" + (g("ipi") ? " on ipilimumab or combination therapy: cytotoxic T-lymphocyte antigen 4 blockade causes colitis far more often and more severely, typically at 5 to 10 weeks, and combination therapy is the highest risk." : ": programmed death 1 inhibitors cause it later and less often."));
        if (!g("stool") || !g("cmv")) L.push("BEFORE OR ALONGSIDE STEROIDS, send stool for Clostridioides difficile and enteric pathogens" + (!g("cmv") ? " and assess for cytomegalovirus" : "") + ". Immunosuppressing an infective colitis is the harm to avoid.");
        if (g("ulcer")) L.push("MUCOSAL ULCERATION OR EXTENSIVE COLITIS: this predicts steroid failure, so consider EARLY escalation to infliximab rather than a watchful taper. Sigmoidoscopy with biopsy is both diagnostic and prognostic.");
        else if (grade >= 2) L.push("Arrange flexible sigmoidoscopy with biopsy: it is prognostic as well as diagnostic.");
        if (grade >= 2) {
          if (h >= 48 && !g("improving")) L.push("No improvement at " + h + " hours on steroid: ESCALATE TO INFLIXIMAB. Response is judged at 48 to 72 hours, not a week. Vedolizumab is of comparable efficacy with onset about 5 days later, and is often preferred where rechallenge is planned because it is gut-selective.");
          else if (g("improving")) L.push("Improving on steroid: taper over AT LEAST 4 to 6 weeks, since rapid tapering is the commonest cause of relapse.");
          else L.push("Started steroid " + h + " hours ago: give high-dose corticosteroid and judge the response at 48 to 72 hours.");
        }
        if (crp > 50) L.push("C-reactive protein " + crp + " mg/L: significant inflammation. Image if perforation or megacolon is suspected.");
        L.push("After two doses of infliximab or vedolizumab fail, ustekinumab, tofacitinib or faecal transplant may be considered by centre expertise. Note that no standardised guideline exists. Rechallenge decisions belong to the oncology team.");
        return L;
      });
    },
    dpdcalc(el, U) {
      build(el, U, "Fluoropyrimidine toxicity and DPD deficiency", [["day", "Day of the first cycle", "e.g. 9"], ["anc", "Neutrophil count (x10^9/L)", "e.g. 0.3"], ["stools", "Stools above baseline per day", "e.g. 8"]], [["tested", "DPYD genotype or uracil level available"], ["variant", "Variant carrier: intermediate metaboliser"], ["poor", "Poor metaboliser: complete deficiency"], ["mucositis", "Severe mucositis"], ["handfoot", "Palmar-plantar reaction"], ["card", "Written warning card given"]], (v, g) => {
        const d = v("day"), anc = v("anc"), s = v("stools"), L = [];
        if (!n(d) || d < 0 || d > 400 || !n(anc) || anc < 0 || anc > 100 || !n(s) || s < 0 || s > 60) return null;
        const cluster = (g("mucositis") ? 1 : 0) + (s >= 4 ? 1 : 0) + (anc < 1 ? 1 : 0) + (g("handfoot") ? 1 : 0);
        if (d <= 21 && cluster >= 3) L.push("SEVERE MUCOSITIS, DIARRHOEA, NEUTROPENIA AND SKIN REACTION TOGETHER on day " + d + ": this simultaneous early cluster, rather than the gradual cumulative toxicity expected in later cycles, is the picture of DPD deficiency. The first cycle can kill a patient who would otherwise be cured. STOP THE TABLETS NOW.");
        else if (cluster >= 2) L.push("Toxicity cluster of " + cluster + " features on day " + d + ": stop the tablets and assess urgently.");
        if (anc < 1) L.push("Neutrophils " + anc + " x10^9/L: admit for neutropenic sepsis precautions, broad-spectrum antibiotics and growth factor support.");
        if (d <= 14 && cluster >= 2) L.push("Consider URIDINE TRIACETATE where available: it is effective only if given within days of the exposure, so the decision cannot wait.");
        if (!g("tested")) L.push("NO TEST RESULT: the absence of a genotype is not a reason to proceed blindly. Reduce the first-cycle dose and review at DAY 7 TO 10, then escalate if the cycle is tolerated — that achieves much of the same protection at no cost. Testing is by uracil level or DPYD genotyping for star 2A, star 13, p.D949V and HapB3.");
        else if (g("poor")) L.push("POOR METABOLISER, complete deficiency: AVOID fluoropyrimidines. No reports of successful low-dose administration in poor metabolisers are available.");
        else if (g("variant")) L.push("Intermediate metaboliser: give 50% of the full standard starting dose with titration afterwards, as advised by the pharmacogenetics consortium and the European regulator.");
        else L.push("Test result normal: REMAIN VIGILANT. The four-variant panel explains only part of the deficiency, so a normal result does not exclude it — this is the commonest misunderstanding among prescribers. Believe the patient's symptoms over the panel.");
        L.push(g("card") ? "Warning card given: good. Reinforce that mouth ulcers or diarrhoea in the first two weeks means STOP the tablets and telephone the same day." : "GIVE A WRITTEN WARNING CARD: capecitabine is taken at home and patients keep swallowing tablets while becoming neutropenic. The instruction is to stop and telephone the SAME DAY, not to wait for the next appointment.");
        return L;
      });
    }
  });
})();
