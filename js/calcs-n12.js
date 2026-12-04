/* New-disease batch N-12 calculators (4 Dec 2026). File: js/calcs-n12.js
   drgrade: ADA Standards of Care 2026 §12 (recs 12.3–12.9), EyeWiki DR staging (4-2-1 rule), Merck 2026. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const r1 = v => Math.round(v * 10) / 10;
  const list = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  drgrade(el, U) {
    el.innerHTML = `<h4>Diabetic retinopathy: grade, urgency, next screen (ADA 2026 / international scale)</h4><div class="row">${sel("type", "Diabetes", [["t2", "Type 2"], ["t1", "Type 1"]])}<label>Years since diagnosis<input type="number" step="any" data-k="yrs" placeholder="e.g. 6"></label></div><p style="margin:8px 0 2px"><b>Findings (worse eye)</b></p><div class="checks">${chk("ma", "Microaneurysms")}${chk("hm", "Dot-and-blot haemorrhages, cotton-wool spots or hard exudates")}${chk("q4", "Haemorrhages/microaneurysms in all 4 quadrants")}${chk("vb", "Venous beading in 2 or more quadrants")}${chk("irma", "IRMA in 1 or more quadrant")}${chk("nv", "New vessels (disc or elsewhere)")}${chk("vh", "Vitreous or preretinal haemorrhage")}${chk("dme", "Thickening or hard exudates near the macular centre")}${chk("sud", "Sudden vision loss, curtain, or painful red eye")}${chk("preg", "Pregnant or planning pregnancy")}${chk("noview", "Fundus not seen (cataract, small pupil)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const type = g("type").value, yrs = U.num(g("yrs"));
      if (c("sud")) { out.innerHTML = "<p style='margin:0'><b>Same-day ophthalmology referral</b>: possible vitreous haemorrhage, retinal detachment or neovascular glaucoma. Check visual acuity and intraocular pressure if possible.</p>"; return; }
      if (c("noview")) { out.innerHTML = "<p style='margin:0'><b>Cannot grade</b>: refer to the eye clinic for a dilated slit-lamp or photographic examination (and cataract assessment).</p>"; return; }
      let stage, urg, next;
      if (c("nv") || c("vh")) { stage = "Proliferative diabetic retinopathy" + (c("vh") ? " (high-risk: haemorrhage)" : ""); urg = "<b>Prompt referral</b> (within days–2 weeks) for panretinal laser or anti-VEGF (ADA 12.9–12.11)."; }
      else if (c("q4") || c("vb") || c("irma")) { stage = "Severe NPDR (4-2-1 rule)"; urg = "<b>Prompt referral</b> to ophthalmology (ADA 12.9)."; }
      else if (c("hm")) { stage = "Moderate NPDR"; urg = "<b>Refer</b> to ophthalmology (ADA 12.9: moderate or worse)."; }
      else if (c("ma")) { stage = "Mild NPDR"; urg = "No referral needed if no macular oedema; examine at least yearly (ADA 12.5)."; next = 12; }
      else { stage = "No apparent retinopathy"; urg = "Re-screen in 12 months (ADA allows 1–2 years if repeatedly normal and glucose at goal)."; next = 12; }
      const L = [`Stage: <b>${stage}</b>${c("dme") ? " <b>with macular oedema</b>" : ""}.`];
      if (c("dme") && next) { L.push("<b>Macular oedema: prompt referral</b> (any level, ADA 12.9); anti-VEGF is first line if centre-involving with reduced vision."); }
      else L.push(urg);
      if (c("dme") && !next && !/Macular/.test(urg)) L.push("Macular oedema present — mention it in the referral (anti-VEGF first line, ADA 12.12).");
      if (c("preg")) L.push("Pregnancy: examine before pregnancy and in the first trimester; may need every trimester and for 1 year after birth (ADA 12.8).");
      if (type === "t1" && yrs > 0 && yrs < 5 && !c("ma") && !c("hm")) L.push(`Type 1 for ${r1(yrs)} years: ADA starts routine screening 5 years after onset (adults).`);
      L.push("All: glucose, blood pressure and lipid goals; statin; keep aspirin if indicated; check the eyes when intensifying glucose treatment quickly.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  uveitisrefer(el, U) {
    el.innerHTML = `<h4>Red eye: is this uveitis or another sight-threatening cause? (Merck / BJGP 2023 / Bhutan STG)</h4><div class="checks">${chk("pain", "Eye pain (not just gritty)")}${chk("photo", "Photophobia")}${chk("vis", "Reduced vision")}${chk("flush", "Redness around the cornea (ciliary flush)")}${chk("pupil", "Small, irregular or sluggish pupil")}${chk("pen", "Pen-torch in the OTHER eye causes pain")}${chk("hazy", "Hazy cornea, mid-dilated pupil, very hard eye, vomiting")}${chk("dis", "Discharge, gritty, normal vision")}${chk("trauma", "Trauma, foreign body or contact lens")}${chk("jia", "Child with JIA / known arthritis or back pain")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      const uv = ["pain", "photo", "vis", "flush", "pupil", "pen"].filter(c).length;
      if (c("hazy")) L.push("<b>Possible acute angle-closure glaucoma</b>: emergency — acetazolamide and timolol if available, same-hour ophthalmology.");
      if (c("trauma")) L.push("Trauma/foreign body/contact lens: keratitis or penetrating injury — fluorescein, no steroid, urgent ophthalmology.");
      if (uv >= 2 || c("pen")) L.push(`<b>Likely intraocular inflammation (uveitis/iritis)</b> (${uv} feature${uv > 1 ? "s" : ""}): <b>same-day</b> ophthalmology referral (Bhutan STG: all painful red eye or vision loss referred immediately). Do not start steroid drops without a slit lamp.`);
      else if (c("dis") && !c("vis") && !c("pain")) L.push("Pattern of conjunctivitis: treat per red-eye pathway; return if pain, photophobia or blur develops.");
      else if (uv === 1) L.push("One feature only: examine carefully (vision, pupil, flush); refer if any doubt.");
      if (c("jia")) L.push("JIA/spondyloarthritis: uveitis is common and may be silent in children — regular eye screening (every 3–4 months in JIA).");
      if (!L.length) L.push("Tick the findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  visionloss(el, U) {
    el.innerHTML = `<h4>Sudden vision loss: likely cause and urgency (Merck 2025/26)</h4><div class="row"><label>Age<input type="number" data-k="age" placeholder="e.g. 71"></label>${sel("eyes", "Eyes", [["1", "One eye"], ["2", "Both eyes / half the field"]])}${sel("dur", "Now", [["p", "Still lost"], ["t", "Recovered (transient)"]])}</div><div class="checks" style="margin-top:8px">${chk("pain", "Constant eye pain / red eye")}${chk("move", "Pain only on eye movement")}${chk("halo", "Halos, hazy cornea, vomiting")}${chk("flash", "Flashes, new floaters, curtain")}${chk("gca", "Temporal headache, jaw claudication, scalp tenderness")}${chk("rapd", "RAPD (swinging-light test)")}${chk("zig", "Zigzag lights then headache")}${chk("alc", "Illicit/home spirit drinking")}${chk("dm", "Diabetes")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), both = g("eyes").value === "2", trans = g("dur").value === "t", out = U.$(".out", el);
      const L = [];
      if (c("alc")) L.push("<b>Methanol poisoning possible</b>: blood gas, poisoning protocol now.");
      if (age >= 50 && c("gca")) L.push("<b>Giant cell arteritis</b>: ESR, CRP, platelets; start high-dose steroid now; same-day ophthalmology (other eye at risk).");
      if (c("halo")) L.push("<b>Acute angle-closure glaucoma</b>: acetazolamide, pressure-lowering drops, emergency ophthalmology.");
      if (!both && trans && !c("zig")) L.push("<b>Amaurosis fugax</b> (eye TIA): stroke pathway today — ECG, carotid ultrasound, brain imaging; antiplatelet per stroke team.");
      if (c("flash")) L.push("<b>Retinal detachment</b> likely: same-day retina referral; avoid exertion.");
      if (c("move") || (c("rapd") && age > 0 && age < 50)) L.push("<b>Optic neuritis</b> likely: ophthalmology/neurology; MRI brain and orbits.");
      if (c("pain") && !c("halo")) L.push("Painful red eye: uveitis, keratitis — same-day ophthalmology; no blind steroid drops.");
      if (both && !c("zig") && !c("alc")) L.push("Both eyes / half-field: think <b>occipital stroke</b> — stroke pathway.");
      if (c("zig")) L.push("Zigzags then headache: ocular migraine likely — but a first episode, age &gt;50 or persisting loss needs assessment.");
      if (!both && !trans && !c("pain") && !c("flash") && !c("gca")) L.push("Painless persistent monocular loss: retinal artery/vein occlusion, ischaemic optic neuropathy, vitreous haemorrhage" + (c("dm") ? " (diabetes — vitreous haemorrhage likely)" : "") + " — same-day ophthalmology; ESR/CRP if &gt;50; stroke work-up for artery occlusion.");
      L.push("Always: acuity each eye, pupils, red reflex, dilated fundus; Bhutan STG — refer visual loss immediately.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  trachomagrade(el, U) {
    el.innerHTML = `<h4>Trachoma: grade and action (WHO SAFE; simplified grading — standard)</h4><div class="row"><label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 14"></label></div><div class="checks" style="margin-top:8px">${chk("tf", "TF: ≥5 follicles on upper tarsal conjunctiva")}${chk("ti", "TI: intense thickening hiding deep vessels")}${chk("ts", "TS: white scarring on tarsal conjunctiva")}${chk("tt", "TT: lash touching the eyeball (or removed)")}${chk("co", "CO: corneal opacity over the pupil")}${chk("preg", "Pregnant or infant")}${chk("azi", "Oral azithromycin available")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      if (c("tf") || c("ti")) {
        if (c("azi")) L.push(`Active trachoma: <b>azithromycin 20 mg/kg single oral dose</b> (max 1 g)${wt > 0 ? ` = <b>${Math.min(1000, Math.round(wt * 20 / 10) * 10)} mg</b>` : ""}; treat the household.`);
        else L.push("Active trachoma: <b>tetracycline 1% eye ointment twice daily for 6 weeks</b> (NEML)" + (c("preg") ? " — in pregnancy/infants azithromycin is preferred if it can be obtained." : "; treat the household."));
        if (c("ti")) L.push("TI indicates intense active disease — check adherence and household reinfection.");
      }
      if (c("tt")) L.push("<b>Trichiasis</b>: refer for eyelid surgery; epilation only as a temporary measure.");
      if (c("co")) L.push("Corneal opacity: ophthalmology; low-vision support.");
      if (c("ts") && !c("tt")) L.push("Scarring without trichiasis: review regularly for in-turning lashes.");
      if (L.length) L.push("Face washing with soap, water access, latrines, fly control; notify the district/national eye programme.");
      else L.push("Tick the findings after everting the upper lid.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  squintcheck(el, U) {
    el.innerHTML = `<h4>Squint / lazy eye: urgency and next step (Merck 2026 / NICE NG12)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 4"></label>${sel("rr", "Red reflex", [["n", "Normal both eyes"], ["a", "White, dull or absent in one/both"]])}${sel("on", "Squint onset", [["none", "No squint seen"], ["slow", "Gradual / long-standing"], ["sud", "Sudden, new"]])}</div><div class="checks" style="margin-top:8px">${chk("lr", "Corneal light reflex off-centre")}${chk("cov", "Cover test: eye moves to take up fixation")}${chk("ac", "Acuity differs by ≥2 lines between eyes / cannot do chart by 3–4 y")}${chk("icp", "Headache, vomiting, double vision, limited eye movement")}${chk("fam", "Family history of squint/amblyopia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), rr = g("rr").value, on = g("on").value, out = U.$(".out", el);
      const L = [];
      if (rr === "a") L.push("<b>Abnormal red reflex</b>: urgent ophthalmology — retinoblastoma or cataract (NICE NG12 1.12.2).");
      if (on === "sud" || c("icp")) L.push("<b>Sudden squint / neurological signs</b>: urgent assessment for raised intracranial pressure or cranial nerve palsy; brain imaging.");
      const sq = c("lr") || c("cov") || on === "slow";
      if (sq) L.push("Squint confirmed/likely: refer to paediatric ophthalmology for refraction and amblyopia treatment (amblyopia first, then alignment).");
      if (c("ac")) L.push("Possible <b>amblyopia</b>: glasses, then patching or atropine in the better eye (specialist)" + (age > 0 && age < 8 ? " — under 8: best results, refer promptly." : age >= 8 && age <= 14 ? " — still treatable up to ~14 years." : "."));
      if (!sq && !c("ac") && rr === "n" && on === "none") L.push(c("fam") ? "No squint or acuity gap now; family history — screen regularly." : "Normal screen: repeat at routine checks.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
