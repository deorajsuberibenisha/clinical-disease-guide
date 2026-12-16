/* Calculators for batch N-124 (16 Dec 2026): stillcheck, rfmcheck, tbpreg, malpreg, abdpreg.
   Sources as named on each page: Merck Stillbirth (Nov 2026 — ≥ 20 weeks US, > 28 weeks WHO; causes maternal/placental/fetal; retained fetus for
   weeks → DIC; tests: fetal and placental examination, autopsy/karyotype, CBC, fetomaternal haemorrhage test, antiphospholipid, TSH, HbA1c,
   TORCH, RPR, drug screen; evacuation with oxytocin/misoprostol or D&E; emotional support). Reduced fetal movement local NHS guidelines citing
   RCOG GTG 57 via search (immediate assessment; CTG and ultrasound after 28 weeks; recurrent RFM → consultant care; sleep cycles rarely > 90 min;
   no home Doppler). WHO/CDC malaria in pregnancy via search + Bhutan malaria guideline 2024 protocol D as in this guide's malaria-adult page
   (artemether–lumefantrine in all trimesters; severe — IV artesunate 2.4 mg/kg 0, 12, 24 h then daily; vivax — chloroquine then weekly
   chloroquine, no primaquine in pregnancy or breastfeeding < 6 months). WHO/CDC TB in pregnancy via search + this guide's tb-adult page
   (first-line drugs safe; pyridoxine 25 mg; vitamin K to newborn on rifampicin; TPT for PLHIV after excluding disease; breastfeeding allowed).
   Merck Disorders requiring surgery during pregnancy (do not assume symptoms are pregnancy-related; appendix rises, WBC normally raised,
   ultrasound; delay more dangerous than surgery; ovarian torsion; cholecystitis expectant; obstruction → laparotomy). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    stillcheck(el, U) {
      el.innerHTML = `<h4>Intrauterine fetal death: plan</h4>
<div class="row">${num("wk", "Weeks of gestation", "e.g. 34")}${num("dd", "Days since fetal death diagnosed", "e.g. 2")}${sel("rh", "Rh group", [["pos", "Rh positive / unknown"], ["neg", "Rh negative"]])}</div>
<div class="checks">${chk("bp", "BP ≥ 140/90 / proteinuria")}${chk("bleed", "Vaginal bleeding / tense tender uterus")}${chk("fever", "Fever / offensive liquor")}${chk("cs", "Previous caesarean")}${chk("dm", "Diabetes / thyroid disease")}${chk("coag", "Bleeding gums, oozing, low platelets")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = v("wk"), dd = v("dd");
        if (isNaN(wk)) { out.innerHTML = ul(["Enter weeks of gestation."]); return; }
        if (!(wk >= 12 && wk <= 44)) { out.innerHTML = ul(["Check weeks (12–44)."]); return; }
        if (wk < 20) { out.innerHTML = ul(["Before 20 weeks: manage as miscarriage (see miscarriage-preg)."]); return; }
        L.push(wk >= 28 ? "Stillbirth by WHO definition (> 28 weeks) (Merck)." : "Stillbirth by US definition (≥ 20 weeks); late miscarriage by WHO definition (Merck).");
        L.push("Confirm absent heartbeat by ultrasound (second operator if possible) (expert).");
        if (g("bleed")) L.push("<b>Abruption likely</b> — high DIC and haemorrhage risk: FBC, clotting, fibrinogen, cross-match; deliver promptly (Merck causes; management expert; see aph-preg).");
        if (g("fever")) L.push("<b>Infection</b> — blood cultures, IV broad-spectrum antibiotics, expedite delivery (expert).");
        if (g("bp")) L.push("Pre-eclampsia — control BP, check platelets/LFT, magnesium if severe (Merck cause; see preeclampsia-preg).");
        if (g("coag") || dd >= 28) L.push(`<b>Check clotting</b> — fetus retained${dd >= 28 ? ` ${dd} days` : ""} can cause consumptive coagulopathy/DIC (Merck); replace blood products aggressively (Merck).`);
        L.push(`Delivery: induction with misoprostol (± mifepristone pre-treatment where available)${g("cs") ? " — <b>previous caesarean: lower misoprostol doses, senior decision (rupture risk)</b>" : ""}; or D&E at earlier gestations (Merck; doses expert/FIGO).`);
        L.push("Investigations: examine baby and placenta (photos, weight), autopsy offer, CBC, Kleihauer, antiphospholipid, TSH, HbA1c, TORCH, RPR, drug screen (Merck).");
        if (U.$("[data-k=rh]", el).value === "neg") L.push("Rh negative: anti-D within 72 h (after Kleihauer to size dose) (expert).");
        if (g("dm")) L.push("Diabetes/thyroid: check control — known causes (Merck).");
        L.push("Lactation suppression (support, cabergoline if available), grief support, follow-up visit to discuss results and next pregnancy (Merck: emotional support; drugs expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rfmcheck(el, U) {
      el.innerHTML = `<h4>Reduced fetal movements: what to do</h4>
<div class="row">${num("wk", "Weeks of gestation", "e.g. 33")}${sel("fh", "Fetal heart on Doppler/Pinard", [["yes", "Heard, normal rate"], ["no", "Not heard"], ["abn", "Heard but abnormal rate"]])}</div>
<div class="checks">${chk("rec", "Second or more episode")}${chk("fgr", "Small for dates / FGR / fundal height lagging")}${chk("bp", "Hypertension / pre-eclampsia")}${chk("dm", "Diabetes")}${chk("bleed", "Bleeding or abdominal pain")}${chk("old", "Age ≥ 35, smoker, previous stillbirth")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wk = parseFloat(v("wk"));
        if (isNaN(wk)) { out.innerHTML = ul(["Enter weeks of gestation."]); return; }
        if (!(wk >= 16 && wk <= 44)) { out.innerHTML = ul(["Check weeks (16–44)."]); return; }
        if (v("fh") === "no") { out.innerHTML = ul(["<b>No fetal heart</b> — urgent ultrasound to confirm viability (see stillbirth) (expert)."]); return; }
        if (v("fh") === "abn" || g("bleed")) L.push("<b>Abnormal heart rate or bleeding/pain</b> — immediate CTG/obstetric review; consider abruption, delivery (expert).");
        if (wk < 24) L.push("Before 24 weeks: auscultate the heart; if heard and pregnancy normal, reassure; movements not yet established for all (local NHS guidance via summary).");
        else if (wk < 28) L.push("24–28 weeks: auscultate; obstetric review if concerns (local NHS guidance via summary).");
        else L.push("≥ 28 weeks: <b>assess the same day</b> — CTG; ultrasound for growth and liquor if risk factors, recurrent RFM, or CTG not normal (local NHS guidance via summary).");
        const risk = ["fgr", "bp", "dm", "old"].filter(g).length;
        if (risk) L.push(`${risk} risk factor(s) — ultrasound for growth, liquor and Doppler; consider delivery timing at term (expert).`);
        if (g("rec")) L.push("<b>Recurrent RFM</b> — consultant-led care, ultrasound, discuss delivery (local NHS guidance via summary).");
        L.push("Tell her to come <b>immediately</b> whenever movements reduce — do not wait until next day; sleep cycles rarely last > 90 min; do not rely on home Doppler (via summary).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tbpreg(el, U) {
      el.innerHTML = `<h4>TB in pregnancy and the newborn</h4>
<div class="row">${num("wt", "Mother's weight (kg)", "e.g. 50")}${sel("st", "Situation", [["dis", "Active TB in pregnancy"], ["tpt", "Preventive therapy question (HIV / contact)"], ["new", "Newborn of mother with TB"]])}</div>
<div class="checks">${chk("hiv", "HIV positive")}${chk("dr", "Drug-resistant TB (MDR/RR)")}${chk("smear", "Mother still infectious (< 2 months treatment / positive)")}${chk("liver", "Jaundice / raised ALT")}${chk("bf", "Breastfeeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = v("st"), wt = parseFloat(v("wt"));
        if (v("wt") !== "" && !(wt >= 25 && wt <= 150)) { out.innerHTML = ul(["Check weight (25–150 kg)."]); return; }
        if (st === "dis") {
          if (g("dr")) L.push("<b>Drug-resistant TB</b> — national DR-TB team; some regimens (e.g. BPaLM) are contraindicated in pregnancy (see tb-adult).");
          else L.push(`Standard first-line regimen (2HRZE/4HR) — <b>safe in pregnancy; give the full course</b> (this guide's tb-adult / WHO via summary)${isNaN(wt) ? "" : `; dose FDC by weight (${Math.round(wt)} kg) per national bands`}.`);
          L.push("Pyridoxine 25 mg daily with isoniazid (tb-adult); avoid streptomycin/aminoglycosides (fetal ototoxicity) (expert).");
          L.push("Monitor liver: pregnancy and postpartum raise hepatotoxicity risk — LFT baseline and if symptoms (via summary; frequency expert).");
          if (g("liver")) L.push("<b>Jaundice/ALT raised</b>: stop hepatotoxic drugs and seek specialist advice; exclude hepatitis E, HELLP/fatty liver (expert; see dili-adult).");
          if (g("hiv")) L.push("HIV: start ART (dolutegravir-based) within 2 weeks of TB treatment — rifampicin needs dolutegravir twice daily (expert).");
        }
        if (st === "tpt") L.push(g("hiv") ? "HIV-positive pregnant woman: TB preventive therapy once active TB excluded (WHO); isoniazid ± rifampicin regimens; avoid 3HP in pregnancy (CDC); baseline LFT if feasible (WHO via summary)." : "Household contact: exclude active TB; preventive therapy per national programme — in Bhutan TPT decisions in pregnancy are case-by-case (tb-adult; local).");
        if (st === "new" || g("smear")) {
          L.push("Newborn: examine for congenital TB (poor feeding, hepatosplenomegaly, respiratory distress) (expert).");
          L.push(g("smear") ? "<b>Mother infectious</b>: baby gets isoniazid preventive therapy (6 months) once disease excluded, BCG afterwards; keep breastfeeding with mask; mother on treatment (expert/WHO practice)." : "Mother treated > 2 months and smear-negative: BCG at birth as usual (expert).");
          L.push("Newborn of mother on rifampicin: vitamin K at birth (tb-adult).");
        }
        if (g("bf")) L.push("Breastfeeding is safe on first-line TB drugs (CDC via summary); give the baby pyridoxine if on isoniazid (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    malpreg(el, U) {
      el.innerHTML = `<h4>Malaria in pregnancy (Bhutan 2024 / WHO)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 55")}${num("wk", "Weeks of gestation", "e.g. 10")}${sel("sp", "Species", [["pf", "P. falciparum / mixed"], ["pv", "P. vivax"]])}</div>
<div class="checks">${chk("sev", "Severe: unable to sit/drink, confusion, convulsions, jaundice, Hb < 7, shock, bleeding, hypoglycaemia")}${chk("vom", "Vomiting all medicine")}${chk("bf", "Breastfeeding infant < 6 months (postpartum)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = v("wt"), wk = v("wk"), sp = U.$("[data-k=sp]", el).value;
        if (!isNaN(wt) && !(wt >= 25 && wt <= 150)) { out.innerHTML = ul(["Check weight (25–150 kg)."]); return; }
        if (g("sev") || g("vom")) {
          L.push(`<b>Severe malaria</b> (or cannot take oral): IV/IM artesunate 2.4 mg/kg${isNaN(wt) ? "" : ` = ${Math.round(wt * 2.4)} mg`} at 0, 12 and 24 h then daily until oral possible — <b>in all trimesters</b> (WHO via summary); then complete a full ACT course (expert).`);
          L.push("Check glucose often (artesunate/quinine and pregnancy cause hypoglycaemia), Hb, fluids carefully (pulmonary oedema), fetal monitoring (expert). Refer to hospital.");
        } else if (sp === "pf") {
          L.push("Uncomplicated falciparum: <b>artemether–lumefantrine 3 days in all trimesters</b> — WHO 2022 replaced quinine–clindamycin in the first trimester (WHO via summary; Bhutan protocol — see malaria-adult).");
          L.push("Take with fatty food/milk; repeat dose if vomited within 30 min (expert).");
        } else {
          L.push("Vivax: <b>chloroquine</b> treatment course, then <b>chloroquine 2 tablets weekly until the baby is 6 months old</b>; <b>no primaquine</b> during pregnancy or while breastfeeding an infant < 6 months — radical cure afterwards (Bhutan 2024 protocol D, as in malaria-adult).");
        }
        if (!isNaN(wk) && wk >= 24) L.push("Fetal monitoring; malaria raises miscarriage, preterm birth, low birth weight and stillbirth risk (expert).");
        L.push("Treat anaemia (iron/folate), sleep under an insecticide-treated net, notify the VDCP (local).");
        if (g("bf")) L.push("Breastfeeding infant < 6 months: delay primaquine (Bhutan protocol D).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    abdpreg(el, U) {
      el.innerHTML = `<h4>Abdominal pain in pregnancy: causes not to miss</h4>
<div class="row">${num("wk", "Weeks of gestation", "e.g. 8")}${sel("site", "Main site", [["low", "Lower abdomen/pelvis"], ["rif", "Right side (iliac fossa or flank)"], ["ruq", "Right upper / epigastric"], ["gen", "Generalised / uterus"]])}</div>
<div class="checks">${chk("bleed", "Vaginal bleeding")}${chk("shock", "Faint, pulse > 110, low BP")}${chk("bp", "BP ≥ 140/90")}${chk("fever", "Fever")}${chk("dys", "Dysuria / loin pain")}${chk("uterus", "Tense, tender uterus")}${chk("reg", "Regular tightenings")}${chk("cs", "Previous caesarean / uterine surgery")}${chk("vom", "Vomiting, distension, no flatus")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wk = parseFloat(v("wk")), s = v("site");
        if (isNaN(wk)) { out.innerHTML = ul(["Enter weeks of gestation."]); return; }
        if (!(wk >= 3 && wk <= 44)) { out.innerHTML = ul(["Check weeks (3–44)."]); return; }
        if (g("shock")) L.push("<b>Shock</b>: resuscitate (two cannulae, fluids, blood), left tilt if > 20 weeks, senior obstetrician and surgeon now (expert).");
        if (wk < 14 && (s === "low" || g("bleed"))) L.push("<b>Ectopic pregnancy</b> until excluded — pregnancy test, transvaginal ultrasound; miscarriage if intrauterine (see ectopic-preg, miscarriage-preg).");
        if (wk >= 20 && (g("uterus") || (g("bleed") && s === "gen"))) L.push("<b>Placental abruption</b> — CTG, FBC, clotting; deliver (see aph-preg).");
        if (wk >= 20 && g("cs") && (g("shock") || s === "gen")) L.push("<b>Uterine rupture</b> — fetal distress, scar pain; emergency laparotomy (expert).");
        if (g("reg") && wk >= 20) L.push(wk < 37 ? "Preterm labour (see pretermlabour-preg)." : "Labour (see labour-preg).");
        if (s === "ruq" && wk >= 20) L.push(g("bp") ? "<b>Pre-eclampsia/HELLP</b> — platelets, LFT; magnesium; deliver (see preeclampsia-preg)." : "Epigastric pain after 20 weeks: check BP, platelets, LFT even if BP normal (HELLP) (expert); cholecystitis — ultrasound; usually expectant (Merck).");
        if (s === "ruq" && wk < 20) L.push("Gallbladder disease: ultrasound; expectant first, surgery if not improving (Merck).");
        if (s === "rif") L.push("<b>Appendicitis</b> — appendix rises in pregnancy, pain may be higher and mild; WBC normally raised; graded-compression ultrasound; do not delay surgery (Merck; see appendicitis-adult). Also ovarian torsion — ultrasound (Merck).");
        if (g("dys") || (g("fever") && s === "rif")) L.push("Pyelonephritis — urine culture, IV antibiotics (see uti-preg).");
        if (g("vom")) L.push("Bowel obstruction — prompt laparotomy if signs and risk factors (Merck; see bowel-obstruction-adult).");
        if (g("fever") && wk >= 20 && s === "gen") L.push("Chorioamnionitis — cultures, antibiotics, deliver (expert).");
        if (L.length === 0) L.push("No red flags ticked: round ligament pain, constipation, Braxton Hicks are common — but do not assume symptoms are pregnancy-related; review if worse (Merck).");
        L.push("Imaging: ultrasound first; MRI or CT when needed — delay is more dangerous than investigation (Merck; imaging choice expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
