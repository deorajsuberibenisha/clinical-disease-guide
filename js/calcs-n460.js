/* N-460 calculators: zesyncalc, iascalc, sepabcalc, posnercalc, rcecalc */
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
    zesyncalc(el, U) {
      build(el, U, "Zollinger-Ellison syndrome", [["gastrin", "Fasting gastrin (pg/mL)", "e.g. 1400"], ["ph", "Fasting gastric pH", "e.g. 1.6"], ["ca", "Corrected calcium (mmol/L)", "e.g. 2.78"], ["rise", "Secretin test gastrin rise (pg/mL)", "e.g. 200"]], [["ppi", "Currently taking a proton pump inhibitor"], ["diarrhoea", "Diarrhoea"], ["refractory", "Ulcer recurring after Helicobacter eradication, large, bleeding or perforated"], ["distal", "Ulcer beyond the first part of the duodenum"], ["achlor", "Achlorhydria or atrophic gastritis suspected"], ["family", "Family history of endocrine tumours"]], (v, g) => {
        const gas = v("gastrin"), ph = v("ph"), ca = v("ca"), rise = v("rise"), L = [];
        if (!n(gas) || gas < 0 || gas > 100000 || !n(ph) || ph < 0 || ph > 14 || !n(ca) || ca < 1 || ca > 5 || !n(rise) || rise < -500 || rise > 20000) return null;
        if (g("ppi")) L.push("PATIENT IS ON A PROTON PUMP INHIBITOR: a raised gastrin is MEANINGLESS here, since 80 to 100% of such patients without the syndrome have fasting hypergastrinaemia. Plan supervised withdrawal with acid cover — duodenal perforation has followed casual stopping after 5 days.");
        L.push("Fasting gastrin " + gas + " pg/mL with gastric pH " + ph + ". " + (gas > 1000 && ph <= 2 ? "A gastrin above 1,000 pg/mL WITH a pH of 2 or below is confirmatory." : gas > 1000 && ph > 2 ? "High gastrin but the pH is NOT low: this is the pattern of acid suppression or achlorhydria, not a gastrinoma. Both hypergastrinaemia and acid hypersecretion are required." : "Below the confirmatory combination — gastrin sensitivity is 98 to 100% but specificity is the weak point."));
        if (g("achlor")) L.push("Achlorhydria or atrophic gastritis suspected: this causes high gastrin with a HIGH pH, and secretin test false positives are documented in achlorhydria.");
        if (rise > 120 && !g("ppi")) L.push("Secretin test rise " + rise + " pg/mL off treatment: above the 120 pg/mL threshold, which is 94% sensitive and 100% specific. Where secretin is negative but suspicion remains strong, consider the calcium test.");
        else if (rise > 0) L.push("Secretin rise " + rise + " pg/mL: below the 120 pg/mL threshold" + (g("ppi") ? ", and in any case the test must be performed OFF the drug." : "."));
        if (g("refractory") || g("distal")) L.push("Ulcer behaving badly" + (g("distal") ? ", and sited beyond the first part of the duodenum" : "") + ": this, rather than the textbook picture of multiple distal ulcers, is the clue in ordinary practice.");
        if (g("diarrhoea")) L.push("DIARRHOEA is present in most patients and is often the only symptom. It is secretory, caused by the acid load inactivating pancreatic enzymes, so it is frequently investigated as coeliac disease — and it improves dramatically on acid suppression, which misleads the clinician into thinking the problem is solved.");
        if (ca > 2.6) L.push("Corrected calcium " + ca + " mmol/L is raised: check parathyroid hormone. About a quarter of cases belong to multiple endocrine neoplasia type 1, where PARATHYROIDECTOMY may be needed FIRST because hypercalcaemia drives gastrin and raises the acid output.");
        else L.push("Calcium " + ca + " mmol/L: still screen with parathyroid hormone and prolactin, since the finding changes surveillance for the whole family.");
        if (g("family")) L.push("Family history of endocrine tumours: screen formally for multiple endocrine neoplasia type 1.");
        L.push("Treat with a proton pump inhibitor at double the usual dose or more, titrated against symptoms. Do NOT reduce to a standard dose once symptoms settle. Add chromogranin A, cross-sectional and functional imaging, and consider resection, since the tumour is malignant in a substantial proportion.");
        return L;
      });
    },
    iascalc(el, U) {
      build(el, U, "Insulin autoimmune syndrome", [["glu", "Glucose at symptoms (mmol/L)", "e.g. 2.1"], ["ins", "Insulin (pmol/L)", "e.g. 2000"], ["cpep", "C-peptide (nmol/L)", "e.g. 2.5"], ["weeks", "Weeks on the suspected drug", "e.g. 4"]], [["ala", "Alpha-lipoic acid, including supplements bought without prescription"], ["thio", "Carbimazole or methimazole"], ["postprandial", "Hypoglycaemia occurs AFTER meals, not fasting"], ["ab", "Insulin autoantibodies positive"], ["noinsulin", "No prior insulin exposure"], ["imaging", "Pancreatic imaging or surgery being planned"]], (v, g) => {
        const glu = v("glu"), ins = v("ins"), cp = v("cpep"), w = v("weeks"), L = [];
        if (!n(glu) || glu < 0 || glu > 40 || !n(ins) || ins < 0 || ins > 100000 || !n(cp) || cp < 0 || cp > 50 || !n(w) || w < 0 || w > 500) return null;
        if (g("imaging")) L.push("PANCREATIC IMAGING OR SURGERY BEING PLANNED: stop and check insulin autoantibodies and the drug history first. This is the one cause of hyperinsulinaemic hypoglycaemia that must NOT be operated on, and patients have had pancreatectomy for an insulinoma that was never there.");
        L.push("Glucose " + glu + " mmol/L with insulin " + ins + " pmol/L and C-peptide " + cp + " nmol/L. " + (ins > 1000 ? "An insulin this high is often FAR higher than any insulinoma produces, with a C-peptide raised but out of proportion — that pattern itself suggests antibodies binding and releasing insulin rather than a tumour." : "Hyperinsulinaemic, but not at the extreme level typical of this syndrome."));
        if (cp < 0.2 && ins > 100) L.push("C-peptide SUPPRESSED with high insulin: that suggests EXOGENOUS insulin administration, not this syndrome.");
        L.push(g("postprandial") ? "Hypoglycaemia AFTER meals: characteristic. Antibodies bind insulin postprandially and release it unpredictably, which also explains postprandial hyperglycaemia followed hours later by hypoglycaemia." : "Check the TIMING against meals: this syndrome gives postprandial hypoglycaemia, whereas insulinoma tends to give fasting hypoglycaemia.");
        if (g("ala")) L.push("ALPHA-LIPOIC ACID: a leading trigger, recognised in Japan in 2003. It is sold as a supplement for neuropathy and for weight loss, so it is not volunteered unless asked about BY NAME.");
        if (g("thio")) L.push("CARBIMAZOLE OR METHIMAZOLE: a recognised trigger, reported including during treatment for thyroid storm. Most cases appear a few weeks after starting a drug containing a sulfhydryl group.");
        if (!g("ala") && !g("thio")) L.push("Ask again about every drug and supplement, naming alpha-lipoic acid and carbimazole specifically — the drug history is the diagnosis here.");
        if (w > 0) L.push("On the drug " + w + " weeks: onset is typically a few weeks in, and episodes may continue for a week or more AFTER stopping, so continuing symptoms do not refute the diagnosis.");
        L.push(g("ab") ? "Insulin autoantibodies positive" + (g("noinsulin") ? " with no prior insulin exposure: this completes the diagnosis." : ": note that prior insulin exposure would change the interpretation.") : "Send insulin autoantibodies, and a sulphonylurea screen to exclude that cause.");
        L.push("Manage conservatively: STOP the drug, give small frequent low-glycaemic-index meals — 2-hourly complex carbohydrate in one series — and add acarbose to blunt the postprandial surge. Reserve corticosteroids, rituximab, azathioprine, cyclophosphamide or plasmapheresis for severe or persistent disease. Most remit within weeks to months.");
        return L;
      });
    },
    sepabcalc(el, U) {
      build(el, U, "Septic abortion", [["temp", "Temperature (C)", "e.g. 39"], ["sbp", "Systolic pressure (mmHg)", "e.g. 88"], ["hr", "Heart rate (beats/minute)", "e.g. 124"], ["plt", "Platelets (x10^9/L)", "e.g. 60"], ["hb", "Haemoglobin (g/L)", "e.g. 78"]], [["products", "Retained products on ultrasound"], ["cervix", "Tender, boggy, open cervix with offensive discharge"], ["haemolysis", "Intravascular haemolysis, ecchymoses or bronze skin"], ["gas", "Gas on imaging or suspected perforation"], ["rhneg", "Rhesus negative"], ["tet", "Tetanus immunisation not up to date or unknown"]], (v, g) => {
        const t = v("temp"), s = v("sbp"), hr = v("hr"), plt = v("plt"), hb = v("hb"), L = [];
        if (!n(t) || t < 25 || t > 45 || !n(s) || s < 0 || s > 300 || !n(hr) || hr < 0 || hr > 250 || !n(plt) || plt < 0 || plt > 2000 || !n(hb) || hb < 0 || hb > 250) return null;
        L.push("Do a PREGNANCY TEST on every woman of reproductive age with fever, lower abdominal pain and bleeding, whatever she tells you — presentation is late and an unsafe procedure is often undisclosed.");
        if (g("cervix")) L.push("TENDER, BOGGY, OPEN CERVIX with offensive discharge: this separates septic abortion from ordinary pelvic infection. Look deliberately for signs of instrumentation or perforation.");
        const shock = s < 90 || hr > 120 || t > 38.5;
        if (shock) L.push("Temperature " + t + " C, pressure " + s + " mmHg, pulse " + hr + ": septic and unstable. Resuscitate, take cultures and lactate, and give intravenous broad-spectrum antibiotics covering Gram-positive, Gram-negative and anaerobic organisms NOW.");
        else L.push("Temperature " + t + " C, pressure " + s + " mmHg, pulse " + hr + ": not overtly shocked, but deterioration can be rapid. Start antibiotics and monitor closely.");
        if (g("products")) L.push("RETAINED PRODUCTS ARE THE SOURCE. In a deteriorating woman, do not wait for stability that will not come while they remain: resuscitate, give antibiotics AND evacuate the uterus urgently, together. Sources differ on sequencing, but the source must come out.");
        else L.push("No retained products seen: reconsider pelvic inflammatory disease, ectopic pregnancy or another source, and repeat imaging if the picture does not fit.");
        if (g("haemolysis") || (plt < 100 && hb < 90)) L.push("CLOSTRIDIAL SEPSIS SUSPECTED: haemolysis, falling platelets at " + plt + " x10^9/L and a haemoglobin of " + hb + " g/L, with ecchymoses or bronze skin. This kills fast — consider HYSTERECTOMY early rather than conservative management, and look for the plasma being visibly pink.");
        if (g("gas")) L.push("Gas on imaging or suspected perforation: bowel injury from an unsafe procedure turns this into a surgical emergency. Arrange laparotomy.");
        L.push(g("tet") ? "TETANUS PROPHYLAXIS REQUIRED: routinely forgotten. Give it." : "Tetanus cover confirmed.");
        L.push(g("rhneg") ? "Rhesus negative: give ANTI-D — also routinely forgotten." : "Rhesus positive or known: no anti-D needed.");
        L.push("Watch for acute respiratory distress syndrome, disseminated intravascular coagulation, acute kidney injury and septic cardiomyopathy. Before discharge, provide CONTRACEPTION and, where the law allows, referral for safe abortion services — that is what prevents the next one.");
        return L;
      });
    },
    posnercalc(el, U) {
      build(el, U, "Posner-Schlossman syndrome", [["iop", "Intraocular pressure (mmHg)", "e.g. 48"], ["cells", "Anterior chamber cells (per field)", "e.g. 4"], ["ecd", "Endothelial cell density (cells/mm2)", "e.g. 1800"], ["episodes", "Number of previous episodes", "e.g. 5"]], [["open", "OPEN angle on gonioscopy"], ["quiet", "Eye white or minimally injected, minimal pain"], ["kp", "A few fine keratic precipitates"], ["atrophy", "Patchy iris atrophy, heterochromia or sluggish pupil"], ["pcr", "Aqueous sampled for cytomegalovirus"], ["steroid", "Treated with topical steroid alone so far"]], (v, g) => {
        const iop = v("iop"), c = v("cells"), ecd = v("ecd"), ep = v("episodes"), L = [];
        if (!n(iop) || iop < 0 || iop > 90 || !n(c) || c < 0 || c > 200 || !n(ecd) || ecd < 0 || ecd > 5000 || !n(ep) || ep < 0 || ep > 200) return null;
        if (!g("open")) {
          L.push("GONIOSCOPY HAS NOT CONFIRMED AN OPEN ANGLE. Do it before anything else: an open angle is an important diagnostic criterion, and a closed angle means acute angle-closure glaucoma, where the eye is red, the cornea hazy and the patient vomiting, and the treatment is entirely different.");
          return L;
        }
        if (iop > 35 && g("quiet") && c <= 10) L.push("Pressure " + iop + " mmHg in a QUIET eye with only " + c + " cells: that mismatch is the signature. Angle closure gives a red, painful, hazy eye — this one is almost white.");
        else L.push("Pressure " + iop + " mmHg with " + c + " cells per field: " + (c > 10 ? "more inflammation than is typical, so consider another uveitic glaucoma." : "record both at every episode."));
        if (g("kp")) L.push("A few fine keratic precipitates: typical. No phenotypic difference can be detected between virus-positive and virus-negative eyes, which is why testing rather than appearance decides.");
        if (g("atrophy")) L.push("Patchy iris atrophy, heterochromia or a sluggish pupil: signs of repeated viral insult, and worth looking for deliberately.");
        if (ep >= 3) L.push(ep + " previous episodes: recurrent unilateral pressure spikes in a quiet eye are treated for years as recurrent anterior uveitis with steroid alone, each crisis settling so that nobody questions the diagnosis, while the endothelium is lost and the disc quietly cupped.");
        if (ecd < 2000) L.push("Endothelial cell density " + ecd + " cells/mm2 is reduced: virus-positive patients had severe endothelial cell loss and needed filtering surgery more often. These eyes are fragile, so cataract or filtering surgery carries a real risk of decompensation and should be done with antiviral cover.");
        L.push(g("pcr") ? "Aqueous sampled: if cytomegalovirus is found, give ganciclovir or valganciclovir. ACICLOVIR, VALACICLOVIR AND PENCICLOVIR DO NOT COVER THIS VIRUS." : "TAKE AN AQUEOUS SAMPLE for cytomegalovirus polymerase chain reaction BEFORE another course of steroid. A high index of suspicion and testing in all suspected cases is advised.");
        if (g("steroid")) L.push("Steroid alone so far: corticosteroids WITHOUT antiviral treatment may worsen virus-positive disease. Use steroid sparingly and only with antiviral cover once the virus is found.");
        L.push("Control pressure with aqueous suppressants such as timolol and acetazolamide, avoiding prostaglandin analogues during an inflammatory crisis. Expect recurrence about a month after stopping systemic antivirals, so long-term low-dose maintenance is often needed; trabeculectomy or laser-assisted trabeculectomy where glaucoma becomes uncontrolled.");
        return L;
      });
    },
    rcecalc(el, U) {
      build(el, U, "Recurrent corneal erosion", [["episodes", "Episodes in the past year", "e.g. 6"], ["months", "Months since the original injury", "e.g. 14"], ["weeks", "Weeks of night-time ointment used", "e.g. 2"]], [["waking", "Pain on WAKING or first opening the eyes"], ["injury", "Remote sharp injury: fingernail, paper or plant leaf"], ["dystrophy", "Map, dot or fingerprint changes in either eye"], ["fellow", "Fellow eye examined by retroillumination"], ["axis", "Lesion in the visual axis"], ["patched", "Eye patched"]], (v, g) => {
        const ep = v("episodes"), m = v("months"), w = v("weeks"), L = [];
        if (!n(ep) || ep < 0 || ep > 500 || !n(m) || m < 0 || m > 1200 || !n(w) || w < 0 || w > 500) return null;
        L.push(g("waking") ? "PAIN ON WAKING: that timing is the diagnosis. The lid sticks to an abnormally adherent epithelium overnight and peels it off on opening, so a normal cornea hours later in clinic does NOT refute the history." : "Ask specifically whether the pain strikes on waking or first opening the eyes — that timing distinguishes this from dry eye, which is worse through the day.");
        if (g("injury")) L.push("Remote sharp injury " + m + " months ago: classically a fingernail, paper edge or plant leaf, often long forgotten, so the question must be asked directly.");
        else if (!g("dystrophy")) L.push("No injury and no dystrophy recorded yet: ask again about an old scratch, and examine for basement membrane changes.");
        L.push(g("fellow") ? (g("dystrophy") ? "Map, dot or fingerprint changes found: this is epithelial basement membrane dystrophy, so expect BILATERAL disease and counsel accordingly." : "Fellow eye examined with no dystrophy seen: the cause is likely the old injury alone.") : "EXAMINE THE FELLOW EYE by retroillumination for map, dot and fingerprint changes — they reveal the underlying dystrophy and predict bilateral disease.");
        if (g("patched")) L.push("EYE PATCHED: stop. Patching delays healing and risks infection. Use a bandage contact lens instead, continued 8 to 26 weeks to allow basement membrane repair.");
        L.push("Night-time ointment used for " + w + " weeks. " + (w < 12 ? "THIS IS THE TREATMENT THAT PREVENTS RECURRENCE, and it must continue for MONTHS after the eye has healed. Patients almost always stop as soon as they feel better, which is the commonest reason for recurrence — state the duration explicitly." : "Good duration: continue, and restate the plan at each review."));
        if (ep >= 3) L.push(ep + " episodes in a year: add oral doxycycline with a short course of topical corticosteroid to suppress the matrix metalloproteinases that weaken the basement membrane, plus daytime lubricants, moisture chamber goggles and punctal occlusion — temporary collagen plugs dissolve over days, while permanent silicone plugs are recommended for chronic erosion.");
        if (ep >= 6) L.push("Frequent recurrence despite medical treatment: step to epithelial debridement, then " + (g("axis") ? "PHOTOTHERAPEUTIC KERATECTOMY, which is preferred here because the lesion is in the VISUAL AXIS and anterior stromal puncture leaves scars." : "anterior stromal puncture for a peripheral lesion away from the visual axis, or phototherapeutic keratectomy.") );
        L.push("Note that the trial evidence is poor: a Cochrane review judged only one study at low risk of bias and called for properly designed masked randomised trials.");
        return L;
      });
    }
  });
})();
