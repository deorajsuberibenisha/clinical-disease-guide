/* N-452 calculators: sdscalc, scleredemacalc, lipoidcalc, mopdcalc, vvmcalc */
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
    sdscalc(el, U) {
      build(el, U, "Shwachman-Diamond syndrome", [["anc", "Neutrophil count (x10^9/L)", "e.g. 0.7"], ["age", "Age (years)", "e.g. 4"], ["elastase", "Faecal elastase (mcg/g)", "e.g. 90"]], [["steat", "Steatorrhoea or failure to thrive"], ["skel", "Short stature or metaphyseal changes"], ["marrow", "Bone marrow examination done in the last year"], ["cyto", "New cytopenia or blasts"], ["sweat", "Sweat chloride normal"], ["vits", "Fat-soluble vitamins checked in the last 6 months"]], (v, g) => {
        const a = v("anc"), y = v("age"), e = v("elastase"), L = [];
        if (!n(a) || a < 0 || a > 50 || !n(y) || y < 0 || y > 120 || !n(e) || e < 0 || e > 2000) return null;
        if (a < 1.5) L.push("Neutrophils " + a + " at " + y + " years: neutropenia is an early finding in almost all affected children, but it is often INTERMITTENT, so a single normal count means nothing. Repeat serially.");
        else L.push("Neutrophils " + a + ": normal today, but neutropenia here is intermittent. One normal count does not exclude the diagnosis.");
        if (e < 200) L.push("Faecal elastase " + e + " mcg/g indicates exocrine pancreatic insufficiency: start enzyme replacement and fat-soluble vitamins.");
        else if (y >= 5) L.push("Faecal elastase " + e + " mcg/g is normal, but pancreatic function IMPROVES with age and about half of children no longer need enzymes by school age. A normal elastase in an older child does NOT exclude the diagnosis.");
        if (g("steat") && a < 1.5) L.push("STEATORRHOEA WITH NEUTROPENIA: put the two halves together. They are often investigated by separate teams, which is the commonest reason for delay.");
        if (g("sweat")) L.push("Normal sweat chloride makes cystic fibrosis, the other great cause of childhood steatorrhoea, unlikely — and cystic fibrosis does not cause neutropenia.");
        else L.push("Check sweat chloride to exclude cystic fibrosis.");
        if (g("skel")) L.push("Short stature with metaphyseal chondrodysplasia and a narrow thorax supports the diagnosis.");
        if (g("cyto")) L.push("NEW CYTOPENIA OR BLASTS: urgent bone marrow examination with cytogenetics and a transplant discussion now.");
        L.push(g("marrow") ? "Marrow examined in the last year: continue surveillance. Outcomes are better when transplantation happens BEFORE overt malignancy — 3-year survival with leukaemia was about 11% in a reported cohort." : "ARRANGE BONE MARROW SURVEILLANCE. Registry data suggest better outcomes with routine surveillance and transplantation before overt malignancy, yet most patients in a reported cohort had no surveillance before malignancy.");
        L.push(g("vits") ? "Vitamins checked recently." : "Check nutrition and fat-soluble vitamins: 6-monthly is advised.");
        L.push("Blood counts at least every three to six months. Send SBDS sequencing, with DNAJC21, EFL1 and SRP54 if negative.");
        return L;
      });
    },
    scleredemacalc(el, U) {
      build(el, U, "Scleredema", [["hba1c", "HbA1c (%)", "e.g. 9.2"]], [["neck", "Woody induration of neck, upper back and shoulders"], ["spared", "Hands and face spared with no Raynaud phenomenon"], ["strep", "Recent streptococcal throat infection"], ["spep", "Protein electrophoresis and free light chains done"], ["breath", "Breathlessness or limited chest expansion"], ["deep", "Deep skin biopsy taken"]], (v, g) => {
        const h = v("hba1c"), L = [];
        if (!n(h) || h < 0 || h > 25) return null;
        if (g("neck") && g("spared")) L.push("Woody non-pitting induration of the posterior neck, upper back and shoulders that cannot be pinched into a fold, with hands and face SPARED and no Raynaud phenomenon: this is scleredema, not scleroderma. There is no sharp border and no sclerodactyly.");
        else if (!g("spared")) L.push("If the hands or face are involved or there is Raynaud phenomenon, reconsider systemic sclerosis and send autoantibodies.");
        if (g("strep")) L.push("Recent streptococcal infection: this is type 1, which usually resolves spontaneously over months to two years. Check an antistreptolysin O titre.");
        if (h >= 6.5) L.push("HbA1c " + h + "%: scleredema diabeticorum occurs in long-standing poorly controlled diabetes and persists indefinitely. Tight glycaemic control is recommended even though it may not improve established lesions.");
        L.push(g("spep") ? "Protein electrophoresis and free light chains done: a paraprotein defines type 2, which persists and may hide myeloma. Refer to haematology if positive." : "SEND SERUM PROTEIN ELECTROPHORESIS AND FREE LIGHT CHAINS. This is the test most often omitted and the one that can uncover a treatable underlying disease.");
        L.push(g("deep") ? "Deep biopsy taken: look for deep dermal mucin and thickened collagen." : "Take a DEEP biopsy: a shave biopsy misses the deep dermal mucin and gives false reassurance.");
        if (g("breath")) L.push("Breathlessness or limited chest expansion: arrange lung function. Physiotherapy for neck movement and chest expansion does more for function than any drug.");
        else L.push("Physiotherapy for neck movement and chest expansion is the measure that most helps function.");
        L.push("Phototherapy, particularly ultraviolet A1, has been reported successful but sometimes fails; glucocorticoids, immunosuppressants and electron beam therapy have been used, none consistently effective. There is no cure.");
        return L;
      });
    },
    lipoidcalc(el, U) {
      build(el, U, "Lipoid proteinosis", [["age", "Age (years)", "e.g. 9"]], [["hoarse", "Hoarse or weak voice from infancy"], ["eyelid", "Bead-like papules along the eyelid margins"], ["tongue", "Thick tongue that cannot be protruded"], ["stridor", "Worsening voice or noisy breathing"], ["seiz", "Seizures or psychiatric symptoms"], ["ct", "Head computed tomography done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("hoarse") && g("eyelid")) L.push("A hoarse or weak voice from infancy WITH bead-like papules along the eyelid margins, moniliform blepharosis, makes the diagnosis before any test. The eyelid sign is pathognomonic and costs nothing to find.");
        else if (g("hoarse")) L.push("EXAMINE THE EYELID MARGINS: bead-like papules, moniliform blepharosis, are pathognomonic in a child with a lifelong hoarse voice.");
        if (g("tongue")) L.push("Thick tongue with a shortened frenulum that cannot be protruded, with waxy yellowish infiltration of face, axillae and elbows and pock-like scars from earlier blistering, completes the picture.");
        if (g("stridor")) L.push("WORSENING VOICE OR NOISY BREATHING: arrange laryngoscopy rather than reassurance. Laryngeal infiltration is what threatens life — progressive hoarseness can proceed to stridor and obstruction, and tracheostomy is occasionally required. Life expectancy is otherwise normal.");
        if (g("seiz")) L.push("Seizures or psychiatric symptoms: image the head. Bilateral calcification of the medial temporal lobes, classically bean-shaped above the sella, affects the amygdala and produces epilepsy and a striking impairment of fear recognition.");
        L.push(g("ct") ? "Head computed tomography done: look specifically at the medial temporal lobes." : "Consider head computed tomography where there are seizures or psychiatric symptoms.");
        L.push("Confirm with ECM1 sequencing, or characteristic histology and immunolabelling on skin biopsy.");
        L.push("There are no evidence-based treatment guidelines: individualise care by manifestation and the patient's wish for symptomatic or cosmetic improvement. Dermabrasion and carbon dioxide laser are used cosmetically, and acitretin has been reported to help skin and voice in some. There is no gene therapy or recombinant protein.");
        return L;
      });
    },
    mopdcalc(el, U) {
      build(el, U, "Microcephalic osteodysplastic primordial dwarfism type II", [["age", "Age (years)", "e.g. 9"], ["months", "Months since last brain angiography", "e.g. 20"]], [["tiny", "Severe prenatal and postnatal growth restriction with profound microcephaly"], ["teeth", "Small widely spaced teeth with abnormal enamel"], ["neuro", "Headache, transient weakness or seizure"], ["found", "Moyamoya or aneurysm already found"], ["anaes", "Anaesthetic planned"], ["metab", "Glucose and blood pressure checked in the last year"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(m) || m < 0 || m > 600) return null;
        if (g("tiny")) L.push("Severe proportionate growth restriction from before birth with profound microcephaly: adult height is usually about 100 cm. Despite the head size, intelligence is often only MILDLY impaired — do not educate or treat the child as severely disabled.");
        if (g("teeth")) L.push("Small widely spaced teeth with abnormal enamel, a prominent nose with a sloping forehead and a high-pitched voice complete the phenotype. Arrange dental care.");
        if (m > 18) L.push("LAST BRAIN ANGIOGRAPHY " + m + " MONTHS AGO: overdue. Magnetic resonance angiography or computed tomographic angiography is advised at diagnosis and at least every 12 to 18 months. Between a third and two-thirds develop moyamoya or an intracranial aneurysm, and both are TREATABLE.");
        else L.push("Brain angiography " + m + " months ago: repeat at least every 12 to 18 months. Neurovascular risk persists across the shortened lifespan.");
        if (g("neuro")) L.push("HEADACHE, TRANSIENT WEAKNESS OR SEIZURE: urgent vascular imaging now. A child can have a stroke from moyamoya or a subarachnoid haemorrhage from an aneurysm at an age when no one is looking.");
        if (g("found")) L.push("Lesion already found: refer for revascularisation or aneurysm treatment. Early detection allows treatment that prevents or minimises long-term sequelae.");
        if (g("anaes")) L.push("ANAESTHETIC PLANNED: assess the airway and cervical spine in advance. The airway is small and the cervical spine may be abnormal.");
        L.push(g("metab") ? "Metabolic screening done." : (a >= 10 ? "Screen for insulin resistance, type 2 diabetes, obesity and hypertension: these appear from adolescence." : "Begin metabolic screening in adolescence."));
        L.push("Confirm with PCNT sequencing. Also arrange orthopaedic review for hip dysplasia and scoliosis. Growth hormone is ineffective here.");
        return L;
      });
    },
    vvmcalc(el, U) {
      build(el, U, "Verrucous venous malformation", [["age", "Age (years)", "e.g. 9"]], [["birth", "Present at birth or early childhood on one limb"], ["warty", "Progressive thickening to warty hyperkeratotic plaque"], ["glut", "GLUT-1 negative"], ["d240", "D2-40 negative"], ["mri", "Magnetic resonance imaging done"], ["laser", "Recurrence after laser or shaving"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("birth") && g("warty")) L.push("A bluish-red patch present from birth on one lower limb that has thickened over years into a warty hyperkeratotic plaque, bleeding when knocked: that EVOLUTION from flat and vascular to warty and keratotic is the history that identifies it. It is initially mistaken for a port-wine stain or an infantile haemangioma.");
        if (g("glut") && g("d240")) L.push("GLUT-1 NEGATIVE and D2-40 NEGATIVE: this settles the diagnosis. GLUT-1 negativity separates it from infantile haemangioma and D2-40 negativity from lymphatic malformation, which is the misdiagnosis most often made.");
        else L.push("REQUEST GLUT-1, D2-40 AND PROX-1 on the biopsy, with MAP3K3 testing: without them this lesion is repeatedly misdiagnosed.");
        L.push(g("mri") ? "Magnetic resonance imaging done: define how far the lesion extends into subcutaneous tissue and muscle before treating." : "IMAGE BEFORE TREATMENT: the lesion extends into subcutaneous tissue and sometimes muscle, which decides what treatment can work.");
        if (g("laser")) L.push("RECURRENCE AFTER LASER OR SHAVING: the deep component was left behind, and this happens almost invariably. Complete full-thickness excision, with grafting where needed, is what is likely to be definitive.");
        else L.push("Complete full-thickness excision is optimal. Laser helps erythema and superficial change but recurs when the deep component remains.");
        L.push("Oral sirolimus was reported safe and effective in a small series, and topical sirolimus is used for superficial lesions. Large lesions need a multidisciplinary approach combining surgery, laser and drug treatment.");
        L.push("The lesion NEVER involutes, unlike an infantile haemangioma, so watchful waiting is not a strategy. It is caused by a somatic mosaic MAP3K3 variant and is not inherited.");
        if (a < 5) L.push("Aged " + a + " years: the lesion may still look flat, but the diagnosis can be made now and treatment planned before it thickens.");
        return L;
      });
    }
  });
})();
