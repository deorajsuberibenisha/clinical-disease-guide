/* N-453 calculators: pcdcalc, joubertcalc, nphpcalc, heterotaxycalc, scleromyxcalc */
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
    pcdcalc(el, U) {
      build(el, U, "Primary ciliary dyskinesia", [["nno", "Nasal nitric oxide (nL/min)", "e.g. 30"], ["age", "Age (years)", "e.g. 7"]], [["neo", "Unexplained respiratory distress as a term newborn"], ["cough", "Daily wet cough since infancy"], ["nose", "Year-round blocked or runny nose from the first weeks"], ["situs", "Situs inversus or heterotaxy"], ["ear", "Persistent glue ear or otorrhoea after grommets"], ["recent", "Chest infection within the last 4 weeks"]], (v, g) => {
        const x = v("nno"), a = v("age"), L = [];
        if (!n(x) || x < 0 || x > 1000 || !n(a) || a < 0 || a > 120) return null;
        let s = 0;
        if (g("neo")) s++;
        if (g("cough")) s++;
        if (g("nose")) s++;
        if (g("ear")) s++;
        if (g("recent")) L.push("CHEST INFECTION WITHIN 4 WEEKS: delay the nasal nitric oxide measurement by two to four weeks. Infections lower the reading and will mislead you.");
        else if (x < 77) L.push("Nasal nitric oxide " + x + " nL/min is low and supports the diagnosis — but no adjunct test diagnoses or excludes this condition alone. Confirm with genetics or electron microscopy at an experienced centre.");
        else L.push("Nasal nitric oxide " + x + " nL/min is not low, which makes the diagnosis less likely, but it does NOT exclude it. Weigh the clinical history.");
        L.push("Clinical features present: " + s + " of 4 (neonatal distress at term, daily wet cough, year-round rhinitis, ear disease). Two or more should prompt testing.");
        if (g("neo")) L.push("Unexplained respiratory distress in a TERM newborn occurs in about three-quarters and is the history most often missed — it is a far better screening question than situs inversus.");
        else L.push("Ask specifically about unexplained respiratory distress at term birth: it occurs in about three-quarters and is repeatedly overlooked.");
        if (g("situs")) L.push("Situs inversus or heterotaxy present: with bronchiectasis and sinusitis this is Kartagener syndrome. Heterotaxy with complex heart disease is over-represented.");
        else L.push("No situs abnormality: fewer than half of affected people have one, so a normal chest radiograph with the heart on the left does NOT exclude the diagnosis. That assumption costs years of delay.");
        if (g("ear")) L.push("Persistent ear disease: consider hearing aids rather than grommets, which discharge persistently. Arrange audiology.");
        L.push("Measure nasal nitric oxide BEFORE nasal brushing or biopsy, using exhalation against resistance or breath-hold. Also send sweat chloride and immunoglobulins to exclude mimics.");
        L.push("Management is daily airway clearance physiotherapy, prompt and prolonged antibiotics guided by sputum culture, regular spirometry and sputum surveillance, influenza and pneumococcal vaccination, and avoidance of tobacco smoke.");
        if (a >= 18) L.push("Aged " + a + ": discuss fertility. Men are usually infertile from immotile sperm and female fertility is reduced.");
        return L;
      });
    },
    joubertcalc(el, U) {
      build(el, U, "Joubert syndrome", [["age", "Age (years)", "e.g. 3"], ["creat", "Creatinine (micromol/L)", "e.g. 45"]], [["mts", "Molar tooth sign on magnetic resonance imaging"], ["hypo", "Infantile hypotonia with developmental delay"], ["eyes", "Head thrusting or nystagmus"], ["breath", "Episodes of fast then absent breathing while awake"], ["renal", "Kidney function and ultrasound done"], ["vision", "Retinal assessment done"]], (v, g) => {
        const a = v("age"), c = v("creat"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(c) || c < 0 || c > 2000) return null;
        if (g("mts")) L.push("Molar tooth sign present: this neuroradiological finding is OBLIGATORY for the diagnosis — a deep interpeduncular fossa, prominent straight thickened superior cerebellar peduncles and vermian hypoplasia at the midbrain-pons junction.");
        else L.push("WITHOUT THE MOLAR TOOTH SIGN the diagnosis cannot be made: arrange magnetic resonance imaging of the brain with axial views at the midbrain-pons junction.");
        if (g("hypo") && g("mts")) L.push("Infantile hypotonia, developmental delay and the molar tooth sign form the classic triad. The hypotonia gives way to ATAXIA rather than improvement, and cognitive outcome ranges from severe impairment to normal intelligence — avoid an early gloomy prognosis.");
        if (g("eyes")) L.push("Head thrusting from oculomotor apraxia, with nystagmus, is often the first clue in a hypotonic infant: the eyes cannot initiate a saccade so the head moves the gaze.");
        if (g("breath")) L.push("Episodes of alternating hyperpnoea and apnoea WHILE AWAKE are characteristic and typically settle over the first years. Tell the family this rather than repeating cardiac and metabolic tests. Consider a sleep study, cardiorespiratory monitoring in a newborn, and caffeine or supplemental oxygen.");
        L.push(g("renal") ? "Kidney assessment done: repeat it. Nephronophthisis typically reaches end-stage kidney disease in the second decade with almost no early symptoms." : "ARRANGE KIDNEY FUNCTION AND ULTRASOUND. This is a ciliopathy, not a brain-only diagnosis, and nephronophthisis is silent until late.");
        if (c > 80 && a < 18) L.push("Creatinine " + c + " micromol/L at " + a + " years is high for age: think nephronophthisis and plan renal replacement therapy.");
        L.push(g("vision") ? "Retina assessed: repeat annually." : "ARRANGE RETINAL ASSESSMENT. A retinal dystrophy may be the reason a child appears to stop progressing.");
        L.push("Also check liver function and ultrasound for congenital hepatic fibrosis, and look for polydactyly, a broad forehead with high rounded eyebrows and a triangular mouth.");
        L.push("Send a gene panel or exome sequencing, and offer genetic counselling. Care is supportive and surveillance-based; there is no disease-modifying treatment.");
        return L;
      });
    },
    nphpcalc(el, U) {
      build(el, U, "Nephronophthisis", [["creat", "Creatinine (micromol/L)", "e.g. 180"], ["hb", "Haemoglobin (g/L)", "e.g. 92"], ["age", "Age (years)", "e.g. 11"]], [["poly", "Polydipsia, polyuria or nocturia"], ["enur", "Secondary enuresis after years of dryness"], ["bland", "Urine dipstick bland"], ["growth", "Growth retardation"], ["small", "Small or normal-sized echogenic kidneys on ultrasound"], ["extra", "Retinal dystrophy, liver fibrosis or the molar tooth sign"]], (v, g) => {
        const c = v("creat"), h = v("hb"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(h) || h < 0 || h > 250 || !n(a) || a < 0 || a > 120) return null;
        let s = 0;
        if (g("poly")) s++;
        if (g("enur")) s++;
        if (g("bland")) s++;
        if (g("growth")) s++;
        if (g("small")) s++;
        L.push("Features present: " + s + " of 5. Polyuria with secondary enuresis, a bland dipstick, poor growth and small echogenic kidneys together make this diagnosis very likely.");
        if (g("bland")) L.push("BLAND URINE DIPSTICK: do not be reassured. This disease does the opposite of what is expected — no oedema, no haematuria, little proteinuria and no hypertension until very late, which is why most children are found only in established renal failure.");
        if (g("poly") || g("enur")) L.push("Polyuria, nocturia or secondary bedwetting reflects the concentrating defect, which comes FIRST. Never restrict fluid: these children are obligate polyurics and dehydrate readily during any illness.");
        if (h < 110 && c < 150) L.push("Haemoglobin " + h + " g/L with creatinine " + c + " micromol/L: anaemia out of proportion to the creatinine suggests tubulointerstitial disease, and erythropoietin deficiency can be the presenting finding before function declines significantly.");
        else if (h < 110) L.push("Haemoglobin " + h + " g/L: treat the anaemia of chronic kidney disease.");
        if (g("small")) L.push("Small or normal-sized echogenic kidneys, with cysts at the corticomedullary junction if present, separate this from polycystic kidney disease, in which the kidneys are LARGE.");
        else L.push("A normal ultrasound does NOT exclude the diagnosis — it may remain negative in isolated disease. Test genetically, starting with NPHP1.");
        if (g("extra")) L.push("Extrarenal features present: retinal dystrophy means Senior-Loken syndrome, the molar tooth sign means Joubert syndrome, and liver fibrosis or skeletal dysplasia indicate the wider ciliopathies. These alter surveillance.");
        else L.push("Examine the eyes and assess the liver: the syndromic forms change surveillance and naming.");
        if (c > 300) L.push("Creatinine " + c + " micromol/L: plan kidney replacement therapy now. The median age at end-stage disease in the juvenile form is 13 years, and transplantation works well because the disease does NOT recur in the graft.");
        else L.push("Monitor renal function 3-6-monthly and plan replacement therapy early. Nothing slows progression.");
        L.push("Send NPHP1 and a gene panel; biopsy only where testing is unavailable or negative. Screen siblings and offer counselling.");
        return L;
      });
    },
    heterotaxycalc(el, U) {
      build(el, U, "Heterotaxy syndrome", [["age", "Age (years)", "e.g. 2"]], [["right", "Right isomerism picture (asplenia, complex cyanotic heart disease)"], ["hj", "Howell-Jolly bodies on blood film"], ["proph", "On daily antibiotic prophylaxis"], ["vacc", "Pneumococcal and other encapsulated-organism vaccines given"], ["block", "Bradycardia or complete heart block"], ["bilious", "Bilious vomiting"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("bilious")) L.push("BILIOUS VOMITING IS A SURGICAL EMERGENCY: treat as midgut volvulus on malrotation until excluded. Malrotation occurs in both isomerisms and volvulus is a frequently missed killer.");
        if (g("right")) L.push("Right isomerism — two right-sided bodies, so there is NO SPLEEN, with severe complex cyanotic heart disease, usually an atrioventricular septal defect, total anomalous pulmonary venous drainage and pulmonary stenosis or atresia. These children die of infection and of heart disease.");
        else L.push("Left isomerism — two left-sided bodies with many small spleens, less severe heart disease, but interrupted inferior vena cava with azygos continuation, biliary atresia and HEART BLOCK from an abnormal conduction system.");
        if (g("hj")) L.push("Howell-Jolly bodies present: the spleen is absent or non-functioning. Use irradiated blood products.");
        else L.push("Check a blood film for Howell-Jolly bodies and image or scan the splenic tissue.");
        if (g("proph")) L.push("On prophylaxis: continue until at least age 5 in asplenia, and in polysplenia until splenic function is assessed. But prophylaxis does NOT prevent sepsis — in one cohort six of seven septic patients were taking it, so any fever needs urgent assessment.");
        else L.push("START DAILY PROPHYLAXIS with penicillin or amoxicillin and request an immunology consultation.");
        L.push(g("vacc") ? "Vaccines given: reinforce them, since parental knowledge and adherence were unsatisfactory in a reported cohort." : (a >= 2 ? "Give pneumococcal immunisation now — it is indicated from age 2 in asplenia and in polysplenia without functional tissue." : "Plan pneumococcal immunisation at age 2."));
        if (g("block")) L.push("BRADYCARDIA OR HEART BLOCK: this belongs to left isomerism and may need pacing, including in the newborn. Arrange electrocardiography and Holter monitoring.");
        else if (!g("right")) L.push("Check the rhythm with an electrocardiogram and Holter monitoring: complete heart block is the hazard of left isomerism.");
        if (!g("right")) L.push("In a jaundiced baby, assess for biliary atresia before the window for Kasai portoenterostomy closes.");
        L.push("Arrange an upper gastrointestinal contrast study for malrotation, and note any interrupted inferior vena cava before femoral vascular access or catheterisation.");
        L.push("There are no formal guidelines for splenic testing or prophylaxis duration, and practice varies widely.");
        return L;
      });
    },
    scleromyxcalc(el, U) {
      build(el, U, "Scleromyxoedema", [["tsh", "TSH (mIU/L)", "e.g. 2.1"]], [["papules", "Waxy 2-3 mm papules in linear arrays with diffuse induration"], ["mucin", "Biopsy shows dermal mucin with fibroblast proliferation and fibrosis"], ["para", "Monoclonal gammopathy found"], ["thyroid", "Thyroid function normal"], ["neuro", "Fever, confusion or seizure"], ["ivig", "On regular high-dose immunoglobulin"]], (v, g) => {
        const t = v("tsh"), L = [];
        if (!n(t) || t < 0 || t > 200) return null;
        if (g("neuro")) L.push("FEVER, CONFUSION OR SEIZURE IN SCLEROMYXOEDEMA IS THE DERMATO-NEURO SYNDROME: an abrupt encephalopathy that is frequently fatal without urgent high-dose intravenous immunoglobulin and corticosteroids. Treat it now — do not work it up slowly as an infection. It can occur at any time, including during remission.");
        let s = 0;
        if (g("papules")) s++;
        if (g("mucin")) s++;
        if (g("para")) s++;
        if (g("thyroid")) s++;
        L.push("Diagnostic criteria met: " + s + " of 4 (generalised papular and sclerodermoid eruption; dermal mucin with fibroblast proliferation and fibrosis; monoclonal gammopathy; ABSENCE of thyroid disease).");
        if (g("papules")) L.push("Firm waxy papules in dense linear arrays on glabella, behind the ears, neck, forearms and hands, with induration between them, give the leonine facies of deep forehead furrowing and the doughnut sign over the proximal interphalangeal joints.");
        if (g("para")) L.push("Monoclonal gammopathy present, typically immunoglobulin G lambda. The paraprotein is usually small and stable, so its SIZE should not decide whether treatment is needed.");
        else L.push("Send serum protein electrophoresis, immunofixation and free light chains: a gammopathy is almost invariable.");
        if (t > 4.5 || t < 0.4) L.push("TSH " + t + " mIU/L is abnormal: thyroid disease must be EXCLUDED, since mucinosis also occurs there. Reconsider the diagnosis.");
        else L.push("TSH " + t + " mIU/L is within range, satisfying the requirement that thyroid disease be absent.");
        L.push(g("ivig") ? "On regular immunoglobulin: do not interrupt it casually. Severe neuromuscular deterioration followed a two-month break in a reported patient, improving with more frequent infusions but needing oral corticosteroids for worsening myopathy." : "High-dose intravenous immunoglobulin, about 2 g/kg per month over a four to five day cycle with maintenance infusions roughly every six weeks, is the best-reported treatment. Steroids, thalidomide, retinoids, melphalan, cyclophosphamide and stem cell transplantation have also been used.");
        L.push("Assess swallowing, creatine kinase and lung function: dysphagia, proximal myopathy, arthropathy and restrictive lung disease are part of the disease. There are no standardised treatment guidelines.");
        return L;
      });
    }
  });
})();
