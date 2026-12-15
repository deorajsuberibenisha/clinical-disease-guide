/* Calculators for batch N-115 (14–15 Dec 2026): pcbleed, haemospm, postgastr, nasalblock, smellloss.
   Sources as named on each page: NHS GGC postcoital bleeding guideline (causes; speculum — ~80% of cervical cancers visible; urgent colposcopy if
   suspicious; screening if overdue; < 40 with normal screen and exam → chlamydia/gonorrhoea NAAT, treat; > 40 urgent within 14 days; treat
   infection, remove polyps, change contraception; routine referral if persistent) + RANZCOG/Cancer Council summary (single episode with normal
   co-test and cervix does not need colposcopy; persistent → gynaecology). Merck Hematospermia (mostly idiopathic, resolves days–months; red flags
   > 1 month without biopsy, palpable lesion, schistosomiasis travel, systemic symptoms, especially men > 40; urinalysis, culture, STI tests;
   PSA, TRUS; prostatitis 4–6 weeks antibiotic). Merck Peptic ulcer disease (post-resection symptoms up to 30%: weight loss, maldigestion,
   anaemia — iron, B12; IM B12 for all total gastrectomy; early dumping soon after eating; late dumping reactive hypoglycaemia; small frequent
   meals, low carbohydrate, high protein; bezoar, diarrhoea after vagotomy; ulcer recurrence PPI) and Postgastrectomy gastritis (iron, B12,
   cancer risk after 15–20 years). Merck Nasal congestion and rhinorrhea (URI, allergy commonest; decongestant > 3–5 days rebound; red flags
   unilateral purulent/bloody discharge, facial pain; child unilateral foul discharge foreign body; unilateral clear after head trauma CSF;
   saline, cetirizine, fluticasone). Merck Anosmia (causes — URI 14–26%, head trauma, sinus disease/polyps, ageing, Alzheimer, drugs, toxins,
   COVID-19, tumours rare; red flags — head injury, neurological signs, sudden onset; CT/MRI if no cause; safety — smoke alarms, spoiled food,
   gas leaks). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pcbleed(el, U) {
      el.innerHTML = `<h4>Bleeding after sex: who needs colposcopy? (NHS GGC; RANZCOG)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 34")}${sel("cx", "Cervix on speculum", [["norm", "Normal"], ["ect", "Red ring around os (ectropion)"], ["polyp", "Polyp"], ["susp", "Suspicious: ulcer, mass, friable, contact bleeding"], ["nd", "Not examined yet"]])}${sel("scr", "Cervical screening (HPV/VIA/smear)", [["norm", "Normal and up to date"], ["over", "Never / overdue"], ["abn", "Abnormal result"]])}</div>
<div class="checks">${chk("pers", "Recurrent or persistent (not a single episode)")}${chk("sti", "Discharge, new partner, pelvic pain (STI risk)")}${chk("hc", "On pill/injection/implant or has IUCD")}${chk("pm", "Postmenopausal")}${chk("preg", "Could be pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], cx = v("cx"), scr = v("scr");
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 12 && age <= 100)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("preg")) L.push("Pregnancy test first — bleeding in pregnancy follows the antepartum/early-pregnancy pathway (expert).");
        if (cx === "nd") L.push("<b>Do a speculum examination</b> — about 80% of cervical cancers are visible to the naked eye (NHS GGC).");
        if (cx === "susp") L.push("<b>Suspicious cervix → urgent colposcopy/gynaecology referral</b> regardless of screening result (NHS GGC).");
        if (scr === "abn") L.push("Abnormal screening → colposcopy per protocol (NHS GGC).");
        if (scr === "over") L.push("Screening overdue → do HPV test/screening now and refer on result and findings (NHS GGC; Bhutan HPV programme).");
        if (g("sti") || age < 40) L.push("Test for chlamydia/gonorrhoea (vaginal/cervical swab) and treat if positive; treat partner (NHS GGC; see sti-adult).");
        if (cx === "polyp") L.push("Cervical polyp — remove (avulsion) and send for histology (NHS GGC).");
        if (cx === "ect") L.push("Ectropion is the commonest cause (~34%) — treat infection first; cautery/cryotherapy only after cancer is excluded if bleeding persists (Cwm Taf; Owens 2022 via summary).");
        if (g("hc")) L.push("Consider change of contraceptive method/formulation (NHS GGC; see contraception-adult).");
        if (g("pm")) L.push("Postmenopausal: refer for endometrial assessment (ultrasound/biopsy) and treat atrophy (vaginal oestrogen) (NHS GGC; see endometrial-cancer).");
        if (cx !== "susp" && scr !== "abn") {
          if (age >= 40 && g("pers")) L.push("<b>Age ≥ 40 with persistent bleeding → urgent gynaecology/colposcopy within 2 weeks</b> (NHS GGC).");
          else if (g("pers")) L.push("Persistent despite treatment → routine gynaecology/colposcopy referral (NHS GGC; RANZCOG).");
          else if (cx === "norm" && scr === "norm") L.push("Single episode, normal cervix and normal screening → no immediate colposcopy; review if it recurs (RANZCOG via Cancer Council).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    haemospm(el, U) {
      el.innerHTML = `<h4>Blood in semen: reassure or investigate? (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 35")}${num("wk", "Duration (weeks)", "e.g. 2")}</div>
<div class="checks">${chk("bx", "Prostate biopsy or urological procedure in last 6 weeks")}${chk("haem", "Blood in urine too")}${chk("luts", "Poor stream, frequency, retention")}${chk("lump", "Lump in prostate or epididymis on exam")}${chk("sys", "Fever, weight loss, night sweats")}${chk("tb", "TB history/contact, HIV")}${chk("sti", "New partner, discharge, dysuria")}${chk("bp", "Severe hypertension, anticoagulant, easy bruising")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), wk = parseFloat(v("wk"));
        if ((v("age") !== "" && !(age >= 12 && age <= 100)) || (v("wk") !== "" && !(wk >= 0 && wk <= 520))) { out.innerHTML = ul(["Check age and duration."]); return; }
        const red = [];
        if (wk > 4 && !g("bx")) red.push("lasting > 1 month without recent biopsy");
        if (g("lump")) red.push("palpable lesion");
        if (g("sys")) red.push("systemic symptoms");
        if (g("haem")) red.push("haematuria");
        if (g("luts")) red.push("obstructive urinary symptoms");
        if (g("bx")) L.push("After prostate biopsy, haematospermia is expected and may last several weeks (Merck).");
        L.push("All: examine genitals and prostate (DRE), urinalysis, urine culture, STI tests (Merck).");
        if (red.length) L.push(`<b>Red flags</b> (${red.join(", ")})${age > 40 ? " in a man > 40" : ""} — PSA, transrectal ultrasound; sometimes MRI/cystoscopy; urology referral (Merck).`);
        else if (age > 40 && !g("bx")) L.push("Man > 40: lower threshold — PSA and DRE (Merck: concerns greater > 40).");
        if (g("sti")) L.push("STI/prostatitis likely — treat; prostatitis needs 4–6 weeks of antibiotic (Merck; see sti-adult).");
        if (g("tb")) L.push("Genitourinary TB — early-morning urine for AFB/GeneXpert, epididymal thickening (Merck; see tb-adult).");
        if (g("bp")) L.push("Check BP, clotting, anticoagulant control (Merck).");
        if (!red.length && !g("sti") && !g("tb")) L.push("<b>No red flags — reassure</b>: usually idiopathic and benign, settles over days to months; not a sign of cancer, does not affect sexual function (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    postgastr(el, U) {
      el.innerHTML = `<h4>After gastrectomy: symptom check and follow-up plan (Merck)</h4>
<div class="row">${sel("op", "Operation", [["sub", "Partial/subtotal gastrectomy"], ["tot", "Total gastrectomy"], ["vag", "Vagotomy + drainage (pyloroplasty)"], ["bar", "Bariatric (sleeve/bypass)"]])}${num("yrs", "Years since surgery", "e.g. 3")}</div>
<div class="checks">${chk("early", "Sweating, palpitations, dizziness, cramps within 30 min of eating")}${chk("late", "Shaky, sweaty, confused 1–3 h after a sweet/starchy meal")}${chk("bile", "Vomiting bile, burning epigastric pain")}${chk("full", "Fullness/vomiting food, can only eat small amounts")}${chk("diarr", "Diarrhoea, fatty stools")}${chk("wl", "Weight loss")}${chk("anaem", "Tired, pale, numb feet")}${chk("dysp", "New dysphagia, melaena, early satiety after years well")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], op = v("op");
        const yrs = parseFloat(v("yrs"));
        if (v("yrs") !== "" && !(yrs >= 0 && yrs <= 80)) { out.innerHTML = ul(["Check years since surgery."]); return; }
        if (g("early")) L.push("<b>Early dumping</b> — small, frequent meals; less sugar/refined carbohydrate; drink fluids 30 min after rather than with meals; lie down after eating (Merck; fluid timing expert).");
        if (g("late")) L.push("<b>Late dumping (reactive hypoglycaemia)</b> — high-protein, low-carbohydrate frequent small meals; check glucose during symptoms; carry sugar for hypos (Merck; glucose check expert).");
        if (g("bile")) L.push("Bile reflux gastritis/ulcer recurrence — endoscopy; PPI for recurrent ulcer (Merck).");
        if (g("full")) L.push("Small-pouch fullness, gastroparesis or bezoar — small meals; endoscopy if vomiting persists (Merck; see bezoar).");
        if (g("diarr")) L.push("Diarrhoea after vagotomy is common; fatty stools → maldigestion/bacterial overgrowth (Merck).");
        if (g("wl")) L.push("Weight loss is common — dietitian, energy-dense small meals (Merck).");
        if (g("dysp") || yrs >= 15) L.push((g("dysp") ? "<b>Alarm symptoms</b> — urgent endoscopy. " : "") + "Gastric cancer risk in the remnant rises 15–20 years after partial gastrectomy; investigate symptoms promptly (Merck; see gastric-cancer-adult).");
        const lab = "Yearly FBC, ferritin, B12, folate, calcium, vitamin D (expert)";
        if (op === "tot") L.push(`<b>Total gastrectomy: lifelong IM vitamin B12</b> (Merck). ${lab}; iron and calcium/vitamin D supplements (Merck: iron deficiency, osteomalacia).`);
        else L.push(`${lab}. B12 IM if deficient (Merck); iron deficiency common (Merck)${g("anaem") ? " — check now" : ""}.`);
        if (op === "bar") L.push("Bariatric: lifelong multivitamin, B12, iron, calcium/vitamin D per surgical team (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nasalblock(el, U) {
      el.innerHTML = `<h4>Blocked nose: cause and plan (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 30")}${sel("side", "Side", [["both", "Both sides"], ["one", "One side only"], ["alt", "Alternates side to side"]])}${sel("dur", "Duration", [["acute", "< 4 weeks"], ["chr", "≥ 12 weeks or recurrent"]])}</div>
<div class="checks">${chk("sneeze", "Sneezing, itchy watery eyes, clear discharge, seasonal/dust")}${chk("pus", "Thick coloured discharge, facial pain/pressure")}${chk("spray", "Using oxymetazoline/xylometazoline > 5 days")}${chk("blood", "Blood-stained discharge or nosebleeds on one side")}${chk("foul", "Child with foul one-sided discharge")}${chk("csf", "Clear watery one-sided drip after head injury or on bending")}${chk("smell", "Loss of smell")}${chk("neck", "Neck lump, ear blockage, double vision")}${chk("trauma", "Old nasal injury, crooked nose")}${chk("snore", "Child mouth-breathing, snoring")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), one = v("side") === "one";
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("csf")) L.push("<b>Possible CSF leak</b> — do not pack; test fluid (glucose/β2-transferrin where available); urgent ENT/neurosurgery (Merck).");
        if (g("foul") || (one && age < 10)) L.push("Child with one-sided foul discharge → <b>nasal foreign body</b> (see ent-foreignbody) (Merck).");
        if ((one && (g("blood") || g("neck"))) || (g("neck") && age >= 30)) L.push("<b>One-sided obstruction with bleeding, neck lump, ear blockage or cranial nerve signs — nasopharyngeal/sinonasal tumour</b>: urgent ENT endoscopy (see nasopharyngeal-cancer) (Merck red flags; expert).");
        else if (one && v("dur") === "chr") L.push("Persistent one-sided block: septal deviation, polyp, tumour — ENT examination/endoscopy (Merck; see nasal-septum-disorders).");
        if (g("spray")) L.push("<b>Rhinitis medicamentosa</b> — decongestant > 3–5 days causes rebound; stop it (one side at a time), start nasal steroid (Merck).");
        if (g("sneeze")) L.push("Allergic rhinitis — avoid triggers, cetirizine 10 mg daily, fluticasone nasal spray 2 puffs each side daily (Merck; see allergic-rhinitis).");
        if (g("pus")) L.push(v("dur") === "acute" ? "Acute rhinosinusitis — mostly viral: saline, analgesia, nasal steroid; antibiotics if > 10 days, severe or 'double worsening' (see rhinosinusitis-adult)." : "Chronic rhinosinusitis ± polyps — nasal steroid, saline irrigation, ENT if failing (see rhinosinusitis-adult).");
        if (g("smell") && v("dur") === "chr") L.push("Smell loss with chronic block → nasal polyps likely — look with a speculum (Merck).");
        if (g("trauma")) L.push("Deviated septum — septoplasty if symptomatic despite steroid (see nasal-septum-disorders).");
        if (g("snore") && age < 15) L.push("Adenoid hypertrophy — see adenoid-snoring-child.");
        if (v("dur") === "acute" && !g("pus") && !g("sneeze") && !g("spray") && !one) L.push("Viral cold — saline drops/steam, short decongestant ≤ 3 days only (Merck).");
        if (!L.length) L.push("Tick the features.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    smellloss(el, U) {
      el.innerHTML = `<h4>Loss of smell: cause and safety (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 55")}${sel("on", "Onset", [["sud", "Sudden"], ["grad", "Gradual"]])}</div>
<div class="checks">${chk("uri", "Started with a cold/flu/COVID-19")}${chk("block", "Blocked nose, discharge, polyps")}${chk("head", "Head injury")}${chk("neuro", "Memory loss, tremor, other neurological signs")}${chk("drug", "Long-term decongestant use, toxin/fume exposure")}${chk("one", "One side only, or with nosebleeds")}${chk("gas", "Cooks with LPG gas / lives alone")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("head")) L.push("<b>After head injury</b> — olfactory nerve shearing or anterior fossa fracture; CT if not done; check for CSF rhinorrhoea (Merck).");
        if (g("neuro")) L.push("Neurological signs — MRI brain; smell loss can be early in Parkinson's and Alzheimer's (Merck; Parkinson's expert).");
        if (g("one")) L.push("One-sided or with bleeding — ENT endoscopy and imaging to exclude tumour (Merck: tumours rare).");
        if (g("uri")) L.push("Post-viral loss (14–26% of cases; also COVID-19) — often improves over months; <b>smell training</b> (sniff 4 strong odours twice daily for 3+ months) may help (Merck; training expert).");
        if (g("block")) L.push("Sinonasal disease/polyps — nasal steroid; short oral steroid trial by ENT if polyps (Merck; steroid trial expert).");
        if (g("drug")) L.push("Drug/toxin-related — stop decongestant, avoid exposure (Merck).");
        if (!g("head") && !g("neuro") && !g("uri") && !g("block") && !g("drug")) L.push(v("on") === "grad" && age >= 60 ? "Gradual loss in an older person without other findings — normal ageing likely (Merck)." : "No cause found — CT head/sinuses, then MRI if CT normal (Merck).");
        L.push("<b>Safety</b>: smoke alarm, check LPG gas connections and use a gas-leak alarm if possible, date-label stored food (Merck; local adaptation)" + (g("gas") ? " — especially important for this patient." : "."));
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
