/* New-disease batch N-46 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n46.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  amytype(el, U) {
    const F = [["mono", "Monoclonal protein: abnormal free light chains or positive immunofixation"], ["infl", "Chronic infection/inflammation (TB, bronchiectasis, osteomyelitis, leprosy, RA, JIA, Crohn, FMF)"], ["fam", "Family history of amyloid neuropathy/cardiomyopathy or known TTR variant"], ["heart", "Heart involvement (thick walls, low-voltage ECG, raised NT-proBNP/troponin)"], ["neur", "Peripheral/autonomic neuropathy"], ["ctsd", "Carpal tunnel, biceps rupture or spinal stenosis"], ["kid", "Proteinuria / nephrotic syndrome"], ["tong", "Macroglossia or periorbital bruising"], ["dial", "Long-term haemodialysis"], ["bx", "Amyloid already proven on biopsy (Congo red)"], ["scan", "Positive bone-tracer (pyrophosphate) heart scan"]];
    el.innerHTML = `<h4>Amyloid type and work-up helper (Merck 2025–26)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="1" max="110" step="1"></label><label>NYHA class${"<select data-k=\"nyha\"><option value=\"0\">Not known</option><option value=\"1\">I</option><option value=\"2\">II</option><option value=\"3\">III</option><option value=\"4\">IV</option></select>"}</label><label>NT-proBNP (pg/mL)<input type="number" data-k="bnp" min="0" max="100000" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), bnp = n("bnp"), ny = +g("nyha").value;
      const organs = ["heart", "neur", "kid", "tong"].filter(c).length + (c("ctsd") ? 1 : 0);
      if (!c("bx") && !c("scan")) {
        L.push(organs >= 2 ? "<b>Several organs involved — suspect amyloidosis.</b> Fat pad aspirate with Congo red (~80% positive in AL, &lt; 25% in ATTRwt); if negative, biopsy the involved organ (kidney/heart ~100%)." : "Few features so far. Amyloid is suspected in progressive multisystem disease; biopsy if suspicion grows.");
      } else L.push("Amyloid " + (c("bx") ? "proven on biopsy" : "suggested by bone-tracer scan") + " — now type it.");
      if (c("mono") || c("tong")) L.push("<b>AL likely</b>" + (c("tong") ? " (macroglossia/periorbital purpura)" : "") + ": urgent haematology; bone marrow biopsy; if clonal plasma cells &gt; 10% screen for myeloma. Prompt anti-plasma-cell therapy (Dara-CyBorD usual first line).");
      else L.push("Exclude AL first: serum free light chains + serum and urine immunofixation (SPEP/UPEP alone are insensitive).");
      if (c("scan") && c("mono")) L.push("Bone-tracer scan is only diagnostic of ATTR once AL is excluded — a monoclonal protein is present, so <b>type the tissue</b> (mass spectrometry) before treating.");
      else if (c("scan") && !c("mono")) L.push("<b>ATTR cardiomyopathy</b> without biopsy is acceptable (AL excluded). Send <i>TTR</i> gene test to separate ATTRv from ATTRwt.");
      if ((c("heart") || c("ctsd")) && !c("mono") && !c("fam") && (isNaN(age) || age >= 60)) L.push("Pattern fits <b>ATTRwt</b> (older patient, heart ± carpal tunnel/tendon rupture): bone-tracer scan; tafamidis or acoramidis if confirmed.");
      if (c("fam") || (c("neur") && !c("mono"))) L.push("Consider <b>ATTRv</b>: <i>TTR</i> sequencing; stabiliser (diflunisal, tafamidis, acoramidis) or gene silencer (patisiran, vutrisiran, eplontersen); early liver transplant in selected; counsel family.");
      if (c("infl")) L.push("<b>AA likely</b> with chronic inflammation/infection: treat the cause; colchicine for FMF; anti-IL-1/IL-6/TNF where relevant. Kidney is the main target.");
      if (c("dial")) L.push("Long-term dialysis: β2-microglobulin amyloid possible.");
      if (c("heart")) L.push("Heart: salt/fluid restriction + loop diuretic. <b>Avoid</b> digoxin, ACE inhibitors/ARBs, calcium-channel blockers, beta-blockers.");
      if (c("kid")) L.push("Nephrotic: salt/fluid restriction + loop diuretic; do not restrict protein.");
      if (c("mono") || c("tong")) {
        const ex = [];
        if (ny >= 3) ex.push("NYHA " + (ny === 3 ? "III" : "IV"));
        if (!isNaN(bnp) && bnp > 8500) ex.push("NT-proBNP " + bnp + " &gt; 8500");
        if (ex.length) L.push("Note: " + ex.join(", ") + " — such patients were excluded from the ANDROMEDA trial; severe cardiac AL has the worst prognosis. Specialist tailoring needed.");
      }
      L.push("Organ staging: urinalysis, creatinine, albumin, eGFR, 24-h urine protein; LFT; ECG, NT-proBNP, troponin, echo; CXR.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  fmr1rep(el, U) {
    el.innerHTML = `<h4>FMR1 CGG repeat interpreter (Merck 2025–26, MedlinePlus Genetics)</h4><div class="row"><label>CGG repeats (larger allele)<input type="number" data-k="cgg" min="1" max="3000" step="1"></label><label>Sex${"<select data-k=\"sex\"><option value=\"m\">Male</option><option value=\"f\">Female</option></select>"}</label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${chk("meth", "Lab reports the allele as methylated")}${chk("trem", "Tremor / ataxia / parkinsonism")}${chk("men", "Menopause or amenorrhoea before 40 / infertility")}${chk("dev", "Developmental delay, intellectual disability or autism")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const r = n("cgg"), f = g("sex").value === "f", age = n("age");
      if (isNaN(r)) { L.push("Enter the repeat number from the FMR1 report. Test: PCR + Southern blot (size + methylation)."); }
      else if (r > 200) {
        L.push("<b>Full mutation (&gt; 200)</b>" + (c("meth") ? ", methylated — FMR1 silenced" : "") + " → fragile X syndrome" + (f ? " (females usually milder; about one-third have intellectual disability)." : "."));
        L.push("Early speech/language and occupational therapy; school support; treat attention, anxiety, seizures; check heart for mitral valve prolapse.");
        L.push("Mother is the likely carrier — counsel and offer testing to maternal relatives; ask about grandparents with tremor/ataxia (FXTAS).");
      } else if (r >= 55) {
        L.push("<b>Premutation (55–200)</b> — usually normal intellect.");
        L.push(f ? "Woman: risk of premature ovarian insufficiency/early menopause; the repeat can <b>expand to a full mutation in her children</b> (each child 50% chance to inherit the allele)." : "Man: risk of FXTAS (rises with age and repeat size); passes the premutation to <b>all daughters, no sons</b>; it does not expand to a full mutation through him.");
        if (c("trem") || (!f && !isNaN(age) && age >= 50)) L.push("FXTAS check: intention tremor → ataxia → parkinsonism → dementia; MRI middle cerebellar peduncle signal. Tremor: primidone, propranolol, topiramate, gabapentin, pregabalin, benzodiazepines.");
      } else if (r >= 50) {
        L.push("<b>50–54 repeats:</b> premutation by the Merck FXTAS chapter (≥ 50) but below the 55 cut-off in Merck fragile X and MedlinePlus — sources differ; seek genetics advice.");
      } else if (r > 40) {
        L.push("<b>Above the usual normal (about 5–40) but below premutation</b> — grey zone not defined in the sources used; ask the laboratory/genetics service.");
      } else L.push("<b>Normal range (about 5–40 repeats)</b> — FMR1 expansion excluded as a cause.");
      if (c("men") && !f) L.push("Note: ovarian insufficiency applies to females — check the sex field.");
      if (c("men") && f && !isNaN(r) && r < 55) L.push("Early menopause with a non-premutation allele — look for other causes.");
      if (c("dev") && !isNaN(r) && r <= 200) L.push("Developmental problems with no full mutation — look for other causes (premutation itself can cause mild learning or anxiety problems).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  sexchrplan(el, U) {
    el.innerHTML = `<h4>Turner / Klinefelter care planner (Merck 2025)</h4><div class="row"><label>Condition${"<select data-k=\"cx\"><option value=\"t\">Turner syndrome</option><option value=\"k\">Klinefelter syndrome</option></select>"}</label><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="0.5"></label></div><div class="checks">${chk("new", "Newly diagnosed")}${chk("y", "Turner: Y material found (e.g. 45,X/46,XY)")}${chk("ren", "Turner: renal anomaly known")}${chk("pub", "Puberty has started")}${chk("tes", "Klinefelter: testosterone already started")}${chk("fus", "Epiphyses fused")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), t = g("cx").value === "t";
      if (isNaN(age)) { L.push("Enter age to see the age-specific plan."); }
      if (t) {
        if (c("new")) L.push("<b>At diagnosis:</b> cardiology with echo (or MRI) + ECG; renal ultrasound; TFT; coeliac antibodies; hearing test; ophthalmology; growth and puberty assessment.");
        L.push("Ongoing: BP and lipids; echo surveillance for aortic dilatation and conduction problems; TFT yearly; audiogram every 3–5 years.");
        if (!isNaN(age)) {
          if (age < 1.5) L.push("Under 18 months: eye review at 12–18 months; check hips (DDH risk); lymphoedema care (hosiery, massage).");
          else L.push("Eyes: yearly ophthalmology (strabismus, hyperopia, amblyopia).");
          if (age < 19) L.push("Scoliosis/kyphosis check yearly through childhood and adolescence.");
          if (age >= 10) L.push("Yearly glucose screening (from age 10).");
          if (!c("fus")) L.push("Growth hormone to increase height (can continue with oestrogen until epiphyses fuse).");
          if (age >= 12 && !c("pub")) L.push("<b>Puberty induction with oestrogen</b> — usually begun at 12–13 years; then oestrogen/progestin to maintain.");
          else if (age < 12 && !c("pub")) L.push("Oestrogen to induce puberty is typically started at 12–13 years.");
          if (c("pub") && age >= 12) L.push("Spontaneous puberty occurs in 15–40%, menarche in only 2–10% — expect ovarian failure; monitor and continue/start hormone replacement for bone health.");
        }
        if (c("ren")) L.push("Renal anomaly: yearly urinalysis, urea and creatinine.");
        if (c("y")) L.push("<b>Y material:</b> gonadoblastoma risk — discuss prophylactic gonadectomy (often recommended, controversial).");
        L.push("Educational support for nonverbal learning/maths, ADHD screen; genetic counselling.");
      } else {
        L.push("Endocrinology review for testosterone (start at puberty or when hypogonadism evident).");
        if (!isNaN(age) && age < 10) L.push("Childhood: speech and language therapy, neuropsychological testing for language/reading; watch for hypotonia, motor delay, undescended testes.");
        if (c("pub") && !c("tes")) L.push("<b>Fertility preservation counselling now</b> — before testosterone; sperm retrieval success falls with age and after hormone initiation.");
        if (c("tes")) L.push("Already on testosterone — sperm retrieval less likely; still refer if fertility is wanted (up to half may father children with assisted reproduction).");
        if (!isNaN(age) && age >= 18) L.push("Adult: screen glucose, thyroid, bone health; examine breasts (higher breast cancer risk); varicose veins.");
        L.push("Gynaecomastia in ~30%; support for anxiety, attention, language; genetic counselling.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  icplan(el, U) {
    const X = [["cult", "Urine culture negative"], ["pid", "PID excluded (women)"], ["pros", "Chronic prostatitis excluded (men)"], ["div", "Diverticulitis excluded"]];
    const R = [["hae", "Haematuria"], ["ulc", "Ulcer/lesion seen at cystoscopy"], ["obs", "Weak stream / suspected outlet obstruction"]];
    el.innerHTML = `<h4>Bladder pain syndrome step planner (Merck 2026)</h4><div class="row"><label>Pain VAS at baseline (0–10)<input type="number" data-k="v0" min="0" max="10" step="0.5"></label><label>Pain VAS now (0–10)<input type="number" data-k="v1" min="0" max="10" step="0.5"></label><label>Voids per day<input type="number" data-k="fr" min="0" max="80" step="1"></label><label>Step reached${"<select data-k=\"st\"><option value=\"1\">1 Education/diet/stress</option><option value=\"2\">2 Oral medicines</option><option value=\"3\">3 Instillations</option><option value=\"4\">4 Procedures</option></select>"}</label><label>Months on pentosan<input type="number" data-k="pm" min="0" max="240" step="1"></label></div><p><b>Exclusions done</b></p><div class="checks">${X.map(([k, t]) => chk(k, t)).join("")}</div><p><b>Red flags</b></p><div class="checks">${R.map(([k, t]) => chk(k, t)).join("")}${chk("tend", "Pelvic floor muscle tenderness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const v0 = n("v0"), v1 = n("v1"), fr = n("fr"), st = +g("st").value, pm = n("pm");
      if (!c("cult")) L.push("<b>First: urinalysis + urine culture</b> — IC/BPS is a diagnosis of exclusion.");
      if (!c("div") || !(c("pid") || c("pros"))) L.push("Also exclude PID (women), chronic prostatitis (men) and diverticulitis.");
      if (c("hae") || c("ulc")) L.push("<b>Cystoscopy with biopsy</b> — exclude bladder cancer; Hunner ulcer can be resected.");
      if (c("obs")) L.push("Urodynamic study (suspected outlet obstruction).");
      if (!isNaN(fr)) L.push("Frequency " + fr + "/day" + (fr > 60 ? " — above the range usually described (up to 60); re-check bladder diary and look for another cause." : "."));
      if (!isNaN(v0) && !isNaN(v1)) { const ch = v0 > 0 ? Math.round((v0 - v1) / v0 * 100) : 0; L.push("Pain VAS " + v0 + " → " + v1 + ": " + (ch > 0 ? ch + "% better" : ch < 0 ? Math.abs(ch) + "% worse" : "no change") + "."); }
      else L.push("Record a baseline score (VAS, GUPI or IC Symptom Index) to judge treatment.");
      const better = !isNaN(v0) && !isNaN(v1) && v1 < v0;
      if (st === 1) L.push(better ? "Improving on step 1 — continue education, trigger avoidance (tobacco, alcohol, citrus, chocolate, caffeine, tomatoes, spice) and stress management." : "Not enough relief: add <b>step 2</b> — amitriptyline (or pentosan, cimetidine, hydroxyzine); NSAID for pain.");
      if (st === 2) {
        if (!isNaN(pm) && pm > 0 && pm < 2) L.push("Pentosan takes 2–4 months — too early to judge.");
        else L.push(better ? "Responding — continue; review side effects (amitriptyline: sedation, nausea)." : "No response to oral drugs — <b>step 3</b>: intravesical pentosan + heparin + lidocaine (15 mL) or DMSO (retain 15 min).");
      }
      if (st === 3) L.push(better ? "Responding to instillations — continue." : "Refractory — <b>step 4</b>: cystoscopy + hydrodistention, Hunner ulcer resection, S3 sacral nerve stimulation; urodynamics.");
      if (st === 4) L.push(better ? "Responding — continue." : "Major surgery (partial cystectomy, augmentation, diversion) only for intolerable refractory pain; outcome unpredictable.");
      if (!isNaN(pm) && pm > 0) L.push("On pentosan: ask about vision; periodic retinal examination (macular damage).");
      if (c("tend")) L.push("Pelvic floor tenderness: manual physical therapy (massage, trigger-point release). <b>No Kegel strengthening.</b>");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  syrinxchk(el, U) {
    const S = [["pt", "Loss of pain/temperature in a cape (shoulders, arms, back)"], ["tp", "Light touch, vibration and position preserved"], ["burn", "Painless burns or cuts on hands"], ["wast", "Hand/arm weakness, wasting, fasciculation, low reflexes"], ["spas", "Spastic leg weakness"], ["bulb", "Vertigo, nystagmus, facial numbness, tongue wasting, dysphagia, hoarseness"], ["cough", "Headache worse with cough, sneeze or strain"], ["neck", "Neck pain, dizziness, imbalance, tinnitus"], ["scol", "Scoliosis"], ["mmc", "Myelomeningocele (born with)"], ["trau", "Previous spinal cord injury or spinal surgery"], ["tum", "Known spinal cord tumour"]];
    el.innerHTML = `<h4>Syrinx / Chiari pattern checker (Merck 2025, NINDS)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label><label>Tonsillar descent below foramen magnum on MRI (mm)<input type="number" data-k="mm" min="0" max="40" step="0.5"></label></div><div class="checks">${S.map(([k, t]) => chk(k, t)).join("")}${chk("syr", "MRI shows a syrinx")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), mm = n("mm");
      const cord = ["pt", "burn", "wast", "spas"].filter(c).length;
      if (c("pt") && c("tp")) L.push("<b>Dissociated sensory loss</b> (pain/temperature lost, touch/vibration kept) in a cape — classic central cord syndrome of syringomyelia.");
      else if (cord >= 2) L.push("Features suggest a central cord process (syrinx).");
      if (c("bulb")) L.push("Brain-stem signs → consider <b>syringobulbia</b> or Chiari compression.");
      if (c("cough")) L.push("Cough/strain headache → think <b>Chiari malformation</b>.");
      if (cord || c("bulb") || c("cough") || c("syr")) L.push("<b>MRI of the whole spinal cord and brain with gadolinium</b> (Chiari, hydrocephalus, tumour).");
      if (!isNaN(mm)) L.push(mm >= 5 ? "Tonsillar descent " + mm + " mm — meets Chiari I (≥ about 5 mm, one-fifth of an inch)." : "Descent " + mm + " mm — below the Chiari I threshold (about 5 mm).");
      if (c("mmc")) L.push("Myelomeningocele → <b>Chiari II</b>: watch breathing, gag, eye movements; hydrocephalus (shunt).");
      if (c("trau")) L.push("Previous cord injury/surgery → post-traumatic (scar) syrinx possible.");
      if (c("tum")) L.push("About a third of cord tumours develop a syrinx — gadolinium MRI; treat the tumour.");
      if (c("scol")) L.push("Scoliosis can accompany Chiari/syrinx.");
      if (!isNaN(age) && (cord || c("syr")) && (age < 12 || age > 45)) L.push("Age " + age + ": syrinx symptoms usually begin between adolescence and 45 — look hard for a secondary cause.");
      const sympt = cord || c("bulb") || c("cough") || c("neck");
      if (c("syr") || (!isNaN(mm) && mm >= 5)) L.push(sympt ? "<b>Symptomatic → neurosurgery</b>: foramen magnum/upper cervical decompression (± duraplasty); halts progression in most, rarely reverses severe deficits; may recur." : "Apparently symptomless → regular review and repeat imaging; surgery if symptoms appear or progress.");
      if (c("pt") || c("burn")) L.push("Teach skin protection: check hands daily, care with hot water, stoves and sharp tools.");
      if (!L.length) L.push("Tick the findings to see the pattern and next steps.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
