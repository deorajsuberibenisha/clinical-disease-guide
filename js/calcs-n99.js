/* Calculators for batch N-99 (14 Dec 2026): bruerisk, cmaplan, pidcheck, bmichild, fapcheck.
   Sources as named on each page: Merck BRUE + SUID/SIDS (AAP 2016 lower-risk criteria, AAP 2022 safe sleep); Saxena & Tam 2026 J Food
   Allergy (PMC13795150) + Merck food allergy; Merck approach to suspected immunodeficiency + overview of immunodeficiency disorders;
   WHO obesity fact sheet (BMI-for-age > +1 SD / > +2 SD; under-5 weight-for-height > +2 / > +3 SD) + Merck obesity in adolescents (AAP 2023);
   Merck chronic and recurrent abdominal pain (Rome IV, red flags). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    bruerisk(el, U) {
      el.innerHTML = `<h4>Infant event: BRUE lower-risk check (AAP 2016 criteria, via Merck)</h4>
<div class="row">${num("age", "Age (days)", "e.g. 75")}${num("ga", "Gestation at birth (weeks)", "e.g. 38")}${sel("dur", "Event length", [["s", "Less than 1 minute"], ["l", "1 minute or longer"], ["u", "Not sure"]])}</div>
<div class="checks">${chk("first", "First event (no earlier event, not a cluster)")}${chk("cpr", "CPR given by a trained medical provider")}${chk("hx", "Concerning history (possible abuse, family sudden death/arrhythmia, illness, poor feeding/growth, substance exposure)")}${chk("ex", "Abnormal examination or vital signs now (fever, distress, bruising, abnormal tone, low SpO₂)")}${chk("expl", "A clear explanation found (choking with a feed, reflux, breath-holding, seizure, infection)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), ga = parseFloat(v("ga"));
        if ((v("age") !== "" && !(age >= 0 && age < 366)) || (v("ga") !== "" && !(ga >= 22 && ga <= 44))) { out.innerHTML = ul(["Age must be 0–365 days and gestation 22–44 weeks."]); return; }
        if (g("ex")) { L.push("<b>Abnormal now — this is not a BRUE.</b> Treat as an ill infant: ABC, glucose, oxygen, sepsis work-up as indicated (Merck)."); out.innerHTML = ul(L); return; }
        if (g("expl")) { L.push("An explanation was found, so the event is <b>not a BRUE</b> — manage the cause (e.g. feeding advice for choking, seizure work-up) (Merck)."); out.innerHTML = ul(L); return; }
        if (!(age >= 0) || !(ga > 0)) { L.push("Enter age and gestation to check the lower-risk criteria."); out.innerHTML = ul(L); return; }
        const pca = ga + age / 7, fails = [];
        if (!(age > 60)) fails.push("age 60 days or younger");
        if (!(ga >= 32)) fails.push("born before 32 weeks");
        if (!(pca >= 45)) fails.push(`corrected age ${Math.round(pca * 10) / 10} weeks (< 45)`);
        if (!g("first")) fails.push("not the first event / clustered");
        if (v("dur") !== "s") fails.push("lasted ≥ 1 min or unknown");
        if (g("cpr")) fails.push("CPR by a trained provider");
        if (g("hx")) fails.push("concerning history");
        if (!fails.length) {
          L.push("<b>Lower-risk BRUE</b> — serious cause very unlikely (Merck).");
          L.push("Do: brief observation with continuous pulse oximetry (1–4 h), 12-lead ECG (long QT), pertussis test if exposure/cough (Merck).");
          L.push("Avoid routine blood tests, imaging, EEG, admission and home monitors (Merck/AAP).");
          L.push("Teach infant CPR and safe sleep; stop tobacco smoke exposure; review within 24 h (Merck).");
        } else {
          L.push(`<b>Higher-risk BRUE</b> (${fails.join("; ")}) — look for a cause (Merck).`);
          L.push("Admit or observe with monitoring; tests guided by the story: FBC, glucose, electrolytes, blood gas/lactate, urine, ECG, pertussis/RSV PCR, ± sepsis work-up, skeletal survey/fundoscopy/CT head if abuse is possible, EEG if seizures suspected, metabolic screen if recurrent (Merck).");
          L.push("Repeated events always with the same carer, or story that doesn't fit the findings → consider abuse (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cmaplan(el, U) {
      el.innerHTML = `<h4>Suspected cow's milk allergy in an infant: type and plan (Saxena & Tam 2026; Merck)</h4>
<div class="row">${sel("ph", "Pattern", [["ige", "Immediate (minutes–2 h): hives, swelling, vomiting, wheeze"], ["ana", "Anaphylaxis (breathing/circulation affected)"], ["fpies", "Repeated profuse vomiting 1–4 h after milk, pale/floppy (FPIES)"], ["fpiap", "Well baby with streaks of blood/mucus in stool (proctocolitis)"], ["fpe", "Chronic diarrhoea, poor weight gain (enteropathy)"], ["eczema", "Eczema / colic / reflux only"]])}${sel("feed", "Feeding", [["bf", "Exclusively breastfed"], ["mix", "Breast + formula"], ["ff", "Formula only"]])}${num("age", "Age (months)", "e.g. 4")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const ph = v("ph"), feed = v("feed"), age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 0 && age <= 60)) { out.innerHTML = ul(["Age must be 0–60 months."]); return; }
        if (ph === "ana") L.push("<b>Anaphylaxis: IM adrenaline 0.01 mg/kg (1 mg/mL) now</b> (see anaphylaxis-child); then strict milk avoidance and allergy referral; prescribe an action plan.");
        if (ph === "eczema") L.push("Isolated eczema, colic or reflux is rarely milk allergy — treat the eczema/reassure first; consider a 2–4 week milk-free trial only if symptoms are moderate–severe and persistent, then reintroduce to confirm " + "(expert practice).");
        const type = { ige: "IgE-mediated", ana: "IgE-mediated", fpies: "non-IgE (FPIES)", fpiap: "non-IgE (proctocolitis)", fpe: "non-IgE (enteropathy)", eczema: "unclear" }[ph];
        if (ph !== "eczema") L.push(`Likely type: <b>${type}</b> (Saxena & Tam 2026).`);
        if (ph === "ige" || ph === "ana") L.push("Tests if available: skin prick test or specific IgE to milk — positive only counts with a matching story (Merck).");
        if (ph === "fpies") L.push("Acute FPIES: IV fluids for dehydration/shock; ondansetron may help; strict avoidance; supervised challenge 12–18 months after the last reaction (Saxena & Tam 2026).");
        if (ph === "fpiap") L.push("Proctocolitis: often settles by itself — observe ~1 month; if it continues, maternal milk elimination (breastfed) or formula change; most tolerate milk by 1 year; reintroduce at home (Saxena & Tam 2026).");
        if (feed !== "ff") L.push(ph === "ige" || ph === "ana" ? "Keep breastfeeding — maternal milk elimination is usually not needed for IgE reactions to direct formula/milk exposure (Saxena & Tam 2026)." : "Keep breastfeeding; maternal milk elimination only for a convincing history, confirmed by improvement and relapse on reintroduction; give the mother calcium 1 g + vitamin D (Saxena & Tam 2026).");
        if (feed !== "bf") L.push("Formula: <b>extensively hydrolysed formula</b> first line; amino-acid formula if eHF fails or for severe cases; soy formula is an acceptable cheaper option (commonly from 6 months " + "— expert practice); hydrolysed rice formula in selected cases. <b>Never</b> rice/soy/oat drinks, goat or buffalo milk as a substitute (Saxena & Tam 2026).");
        if (age >= 6 || !(age >= 0)) L.push("Weaning: milk-free solids with calcium sources; dietitian advice; vitamin D.");
        L.push("Reintroduction: mild non-IgE types — home milk ladder from about 9–12 months / after 6 months of avoidance; IgE type and FPIES — supervised challenge in hospital (Saxena & Tam 2026). Most children outgrow milk allergy by school age.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pidcheck(el, U) {
      el.innerHTML = `<h4>Recurrent infections: is immunodeficiency likely? (Merck approach)</h4>
<div class="row">${sel("onset", "Infections began", [["lt6", "Before 6 months of age"], ["6m", "6 months – 5 years"], ["gt5", "After 5 years / adult"]])}</div>
<div class="checks">${chk("sev", "Severe or complicated infections (sepsis, meningitis, ICU, needing IV antibiotics)")}${chk("unus", "Unusual organisms (Pneumocystis, disseminated BCG, fungi, opportunists)")}${chk("ref", "Infections not clearing with standard antibiotics")}${chk("multi", "Infections in several sites or recurrent pneumonia/sinusitis")}${chk("ftt", "Failure to thrive or chronic diarrhoea")}${chk("fh", "Family history of immunodeficiency or early infant deaths")}${chk("cord", "Delayed cord separation (> 3 weeks) or abscesses without pus")}${chk("thrush", "Persistent thrush after 1 year")}${chk("hiv", "HIV status unknown or positive mother")}${chk("nodes", "No tonsils/lymph nodes despite infections")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const keys = ["sev", "unus", "ref", "multi", "ftt", "fh", "cord", "thrush", "nodes"], n = keys.filter(g).length;
        if (!n && !g("hiv")) L.push("No warning features: frequent minor viral infections are normal (up to about 13 respiratory infections in the first 2 years, more in day care) — check exposure, smoke, nutrition, asthma, adenoids (Merck).");
        if (g("hiv")) L.push("<b>Test for HIV first</b> — the commonest cause of immunodeficiency in children in this region (secondary immunodeficiency).");
        if (n) {
          L.push(`${n} warning feature${n > 1 ? "s" : ""} — ${n >= 2 || g("unus") || g("fh") ? "<b>investigate for immunodeficiency</b>" : "consider screening tests"} (Merck).`);
          L.push("Screen: FBC with manual differential (lymphopenia, neutropenia), immunoglobulins IgG/IgA/IgM, vaccine antibody titres (tetanus, pneumococcal), HIV, ± chest X-ray (thymus) (Merck). Rule out secondary causes: malnutrition, nephrotic syndrome, protein-losing enteropathy, diabetes, drugs, cystic fibrosis.");
          if (v("onset") === "lt6" || g("unus") || g("ftt")) L.push("Onset before 6 months / opportunists / failure to thrive suggest a <b>T-cell or combined defect (SCID)</b> — urgent referral; flow cytometry (CD3/CD4/CD8/CD19/NK); <b>no live vaccines (BCG, rotavirus, OPV, MR)</b>; only irradiated, CMV-negative blood (Merck).");
          else if (v("onset") === "6m") L.push("Onset after 6 months with bacterial sinopulmonary infections suggests <b>antibody deficiency</b> (maternal antibody has waned) — low IgG ± absent B cells (XLA) (Merck).");
          if (g("cord")) L.push("Delayed cord separation → leucocyte adhesion deficiency; staph/fungal abscesses → chronic granulomatous disease (DHR/NBT test) (Merck).");
          L.push("Antibody deficiency: immunoglobulin replacement (IVIG/SCIG, target IgG trough > 6 g/L); co-trimoxazole prophylaxis for T-cell defects and others at risk (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bmichild(el, U) {
      el.innerHTML = `<h4>Child weight status and next steps (WHO definitions; Merck/AAP 2023)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 11")}${num("wt", "Weight (kg)", "e.g. 55")}${num("ht", "Height (cm)", "e.g. 145")}${sel("z", "From the WHO chart: BMI-for-age (≥ 5 y) or weight-for-height (< 5 y)", [["", "— choose after plotting —"], ["n", "Up to +1 SD"], ["ow", "+1 to +2 SD"], ["ob", "+2 to +3 SD"], ["sev", "Above +3 SD"]])}</div>
<div class="checks">${chk("bp", "BP ≥ 95th centile for age/height")}${chk("an", "Acanthosis nigricans")}${chk("osa", "Snoring with pauses / daytime sleepiness")}${chk("short", "Short or slowing height growth")}${chk("hip", "Hip or knee pain, limp")}${chk("fh", "Parent with type 2 diabetes or early heart disease")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), wt = parseFloat(v("wt")), ht = parseFloat(v("ht")), z = v("z");
        if ((v("age") !== "" && !(age >= 0 && age < 19)) || (v("wt") !== "" && !(wt > 2 && wt < 250)) || (v("ht") !== "" && !(ht > 40 && ht < 220))) { out.innerHTML = ul(["Check age (0–18 y), weight (2–250 kg), height (40–220 cm)."]); return; }
        if (wt > 0 && ht > 0) L.push(`BMI <b>${Math.round(wt / Math.pow(ht / 100, 2) * 10) / 10} kg/m²</b> — plot it on the WHO BMI-for-age chart for sex (adult BMI cut-offs do not apply to children).`);
        const u5 = age >= 0 && age < 5;
        if (z) {
          const cat = u5 ? { n: "Normal", ow: "At risk of overweight (+1 to +2 SD)", ob: "Overweight (> +2 SD)", sev: "Obesity (> +3 SD)" }[z] : { n: "Normal", ow: "Overweight (> +1 SD)", ob: "Obesity (> +2 SD)", sev: "Severe obesity (> +3 SD)" }[z];
          L.push(`Category: <b>${cat}</b> (WHO: under 5 years weight-for-height > +2 SD overweight, > +3 SD obesity; 5–19 years BMI-for-age > +1 SD overweight, > +2 SD obesity).`);
          if (z !== "n") {
            L.push("Family-based lifestyle treatment (AAP 2023, via Merck): talk without blame; whole-family changes — no sugary drinks (incl. sweet tea/juice), more vegetables and pulses, smaller portions of rice, fewer fried snacks and instant noodles, ≥ 60 min active play daily, screens < 2 h outside school, regular sleep.");
            if (!u5 && (z === "ob" || z === "sev")) L.push("Screen (≥ 10 years with obesity): HbA1c or fasting glucose, fasting lipids, ALT (MASLD); BP each visit (Merck/AAP " + "— not read directly).");
            if (z === "sev" && age >= 12) L.push("Severe obesity ≥ 12 years: refer to paediatrics; medicines (e.g. GLP-1 agonists) or surgery are specialist decisions (AAP 2023 via Merck).");
          }
        } else if (wt > 0 && ht > 0) L.push("Choose the SD band after plotting to get the category.");
        if (g("short")) L.push("<b>Short or slowing height with weight gain → endocrine cause</b> (hypothyroidism, Cushing's, GH deficiency) — refer (Merck). Simple obesity usually makes children tall for age.");
        if (g("bp")) L.push("High BP: confirm on 3 visits with the right cuff; see htn-child.");
        if (g("an")) L.push("Acanthosis nigricans = insulin resistance — check HbA1c/glucose (see acanthosis-nigricans).");
        if (g("osa")) L.push("Possible obstructive sleep apnoea — ENT/sleep assessment (see adenoid-snoring-child).");
        if (g("hip")) L.push("Hip/knee pain or limp in an obese child: exclude slipped capital femoral epiphysis — X-ray both hips (see hip-child).");
        if (g("fh")) L.push("Family history: screen glucose and lipids earlier.");
        out.innerHTML = ul(L.length ? L : ["Enter weight and height."]);
      };
      wire(el, go);
    },

    fapcheck(el, U) {
      el.innerHTML = `<h4>Recurrent abdominal pain in a child: red flags and Rome IV (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 9")}${num("mo", "Duration (months)", "e.g. 3")}</div>
<div class="checks">${chk("f1", "Weight loss / poor growth / delayed puberty")}${chk("f2", "Fever, night sweats")}${chk("f3", "Pain wakes the child from sleep")}${chk("f4", "Blood in stool, vomit or urine; black stools")}${chk("f5", "Persistent or bilious vomiting")}${chk("f6", "Pain far from the umbilicus (right upper/lower quadrant), back or urinary pain")}${chk("f7", "Chronic severe diarrhoea, jaundice, mass, organomegaly, oedema")}${chk("f8", "Family history of IBD, coeliac disease, peptic ulcer")}${chk("bow", "Pain linked to bowel opening / change in stool form or frequency")}${chk("full", "Pain/fullness after meals, early satiety")}${chk("con", "Hard stools, < 3 per week")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), mo = parseFloat(v("mo"));
        if ((v("age") !== "" && !(age >= 1 && age < 19)) || (v("mo") !== "" && !(mo >= 0 && mo < 200))) { out.innerHTML = ul(["Check age (1–18 y) and duration."]); return; }
        const red = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8"].filter(g);
        if (red.length) {
          L.push(`<b>${red.length} red flag${red.length > 1 ? "s" : ""}</b> — look for an organic cause before calling it functional (Merck).`);
          L.push("Tests: FBC, ESR/CRP, LFT, urine microscopy/culture, stool for ova/parasites and occult blood, faecal calprotectin if available, coeliac serology (tTG-IgA), H. pylori stool antigen if dyspeptic, ultrasound abdomen; refer for endoscopy if bleeding, weight loss or high calprotectin (Merck).");
        } else {
          L.push("No red flags: a <b>disorder of gut–brain interaction</b> (functional abdominal pain) is likely; extensive testing rarely helps (Merck). Basic checks commonly done: urine, stool ova/parasites, FBC " + "(local practice where worms/giardia are common).");
          if (mo >= 2 || !(mo >= 0)) {
            if (g("con")) L.push("Hard, infrequent stools → treat <b>functional constipation</b> first (see constipation-child).");
            else if (g("bow")) L.push("Rome IV: <b>irritable bowel syndrome</b> (pain linked to defecation/stool change, ≥ 4 days/month for ≥ 2 months).");
            else if (g("full")) L.push("Rome IV: <b>functional dyspepsia</b> (postprandial fullness, early satiety, epigastric pain).");
            else L.push("Rome IV: <b>functional abdominal pain – not otherwise specified</b> (episodic/continuous pain ≥ 4 times/month for ≥ 2 months, not only with meals or periods).");
          } else L.push("Rome IV needs symptoms for at least 2 months — review again.");
          L.push("Plan: explain that the pain is real (sensitive gut–brain signalling), not dangerous; school attendance; address stress, bullying, sleep; regular meals, fibre and water; peppermint oil/CBT/hypnotherapy for older children; avoid opioids (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
