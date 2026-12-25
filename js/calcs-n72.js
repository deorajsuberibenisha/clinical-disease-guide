/* New-disease batch N-72 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n72.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  centor(el, U) {
    el.innerHTML = `<h4>Sore throat: Centor / McIsaac score, antibiotic dose and tonsillectomy referral</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label><label>Weight (kg, for dose)<input type="number" data-k="wt" min="3" max="200" step="0.5"></label><label>Tonsillitis episodes this year<input type="number" data-k="e1" min="0" max="30"></label><label>Episodes per year, each of last 2 years (lowest)<input type="number" data-k="e2" min="0" max="30"></label><label>Episodes per year, each of last 3 years (lowest)<input type="number" data-k="e3" min="0" max="30"></label></div><div class="checks">${chk("fev", "Fever (history or > 38 °C)")}${chk("exu", "Tonsillar exudate or swelling")}${chk("nod", "Tender anterior neck nodes")}${chk("nocough", "No cough")}${chk("red", "Red flag: trismus, drooling, stridor, neck swelling, unilateral bulge")}${chk("memb", "Grey membrane that bleeds")}${chk("ebv", "Posterior/generalised nodes, big spleen, fatigue")}${chk("pen", "Penicillin allergy")}${chk("adh", "Doubtful adherence to 10-day course")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), wt = parseFloat(g("wt").value);
      if (c("red")) L.push("<b>Red flag — refer urgently (peritonsillar abscess, epiglottitis, deep neck infection). Secure the airway first.</b>");
      if (c("memb")) L.push("<b>Possible diphtheria — isolate, notify, refer.</b>");
      if (c("ebv")) L.push("Consider infectious mononucleosis — avoid amoxicillin (rash).");
      const cen = ["fev", "exu", "nod", "nocough"].filter(c).length;
      let mc = cen;
      if (!isNaN(age)) mc += age >= 3 && age <= 14 ? 1 : age >= 45 ? -1 : 0;
      L.push(`<b>Modified Centor: ${cen}/4</b>` + (!isNaN(age) ? `; McIsaac (age-adjusted): ${mc}` : " (enter age for McIsaac)") + ".");
      const kid = !isNaN(age) && age < 15;
      if (!isNaN(age) && age < 3) L.push("Under 3: streptococcus uncommon — usually viral; treat symptoms.");
      else if (cen <= 1) L.push("0–1: no test, no antibiotic — gargles, paracetamol/ibuprofen, review 2–3 days (Merck; STG viral pharyngitis).");
      else if (cen === 2) L.push("2: test (rapid antigen test or culture) if available; if no test, treat only if clinically unwell (STG bacterial features)." + (kid ? " Many authorities test all children." : ""));
      else L.push("3–4: test or treat empirically for group A streptococcus.");
      if (cen >= 2 && !c("red")) {
        if (c("pen")) L.push("Penicillin allergy: macrolide, first-generation cephalosporin (if not anaphylaxis) or clindamycin.");
        else if (!isNaN(wt)) {
          const am = kid || wt < 40 ? Math.min(15 * wt, 500) : 500;
          L.push(`Amoxicillin (STG): ${am.toFixed(0)} mg TDS for 7–10 days` + (kid || wt < 40 ? " (15 mg/kg, max 500 mg)." : " (adult)."));
          L.push(`Penicillin V (Merck): ${wt > 27 ? "500" : "250"} mg BD for 10 days.`);
          if (c("adh")) L.push(`Benzathine penicillin IM once: ${wt >= 30 ? "1.2 million units" : "600,000 units"} (STG weight bands).`);
        } else L.push("Enter weight for doses.");
      }
      const e1 = parseFloat(g("e1").value), e2 = parseFloat(g("e2").value), e3 = parseFloat(g("e3").value);
      if (!isNaN(e1) || !isNaN(e2) || !isNaN(e3)) {
        const merck = e1 > 6 || e2 > 4 || e3 > 3, stg = e1 >= 7 || e2 >= 5 || e3 >= 3;
        L.push((merck || stg) ? `<b>Meets recurrent tonsillitis criteria (${[merck ? "Merck" : "", stg ? "Bhutan STG" : ""].filter(Boolean).join(" + ")}) — refer to ENT for tonsillectomy.</b>` : "Does not meet tonsillectomy frequency criteria (Merck > 6/yr, > 4/yr × 2, > 3/yr × 3; STG ≥ 7/yr, 5/yr × 2, 3/yr × 3).");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pericorplan(el, U) {
    el.innerHTML = `<h4>Pericoronitis: triage, antibiotic need and extraction (Schmidt 2021, Merck 2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="5" max="100"></label><label>Mouth opening (mm, incisor gap)<input type="number" data-k="mo" min="0" max="70"></label><label>Episodes so far (incl. this)<input type="number" data-k="ep" min="1" max="20"></label></div><div class="checks">${chk("floor", "Swollen/tender floor of mouth, raised tongue")}${chk("air", "Breathing difficulty, drooling, stridor")}${chk("eye", "Headache with eye swelling or vision change")}${chk("fev", "Fever or malaise")}${chk("bil", "Bilateral neck nodes")}${chk("asym", "Facial or palatoglossal swelling/asymmetry")}${chk("dys", "Painful swallowing")}${chk("pen", "Penicillin allergy")}${chk("war", "Takes warfarin")}${chk("dent", "Dentist available today")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), mo = parseFloat(g("mo").value), ep = parseFloat(g("ep").value);
      const hosp = c("floor") || c("air") || c("eye");
      if (hosp) L.push("<b>EMERGENCY — hospital now: possible Ludwig angina / deep space infection / cavernous sinus thrombosis. Airway first, IV antibiotics, CT, OMFS.</b>");
      const tris = !isNaN(mo) && mo < 20;
      const spread = c("fev") || c("bil") || c("asym") || c("dys") || tris;
      if (!isNaN(mo)) L.push(`Mouth opening ${mo} mm` + (tris ? " — <b>marked trismus</b>" : mo < 35 ? " — reduced" : " — normal") + ".");
      if (!hosp && tris) L.push("<b>Significant trismus → hospital/OMFS referral (Schmidt 2021).</b>");
      L.push("All: irrigate and clean under the flap, drain pus, relieve bite on the flap; hot salt-water holds 3–4 glasses/day or chlorhexidine 0.12–0.2% BD; ibuprofen ± paracetamol.");
      if (spread || hosp) {
        const kid = !isNaN(age) && age <= 12;
        if (c("pen")) L.push("Antibiotic indicated. Penicillin allergy: metronidazole" + (kid ? " 200–250 mg TDS (child > 10 y)" : " 400 mg TDS") + " up to 5 days; or clindamycin/azithromycin/clarithromycin; cefalexin only if no anaphylaxis/urticaria.");
        else L.push("Antibiotic indicated: " + (kid ? "metronidazole 200–250 mg TDS (child > 10 y) and/or amoxicillin by weight" : "metronidazole 400 mg TDS and/or amoxicillin 500 mg TDS (1 g TDS if severe)") + " up to 5 days. Swab pus first if possible.");
        if (c("war")) L.push("Warfarin: metronidazole raises INR — check INR or choose another agent.");
      } else L.push(c("dent") ? "No spread: no antibiotic — dentist can treat the source today." : "No spread or systemic signs: no antibiotic needed; arrange dental review.");
      if (!isNaN(ep)) L.push(ep >= 2 ? "<b>Recurrent (≥ 2 episodes): extraction indicated</b> (or operculectomy) once acute phase settles — OPG first." : "First episode: extraction not routinely indicated unless severe.");
      if (!isNaN(age) && age < 16) L.push("Under 16: likely transient (eruption) pericoronitis — local care usually suffices.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tonguetie(el, U) {
    const o = (k, t, a) => sel(k, t, a.map((x, i) => [String(2 - i), x]));
    el.innerHTML = `<h4>Tongue-tie: Hazelbaker (HATLFF) and Kotlow — with feeding check (Brzęcka 2019)</h4><p style="margin:0 0 6px">Appearance items</p><div class="row">${o("a1", "Tongue when lifted", ["Round/square", "Slight cleft in tip", "Heart-shaped"])}${o("a2", "Frenulum elasticity", ["Very elastic", "Moderately elastic", "Little/none"])}${o("a3", "Frenulum length when lifted", ["> 1 cm", "1 cm", "< 1 cm"])}${o("a4", "Attachment to tongue", ["Posterior to tip", "At tip", "Notched tip"])}${o("a5", "Attachment to lower ridge", ["Floor of mouth / well below ridge", "Just below ridge", "At ridge"])}</div><p style="margin:6px 0">Function items</p><div class="row">${o("f1", "Lateralisation", ["Complete", "Body not tip", "None"])}${o("f2", "Lift", ["Tip to mid-mouth", "Only edges", "Tip stays at ridge"])}${o("f3", "Extension", ["Over lower lip", "Over lower gum only", "Neither / mid-tongue hump"])}${o("f4", "Spread of front tongue", ["Complete", "Partial", "Little/none"])}${o("f5", "Cupping", ["Entire edge, firm", "Side edges only", "Poor/none"])}${o("f6", "Peristalsis", ["Complete front-to-back", "Partial", "None/reverse"])}${o("f7", "Snap-back", ["None", "Periodic", "Frequent/every suck"])}</div><div class="row"><label>Free tongue length (mm, optional)<input type="number" data-k="ft" min="0" max="40" step="0.5"></label></div><div class="checks">${chk("bf", "Breastfeeding difficulty (pain, poor latch, poor weight gain)")}${chk("lc", "Lactation support already tried")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const A = ["a1", "a2", "a3", "a4", "a5"].reduce((s, k) => s + +g(k).value, 0), Fn = ["f1", "f2", "f3", "f4", "f5", "f6", "f7"].reduce((s, k) => s + +g(k).value, 0);
      L.push(`<b>Appearance ${A}/10, Function ${Fn}/14.</b>`);
      if (Fn === 14) L.push("Function perfect.");
      else if (Fn >= 11) L.push(Fn === 11 && A < 10 ? "Function borderline (11 is acceptable only if appearance is 10)." : "Function acceptable.");
      else L.push("Function impaired (< 11).");
      const hz = Fn < 11 && A < 8;
      if (hz) L.push("Hazelbaker: frenotomy criteria met (function < 11 and appearance < 8).");
      const ft = parseFloat(g("ft").value);
      if (!isNaN(ft)) L.push("Kotlow: " + (ft > 16 ? "normal (> 16 mm)" : ft >= 12 ? "class I mild (12–16 mm)" : ft >= 8 ? "class II moderate (8–11 mm)" : ft >= 3 ? "class III severe (3–7 mm)" : "class IV complete (< 3 mm)") + ".");
      if (!c("bf")) L.push("No feeding difficulty: do not operate — ~80% of tongue-tied newborns breastfeed effectively; preventive frenotomy not recommended.");
      else if (!c("lc")) L.push("Feeding difficulty: refer to lactation support first (positioning, attachment), then reassess.");
      else L.push(hz || Fn < 11 ? "<b>Feeding difficulty persisting with impaired tongue function → frenotomy</b> (sterile scissors, no suture, breastfeed straight after)." : "Feeding difficulty but tongue function acceptable — look for other causes (palate, maternal factors, neurology).");
      L.push("Scores do not reliably predict feeding problems — decide on feeding, not appearance.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  omgrade(el, U) {
    el.innerHTML = `<h4>Oral mucositis: WHO grade and MASCC/ISOO 2020 plan</h4><div class="row">${sel("gr", "Worst finding", [["0", "No mucositis"], ["1", "Erythema and soreness"], ["2", "Ulcers, can eat solids"], ["3", "Ulcers, liquids only"], ["4", "Ulcers, cannot eat or drink"]])}${sel("tx", "Cancer treatment", [["ct", "Chemotherapy (other)"], ["fu", "Bolus 5-FU chemotherapy"], ["hn", "Head and neck RT < 50 Gy, no chemo"], ["hnh", "Head and neck RT ≥ 50 Gy, no chemo"], ["hnc", "Head and neck chemoradiation"], ["mel", "Autologous HSCT, high-dose melphalan"], ["tbi", "Autologous HSCT, high-dose CT + TBI"], ["hsct", "Other HSCT"]])}</div><div class="checks">${chk("fev", "Fever ≥ 38 °C")}${chk("neu", "Neutrophils < 0.5 × 10⁹/L (or expected)")}${chk("wht", "White removable plaques")}${chk("ves", "Vesicles or ulcers on gums/hard palate/dorsal tongue")}${chk("kid", "Child")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const gr = +g("gr").value, tx = g("tx").value;
      if (c("fev") && c("neu")) L.push("<b>Febrile neutropenia — blood cultures and empiric IV antibiotics within the hour.</b>");
      else if (c("fev")) L.push("Fever: check neutrophil count urgently.");
      L.push(`<b>WHO grade ${gr}</b> — ` + ["no mucositis", "erythema and soreness", "ulcers, can eat solids", "ulcers, liquid diet only", "ulcers, alimentation not possible"][gr] + ".");
      if (gr >= 3) L.push("<b>Grade " + gr + ": admit or close review — IV/tube fluids, systemic opioid, dietitian; consider feeding tube" + (gr === 4 ? "; discuss treatment delay with oncologist." : ".") + "</b>");
      else if (gr === 2) L.push("Paracetamol → opioid as needed; topical anaesthetic before meals; soft bland diet.");
      L.push("All: soft toothbrush, bland saline/sodium bicarbonate rinses, avoid tobacco, alcohol, acidic/spicy/sugary food.");
      if (c("wht")) L.push("Plaques: treat Candida (nystatin or fluconazole).");
      if (c("ves")) L.push("Atypical site/vesicles: suspect HSV — swab, consider aciclovir.");
      const M = {
        ct: ["Multi-agent oral care protocol (suggested)."],
        fu: ["Oral cryotherapy: ice chips 30 min during bolus 5-FU (recommended)."],
        hn: ["Benzydamine mouthwash (recommended, RT < 50 Gy).", "Photobiomodulation if available (recommended).", "Honey (suggested). Do NOT use chlorhexidine to prevent OM."],
        hnh: ["Photobiomodulation if available (recommended).", "Honey (suggested). Do NOT use chlorhexidine to prevent OM."],
        hnc: ["Benzydamine mouthwash (suggested).", "Photobiomodulation (recommended).", "Honey; oral glutamine (suggested, with caution).", "Pain: morphine 0.2% mouthwash (suggested). No chlorhexidine for prevention."],
        mel: ["Oral cryotherapy (recommended).", "Photobiomodulation (recommended). Avoid IV glutamine."],
        tbi: ["Palifermin (KGF-1) IV (recommended).", "Photobiomodulation (recommended). Avoid IV glutamine."],
        hsct: ["Photobiomodulation (recommended). Avoid IV glutamine; topical GM-CSF not advised."]
      }[tx];
      L.push("MASCC/ISOO for this setting: " + M.join(" "));
      if (c("kid") && tx === "ct") L.push("Children on chemotherapy: chewing gum does not prevent OM.");
      L.push("Sucralfate is not recommended for OM in RT or solid-tumour chemotherapy.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  bewe(el, U) {
    const S = [["s1", "Upper right (17–14)"], ["s2", "Upper front (13–23)"], ["s3", "Upper left (24–27)"], ["s4", "Lower left (37–34)"], ["s5", "Lower front (33–43)"], ["s6", "Lower right (44–47)"]];
    const opts = [["0", "0 none"], ["1", "1 surface texture loss"], ["2", "2 defect < 50%"], ["3", "3 loss ≥ 50%"]];
    el.innerHTML = `<h4>BEWE tooth wear score (highest per sextant) and sensitivity check</h4><div class="row">${S.map(([k, t]) => sel(k, t, opts)).join("")}</div><div class="checks">${chk("sens", "Short sharp pain to cold/air/sweet/brushing")}${chk("ling", "Pain lingers after the stimulus")}${chk("bite", "Pain on biting or releasing bite")}${chk("acid", "Acidic drinks/fruit several times a day")}${chk("gerd", "Reflux or frequent vomiting")}${chk("brx", "Grinding/clenching")}${chk("hard", "Hard brush / vigorous scrubbing")}${chk("kid", "Child (deciduous/mixed teeth)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sum = S.reduce((s, [k]) => s + +g(k).value, 0);
      const lvl = sum <= 2 ? ["None", "routine maintenance and observation", c("kid") ? "repeat at 3 years" : "repeat at 3 years"] : sum <= 8 ? ["Low", "oral hygiene and dietary assessment and advice", "repeat at 2 years"] : sum <= 13 ? ["Medium", "hygiene/diet advice, find and eliminate the main cause, fluoride measures, avoid restorations, monitor with photos/casts", "repeat at 6–12 months"] : ["High", "as medium, and consider restorations if severe progression", "repeat at 6–12 months"];
      L.push(`<b>BEWE sum ${sum}/18 — ${lvl[0]} risk:</b> ${lvl[1]}; ${lvl[2]}.`);
      if (c("kid") && sum > 2) L.push("Children: deciduous teeth wear faster — shorten interval to 6–12 months if high risk.");
      if (c("ling")) L.push("<b>Lingering pain = pulpitis/caries, not dentine hypersensitivity — dental assessment and X-ray.</b>");
      if (c("bite")) L.push("Biting pain: exclude cracked tooth (bite on cotton roll, transillumination).");
      if (c("sens") && !c("ling")) L.push("Dentine hypersensitivity likely (after excluding caries/cracks): soft brush, non-abrasive fluoride paste, desensitising toothpaste (fluoride, strontium, arginine-calcium, oxalate); in-office varnish if persistent.");
      if (c("acid")) L.push("Reduce acidic intake; brush before, not after, acidic food or drink.");
      if (c("gerd")) L.push("Treat reflux / assess for eating disorder; rinse after vomiting.");
      if (c("brx")) L.push("Occlusal guard for grinding.");
      if (c("hard")) L.push("Switch to soft brush, gentle vertical sweeping technique.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
