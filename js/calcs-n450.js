/* N-450 calculators: srscalc, chhcalc, geleocalc, threemcalc, adnpcalc */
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
    srscalc(el, U) {
      build(el, U, "Silver-Russell syndrome", [["age", "Age (years)", "e.g. 2"]], [["sga", "Small for gestational age by birth weight or length"], ["failure", "Postnatal growth failure"], ["macro", "Relative macrocephaly at birth"], ["forehead", "Protruding forehead in infancy"], ["asym", "Body asymmetry"], ["feed", "Feeding difficulty or low body mass index"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        const s = (g("sga") ? 1 : 0) + (g("failure") ? 1 : 0) + (g("macro") ? 1 : 0) + (g("forehead") ? 1 : 0) + (g("asym") ? 1 : 0) + (g("feed") ? 1 : 0);
        L.push("Netchine-Harbison score " + s + " of 6 at " + a + " years.");
        if (s >= 4) L.push("FOUR OR MORE OF SIX: the clinical diagnosis is established. Manage as Silver-Russell syndrome now. A normal molecular test does NOT exclude it — testing confirms only about 60%. The scoring system is sensitive but only 36% specific, so review the alternatives too.");
        else L.push("Fewer than four of six: the clinical diagnosis is not established. Reassess as the child grows, since postnatal growth failure and feeding difficulty declare themselves with time.");
        if (g("feed")) L.push("FEEDING IS THE URGENT PROBLEM, not the height. With little muscle and fat but a relatively large brain, these children become hypoglycaemic quickly during illness or fasting. Arrange scheduled feeds, write a SICK-DAY PLAN, and check blood glucose whenever they are unwell.");
        L.push("Do NOT push aggressive catch-up feeding: it drives premature adrenarche, early rapid central puberty and insulin resistance, which cost adult height.");
        if (a >= 5) L.push("Aged " + a + " years: watch for premature adrenarche and early rapid central puberty. Monitor bone age; a gonadotropin-releasing hormone analogue can delay central puberty and preserve adult height potential.");
        if (g("asym")) L.push("Body asymmetry: arrange orthopaedic follow-up for limb length discrepancy and scoliosis.");
        L.push("Test 11p15 methylation and for maternal uniparental disomy of chromosome 7, which matters for recurrence risk. Growth hormone improves height. Care should be multidisciplinary with long-term follow-up into adulthood.");
        return L;
      });
    },
    chhcalc(el, U) {
      build(el, U, "Cartilage-hair hypoplasia", [["htz", "Height Z score", "e.g. -4"], ["age", "Age (years)", "e.g. 3"]], [["limbs", "Short-limbed disproportion with limited elbow extension"], ["hair", "Fine sparse light hair that has never needed cutting"], ["vaccine", "Live vaccine due or recently given"], ["infect", "Recurrent or severe infection"], ["anaemia", "Macrocytic anaemia"], ["lump", "Lymphadenopathy, weight loss or a non-healing skin lesion"]], (v, g) => {
        const h = v("htz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120) return null;
        if (h < -2) L.push("Height Z " + h + " at " + a + " years with short-limbed disproportion: radiographs show metaphyseal irregularity rather than epiphyseal change.");
        if (g("hair")) L.push("Fine, sparse, light, small-calibre hair that has never needed cutting is the clue that makes this diagnosis at the bedside — the shaft is thin rather than broken.");
        if (g("vaccine")) L.push("LIVE VACCINE DUE OR GIVEN: withhold live vaccines, BCG and oral polio above all, until immune function is assessed. Disseminated vaccine disease in an undiagnosed child with combined immunodeficiency is a catastrophe. If one has already been given, monitor closely and seek immunology advice urgently.");
        else L.push("Check lymphocyte subsets, immunoglobulins and vaccine responses BEFORE any live vaccine.");
        if (g("infect")) L.push("Recurrent or severe infection: treat early, consider immunoglobulin replacement, and image the chest for bronchiectasis. Varicella and other viral illness can be severe and needs early antiviral treatment.");
        if (g("anaemia")) L.push("Macrocytic anaemia ranges from mild to a transfusion-dependent picture; use iron chelation where transfusion is ongoing.");
        if (g("lump")) L.push("LYMPHADENOPATHY, WEIGHT LOSS OR A NON-HEALING SKIN LESION: investigate now. Lymphoma, basal cell carcinoma and other cancers occur well above population rates. Do not watch and wait.");
        L.push("Confirm with RMRP sequencing, requesting coverage specifically, since this non-coding gene is often missed on whole-exome sequencing.");
        L.push("Selected patients with severe immunodeficiency warrant haematopoietic stem cell transplantation. Also consider Hirschsprung disease, and test at-risk relatives early.");
        L.push("Cervical instability in the anauxetic form needs special anaesthetic care; affected women should have a planned caesarean section at term for cephalopelvic disproportion.");
        return L;
      });
    },
    geleocalc(el, U) {
      build(el, U, "Geleophysic dysplasia", [["age", "Age (years)", "e.g. 4"]], [["face", "Round full smiling face with short nose and long flat philtrum"], ["hands", "Very short hands and feet with stiff joints"], ["echo", "Echocardiogram done"], ["valve", "Valve stenosis or regurgitation"], ["airway", "Stridor, snoring or upper airway obstruction"], ["surgery", "Anaesthetic planned"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("face") && g("hands")) L.push("A round, full, smiling face with a short nose, anteverted nostrils and a long flat philtrum, with very short hands and feet, stiff joints, thick skin and a hoarse voice, is the gestalt. It looks so like a storage disorder that the commonest error is a prolonged metabolic work-up — send urine glycosaminoglycans once, then move on to the gene panel.");
        L.push(g("echo") ? "Echocardiogram done: continue SCHEDULED echocardiography rather than waiting for a murmur." : "ARRANGE ECHOCARDIOGRAPHY NOW and schedule it thereafter. Valve disease was present at presentation in about two-thirds of a reported series and is the usual cause of early death.");
        if (g("valve")) L.push("Valve stenosis or regurgitation: this progresses relentlessly through childhood. Valve replacement is reserved for severe stenosis or insufficiency; involve a cardiologist and cardiac surgeon.");
        if (g("airway")) L.push("Upper airway obstruction affected about a quarter in the reported series. Assess the airway, arrange a sleep study, and consider tracheostomy for severe tracheal stenosis.");
        if (g("surgery")) L.push("ANAESTHETIC PLANNED: flag the difficult airway in advance. Tracheal narrowing makes anaesthesia hazardous and needs an experienced team and a written plan.");
        L.push("Send a multigene panel including ADAMTSL2, FBN1 and LTBP3: biallelic ADAMTSL2 variants are recessive, heterozygous FBN1 or LTBP3 variants dominant.");
        L.push("Physiotherapy for joint limitation; respiratory care for restrictive lung disease and sleep apnoea.");
        L.push("Tell the family that INTELLIGENCE IS NORMAL. Acromicric dysplasia sits in the same group but lacks the cardiac and airway involvement. Losartan is a preclinical candidate for the FBN1-related form only, not yet clinical treatment.");
        return L;
      });
    },
    threemcalc(el, U) {
      build(el, U, "3-M syndrome", [["htz", "Height Z score", "e.g. -5"], ["ofcz", "Head circumference Z score", "e.g. 0"], ["age", "Age (years)", "e.g. 6"]], [["birth", "Short birth length"], ["face", "Triangular face with prominent forehead and full lips"], ["xray", "Skeletal survey done"], ["ghnormal", "Growth hormone axis normal"], ["spine", "Kyphosis, hyperlordosis or scoliosis"], ["gh", "Growth hormone requested or started"]], (v, g) => {
        const h = v("htz"), o = v("ofcz"), a = v("age"), L = [];
        if (!n(h) || h < -12 || h > 10 || !n(o) || o < -10 || o > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " with head circumference Z " + o + " at " + a + " years: the head is normal in size and therefore looks relatively large. Children here are typically five or more standard deviations below the mean throughout life.");
        if (g("birth")) L.push("Short birth length: the growth restriction begins before birth, which separates this from acquired causes.");
        if (g("face")) L.push("Triangular face with a prominent forehead, full fleshy lips, a fleshy-tipped nose with anteverted nostrils and a pointed chin.");
        L.push(g("xray") ? "Skeletal survey done: look for tall narrow vertebral bodies, slender long bones with reduced shaft width, slender ribs and a foreshortened pelvis. These confirm the diagnosis cheaply." : "REQUEST A SKELETAL SURVEY: tall narrow vertebrae and slender long bones and ribs are distinctive and inexpensive to demonstrate.");
        if (g("ghnormal")) L.push("Growth hormone axis normal: this does NOT argue against the diagnosis. Intelligence and the growth hormone axis are both normal here, and the children are healthy apart from their size.");
        if (g("spine")) L.push("Spinal deformity: thoracic kyphosis, lumbar hyperlordosis and scoliosis are common and progress. Orthopaedic referral, and joint protection for hypermobility and dislocation.");
        else L.push("Survey the spine regularly: kyphosis, hyperlordosis and scoliosis are common and progressive.");
        if (g("gh")) L.push("GROWTH HORMONE: be honest. Response is variable and typically poor, acceleration in reported cases was mainly in the first two years, and adult-height benefit is not established — one followed patient reached 132 cm, minus 6.42 standard deviations. Refer to a paediatric endocrinologist for the decision in prepubertal children.");
        L.push("Confirm with CUL7, OBSL1 and CCDC8 sequencing. Affected women usually need a planned caesarean section because the pelvis is small.");
        return L;
      });
    },
    adnpcalc(el, U) {
      build(el, U, "ADNP syndrome", [["age", "Age (years)", "e.g. 5"], ["tooth", "Age at first tooth (months)", "e.g. 1"]], [["hypo", "Hypotonia with motor and speech delay"], ["autism", "Autism features"], ["eyes", "Vision assessment done"], ["regress", "Loss of skills"], ["seiz", "Seizures"], ["feed", "Feeding difficulty or constipation"]], (v, g) => {
        const a = v("age"), t = v("tooth"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(t) || t < 0 || t > 60) return null;
        if (t <= 4) L.push("First tooth at " + t + " months: VERY EARLY primary tooth eruption is the single most useful clue and is close to diagnostic in a hypotonic child with developmental delay. Parents mention it spontaneously if asked.");
        else L.push("First tooth at " + t + " months: later eruption does not exclude the diagnosis, but very early teeth are the clue that should prompt testing.");
        if (g("hypo")) L.push("Hypotonia with motor and speech delay and intellectual disability is the core; some children never speak, so provide alternative communication early.");
        if (g("autism")) L.push("Autism features are common, often with an unusually sociable and affectionate manner. This condition accounts for about 0.17 per cent of autism spectrum disorder, making it one of the commonest genetic causes.");
        L.push(g("eyes") ? "Vision assessed: refractive error, strabismus and cortical visual impairment are frequent and treating them improves function." : "ARRANGE VISION ASSESSMENT including refraction, strabismus and cortical visual function. This is the care most often overlooked, and poor engagement in therapy is sometimes simply poor vision.");
        if (g("regress")) L.push("LOSS OF SKILLS: assess formally rather than accepting it. Regression has been reported, and treatable causes must be excluded.");
        if (g("seiz")) L.push("Seizures: arrange EEG and treat conventionally.");
        if (g("feed")) L.push("Feeding difficulty and constipation need active attention, with nutritional support; recurrent infections are also reported.");
        if (a >= 11) L.push("Aged " + a + " years: adolescence brings mood difficulty, sleep disturbance and sometimes severe behavioural problems. Plan support in advance.");
        L.push("Diagnose by exome or genome sequencing, which is recommended for any child with developmental delay or intellectual disability. Also arrange echocardiography.");
        L.push("There is no disease-modifying treatment. Low-dose ketamine and an ADNP-derived peptide have been trialled, but the evidence remains preliminary — say so plainly when families ask.");
        return L;
      });
    }
  });
})();
