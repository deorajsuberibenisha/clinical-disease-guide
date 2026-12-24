/* Calculators for batch N-136 (16 Dec 2026): vertchild, hyponachild, hmbteen, toilettrain, donorcheck.
   Sources as named on each page: paediatric vertigo reviews via search (benign paroxysmal vertigo of childhood commonest < 5 years (71%),
   vestibular migraine next and commonest in adolescents; labyrinthitis/otitis media; BPPV after trauma; orthostasis; vertiginous epilepsy —
   staring; developmental delay/hearing loss → audiometry and vestibular testing; history and neurological exam central). NICE NG29 IV fluids in
   children via search (hyponatraemia < 135; asymptomatic — review fluids, switch hypotonic to isotonic 0.9%; symptoms headache, nausea,
   vomiting, confusion, irritability, lethargy, seizures, coma; restrict to 50–80% maintenance if risk of raised ADH; isotonic 131–154 mmol/L
   maintenance; electrolytes at start and every 24 h). ACOG Committee Opinion 785 via AAFP 2020 and RCH Melbourne (anovulation commonest; ~20%
   bleeding disorder, 33% of hospitalised; ferritin; screening tool; acute — high-dose oestrogen OCP 6–8-hourly, tranexamic acid, high-dose
   progestin; maintenance hormonal; RCH severe — unstable, symptomatic anaemia, Hb < 100 g/L; VWD tests 4–6 weeks after acute episode). AAFP 2019
   toilet training and AAP HealthyChildren (readiness 18–30 months; signs — dry 2 h, discomfort with wet nappy, follows simple instructions;
   child-oriented approach; postpone several weeks if resists). KDIGO 2017 living kidney donor guideline via search (voluntary without pressure;
   individual risk assessment; eGFR by creatinine + cystatin C or repeat; diabetes history, glucose/HbA1c; ESKD risk predictors age, sex, eGFR,
   albuminuria, BMI, hypertension, diabetes). Marked: thresholds, 3% saline dose, correction limits, donor cut-offs, Indian law (expert/summary). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    vertchild(el, U) {
      el.innerHTML = `<h4>Dizziness / vertigo in a child</h4>
<div class="row">${num("age", "Age (years)", "e.g. 4")}${sel("pat", "Pattern", [["brief", "Brief spells (minutes), well between"], ["long", "Spells lasting hours with headache/light sensitivity"], ["cont", "Continuous vertigo for days"], ["pos", "Seconds, triggered by lying down/turning in bed"], ["stand", "Light-headed on standing"]])}</div>
<div class="checks">${chk("ear", "Ear pain/discharge, recent otitis")}${chk("hear", "Hearing loss / developmental delay")}${chk("fam", "Family history of migraine")}${chk("trauma", "Recent head injury")}${chk("stare", "Staring, unresponsive, jerking")}${chk("redf", "Morning vomiting, worsening headache, unsteady walk, abnormal neurology")}${chk("fever", "Fever, neck stiffness")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = parseFloat(v("age")), p = v("pat");
        if (!isNaN(age) && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Check age (0–18)."]); return; }
        if (g("redf")) L.push("<b>Red flags — posterior fossa tumour or other central cause</b>: urgent MRI/neurology (central causes must be considered — reviews; flag list expert).");
        if (g("fever")) L.push("Fever + neck stiffness: meningitis/CNS infection — urgent (review).");
        if (g("stare")) L.push("Staring spells: <b>vertiginous epilepsy</b> — EEG (review: staring distinguishes it).");
        if (p === "brief") L.push(age < 5 || isNaN(age) ? "Brief recurrent spells in a well young child: <b>benign paroxysmal vertigo of childhood</b> — commonest under 5 (71%); a migraine precursor; resolves; reassure (reviews)." : "Brief recurrent spells: BPVC or vestibular migraine (reviews).");
        if (p === "long" || g("fam")) L.push("<b>Vestibular migraine</b> — commonest in older children/adolescents; sleep, hydration, regular meals; treat attacks with ibuprofen/paracetamol, antiemetic (reviews; treatment expert; see headache-child).");
        if (p === "cont") L.push(g("ear") ? "Continuous vertigo with ear infection: <b>labyrinthitis</b> — ENT, treat otitis (reviews; see otitis-child)." : "Continuous vertigo for days: vestibular neuritis (uncommon in children) — exclude central cause (reviews).");
        if (p === "pos") L.push(`Positional seconds-long vertigo: BPPV${g("trauma") ? " — common after head injury/concussion" : ""}; Dix–Hallpike and repositioning (ENT bulletin).`);
        if (p === "stand") L.push("Light-headed on standing: orthostatic — fluids, salt, check BP lying/standing (ENT bulletin; see syncope-child).");
        if (g("hear")) L.push("Hearing loss/developmental delay: formal audiometry and vestibular testing (ENT bulletin).");
        L.push("A careful history (from carers in young children) and neurological examination are the core of diagnosis (reviews).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hyponachild(el, U) {
      el.innerHTML = `<h4>Low sodium in a child</h4>
<div class="row">${num("na", "Plasma sodium (mmol/L)", "e.g. 128")}${num("wt", "Weight (kg)", "e.g. 18")}${num("prev", "Sodium 24 h ago (mmol/L), if known", "e.g. 134")}${sel("fl", "Current IV fluid", [["none", "None / oral"], ["hypo", "Hypotonic (0.18% or 0.45% saline, 5% glucose)"], ["iso", "Isotonic (0.9% saline, Hartmann's)"]])}</div>
<div class="checks">${chk("seiz", "Seizure, reduced consciousness, apnoea")}${chk("mild", "Headache, nausea, vomiting, irritability, lethargy")}${chk("adh", "Risk of raised ADH (pneumonia, meningitis, post-op, pain, vomiting)")}${chk("dry", "Dehydrated (diarrhoea/vomiting)")}${chk("oed", "Oedema (nephrotic, heart/liver failure)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], na = v("na"), wt = v("wt"), prev = v("prev"), fl = U.$("[data-k=fl]", el).value;
        if (isNaN(na)) { out.innerHTML = ul(["Enter sodium."]); return; }
        if (!(na >= 100 && na <= 160)) { out.innerHTML = ul(["Check sodium (100–160)."]); return; }
        if (na >= 135) { out.innerHTML = ul(["Sodium normal (≥ 135) (NICE NG29)."]); return; }
        if (g("seiz")) L.push(`<b>Symptomatic severe hyponatraemia — emergency</b>: 3% saline 2 mL/kg over 10–15 min${wt > 0 ? ` (= ${Math.round(wt * 2)} mL, max 100 mL)` : ""}, repeat once if still seizing; aim rise of 4–6 mmol/L to stop symptoms (expert — NICE algorithm 6 not read in full).`);
        else if (g("mild")) L.push("Symptomatic (headache, vomiting, lethargy): urgent senior review; consider 3% saline 2 mL/kg (NICE symptom list; dose expert).");
        if (fl === "hypo") L.push("<b>Stop hypotonic fluid; switch to isotonic</b> (0.9% saline or 131–154 mmol/L crystalloid) (NICE NG29).");
        if (g("adh") || g("oed")) L.push("Raised ADH / oedema risk: restrict maintenance to 50–80% (or insensible losses 300–400 mL/m²/day + urine output) (NICE NG29).");
        if (g("dry")) L.push("Dehydration with hyponatraemia: replace deficit with isotonic fluid (expert; see diarrhoea/dehydration pages).");
        if (!isNaN(prev)) { const d = na - prev; if (d > 8) L.push(`Rose ${d} mmol/L in 24 h — <b>too fast</b>: limit correction to ≤ 8–10 mmol/L per 24 h in chronic hyponatraemia (osmotic demyelination) (expert).`); }
        L.push("Check sodium and glucose 4–6-hourly while low; urine sodium/osmolality before treatment if possible; weigh daily (NICE monitoring; frequency expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hmbteen(el, U) {
      el.innerHTML = `<h4>Heavy periods in an adolescent</h4>
<div class="row">${num("hb", "Haemoglobin (g/L)", "e.g. 95")}${num("age", "Age", "e.g. 14")}</div>
<div class="checks">${chk("unst", "Dizzy, faint, fast pulse, low BP")}${chk("act", "Bleeding heavily now")}${chk("first", "Heavy since first period (menarche)")}${chk("bleedhx", "Nosebleeds, gum bleeding, easy bruising, bleeding after surgery/teeth")}${chk("fam", "Family history of bleeding disorder")}${chk("irreg", "Irregular cycles / long gaps")}${chk("pcos", "Acne, hirsutism, weight gain")}${chk("sex", "Sexually active")}${chk("thy", "Weight change, tiredness, cold intolerance")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], hb = v("hb");
        if (!isNaN(hb) && !(hb >= 20 && hb <= 200)) { out.innerHTML = ul(["Check Hb (g/L)."]); return; }
        if (g("sex")) L.push("Pregnancy test first — miscarriage/ectopic (expert).");
        const sev = g("unst") || hb < 100;
        if (sev) L.push(`<b>Severe</b> (${g("unst") ? "haemodynamic compromise" : `Hb ${hb}`}): admit; IV access, cross-match, transfusion if unstable (RCH: Hb < 100 or symptomatic anaemia).`);
        if (g("act")) L.push("Stop acute bleeding: <b>tranexamic acid</b> 1 g (or 10–15 mg/kg) orally/IV 8-hourly, and/or <b>high-dose combined pill</b> (30–35 mcg) one tablet 6–8-hourly until bleeding stops then taper, or high-dose progestin (ACOG via AAFP; doses expert).");
        const bd = g("first") || g("bleedhx") || g("fam") || hb < 100;
        L.push(bd ? "<b>Screen for a bleeding disorder</b> (von Willebrand disease ~20% of adolescents with HMB, 33% of admitted): FBC, platelets, PT/APTT, fibrinogen, VWF tests — ideally 4–6 weeks after the acute episode (ACOG; Queensland via summary; see haemophilia-vwd)." : "Anovulation is the commonest cause in adolescents (ACOG).");
        L.push("Ferritin and iron replacement for all with HMB (ACOG: assess anaemia with ferritin).");
        if (g("irreg") || g("pcos")) L.push("Anovulatory pattern / PCOS features — see pcos-adult (ACOG: endocrine causes).");
        if (g("thy")) L.push("Check TSH (ACOG: endocrine causes).");
        L.push("Maintenance: combined hormonal contraceptive, oral/injectable progestin or LNG-IUS; tranexamic acid during periods (ACOG via AAFP).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    toilettrain(el, U) {
      el.innerHTML = `<h4>Toilet training: ready? stuck?</h4>
<div class="row">${num("age", "Age (months)", "e.g. 26")}</div>
<div class="checks">${chk("dry2", "Dry for 2 hours / after naps")}${chk("aware", "Shows discomfort with wet/dirty nappy or says when going")}${chk("instr", "Follows simple instructions")}${chk("sit", "Can walk to and sit on potty")}${chk("resist", "Refuses / cries when put on potty")}${chk("hard", "Hard, painful stools, withholding, soiling")}${chk("wetday", "Daytime wetting after 5 years")}${chk("new", "Was trained, now wetting again")}${chk("stress", "New sibling, move, family stress")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age");
        if (!isNaN(age) && !(age >= 6 && age <= 216)) { out.innerHTML = ul(["Check age (months)."]); return; }
        const ready = ["dry2", "aware", "instr", "sit"].filter(g).length;
        if (g("hard")) L.push("<b>Constipation/withholding first</b> — treat until soft daily stools (lactulose or PEG) before or during training (expert; see constipation-child).");
        if (g("resist")) L.push("Resists for days: <b>postpone for several weeks</b>, no punishment (MSD/AAFP via summary).");
        if (age > 48 && !g("resist") && !g("hard")) L.push(`At ${Math.round(age)} months most children are dry by day — if not trained, assess for constipation, UTI, developmental delay or bladder dysfunction (expert; see enuresis-child).`);
        else if (!g("resist") && !g("hard")) {
          if (ready >= 3 && (isNaN(age) || age >= 18)) L.push(`<b>Ready</b> (${ready}/4 signs): start a child-oriented approach — potty in a familiar place, sit after meals, praise, pants during the day (AAFP/AAP).`);
          else L.push(`${ready}/4 readiness signs${!isNaN(age) ? ` at ${Math.round(age)} months` : ""} — most children are ready between 18 and 30 months; wait and offer the potty without pressure (AAFP).`);
        }
        if (g("new") || g("stress")) L.push("Regression: common with stress/new sibling — reassurance; exclude UTI and constipation (expert).");
        if (g("wetday")) L.push("Daytime wetting after 5 years: urine test for infection/glucose, bladder diary, treat constipation; refer if persistent (expert; see enuresis-child).");
        L.push("Night dryness comes later — night-time nappies are fine until dry for several mornings (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    donorcheck(el, U) {
      el.innerHTML = `<h4>Living kidney donor: first screening</h4>
<div class="row">${num("age", "Donor age", "e.g. 45")}${num("bmi", "BMI", "e.g. 27")}${num("egfr", "eGFR (mL/min/1.73 m²)", "e.g. 95")}${num("acr", "Urine ACR (mg/mmol)", "e.g. 1")}${num("sbp", "Systolic BP", "e.g. 132")}</div>
<div class="checks">${chk("press", "Feels pressured / paid / unclear relationship")}${chk("dm", "Diabetes")}${chk("gdm", "Previous gestational diabetes / family diabetes")}${chk("htn", "On blood pressure treatment")}${chk("stone", "Kidney stones")}${chk("fam", "Family history of kidney disease (e.g. ADPKD in recipient's family)")}${chk("hep", "HBV, HCV, HIV positive")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age"), bmi = v("bmi"), egfr = v("egfr"), acr = v("acr"), sbp = v("sbp");
        if (!isNaN(age) && !(age >= 10 && age <= 90)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("press")) L.push("<b>Stop</b> — donation must be voluntary without undue pressure or payment (KDIGO); organ trading is illegal (expert).");
        if (age < 18) L.push("<b>Minors cannot be living donors</b> (expert).");
        if (g("dm")) L.push("Diabetes: usually a contraindication — higher lifetime kidney failure risk (KDIGO risk factors; threshold expert).");
        if (g("gdm")) L.push("Diabetes risk: fasting glucose/HbA1c, OGTT; individual risk discussion (KDIGO).");
        if (!isNaN(egfr)) L.push(egfr >= 90 ? `eGFR ${egfr}: acceptable range (KDIGO; cut-offs expert).` : egfr >= 60 ? `eGFR ${egfr}: individual risk assessment against age — specialist decision (KDIGO; expert).` : `eGFR ${egfr} < 60: not suitable (KDIGO; expert).`);
        if (acr >= 3) L.push(`ACR ${acr} mg/mmol: albuminuria — usually unsuitable (KDIGO risk predictor; threshold expert).`);
        if (sbp >= 140 || g("htn")) L.push("Hypertension raises long-term risk — ambulatory BP; well-controlled on 1–2 drugs may be acceptable in older donors (KDIGO; expert).");
        if (bmi >= 30) L.push(`BMI ${bmi}: higher kidney failure and surgical risk — weight loss first; often > 35 excluded (KDIGO predictor; cut-off expert).`);
        if (g("stone") || g("fam") || g("hep")) L.push("Stones, familial kidney disease or blood-borne virus need specialist evaluation (KDIGO; expert).");
        L.push("Lifelong follow-up after donation: BP, eGFR, albuminuria yearly (KDIGO; interval expert).");
        L.push("Bhutanese recipients usually receive living-related transplants abroad (mainly India), where law limits donors largely to close relatives and requires authorisation committees (summary; local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
