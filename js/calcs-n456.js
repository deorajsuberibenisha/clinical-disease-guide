/* N-456 calculators: borcalc, frasercalc, millercalc, gcpscalc, carpentercalc */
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
    borcalc(el, U) {
      build(el, U, "Branchio-oto-renal spectrum disorder", [["creat", "Creatinine (micromol/L)", "e.g. 80"], ["age", "Age (years)", "e.g. 8"]], [["fistula", "Branchial cleft cyst or fistula in the neck"], ["pit", "Preauricular pit or tag"], ["deaf", "Hearing loss"], ["renalus", "Renal ultrasound done"], ["family", "Relatives with ear pits, neck openings or deafness"], ["middleear", "Middle ear surgery planned"]], (v, g) => {
        const c = v("creat"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 3000 || !n(a) || a < 0 || a > 120) return null;
        if (g("fistula") && g("deaf")) L.push("A branchial cleft fistula at the lower anterior border of sternocleidomastoid WITH hearing loss is close to diagnostic. A preauricular pit alone is common and usually harmless — the neck fistula is the discriminating sign.");
        else if (g("pit") && !g("fistula")) L.push("A preauricular pit on its own is usually harmless. Look for a NECK opening and test the hearing before pursuing this diagnosis.");
        if (g("deaf")) L.push("Hearing loss here may be conductive, sensorineural or mixed and is often progressive, with ossicular malformation and a characteristic cochlear anomaly. Fit hearing aids and arrange educational support.");
        L.push(g("renalus") ? "Renal ultrasound done: the spectrum runs from mild unilateral hypoplasia to bilateral agenesis, and the renal component determines life expectancy. Keep monitoring function." : "ARRANGE A RENAL ULTRASOUND AND RENAL FUNCTION TODAY. Every newly diagnosed patient needs it regardless of symptoms.");
        if (c > 110 && a < 18) L.push("Creatinine " + c + " micromol/L at " + a + " years is raised: refer to nephrology. Treating vesicoureteric reflux medically or surgically may prevent progression to end-stage disease, which may need transplantation.");
        if (g("family")) L.push("Affected relatives: families often contain several people with \"a little hole in the neck\" that nobody has connected. Screen at-risk relatives for hearing loss AND renal involvement — a parent with nothing but an ear pit can have a child with renal agenesis.");
        else L.push("EXAMINE AND SCAN THE PARENTS rather than reassuring them: expression is very variable in this dominant condition.");
        if (g("middleear")) L.push("Middle ear surgery planned: image the temporal bone first, since ossicular and cochlear anomalies are characteristic.");
        L.push("Send EYA1 and SIX1 testing. Avoid nephrotoxic medicines. Surveillance is semiannual examination for hearing impairment with annual audiometry, plus renal function monitoring and nephrology or urology review.");
        return L;
      });
    },
    frasercalc(el, U) {
      build(el, U, "Fraser syndrome", [["gest", "Gestation (weeks)", "e.g. 20"]], [["crypt", "Cryptophthalmos"], ["synd", "Cutaneous syndactyly"], ["airway", "Laryngeal atresia or stenosis suspected"], ["renal", "Renal agenesis or dysplasia"], ["genital", "Ambiguous or malformed genitalia"], ["sib", "Affected sibling"]], (v, g) => {
        const w = v("gest"), L = [];
        if (!n(w) || w < 0 || w > 45) return null;
        let maj = 0;
        if (g("crypt")) maj++;
        if (g("synd")) maj++;
        if (g("airway")) maj++;
        if (g("renal")) maj++;
        if (g("sib")) maj++;
        L.push("Major criteria present: " + maj + ". The revised scheme requires three major, or two major with two minor, or one major with three minor criteria. Airway and urinary tract anomalies were ADDED as major criteria, and intellectual disability and clefting were removed.");
        if (g("crypt")) L.push("Cryptophthalmos: skin runs continuously from forehead to cheek over a malformed globe, often with a tongue of hair from the temple towards the eyebrow. Eye abnormalities typically lead to visual impairment or loss.");
        if (g("airway")) L.push("LARYNGEAL OBSTRUCTION SUSPECTED: plan delivery where immediate tracheostomy or an ex utero intrapartum approach is possible. The baby cannot be ventilated from above unless this is anticipated. On ultrasound look for echogenic enlarged lungs with a dilated fluid-filled trachea.");
        if (g("renal")) L.push("Renal agenesis or dysplasia: if BOTH kidneys are absent, survival is not possible whatever is done to the airway. Explain this plainly and kindly.");
        if (g("genital")) L.push("Ambiguous or malformed genitalia: plan urogenital assessment and surgery after the airway is secure.");
        if (w > 0 && w < 24) L.push("At " + w + " weeks: the diagnosis is usually made by ultrasound at about 18 weeks, with genetic testing to confirm. Store tissue for future prenatal diagnosis.");
        L.push("Send FRAS1, FREM2 and GRIP1 testing; FRAS1 accounts for about half of cases. Inheritance is autosomal recessive with a 25% sibling recurrence, so prenatal diagnosis matters for counselling.");
        L.push("For survivors, expect NORMAL cognition — intellectual disability was removed from the criteria — and arrange ophthalmic care aimed at salvaging vision and preventing corneal exposure, syndactyly release, hearing aids and developmental support.");
        return L;
      });
    },
    millercalc(el, U) {
      build(el, U, "Miller syndrome", [["open", "Mouth opening (mm)", "e.g. 18"], ["sats", "Oxygen saturation (%)", "e.g. 94"]], [["face", "Downslanting fissures, malar hypoplasia, eyelid coloboma"], ["post", "Postaxial limb defect: absent or hypoplastic fifth digits"], ["pre", "Preaxial (thumb side) defect instead"], ["micro", "Severe micrognathia"], ["anaes", "Anaesthetic or intubation planned"], ["speech", "Delayed speech"]], (v, g) => {
        const o = v("open"), s = v("sats"), L = [];
        if (!n(o) || o < 0 || o > 80 || !n(s) || s < 0 || s > 100) return null;
        if (g("face") && g("post")) L.push("A Treacher Collins-like face WITH postaxial limb defects — absent or hypoplastic fifth digits, incomplete ulna and fibula, radioulnar synostosis — is Miller syndrome.");
        if (g("pre")) L.push("A PREAXIAL, thumb-side defect points to Nager syndrome instead. Since the faces are almost indistinguishable, the hands and feet are what tell the two conditions apart, and the inheritance and counselling differ.");
        if (o < 25) L.push("Mouth opening " + o + " mm: plan the airway. With severe micrognathia, direct laryngoscopy may be very difficult.");
        if (s < 94 || g("micro")) L.push("The mandible is so small that the airway is at risk from birth: nasopharyngeal airway, prone positioning and early consideration of tracheostomy. Feeding difficulty is common in infancy.");
        if (g("anaes")) L.push("ANAESTHETIC PLANNED: treat as a difficult airway. Fibreoptic technique or intubation through a supraglottic device, and NO muscle relaxant until the airway is secure.");
        if (g("speech")) L.push("Delayed speech: arrange AUDIOMETRY first. Intelligence is typically normal and the delay comes from conductive hearing loss, so early hearing aids matter more than anything else for long-term function.");
        else L.push("Arrange audiometry: conductive hearing loss is the reason speech is delayed in a child of normal intelligence.");
        L.push("Also assess the palate, arrange an echocardiogram and renal ultrasound for the less common anomalies, and radiograph hands, feet, forearms and legs.");
        L.push("Confirm with DHODH sequencing at a specialised laboratory; inheritance is autosomal recessive. DHODH is the target of leflunomide and teriflunomide, which is a useful hook for the pathway.");
        return L;
      });
    },
    gcpscalc(el, U) {
      build(el, U, "Greig cephalopolysyndactyly syndrome", [["oc", "Head circumference centile", "e.g. 98"], ["ipd", "Interpupillary distance centile", "e.g. 98"]], [["pre", "Preaxial polydactyly: broad or duplicated great toe or thumb"], ["meso", "Mesoaxial (central) polydactyly instead"], ["synd", "Cutaneous syndactyly"], ["delay", "Developmental delay or seizures"], ["del", "7p14.1 deletion found on microarray"], ["skull", "Abnormal head shape or ridged suture"]], (v, g) => {
        const oc = v("oc"), ipd = v("ipd"), L = [];
        if (!n(oc) || oc < 0 || oc > 100 || !n(ipd) || ipd < 0 || ipd > 100) return null;
        if (g("meso")) L.push("MESOAXIAL (CENTRAL) POLYDACTYLY points to Pallister-Hall syndrome, caused by the same gene: image the brain for a hypothalamic hamartoma and send a morning cortisol, because cortisol deficiency there is urgent. This changes the management entirely.");
        if (g("pre") && g("synd")) L.push("Preaxial polydactyly — characteristically a broad duplicated great toe — with cutaneous syndactyly between the third and fourth fingers and the first and second toes is the physical signature of this syndrome.");
        if (oc > 90 && ipd > 97) L.push("Head circumference centile " + oc + " with interpupillary distance centile " + ipd + ": macrocephaly with widely spaced eyes above the 97th centile fits the classic description.");
        else L.push("Head circumference centile " + oc + " and interpupillary distance centile " + ipd + ": the classic description requires macrocephaly with an interpupillary distance above the 97th centile, so reconsider the diagnosis if both are unremarkable.");
        if (g("skull")) L.push("ABNORMAL HEAD SHAPE OR RIDGED SUTURE: exclude craniosynostosis urgently — it is the one feature here that needs prompt surgical attention.");
        if (g("del")) L.push("A 7p14.1 deletion involving GLI3: this changes the prognosis. The minority with larger deletions or callosal agenesis are the ones with developmental delay and seizures, so arrange developmental follow-up.");
        if (g("delay")) L.push("Developmental delay or seizures: image the brain. About 20% have corpus callosum hypoplasia or agenesis, but serious problems are otherwise RARE.");
        else L.push("Most affected people have normal intelligence and a normal lifespan. Confirm the diagnosis, then STOP the unnecessary investigation and reassure the family — the polydactyly is usually the only thing needing treatment.");
        L.push("Confirm with GLI3 sequencing or a multigene panel, with chromosomal microarray for a 7p14.1 deletion and karyotype if single-gene testing is negative. A variant of uncertain significance neither confirms nor excludes the diagnosis.");
        L.push("Repair polydactyly electively, with hand preaxial polydactyly given the highest priority; foot surgery is for cosmesis and easier shoe fitting. Inheritance is autosomal dominant.");
        return L;
      });
    },
    carpentercalc(el, U) {
      build(el, U, "Carpenter syndrome", [["bmi", "Body mass index centile", "e.g. 95"], ["age", "Age (months)", "e.g. 8"]], [["cranio", "Multiple-suture craniosynostosis"], ["hands", "Short fingers with cutaneous syndactyly"], ["feet", "Preaxial polydactyly of the feet: duplicated or broad great toes"], ["echo", "Echocardiogram done"], ["icp", "Irritability, vomiting or papilloedema"], ["sleep", "Snoring, apnoea, poor growth or difficult behaviour"]], (v, g) => {
        const b = v("bmi"), m = v("age"), L = [];
        if (!n(b) || b < 0 || b > 100 || !n(m) || m < 0 || m > 1200) return null;
        if (g("cranio") && g("hands") && g("feet")) L.push("Multiple-suture craniosynostosis with short fused fingers AND preaxial polydactyly of the feet is Carpenter syndrome. The extra or broad great toes are what separate it from Apert and Crouzon syndromes, where the skull may look similar but the feet carry no extra digits.");
        else if (g("cranio") && g("hands")) L.push("LOOK AT THE FEET: duplicated or broad great toes point to Carpenter syndrome rather than Apert or Crouzon syndrome.");
        if (g("icp")) L.push("IRRITABILITY, VOMITING OR PAPILLOEDEMA: suspect raised intracranial pressure. Do fundoscopy and imaging now and refer for urgent craniofacial assessment — untreated pressure causes visual loss.");
        else L.push("Do fundoscopy at every visit: raised intracranial pressure may present only as irritability, vomiting or papilloedema, so seek it actively rather than waiting.");
        if (g("sleep")) L.push("Snoring, apnoea, poor growth or difficult behaviour: ARRANGE A SLEEP STUDY. Obstructive sleep apnoea from midface hypoplasia is the commonest reversible cause of failure to thrive and behavioural difficulty in these children.");
        L.push(g("echo") ? "Echocardiogram done: the usual lesion is a septal defect, and the heart determines survival. Significant defects may need surgery shortly after birth." : "ARRANGE AN ECHOCARDIOGRAM IN THE FIRST WEEK. Heart defects, usually septal, shorten lifespan in this condition.");
        if (m <= 12) L.push("Aged " + m + " months: cranial vault surgery is most often initiated between 6 and 12 months. Refer for craniofacial planning now.");
        if (b >= 85) L.push("Body mass index centile " + b + ": obesity beginning in childhood is characteristic. Start weight management early; no specific protocol exists for it in this syndrome.");
        L.push("Lubricate the eyes for corneal exposure from shallow orbits, repair umbilical hernia, manage cryptorchidism and genu valgum, and arrange audiometry.");
        L.push("Confirm with RAB23 testing, with MEGF8 for type 2. Intellectual outcome is VARIABLE and a substantial proportion have normal intelligence, so pursue surgery, hearing aids and schooling vigorously rather than assuming a poor outcome. Inheritance is autosomal recessive.");
        return L;
      });
    }
  });
})();
