/* New-disease batch N-26 calculators (4 Dec 2026, scheduled run). File: js/calcs-n26.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* glaucomacheck: Merck Angle-closure glaucoma (Mar 2025) acute regimen; Primary open-angle glaucoma (Mar 2025) IOP target 20–40% */
  glaucomacheck(el, U) {
    el.innerHTML = `<h4>Glaucoma: acute attack regimen · POAG pressure target</h4><div class="checks">${chk("pain", "Severe eye pain + red eye")}${chk("halo", "Halos, blurred vision, headache, nausea/vomiting")}${chk("pup", "Fixed mid-dilated pupil / hazy cornea / stony-hard eye")}${chk("ast", "Asthma, COPD or bradycardia (caution timolol)")}${chk("sulfa", "Sulfonamide allergy or kidney failure (caution acetazolamide)")}</div><div class="row" style="margin-top:8px"><label>Weight kg<input type="number" data-k="wt" placeholder="e.g. 60"></label><label>Baseline IOP mmHg<input type="number" data-k="iop" placeholder="e.g. 28"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wt = U.num(g("wt")), iop = U.num(g("iop")), out = U.$(".out", el), L = [];
      const acute = (c("pain") && (c("halo") || c("pup"))) || c("pup");
      if (acute) {
        L.push("<b>Probable acute angle-closure glaucoma — emergency.</b> Urgent ophthalmology for laser iridotomy (both eyes).");
        L.push(`Timolol 0.5% 1 drop now and at 30 min${c("ast") ? " — <b>caution: asthma/COPD/bradycardia</b>; specialist advice" : ""}.`);
        L.push("Pilocarpine 2–4% 1 drop every 15 min × 2 (works once IOP &lt;40–50); brimonidine 0.2% every 15 min × 2 if available.");
        L.push(`Acetazolamide 500 mg now (IV if vomiting), then 250 mg every 6 h${c("sulfa") ? " — <b>caution sulfonamide allergy/kidney failure</b>" : ""}.`);
        if (wt > 0) L.push(`Osmotic option: oral glycerol 1 mL/kg = <b>${Math.round(wt)} mL</b> mixed with an equal volume of cold water (or IV mannitol per hospital protocol).`);
        L.push("Analgesia and antiemetic; avoid dilating drops and anticholinergics.");
      }
      if (iop > 0) {
        const lo = Math.round(iop * 0.6), hi = Math.round(iop * 0.8);
        L.push(`POAG target: lower IOP by 20–40% → aim for about <b>${lo}–${hi} mmHg</b> (lower if damage is advanced). ${iop > 21 ? "Baseline above the 21 mmHg upper normal." : "Normal-range IOP does not exclude glaucoma (normal-tension)."}`);
      }
      if (!L.length) L.push("Tick acute features or enter baseline IOP.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* dysmencheck: Merck Dysmenorrhea (Jun 2026), Endometriosis (Oct 2026) */
  dysmencheck(el, U) {
    el.innerHTML = `<h4>Painful periods: primary, endometriosis or red flag?</h4><div class="row"><label>Age<input type="number" data-k="age" placeholder="e.g. 17"></label><label>Years since menarche when pain began<input type="number" data-k="yr" placeholder="e.g. 1"></label></div><div class="checks" style="margin-top:8px">${chk("rf1", "Sudden new or constant (non-cyclical) severe pain")}${chk("rf2", "Fever, purulent discharge or peritonism")}${chk("preg", "Missed period / possible pregnancy")}${chk("dysp", "Deep pain during intercourse")}${chk("bb", "Painful bowel movements or urination with periods")}${chk("inf", "Difficulty conceiving")}${chk("worse", "Pain getting worse over time")}${chk("nsaid", "No relief with NSAID taken correctly")}${chk("heavy", "Heavy periods / enlarged uterus")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("preg") && (c("rf1") || c("rf2"))) L.push("<b>Rule out ectopic pregnancy first</b> — pregnancy test, urgent assessment.");
      if (c("rf1") || c("rf2")) L.push("<b>Red flags — not simple dysmenorrhoea</b>: consider PID, torsion, appendicitis, ectopic; urgent assessment.");
      const endo = ["dysp", "bb", "inf", "worse", "nsaid"].filter(c).length, yr = U.num(g("yr"));
      if (endo >= 2) L.push(`<b>Endometriosis likely</b> (${endo} features): ultrasound (endometrioma), NSAID + continuous combined pill or progestin; specialist if not controlled${c("inf") ? "; fertility referral (avoid suppression if trying to conceive)" : ""}.`);
      else if (c("heavy")) L.push("Heavy periods/enlarged uterus: think fibroids or adenomyosis — ultrasound.");
      else if (!c("rf1") && !c("rf2") && (g("yr").value === "" || yr <= 1)) L.push("<b>Primary dysmenorrhoea</b> likely: NSAID started 24–48 h before and for 1–2 days into the period; heat, exercise; combined pill if not enough.");
      else if (!c("rf1") && !c("rf2")) L.push("Pain began well after menarche — consider secondary causes (pelvic exam, ultrasound).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* breastcheck: Merck Breast masses (Aug 2026) red flags and work-up */
  breastcheck(el, U) {
    el.innerHTML = `<h4>Breast lump triage</h4><div class="row"><label>Age<input type="number" data-k="age" placeholder="e.g. 34"></label>${sel("us", "Ultrasound result", [["", "— not yet done —"], ["cyst", "Simple cyst"], ["solid", "Solid mass"]])}</div><div class="checks" style="margin-top:8px">${chk("fix", "Fixed to skin or chest wall")}${chk("hard", "Stony hard, irregular")}${chk("skin", "Skin dimpling, nipple retraction or thick red skin")}${chk("bld", "Bloody or spontaneous nipple discharge")}${chk("node", "Matted/fixed axillary nodes")}${chk("cyc", "Tender, lumpy, varies with cycle")}${chk("asp", "Cyst aspirated: bloody/turbid fluid, little fluid, or lump remains")}${chk("rec", "Cyst recurred twice already")}${chk("lact", "Breastfeeding / red hot painful breast")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const red = ["fix", "hard", "skin", "bld", "node"].filter(c).length;
      if (red) L.push(`<b>${red} red flag${red > 1 ? "s" : ""} — suspected cancer pathway</b>: mammography + image-guided core biopsy (see Breast cancer page).`);
      if (c("lact")) L.push("Lactation/inflamed breast: mastitis or abscess — antibiotics, drain abscess, continue breastfeeding; image if not settling.");
      const us = g("us").value;
      if (!us && !red) L.push("Next: breast ultrasound to tell cyst from solid.");
      if (us === "cyst") {
        if (c("asp") || c("rec")) L.push("Cyst with bloody/turbid fluid, residual mass or 3rd recurrence: <b>cytology + mammography + core biopsy</b>.");
        else L.push("Simple cyst: aspirate if symptomatic; re-examine in 4–8 weeks — gone = benign.");
      }
      if (us === "solid" && !red) L.push(`Solid mass: mammography + image-guided core biopsy${U.num(g("age")) && U.num(g("age")) < 25 ? " (likely fibroadenoma in a young woman, but confirm)" : ""}.`);
      if (c("cyc") && !red && !us) L.push("Cyclical tender lumpiness suggests fibrocystic change — still image any discrete lump.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* coughcheck: Merck Cough in adults (Nov 2025); Bhutan TB programme rule (cough ≥2 weeks) via tb-adult page */
  coughcheck(el, U) {
    el.innerHTML = `<h4>Cough: duration, red flags, likely cause</h4><div class="row"><label>Weeks of cough<input type="number" data-k="wk" placeholder="e.g. 10"></label></div><div class="checks" style="margin-top:8px">${chk("dys", "Breathlessness")}${chk("hae", "Coughing blood")}${chk("wl", "Weight loss / night sweats / persistent fever")}${chk("tb", "TB contact, HIV, diabetes or prison/crowding")}${chk("smk", "Smoker or indoor smoke exposure")}${chk("ace", "Takes an ACE inhibitor (enalapril, ramipril…)")}${chk("pnd", "Runny/blocked nose, throat clearing")}${chk("wh", "Wheeze, worse at night/cold air/exercise")}${chk("hb", "Heartburn, worse lying down")}${chk("orth", "Breathless lying flat / leg swelling")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wk = U.num(g("wk")), out = U.$(".out", el), L = [];
      if (g("wk").value !== "") L.push(`${wk < 3 ? "Acute" : wk <= 8 ? "Subacute" : "Chronic"} cough (${wk} weeks).`);
      if (wk >= 2 || c("wl") || c("hae")) L.push("<b>TB test (sputum) — Bhutan programme: cough ≥2 weeks or TB symptoms.</b>");
      const red = ["dys", "hae", "wl", "tb"].filter(c).length;
      if (red) L.push(`Red flag${red > 1 ? "s" : ""}: chest x-ray now; consider TB, lung cancer, HIV, heart failure.`);
      if (c("orth")) L.push("Orthopnoea/oedema — heart failure: examine, ECG/echo.");
      if (c("ace")) L.push("ACE inhibitor — stop/switch (e.g. to amlodipine); ARBs cause cough less often.");
      if (c("pnd")) L.push("Postnasal drip (upper airway cough syndrome) — treat rhinitis/sinusitis.");
      if (c("wh")) L.push("Asthma/cough-variant asthma — spirometry or trial of inhaled therapy.");
      if (c("hb")) L.push("GERD — lifestyle and acid suppression.");
      if (c("smk")) L.push("Smoke exposure — stop smoking/reduce indoor smoke; COPD/chronic bronchitis; lower threshold for chest x-ray.");
      if (wk > 8 && !red) L.push("If treatment of the likely cause fails: chest x-ray, spirometry, specialist referral.");
      if (!L.length) L.push("Enter weeks of cough and tick features.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* dryeyecheck: Merck Keratoconjunctivitis sicca (Jun 2026) */
  dryeyecheck(el, U) {
    el.innerHTML = `<h4>Dry eye: type, contributors, plan</h4><div class="checks">${chk("red", "Eye pain, reduced vision or light sensitivity")}${chk("wat", "Watery eyes / foam at lid margins / crusted lids")}${chk("mouth", "Dry mouth or joint pains")}${chk("meno", "Postmenopausal woman")}${chk("lid", "Eyelids don't close fully (Bell palsy, sleeps with eyes open)")}${chk("drug", "Antihistamine, anticholinergic, diuretic, beta-blocker, isotretinoin or OCP")}${chk("env", "Smoke, wind, heater, dry air")}${chk("tried", "Used lubricant drops regularly for 4+ weeks without help")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el), L = [];
      if (c("red")) { out.innerHTML = "<ul style='margin:0;padding-left:18px'><li><b>Pain, reduced vision or photophobia — not simple dry eye: urgent eye review (keratitis, uveitis, glaucoma).</b></li></ul>"; return; }
      if (c("wat")) L.push("Evaporative type likely (meibomian dysfunction/blepharitis): lipid-containing or viscous tears; lid hygiene and warm compresses.");
      if (c("mouth") || c("meno")) L.push(`Aqueous-deficient type likely${c("mouth") ? " — check for Sjögren disease/RA/SLE" : ""}: low-viscosity artificial tears frequently.`);
      if (c("lid")) L.push("Incomplete lid closure: lubricant ointment at night ± taping/shield; refer if exposure keratitis.");
      if (c("drug")) L.push("Review drugs that dry the eye — stop or switch where possible.");
      if (c("env")) L.push("Environment: humidify, avoid drafts and smoke; stop smoking; drink enough fluid.");
      L.push("Base plan: carboxymethylcellulose 1% drops often through the day; ointment at bedtime if morning irritation.");
      if (c("tried")) L.push("Not improving: ophthalmology — punctal plugs, anti-inflammatory drops, other options.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
