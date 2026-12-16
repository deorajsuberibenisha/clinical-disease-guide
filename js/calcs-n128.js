/* Calculators for batch N-128 (16 Dec 2026): fatiguework, jaundicework, eyepainwork, anisowork, hiatusplan.
   Sources as named on each page: Merck Fatigue (Jan 2026 — recent < 1 month: drugs, anaemia, stress/depression; prolonged 1–6 months: diabetes,
   hypothyroidism, sleep disturbance, cancer; chronic > 6 months: ME/CFS, postviral, mental health, medications; red flags: chronic weight loss,
   fever/night sweats, generalised lymphadenopathy, muscle weakness/pain, serious non-fatigue symptoms, > 1 organ system, new headache/visual
   symptoms in older adults; testing low yield without clinical clues; HIV/TB tests if risk; watchful waiting; graded exercise, CBT). Merck
   Jaundice (visible at bilirubin 34–51 µmol/L; commonest causes hepatitis, alcohol-related liver disease, biliary obstruction; red flags —
   marked abdominal pain/tenderness, altered mental status, GI bleeding, bruising/petechiae; cholangitis = fever + RUQ pain, emergency;
   ultrasound first; MRCP/EUS/ERCP; Gilbert — recurrent mild jaundice). Merck Eye pain (red flags — vomiting/halos/corneal oedema, systemic
   infection, decreased acuity, proptosis, impaired eye movements; deep aching pain → glaucoma, uveitis, scleritis, endophthalmitis, orbital
   cellulitis; anaesthetic drops relieve corneal pain; consensual photophobia → cornea or uveitis; fluorescein; CT/MRI for orbital disease).
   Merck neuro-ophthalmology pupil table (physiologic 1–2 mm; third nerve palsy compression/aneurysm; Adie; mydriatic drops — pilocarpine
   test; Argyll Robertson) + Horner syndrome (ptosis, miosis, anhidrosis; central/peripheral causes incl. Pancoast, carotid dissection;
   apraclonidine/cocaine test; imaging). Merck Hiatus hernia (Feb 2026 — sliding most common, usually asymptomatic; paraoesophageal may
   incarcerate/strangulate; barium swallow; no treatment if asymptomatic; PPI for GERD; surgery for GERD with sliding hernia or symptomatic
   paraoesophageal hernia). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    fatiguework(el, U) {
      el.innerHTML = `<h4>Tiredness: duration, red flags and first tests</h4>
<div class="row">${num("mo", "Duration (months)", "e.g. 3")}${num("age", "Age", "e.g. 45")}</div>
<div class="checks">${chk("wl", "Weight loss")}${chk("sweat", "Fever / night sweats")}${chk("ln", "Enlarged lymph nodes")}${chk("weak", "Muscle weakness or pain")}${chk("serious", "Haemoptysis, haematemesis, severe breathlessness, ascites, confusion")}${chk("multi", "More than one system (rash + joints)")}${chk("suic", "Low mood / suicidal thoughts")}${chk("snore", "Snoring, daytime sleepiness")}${chk("thirst", "Thirst, polyuria")}${chk("drug", "New medicine / alcohol / drug use")}${chk("pem", "Crash after effort (post-exertional malaise)")}${chk("risk", "HIV/TB risk")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], mo = v("mo"), age = v("age");
        if (!isNaN(mo) && !(mo >= 0 && mo <= 600)) { out.innerHTML = ul(["Check duration."]); return; }
        if (!isNaN(mo)) L.push(mo < 1 ? "Recent fatigue — commonest: medicines, anaemia, stress/depression (Merck)." : mo <= 6 ? "Prolonged (1–6 months) — commonest: diabetes, hypothyroidism, sleep disturbance, cancer (Merck)." : "Chronic (> 6 months) — ME/CFS, post-viral fatigue, mental health conditions, medicines (Merck).");
        const red = ["wl", "sweat", "ln", "weak", "serious", "multi"].filter(g);
        if (red.length) L.push(`<b>Red flags (${red.length})</b> — investigate promptly for cancer, infection (TB, HIV), rheumatic or neuromuscular disease (Merck).`);
        if (g("suic")) L.push("<b>Ask directly about suicide</b>; depression is a common cause (Merck; see depression-adult, suicide-self-harm).");
        L.push("First tests (Bhutan district lab): FBC, glucose/HbA1c, TSH, creatinine, LFT, ESR/CRP, urinalysis; HIV and TB testing if risk (Merck; panel expert).");
        if (g("snore")) L.push("Sleep apnoea / sleep disturbance — see osa-adult (Merck).");
        if (g("thirst")) L.push("Diabetes likely — glucose (Merck).");
        if (g("drug")) L.push("Review medicines (antihistamines, antihypertensives, sedatives, antidepressants), alcohol, drugs (Merck).");
        if (g("pem") && mo > 6) L.push("Post-exertional crash for > 6 months: consider ME/CFS — pacing; avoid pushing through (see me-cfs; expert).");
        if (!red.length) L.push("No red flags and normal tests: watchful waiting and review — extensive testing is low yield (Merck); sleep, activity, stress management; CBT/graded activity where appropriate (Merck).");
        if (age >= 50 && !red.length) L.push("Age ≥ 50: lower threshold for cancer screening and GCA if new headache/visual symptoms (Merck red flag in older adults).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    jaundicework(el, U) {
      el.innerHTML = `<h4>Jaundice in adults: pattern and urgency</h4>
<div class="row">${num("bil", "Total bilirubin (µmol/L)", "e.g. 120")}${num("alt", "ALT (U/L)", "e.g. 900")}${num("alp", "ALP (U/L)", "e.g. 150")}${num("inr", "INR", "e.g. 1.3")}</div>
<div class="checks">${chk("fever", "Fever + RUQ pain (± rigors)")}${chk("pain", "Severe abdominal pain/tenderness")}${chk("conf", "Confusion / drowsy")}${chk("bleed", "GI bleeding / bruising / petechiae")}${chk("itch", "Itch, pale stools, dark urine, weight loss")}${chk("alc", "Heavy alcohol")}${chk("drug", "TB drugs / herbal / paracetamol / other drugs")}${chk("preg", "Pregnant")}${chk("recur", "Recurrent mild jaundice when unwell/fasting, otherwise well")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], bil = v("bil"), alt = v("alt"), alp = v("alp"), inr = v("inr");
        if (!isNaN(bil) && !(bil >= 0 && bil <= 1500)) { out.innerHTML = ul(["Check bilirubin."]); return; }
        if (g("fever")) L.push("<b>Ascending cholangitis</b> — emergency: blood cultures, IV antibiotics, urgent ultrasound and biliary drainage (ERCP) (Merck).");
        if (g("conf") || inr >= 1.5) L.push(`<b>${g("conf") ? "Encephalopathy" : `INR ${inr}`}</b> — possible acute liver failure: admit, glucose, specialist (Merck red flag; see acute-liver-failure-adult).`);
        if (g("bleed") || g("pain")) L.push("Red flag (Merck) — urgent assessment (bleeding, peritonitis, pancreatitis).");
        if (!isNaN(alt) && !isNaN(alp)) {
          const R = (alt / 40) / (alp / 120);
          L.push(`R ratio ≈ ${Math.round(R * 10) / 10} → ${R >= 5 ? "<b>hepatocellular</b> (hepatitis: viral A/E/B, drug, alcohol, ischaemic)" : R <= 2 ? "<b>cholestatic</b> — ultrasound for duct dilatation (stones, tumour)" : "mixed"} (ULN 40/120 assumed — expert; see abnormal-lfts).`);
        } else if (!isNaN(bil) && isNaN(alt)) L.push("Check ALT, ALP, fractionated bilirubin: unconjugated alone suggests haemolysis or Gilbert (Merck).");
        L.push("<b>Ultrasound first</b> — detects extrahepatic obstruction; then MRCP/EUS/ERCP if ducts dilated (Merck).");
        if (g("itch")) L.push("Itch, pale stools, weight loss, gradual onset → cholestasis; think pancreatic/biliary cancer in older adults (Merck; see pancreatic-cancer).");
        if (g("alc")) L.push("Alcohol-related hepatitis — one of the commonest causes (Merck); see alcohol and cirrhosis pages.");
        if (g("drug")) L.push("Drug-induced liver injury — stop suspect drugs (see dili-adult); TB drugs commonest in Bhutan (local).");
        if (g("preg")) L.push("Pregnancy: hepatitis E (severe), HELLP, acute fatty liver, cholestasis of pregnancy (expert; see aki-pregnancy, cholestasis-pregnancy).");
        if (g("recur") && !g("itch")) L.push("Recurrent mild unconjugated jaundice with normal liver tests: <b>Gilbert syndrome</b> — reassure (Merck).");
        L.push("Hepatitis A/E serology, HBsAg, anti-HCV for hepatocellular pattern (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    eyepainwork(el, U) {
      el.innerHTML = `<h4>Eye pain: dangerous or not?</h4>
<div class="row">${sel("type", "Type of pain", [["surf", "Gritty / foreign-body / scratchy"], ["deep", "Deep aching / throbbing"], ["move", "Pain on eye movement"], ["around", "Around the eye, eye looks normal"]])}</div>
<div class="checks">${chk("red", "Red eye")}${chk("vis", "Reduced vision")}${chk("halo", "Halos, vomiting, hazy cornea, fixed mid-dilated pupil")}${chk("prop", "Proptosis / eye movement limited / lid swelling")}${chk("fever", "Fever, chills")}${chk("trauma", "Injury / chemical / welding")}${chk("photo", "Pain in this eye when light shines in the OTHER eye")}${chk("lens", "Contact lens wearer")}${chk("rash", "Forehead rash (shingles)")}${chk("ana", "Pain relieved by anaesthetic drops")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("type");
        if (g("halo")) L.push("<b>Acute angle-closure glaucoma</b> — emergency: acetazolamide 500 mg IV/oral, timolol and pilocarpine drops, analgesia, antiemetic, urgent ophthalmology (Merck red flag; drugs expert; see glaucoma).");
        if (g("prop") || (g("fever") && t !== "surf")) L.push("<b>Orbital cellulitis</b> — IV antibiotics, CT orbit/sinuses, urgent ENT/eye (Merck; see orbital-cellulitis).");
        if (g("trauma")) L.push("Injury/chemical: chemical → irrigate immediately for 30 min; penetrating injury → shield, no pressure (see eye-injury) (expert).");
        if (g("rash")) L.push("Herpes zoster ophthalmicus — oral aciclovir within 72 h, eye examination (expert).");
        if (t === "surf" || g("ana")) L.push("Pain relieved by anaesthetic / gritty → <b>corneal</b> cause: fluorescein for abrasion, ulcer, foreign body; evert lids (Merck)." + (g("lens") ? " <b>Contact lens wearer: treat as corneal ulcer (Pseudomonas) — same-day ophthalmology</b> (expert)." : ""));
        if (g("photo") || (t === "deep" && g("red"))) L.push("Consensual photophobia / deep pain with ciliary flush → <b>uveitis</b> or keratitis; deep boring pain → scleritis (Merck; see uveitis, scleritis).");
        if (t === "move") L.push("Pain on eye movement + reduced vision → <b>optic neuritis</b> (expert; see optic-neuritis).");
        if (t === "around" && !g("red")) L.push("Normal-looking eye → referred pain: sinusitis, migraine/cluster headache, trigeminal neuralgia, GCA in older adults (Merck; GCA expert).");
        if (g("vis")) L.push("<b>Reduced vision is a red flag</b> — same-day ophthalmology (Merck).");
        if (!L.length) L.push("No red flags ticked: check acuity, fluorescein, pupils, pressure if possible (Merck).");
        L.push("Never prescribe topical anaesthetic drops to take home (corneal damage) or steroid drops without slit-lamp exam (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    anisowork(el, U) {
      el.innerHTML = `<h4>Unequal pupils (anisocoria)</h4>
<div class="row">${sel("big", "Which is abnormal?", [["unk", "Not sure"], ["large", "The larger pupil reacts poorly to light"], ["small", "The smaller pupil dilates poorly in dim light"]])}${num("mm", "Difference (mm)", "e.g. 1")}</div>
<div class="checks">${chk("ptosis", "Ptosis")}${chk("move", "Eye 'down and out' / double vision")}${chk("head", "Headache, neck pain or trauma")}${chk("gcs", "Drowsy / head injury")}${chk("drops", "Eye drops, inhalers (ipratropium), plants, patches (scopolamine)")}${chk("sweat", "Reduced sweating on that side of face")}${chk("smoke", "Smoker / shoulder-arm pain / cough (apex lung)")}${chk("old", "Longstanding (old photos)")}${chk("slow", "Large pupil, slow to react, better to near")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], big = v("big"), mm = parseFloat(v("mm"));
        if (!isNaN(mm) && !(mm >= 0 && mm <= 8)) { out.innerHTML = ul(["Check difference (0–8 mm)."]); return; }
        if (g("gcs")) L.push("<b>Dilated pupil + reduced consciousness = transtentorial herniation until proven otherwise</b> — CT head, neurosurgery (Merck).");
        if (big === "large" && (g("ptosis") || g("move"))) L.push("<b>Third nerve palsy with pupil involvement</b> — compressive (posterior communicating artery aneurysm) until excluded: urgent CTA/MRA (Merck).");
        if (big === "large" && g("drops")) L.push("Pharmacological dilation (drops, ipratropium, scopolamine patch, datura) — no constriction with pilocarpine confirms (Merck).");
        if (big === "large" && g("slow") && !g("move")) L.push("Tonic (Adie) pupil — benign, permanent (Merck).");
        if (big === "small" || (g("ptosis") && !g("move"))) {
          L.push("<b>Horner syndrome</b> (ptosis, miosis ± anhidrosis) — confirm with apraclonidine/cocaine drops (Merck).");
          if (g("head")) L.push("<b>Painful Horner = carotid dissection</b> until proven otherwise — urgent CTA/MRA (Merck causes; urgency expert; see cervical-artery-dissection).");
          if (g("smoke")) L.push("Pancoast tumour — chest imaging (Merck; see lung-cancer-adult).");
        }
        if (mm <= 1 && !g("ptosis") && !g("move") && !g("gcs") && big !== "large") L.push("≤ 1–2 mm, reacts normally, no symptoms: <b>physiological anisocoria</b> (Merck).");
        if (g("old")) L.push("Old photographs showing the same difference are reassuring (expert).");
        if (!L.length) L.push("Compare pupils in bright and dim light: if the difference is bigger in bright light, the large pupil is abnormal; if bigger in dim light, the small pupil is abnormal (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hiatusplan(el, U) {
      el.innerHTML = `<h4>Hiatus hernia: what to do</h4>
<div class="row">${sel("t", "Type (barium/endoscopy/CT)", [["slid", "Sliding"], ["para", "Paraoesophageal / mixed"], ["unk", "Not known"]])}</div>
<div class="checks">${chk("gerd", "Heartburn / regurgitation")}${chk("ppi", "Still symptomatic on PPI")}${chk("acute", "Sudden severe chest/epigastric pain, retching without vomiting")}${chk("bleed", "Anaemia / GI bleeding")}${chk("dys", "Dysphagia / weight loss")}${chk("asym", "Found incidentally, no symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("t");
        if (g("acute")) L.push("<b>Possible gastric volvulus / strangulation</b> (paraoesophageal hernias can incarcerate) — urgent surgical review, NG decompression if possible, CT (Merck; management expert).");
        if (g("dys") || g("bleed")) L.push("Alarm features — endoscopy (exclude cancer, Cameron ulcers); iron for anaemia (Merck: occult/massive bleeding; expert).");
        if (g("asym") && !g("gerd")) L.push(t === "para" ? "Asymptomatic paraoesophageal hernia: evidence for surgery is lacking — discuss with surgeon; teach warning symptoms (Merck)." : "Asymptomatic sliding hernia: <b>no treatment needed</b> (Merck).");
        if (g("gerd")) L.push("Reflux: lifestyle (weight loss, raise bed head, avoid late meals) + PPI (omeprazole 20 mg daily) (Merck: PPI; lifestyle expert; see gerd-adult).");
        if (g("ppi") || (t === "para" && !g("asym"))) L.push(t === "para" ? "<b>Symptomatic paraoesophageal hernia → surgical repair</b> (Merck)." : "Sliding hernia with GERD not controlled — consider surgical repair with fundoplication (Merck).");
        out.innerHTML = ul(L.length ? L : ["Tick symptoms to get advice."]);
      };
      wire(el, go);
    }
  });
})();
