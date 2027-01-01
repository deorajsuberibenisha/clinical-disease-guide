/* N-437 calculators: sandcalc, gm1calc, amancalc, sialcalc, btbgdcalc */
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
    sandcalc(el, U) {
      build(el, U, "Sandhoff disease", [["onset", "Age at first symptom (months)", "e.g. 5"], ["age", "Current age (months)", "e.g. 14"]], [["startle", "Exaggerated startle to sound"], ["spot", "Cherry-red macular spot"], ["visc", "Hepatosplenomegaly"], ["fits", "Seizures"], ["swal", "Choking or recurrent chest infection"], ["enz", "Hexosaminidase A and B both low"]], (v, g) => {
        const o = v("onset"), a = v("age"), L = [];
        if (!n(o) || o < 0 || o > 900 || !n(a) || a < 0 || a > 900 || a < o) return null;
        if (o <= 12) L.push("Onset at " + o + " months: acute infantile disease — expect rapid regression, with death usually by 3–4 years, most often from respiratory infection.");
        else if (o <= 120) L.push("Onset at " + o + " months: subacute juvenile disease — slower decline with ataxia and dystonia.");
        else L.push("Onset at " + o + " months: late-onset disease — may present as ataxia, lower motor neurone weakness or psychosis and is often missed for years.");
        if (g("startle")) L.push("Exaggerated startle to sound is characteristic and should prompt fundoscopy and enzyme testing.");
        if (g("visc")) L.push("Hepatosplenomegaly: visceral storage distinguishes Sandhoff disease from Tay–Sachs disease.");
        L.push(g("enz") ? "Both hexosaminidase A and B low: confirm with HEXB sequencing. Variants of uncertain significance neither establish nor exclude the diagnosis." : "Send white-cell hexosaminidase A and B activity — it is cheap and definitive.");
        if (g("swal")) L.push("Swallowing problems: formal swallow assessment, discuss gastrostomy early, chest physiotherapy and prompt antibiotics.");
        if (g("fits")) L.push("Seizures: antiseizure treatment; review at each visit as needs change.");
        L.push("Avoid prolonged immobility; position and stretch to prevent contractures and pressure sores.");
        L.push("Offer palliative planning and genetic counselling, including carrier and prenatal testing.");
        return L;
      });
    },
    gm1calc(el, U) {
      build(el, U, "GM1 gangliosidosis", [["onset", "Age at first symptom (months)", "e.g. 4"], ["age", "Current age (years)", "e.g. 2"]], [["coarse", "Coarse features or hepatosplenomegaly"], ["dysost", "Dysostosis multiplex on X-ray"], ["odont", "Odontoid hypoplasia or cervical instability"], ["dyst", "Dystonia"], ["anaes", "Anaesthetic or procedure planned"], ["swal", "Swallowing difficulty"]], (v, g) => {
        const o = v("onset"), a = v("age"), L = [];
        if (!n(o) || o < 0 || o > 900 || !n(a) || a < 0 || a > 90) return null;
        if (o < 6) L.push("Onset before 6 months: type I infantile disease — the most severe, with death usually in early childhood.");
        else if (o <= 36) L.push("Onset at " + o + " months: late-infantile disease — look for odontoid hypoplasia on cervical X-ray.");
        else if (o <= 180) L.push("Onset at " + o + " months: juvenile disease — vertebral endplate irregularity is typical; it may extend into early adulthood.");
        else L.push("Onset at " + o + " months: adult or chronic disease, mainly dystonia — send leukocyte beta-galactosidase, since this form is missed for years.");
        if (g("coarse") || g("dysost")) L.push("Storage features present: measure leukocyte or fibroblast beta-galactosidase and sequence GLB1.");
        if (g("anaes") || g("odont")) L.push("Image the cervical spine before any anaesthetic — odontoid hypoplasia risks cord injury at intubation or with neck positioning. Plan a difficult airway.");
        if (g("swal")) L.push("Swallowing difficulty: aspiration bronchopneumonia is fatal in all three subtypes — swallow assessment, feeding plan and chest physiotherapy.");
        if (g("dyst")) L.push("Dystonia: trial symptomatic treatment, and note that some psychotropic drugs are poorly tolerated.");
        L.push("Cardiac surveillance with electrocardiogram and echocardiogram every 1–3 years.");
        L.push("Arrange multidisciplinary care with orthopaedics for scoliosis, physiotherapy and genetic counselling.");
        return L;
      });
    },
    amancalc(el, U) {
      build(el, U, "Alpha-mannosidosis", [["age", "Age (years)", "e.g. 7"], ["hear", "Better ear hearing threshold (dB)", "e.g. 45"], ["wt", "Weight (kg)", "e.g. 22"]], [["coarse", "Coarse features or dysostosis"], ["inf", "Recurrent infections"], ["speech", "Speech much worse than comprehension"], ["oligo", "Urinary oligosaccharides abnormal"], ["enz", "Acid alpha-mannosidase activity low"], ["psych", "Episodic confusion or hallucinations"]], (v, g) => {
        const a = v("age"), h = v("hear"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(h) || h < 0 || h > 130 || !n(w) || w <= 0 || w > 200) return null;
        if (g("coarse") && !g("enz")) L.push("Coarse features with dysostosis: send urinary oligosaccharides first — it is cheap — then leukocyte acid alpha-mannosidase.");
        if (g("oligo") || g("enz")) L.push("Screening or enzyme test abnormal: confirm with MAN2B1 sequencing. There is no clear genotype–phenotype correlation, so the genotype will not predict severity.");
        if (h >= 25) L.push("Hearing threshold " + h + " dB: fit hearing aids now — sensorineural loss is near-universal and is often the earliest objective finding.");
        else L.push("Hearing threshold " + h + " dB: repeat audiometry annually, since loss is progressive.");
        if (g("speech")) L.push("Speech lags comprehension: pitch education to understanding, not to speech, and provide speech and language therapy.");
        if (g("inf")) L.push("Recurrent infections reflect an antibody deficiency that improves with age: immunise fully, treat infections promptly, and consider grommets for recurrent otitis.");
        if (g("psych")) L.push("Episodic confusion or hallucinations are usually transient and often follow stress: supportive care, exclude infection.");
        const dose = (w * 1).toFixed(1);
        L.push("Velmanase alfa is given weekly for non-neurological manifestations (about " + dose + " mg at this weight) and must be lifelong, as the disease is progressive.");
        if (a < 6) L.push("Young and severely affected: discuss haematopoietic stem cell transplantation early, as it may prevent neurocognitive decline, which enzyme replacement does not.");
        L.push("Arrange orthopaedic and physiotherapy input and watch for hydrocephalus.");
        return L;
      });
    },
    sialcalc(el, U) {
      build(el, U, "Sialidosis", [["onset", "Age at onset (years)", "e.g. 17"], ["sev", "Myoclonus severity 0–10", "e.g. 7"]], [["spot", "Cherry-red spot present"], ["ataxia", "Ataxia"], ["cog", "Cognition preserved"], ["oligo", "Urinary oligosaccharides abnormal"], ["bad", "On carbamazepine, phenytoin, gabapentin or lamotrigine"], ["falls", "Falls"]], (v, g) => {
        const o = v("onset"), s = v("sev"), L = [];
        if (!n(o) || o < 0 || o > 90 || !n(s) || s < 0 || s > 10) return null;
        if (o < 2) L.push("Onset in infancy: type II disease with coarse features, dysostosis and hepatosplenomegaly — supportive and palliative care.");
        else L.push("Onset at " + o + " years: type I, cherry-red spot myoclonus syndrome — intelligence and life expectancy are not affected, which is worth telling the patient.");
        L.push(g("spot") ? "Cherry-red spot present: still confirm with neuraminidase activity and NEU1 sequencing, since the spot also occurs in GM1 and GM2 gangliosidosis, Niemann–Pick disease and galactosialidosis." : "No cherry-red spot: it is absent in most reported series, so this does not exclude the diagnosis.");
        L.push(g("oligo") ? "Urinary oligosaccharides abnormal: measure neuraminidase activity in leucocytes or fibroblasts and sequence NEU1." : "Send urinary oligosaccharides — cheap, and it should be part of every progressive myoclonus work-up.");
        if (g("bad")) L.push("STOP: carbamazepine, phenytoin, gabapentin and lamotrigine can worsen myoclonus — switch to levetiracetam or valproate.");
        if (s >= 5) L.push("Myoclonus severity " + s + "/10: combine levetiracetam and valproate, add clonazepam or piracetam, and aim at function rather than abolishing every jerk.");
        else L.push("Myoclonus severity " + s + "/10: single-drug treatment with levetiracetam is reasonable.");
        if (g("falls")) L.push("Falls: physiotherapy, walking aids, home modification and fracture risk assessment.");
        if (g("cog")) L.push("Preserved cognition: arrange work and study support, and screen for depression, which commonly follows loss of independence.");
        if (g("ataxia")) L.push("Ataxia: occupational therapy and adaptive equipment for feeding and writing.");
        return L;
      });
    },
    btbgdcalc(el, U) {
      build(el, U, "Biotin–thiamine-responsive basal ganglia disease", [["wt", "Weight (kg)", "e.g. 15"], ["age", "Age (years)", "e.g. 5"]], [["mri", "Bilateral caudate and putamen changes on MRI"], ["crisis", "In an acute crisis now"], ["fever", "Febrile illness or surgery planned"], ["gene", "SLC19A3 variants confirmed"], ["treat", "Already on biotin and thiamine"], ["sibs", "Siblings untested"]], (v, g) => {
        const w = v("wt"), a = v("age"), L = [];
        if (!n(w) || w <= 0 || w > 150 || !n(a) || a < 0 || a > 90) return null;
        const bLo = (w * 5).toFixed(0), bHi = (w * 10).toFixed(0);
        const tFull = Math.min(w * 40, 1500).toFixed(0);
        const tCris = Math.min(w * 80, 3000).toFixed(0);
        if (g("mri") && !g("treat")) L.push("START NOW: bilateral basal ganglia changes in this setting justify empirical treatment — do not wait for genetics, because days of delay decide between full recovery and permanent disability.");
        L.push("Biotin " + bLo + "–" + bHi + " mg a day orally (5–10 mg/kg/day) at this weight.");
        L.push("Thiamine " + tFull + " mg a day orally (up to 40 mg/kg/day, maximum 1500 mg).");
        if (g("crisis")) L.push("In crisis: double the thiamine to about " + tCris + " mg a day and give it intravenously; treat the trigger and assess swallowing and airway.");
        if (g("fever")) L.push("Febrile illness or surgery: raise the dose for the duration, following the written sick-day plan.");
        if (a < 1) L.push("Infantile presentation: outcomes are poor even with treatment, but treat fully and promptly all the same.");
        else L.push("Childhood or adult presentation: partial or complete improvement usually follows within days of early treatment.");
        L.push(g("treat") ? "Continue lifelong — never stop when the child is well, because crises recur with stepwise deterioration." : "Treatment is lifelong once started.");
        if (g("sibs")) L.push("Test siblings: presymptomatic treatment can prevent a first crisis.");
        if (!g("gene")) L.push("Send SLC19A3 sequencing, but do not delay treatment for the result.");
        return L;
      });
    }
  });
})();
