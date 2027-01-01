/* N-455 calculators: hoscalc, evccalc, phscalc2, tbscalc, nagercalc */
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
    hoscalc(el, U) {
      build(el, U, "Holt-Oram syndrome", [["pr", "PR interval (ms)", "e.g. 210"], ["hr", "Heart rate (beats/min)", "e.g. 58"], ["age", "Age (years)", "e.g. 12"]], [["thumb", "Abnormal thumb: absent, hypoplastic, triphalangeal or duplicated"], ["radial", "Radial, scaphoid or forearm rotation abnormality"], ["septal", "Atrial or ventricular septal defect"], ["syncope", "Syncope or presyncope"], ["ecgyear", "Electrocardiogram done within the last year"], ["surgery", "Septal defect surgery planned"]], (v, g) => {
        const p = v("pr"), h = v("hr"), a = v("age"), L = [];
        if (!n(p) || p < 0 || p > 600 || !n(h) || h < 0 || h > 300 || !n(a) || a < 0 || a > 120) return null;
        if (g("thumb")) L.push("Abnormal thumb present: this is the sign that carries the diagnosis and is regularly walked past. The defect runs along the radial ray, so check the radius, scaphoid, forearm rotation and shoulder too.");
        else L.push("EXAMINE THE THUMBS. Every patient with an atrial septal defect should have their thumbs looked at, and every child with a thumb or radial anomaly needs an echocardiogram and electrocardiogram.");
        if (p > 200) L.push("PR interval " + p + " ms indicates first-degree atrioventricular block. Block here progresses UNPREDICTABLY to complete block with syncope or sudden death — refer to cardiology and monitor closely.");
        else L.push("PR interval " + p + " ms is normal today, which means only that the electrocardiogram must be repeated. A normal trace says nothing about next year.");
        if (h < 50) L.push("Heart rate " + h + " at " + a + " years is low: sinus bradycardia can be the first sign of conduction disease. Arrange Holter monitoring.");
        if (g("syncope")) L.push("SYNCOPE OR PRESYNCOPE: assume advancing atrioventricular block until proved otherwise. Admit for monitoring and discuss pacing.");
        if (g("septal")) L.push("Septal defect present: conduction disease can accompany it or occur alone, and limb and cardiac severity do NOT correlate, so a trivial hand is no reassurance.");
        if (g("surgery")) L.push("Septal surgery planned: consider placing epicardial pacing leads at the same operation, since pacing is needed more often than the structural disease suggests.");
        L.push(g("ecgyear") ? "Electrocardiogram within the year: continue annually for life, with periodic Holter monitoring." : "ARRANGE AN ELECTROCARDIOGRAM NOW and annually thereafter, even with normal heart structure.");
        L.push("TBX5 testing confirms the diagnosis in more than 70% meeting strict criteria but does NOT alter management. Evaluate at-risk relatives presymptomatically, and assess affected women before or early in pregnancy.");
        return L;
      });
    },
    evccalc(el, U) {
      build(el, U, "Ellis-van Creveld syndrome", [["age", "Age (months)", "e.g. 3"], ["sats", "Oxygen saturation (%)", "e.g. 92"]], [["poly", "Bilateral postaxial polydactyly of the hands"], ["oral", "Accessory frenula or notched alveolar ridge"], ["nails", "Dysplastic nails or natal teeth"], ["echo", "Echocardiogram done"], ["distress", "Respiratory distress"], ["cons", "Consanguinity or isolated community"]], (v, g) => {
        const m = v("age"), s = v("sats"), L = [];
        if (!n(m) || m < 0 || m > 1200 || !n(s) || s < 0 || s > 100) return null;
        if (g("poly") && g("oral")) L.push("Postaxial polydactyly WITH accessory frenula and a notched alveolar ridge: that combination makes this diagnosis without a test and separates it from Jeune syndrome and the other short-rib dysplasias.");
        else if (g("poly")) L.push("LIFT THE LIP: accessory frenula obliterating the labial sulcus, a notched alveolar ridge, natal teeth and conical or missing teeth are the findings that confirm this rather than another short-rib dysplasia.");
        if (g("nails")) L.push("Dysplastic nails or natal teeth support the ectodermal component of the diagnosis.");
        if (s < 94 || g("distress")) L.push("Oxygen saturation " + s + "% or respiratory distress: support the airway and breathing. The narrow chest causes distress as in Jeune syndrome, but here it usually IMPROVES substantially with growth.");
        L.push(g("echo") ? "Echocardiogram done: look specifically for a COMMON ATRIUM, often with an atrioventricular septal defect. Heart disease affects about half to 60% and contributes to most infant deaths." : "ARRANGE AN ECHOCARDIOGRAM. Common atrium with an atrioventricular septal defect is the characteristic lesion and the heart determines survival.");
        L.push("The kidneys are typically SPARED here, unlike Jeune syndrome, so those who survive infancy do relatively well.");
        if (g("cons")) L.push("Consanguinity or an isolated community: this recessive condition is concentrated in such populations. Counsel about a one in four recurrence.");
        if (m < 12) L.push("Aged " + m + " months: the first year is when heart disease and respiratory compromise carry the greatest risk.");
        L.push("Arrange dental and oral surgical care from infancy for feeding and later speech, hand surgery for polydactyly, and orthopaedic review for limb and knee deformity. Send EVC and EVC2 testing.");
        return L;
      });
    },
    phscalc2(el, U) {
      build(el, U, "Pallister-Hall syndrome", [["cort", "Morning cortisol (nmol/L)", "e.g. 120"], ["na", "Sodium (mmol/L)", "e.g. 132"]], [["meso", "Mesoaxial or central polydactyly"], ["ham", "Hypothalamic hamartoma on imaging"], ["laugh", "Brief bursts of mirthless laughter"], ["epig", "Bifid epiglottis or laryngeal cleft"], ["anus", "Imperforate anus"], ["surg", "Surgical removal of the hamartoma being considered"]], (v, g) => {
        const c = v("cort"), na = v("na"), L = [];
        if (!n(c) || c < 0 || c > 2000 || !n(na) || na < 80 || na > 200) return null;
        if (c < 140) L.push("MORNING CORTISOL " + c + " nmol/L IS LOW: treat now. Cortisol deficiency is the urgent problem in this syndrome, it occurs in nonfamilial cases in particular, and an adrenal crisis can happen while the team discusses neurosurgery. Start hydrocortisone and teach stress dosing.");
        else L.push("Morning cortisol " + c + " nmol/L: reassuring today, but check the full pituitary profile and thyroid function, and repeat if the child becomes unwell.");
        if (na < 130) L.push("Sodium " + na + " mmol/L is low: consider adrenal insufficiency and check cortisol urgently.");
        if (g("meso") && g("ham")) L.push("Hypothalamic hamartoma WITH mesoaxial polydactyly establishes the clinical diagnosis. The central position of the extra digit, with a Y-shaped metacarpal, differs from the postaxial polydactyly of Ellis-van Creveld and Bardet-Biedl syndromes and is the clue that should prompt brain imaging.");
        else if (g("meso")) L.push("Central polydactyly: IMAGE THE BRAIN for a hypothalamic hamartoma.");
        if (g("surg")) L.push("DO NOT REMOVE THE HAMARTOMA. Removal is not indicated and often results in iatrogenic pituitary insufficiency or other complications.");
        if (g("laugh")) L.push("Brief bursts of mirthless laughter are GELASTIC SEIZURES, commonly mistaken for colic or behaviour. In this syndrome the seizures are generally milder and respond to treatment, unlike the intractable epilepsy of isolated hamartoma. Avoid stimulants that may exacerbate them.");
        if (g("epig")) L.push("Bifid epiglottis is close to specific for this syndrome. It typically needs no treatment, but a laryngeal cleft can cause aspiration and is managed by severity.");
        if (g("anus")) L.push("Imperforate anus: arrange surgical repair. Check renal ultrasound too.");
        L.push("Confirm with GLI3 testing; the same gene causes Greig cephalopolysyndactyly syndrome, so counselling depends on where in the gene the variant falls. Inheritance is autosomal dominant.");
        return L;
      });
    },
    tbscalc(el, U) {
      build(el, U, "Townes-Brocks syndrome", [["creat", "Creatinine (micromol/L)", "e.g. 70"], ["age", "Age (years)", "e.g. 6"]], [["anus", "Imperforate anus or anal stenosis"], ["ears", "Dysplastic ears, preauricular tags or pits"], ["extra", "Triphalangeal or duplicated thumb"], ["absent", "Thumb hypoplastic or absent instead"], ["renalus", "Renal ultrasound done"], ["audio", "Audiometry within the last year"]], (v, g) => {
        const c = v("creat"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(a) || a < 0 || a > 120) return null;
        if (g("anus") && g("ears") && g("extra")) L.push("Anal, ear and thumb anomalies together form the triad. Imperforate anus or anal stenosis, dysplastic ears and typical thumb malformations are the major criteria.");
        if (g("extra")) L.push("A TRIPHALANGEAL OR DUPLICATED thumb points to Townes-Brocks syndrome rather than VACTERL association, where the thumb is typically hypoplastic or ABSENT. That single distinction is the one worth remembering, since the two otherwise look alike and are managed differently.");
        if (g("absent")) L.push("A hypoplastic or absent thumb favours VACTERL association or Fanconi anaemia — look for vertebral and tracheo-oesophageal anomalies and consider chromosome breakage testing.");
        if (g("ears") && g("anus")) L.push("Ear tags with an anal anomaly are not cosmetic: they call for hearing assessment AND renal imaging.");
        if (c > 110 && a < 18) L.push("Creatinine " + c + " micromol/L at " + a + " years is raised: renal impairment affects about 42%, including end-stage disease. Refer to nephrology and plan replacement therapy.");
        L.push(g("renalus") ? "Renal ultrasound done: horseshoe kidney, renal hypoplasia or cysts may be seen — but function can decline even when imaging is NORMAL, so monitor it for life." : "ARRANGE RENAL ULTRASOUND AND FUNCTION, and keep monitoring function for life whatever the imaging shows. This is forgotten once the anorectal surgery has healed.");
        L.push(g("audio") ? "Audiometry within the year: continue annually. The mild form worsens with age in about 65%." : "ARRANGE AUDIOMETRY and repeat annually — a normal newborn screen does not settle the matter, since loss is often sensorineural and progressive.");
        L.push("Send SALL1 sequencing, which finds a variant in about 70% of probands. EXAMINE BOTH PARENTS' hands and ears before calling the case sporadic: expression is very variable and ear pits with a slightly odd thumb may be the only signs.");
        L.push("Also arrange an echocardiogram, and prenatal cardiac and nephrology evaluation for affected pregnant women.");
        return L;
      });
    },
    nagercalc(el, U) {
      build(el, U, "Nager syndrome", [["open", "Mouth opening (mm)", "e.g. 15"], ["sats", "Oxygen saturation (%)", "e.g. 93"]], [["face", "Downslanting fissures, malar hypoplasia, eyelid coloboma"], ["micro", "Severe micrognathia with glossoptosis"], ["pre", "Preaxial limb defect: absent, hypoplastic or triphalangeal thumb"], ["post", "Postaxial limb defect instead"], ["anaes", "Anaesthetic or intubation planned"], ["trach", "Tracheostomy in place"]], (v, g) => {
        const o = v("open"), s = v("sats"), L = [];
        if (!n(o) || o < 0 || o > 80 || !n(s) || s < 0 || s > 100) return null;
        if (g("face") && g("pre")) L.push("A Treacher Collins-like face WITH a preaxial limb defect is Nager syndrome. The mandible is typically SMALLER than in Treacher Collins syndrome and the airway correspondingly worse.");
        if (g("post")) L.push("A POSTAXIAL limb defect, on the little finger side, points instead to Miller syndrome. The preaxial pattern is what names Nager syndrome.");
        if (o < 20) L.push("MOUTH OPENING " + o + " mm: trismus this severe can make direct laryngoscopy IMPOSSIBLE. A baby can be lost during an attempted intubation that should never have been attempted.");
        if (s < 94 || g("micro")) L.push("Airway obstruction from micrognathia, glossoptosis and trismus dominates the neonatal course. Use a nasopharyngeal airway and prone positioning, and consider tracheostomy EARLY where obstruction persists.");
        if (g("anaes")) L.push("ANAESTHETIC OR INTUBATION PLANNED: plan it as a difficult airway. Use fibreoptic technique or intubation through a supraglottic device, have the nasopharyngeal airway ready for induction and recovery, and give NO muscle relaxant until the airway is secured.");
        if (g("trach")) L.push("Tracheostomy in place: continue tracheostomy care and review decannulation only with airway reassessment.");
        L.push("Arrange audiometry: conductive hearing loss from middle ear anomaly is near-universal. Fit hearing aids and start speech therapy EARLY, because intelligence is usually NORMAL and the gain is large.");
        L.push("Assess the palate and feeding: cleft palate and feeding difficulty are common and gastrostomy is sometimes needed. Plan hand and forearm surgery for thumb and radial anomalies and radioulnar synostosis.");
        L.push("Send SF3B4 sequencing, found in more than half. Most sources describe autosomal dominant inheritance, though one reference entry states recessive, so counsel with that uncertainty acknowledged.");
        return L;
      });
    }
  });
})();
