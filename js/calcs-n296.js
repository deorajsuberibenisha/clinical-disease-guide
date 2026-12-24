/* N-296 calculators: pmlcalc, sspecalc, pudcalc, ophcalc, sreatcalc. Sources on each page (PML reviews/MSD, SSPE epidemiology/MSD, Nantes criteria, ICHD-3 recalled, Graus 2016 recalled). */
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
    pmlcalc(el, U) {
      build(el, U, "PML risk and action tool", [["cd4", "CD4 count (cells/µL; 0 if not HIV/unknown)", "e.g. 60"], ["nat", "Months on natalizumab (0 if none)", "e.g. 0"], ["jcv", "JCV antibody index (0 if unknown)", "e.g. 0"]], [["hiv", "HIV infection"], ["ritux", "Rituximab/other biologic/chemo/transplant"], ["focal", "Subacute progressive focal deficit/cognitive change"], ["mri", "Asymmetric subcortical white matter lesions, no mass effect"], ["pcr", "CSF JC virus PCR positive"], ["enh", "New enhancement/swelling after immune recovery"], ["fever", "Fever/headache prominent"]], (v, g) => {
        const c = v("cd4"), m = v("nat"), j = v("jcv"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(m) || m < 0 || m > 300 || !n(j) || j < 0 || j > 10) return null;
        if (m > 0) L.push("Natalizumab " + m + " months" + (m > 24 ? " (> 2 years)" : "") + (j > 1.5 ? "; JCV index " + j + " — HIGH PML risk: consider switching/extended dosing." : j > 0 ? "; JCV index " + j + "." : "; check JCV index."));
        if (g("hiv") && c > 0 && c < 200) L.push("CD4 " + c + " < 200: high opportunistic infection risk.");
        if (g("focal") && g("mri") && g("pcr")) L.push("PML confirmed (MRI + CSF JCV PCR).");
        else if (g("focal") && g("mri")) L.push("PML likely: CSF JC virus PCR (repeat if negative; biopsy rarely).");
        else if (g("focal")) L.push("Focal deficit in immunosuppressed: MRI with contrast (PML vs toxoplasmosis vs lymphoma).");
        if (g("fever")) L.push("Prominent fever/headache atypical for PML — consider toxoplasma, cryptococcus, TB, lymphoma.");
        if (g("pcr") || (g("focal") && g("mri"))) {
          if (g("hiv")) L.push("Start/optimise ART (e.g. dolutegravir-based) promptly.");
          if (m > 0) L.push("Stop natalizumab; plasma exchange.");
          if (g("ritux")) L.push("Withdraw/reduce immunosuppression.");
        }
        if (g("enh")) L.push("PML-IRIS: consider corticosteroids if severe; specialist care.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    sspecalc(el, U) {
      build(el, U, "SSPE assessment tool", [["age", "Current age (years)", "e.g. 10"], ["mage", "Age at measles (years; -1 if unknown/none)", "e.g. 1"]], [["school", "Declining school performance/behaviour change"], ["myo", "Periodic myoclonic jerks/head drops"], ["seiz", "Seizures"], ["vision", "Visual loss/chorioretinitis"], ["rigid", "Rigidity/extrapyramidal signs"], ["veg", "Unresponsive/vegetative"], ["eeg", "EEG periodic complexes"], ["csf", "Raised CSF measles antibodies"], ["vacc", "Received 2 doses measles vaccine before exposure"]], (v, g) => {
        const a = v("age"), ma = v("mage"), L = [];
        if (!n(a) || a < 0 || a > 60 || !n(ma) || ma < -1 || ma > 60 || ma > a) return null;
        if (ma >= 0) L.push("Measles at age " + ma + (ma < 2 ? " — highest SSPE risk group (< 2 years)." : ma < 5 ? " — increased risk (< 5 years)." : ".") + (ma >= 0 && a - ma >= 2 ? " Latency " + (a - ma) + " years (median ~9.5)." : ""));
        const stage = g("veg") ? "IV" : g("rigid") ? "III" : (g("myo") || g("seiz")) ? "II" : g("school") ? "I" : "—";
        if (stage !== "—") L.push("Clinical stage (Dyken) " + stage + ".");
        if (g("eeg") && g("csf")) L.push("SSPE confirmed (periodic EEG + CSF measles antibodies).");
        else if (g("myo") || g("school")) L.push("Investigate: EEG, MRI, CSF/serum measles IgG index, fundoscopy.");
        if (g("vacc") && ma < 0) L.push("Fully vaccinated without known measles: SSPE unlikely — other causes.");
        if (g("eeg") && g("csf")) L.push("Management: anticonvulsants (valproate/levetiracetam), supportive and palliative care; isoprinosine in specialist centres; notify measles programme.");
        if (!L.length) L.push("Enter history and tick features.");
        return L;
      });
    },
    pudcalc(el, U) {
      build(el, U, "Nantes criteria tool", [["age", "Age (years)", "e.g. 45"], ["months", "Duration (months)", "e.g. 8"]], [["terr", "Pain in pudendal territory (perineum, genitals, anus)"], ["sit", "Worse with sitting"], ["night", "Pain wakes patient at night"], ["sens", "Objective sensory loss on examination"], ["block", "Relief from anaesthetic pudendal block"], ["red", "Red flags: weight loss, bowel/bladder retention, saddle anaesthesia, bleeding"], ["toilet", "Relief sitting on toilet seat"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(m) || m < 0 || m > 600) return null;
        if (g("red")) L.push("RED FLAGS: urgent MRI (cauda equina, tumour) before labelling neuralgia.");
        const crit = [g("terr"), g("sit"), !g("night"), !g("sens"), g("block")];
        const met = crit.filter(Boolean).length;
        L.push("Nantes criteria met: " + met + "/5" + (met === 5 ? " — pudendal neuralgia diagnosis supported." : met === 4 && !g("block") ? " — consider diagnostic image-guided pudendal block." : "."));
        if (g("night") || g("sens")) L.push((g("night") ? "Night waking" : "") + (g("night") && g("sens") ? " and " : "") + (g("sens") ? "sensory loss" : "") + " argue against — investigate other causes (MRI).");
        if (g("toilet")) L.push("Toilet-seat relief supports diagnosis.");
        if (met >= 4) L.push("Treatment: avoid prolonged sitting, cut-out cushion, pelvic floor down-training physio, amitriptyline/gabapentin/pregabalin; blocks" + (m >= 6 && g("block") ? "; refractory + positive block → consider decompression." : "."));
        return L;
      });
    },
    ophcalc(el, U) {
      build(el, U, "Primary headache classifier", [["age", "Age (years)", "e.g. 45"], ["dur", "Attack duration (minutes)", "e.g. 30"], ["months", "Months since onset", "e.g. 4"]], [["cough", "Triggered by cough/straining"], ["exert", "Triggered by exercise"], ["sex", "Triggered by sexual activity/orgasm"], ["first", "First-ever, explosive (peak < 1 min)"], ["stab", "Brief stabs lasting seconds"], ["sleep", "Only wakes from sleep at a consistent time"], ["daily", "Daily from a clearly remembered start"], ["neuro", "Neurological signs/papilloedema"], ["chest", "Chest pain/vascular risk factors"]], (v, g) => {
        const a = v("age"), d = v("dur"), mo = v("months"), L = [];
        if (!n(a) || a < 5 || a > 110 || !n(d) || d < 0 || d > 100000 || !n(mo) || mo < 0 || mo > 1200) return null;
        if (g("first") || g("neuro")) L.push("RED FLAG: thunderclap/neurological signs — urgent CT/CTA ± LP (SAH, RCVS, dissection).");
        if (g("cough")) L.push("Cough headache: MRI brain/craniocervical junction (Chiari I) before diagnosing primary; indometacin.");
        if (g("exert")) L.push("Exertional headache: exclude SAH/RCVS/dissection" + (a >= 50 || g("chest") ? "; ECG/cardiac assessment (cardiac cephalalgia)" : "") + "; warm-up, pre-exercise indometacin.");
        if (g("sex")) L.push("Sexual headache: first explosive episode needs SAH/RCVS work-up; recurrent → indometacin/propranolol.");
        if (g("stab") && d < 1) L.push("Primary stabbing headache: reassure; indometacin if frequent.");
        if (g("sleep") && a >= 50) L.push("Hypnic headache likely: exclude GCA (ESR/CRP), sleep apnoea, nocturnal hypertension; bedtime caffeine, lithium, melatonin.");
        if (g("daily") && mo >= 3) L.push("NDPH (≥ 3 months daily from remembered onset): exclude CSF leak, IIH, CVST; treat by phenotype; avoid overuse.");
        else if (g("daily")) L.push("Daily from onset < 3 months: monitor; exclude secondary causes.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    sreatcalc(el, U) {
      build(el, U, "SREAT criteria tool", [["tpo", "Anti-TPO titre (IU/mL)", "e.g. 600"], ["tsh", "TSH (mU/L)", "e.g. 3.5"]], [["enceph", "Encephalopathy (confusion, reduced consciousness)"], ["features", "Seizures, myoclonus, hallucinations or stroke-like episodes"], ["mri", "MRI normal or nonspecific"], ["neuronal", "Neuronal antibodies (NMDA, LGI1 etc.) positive"], ["infect", "Infection/metabolic/toxic cause found"], ["cjd", "Features of prion disease (RT-QuIC positive, rapid myoclonus with DWI ribboning)"], ["steroid", "Improved with steroids"]], (v, g) => {
        const t = v("tpo"), s = v("tsh"), L = [];
        if (!n(t) || t < 0 || t > 100000 || !n(s) || s < 0 || s > 500) return null;
        const pos = t > 35;
        const crit = g("enceph") && g("features") && g("mri") && pos && !g("neuronal") && !g("infect") && !g("cjd");
        L.push("Anti-TPO " + t + (pos ? " — positive." : " — negative (SREAT unlikely)."));
        if (s > 10 || s < 0.1) L.push("TSH " + s + ": overt thyroid dysfunction — treat; Graus criteria require subclinical/mild disease.");
        if (g("neuronal")) L.push("Neuronal antibody positive → autoimmune encephalitis of that type, not SREAT.");
        if (g("infect")) L.push("Alternative cause found — treat it.");
        if (g("cjd")) L.push("Prion disease features — not SREAT.");
        if (crit) L.push("Graus criteria for Hashimoto encephalopathy met: IV methylprednisolone 1 g daily 3–5 days, then oral prednisolone taper; IVIG/PLEX if refractory.");
        else if (pos && g("enceph")) L.push("Complete exclusion work-up (CSF, EEG, MRI, neuronal antibodies, infection screen).");
        if (g("steroid")) L.push("Steroid response supports diagnosis; plan steroid-sparing maintenance if relapses.");
        return L;
      });
    }
  });
})();
