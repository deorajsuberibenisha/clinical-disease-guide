/* Calculators for batch N-98 (14 Dec 2026): twinplan, fgrplan, breechplan, bishopiol, obsdrill.
   Sources as named on each page: NICE NG137 twin and triplet pregnancy (2019, updated 2024) + Merck multifetal gestation (Jul 2024);
   Caetano 2026 Diagnostics FGR delivery review (FIGO/ISUOG/SMFM/ACOG summary) + Merck SGA infant; Merck fetal presentation (breech,
   ECV 37–38 weeks, success 50–75%); NICE NG207 inducing labour (2021) + Merck induction (Nov 2026) + Merck late-term/postterm (Jul 2024);
   Merck shoulder dystocia, umbilical cord prolapse, uterine inversion, uterine rupture, amniotic fluid embolism; Bhutan STG 2024 PPH box. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    twinplan(el, U) {
      el.innerHTML = `<h4>Twin/triplet pregnancy: scans, discordance and planned birth (NICE NG137)</h4>
<div class="row">${sel("ch", "Chorionicity", [["dcda", "Dichorionic diamniotic twins (DCDA)"], ["mcda", "Monochorionic diamniotic twins (MCDA)"], ["mcma", "Monochorionic monoamniotic twins (MCMA)"], ["tri", "Trichorionic triamniotic triplets"], ["unk", "Not sure (booked late)"]])}${num("w1", "EFW larger baby (g)", "e.g. 2100")}${num("w2", "EFW smaller baby (g)", "e.g. 1700")}</div>
<div class="checks">${chk("dvp", "Amniotic fluid DVP difference ≥ 4 cm (monochorionic)")}${chk("small", "Either baby's EFW below the 10th centile")}${chk("p1", "First twin not cephalic at planned birth")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        let ch = v("ch"); const w1 = parseFloat(v("w1")), w2 = parseFloat(v("w2"));
        if ((v("w1") !== "" && !(w1 > 200 && w1 < 6000)) || (v("w2") !== "" && !(w2 > 200 && w2 < 6000))) { out.innerHTML = ul(["Check fetal weights (200–6000 g)."]); return; }
        if (ch === "unk") { L.push("Chorionicity unclear: manage as <b>monochorionic</b> until proven otherwise and get a senior sonographer opinion (NICE)."); ch = "mcda"; }
        const mono = ch === "mcda" || ch === "mcma";
        L.push(mono ? "Scans: 11+2–14+1 weeks (dating, chorionicity, nuchal translucency), then every 2 weeks from 16 weeks — fortnightly checks for feto-fetal (twin-twin) transfusion, growth restriction and TAPS (NICE)." : "Scans: 11+2–14+1 weeks, then 20, 24, 28, 32 and 36 weeks; growth and fluid at each scan from 24 weeks (NICE).");
        if (w1 > 0 && w2 > 0) {
          const big = Math.max(w1, w2), sm = Math.min(w1, w2), d = Math.round((big - sm) / big * 1000) / 10;
          L.push(`EFW discordance <b>${d}%</b> = (larger − smaller) ÷ larger × 100 (NICE).`);
          if (d >= 25 && g("small")) L.push("<b>≥ 25% with a baby below the 10th centile = selective growth restriction:</b> refer to a fetal medicine centre (JDWNRH obstetrics in Bhutan) (NICE).");
          else if (d >= 20) L.push("≥ 20%: increase surveillance (Doppler, more frequent scans) (NICE).");
        }
        if (mono && g("dvp")) L.push("<b>DVP difference ≥ 4 cm:</b> scan at least weekly with Doppler; refer at once if feto-fetal transfusion is diagnosed (one sac DVP ≤ 2 cm, other ≥ 8 cm) (NICE).");
        const t = { dcda: "37+0 weeks", mcda: "36+0 weeks (after a course of antenatal corticosteroids)", mcma: "32+0 to 33+6 weeks by caesarean section (after corticosteroids)", tri: "35+0 weeks (after corticosteroids)" }[ch];
        L.push(`Uncomplicated pregnancy: offer planned birth at <b>${t}</b> (NICE).`);
        if (ch === "mcma" || ch === "tri") L.push("Caesarean section is the usual mode of birth for monoamniotic twins and triplets (NICE; Merck).");
        else L.push(g("p1") ? "First twin not cephalic: <b>offer caesarean section</b> (NICE; Merck)." : "First twin cephalic: vaginal birth is reasonable in a unit with continuous monitoring, an obstetrician able to deliver twin 2 and theatre on hand (NICE; Merck).");
        L.push("All: low-dose aspirin from 12 weeks if ≥ 2 moderate pre-eclampsia risk factors (twins count as one); vaginal progesterone 200 mg at night if cervix ≤ 25 mm at 16–24 weeks until 34 weeks; GDM test as for singletons; plan for PPH — active third stage, IV oxytocin infusion (NICE; Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fgrplan(el, U) {
      el.innerHTML = `<h4>Small fetus: SGA or growth restriction, and when to deliver (FIGO/ISUOG/SMFM summary, Caetano 2026)</h4>
<div class="row">${num("ga", "Gestation (completed weeks)", "e.g. 34")}${sel("cen", "EFW or AC centile", [["n", "≥ 10th centile"], ["s", "3rd–9th centile"], ["vs", "Below 3rd centile"]])}${sel("ua", "Umbilical artery Doppler", [["norm", "Normal"], ["pi", "Raised PI (> 95th centile), forward flow"], ["aedf", "Absent end-diastolic flow (AEDF)"], ["redf", "Reversed end-diastolic flow (REDF)"], ["na", "Doppler not available"]])}</div>
<div class="checks">${chk("dv", "Ductus venosus a-wave absent/reversed or abnormal cCTG/decelerations")}${chk("cpr", "Cerebroplacental ratio < 5th centile or MCA PI low")}${chk("olig", "Oligohydramnios (DVP < 2 cm)")}${chk("pet", "Pre-eclampsia or other maternal indication")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ga = parseFloat(v("ga")), cen = v("cen"), ua = v("ua");
        if (v("ga") !== "" && !(ga >= 20 && ga <= 42)) { out.innerHTML = ul(["Gestation must be 20–42 weeks."]); return; }
        if (cen === "n" && ua === "norm" && !g("cpr")) { L.push("Not small by size and normal Doppler: routine care; re-scan if fundal height lags or movements fall."); out.innerHTML = ul(L); return; }
        const early = ga > 0 && ga < 32;
        const fgr = cen === "vs" || (cen !== "n" && (ua !== "norm" && ua !== "na" || g("cpr"))) || ua === "aedf" || ua === "redf";
        L.push(fgr ? `<b>Fetal growth restriction</b>${ga > 0 ? (early ? " — early onset (< 32 weeks)" : " — late onset (≥ 32 weeks)") : ""}.` : "<b>Small for gestational age</b> (3rd–9th centile, normal Doppler) — often constitutionally small, lower risk.");
        L.push("Work-up: detailed anomaly scan, check dates, maternal BP/urine protein, infection serology (CMV, toxoplasma, syphilis), karyotype/microarray if early or with anomalies (Caetano 2026; Merck).");
        let when = "", surv = "";
        if (g("dv")) { when = "deliver after corticosteroids, from about 28–30 weeks onward (risk of fetal death now exceeds prematurity risk); caesarean section"; surv = "daily assessment in a tertiary unit"; }
        else if (ua === "redf") { when = "around 30–32 weeks, after corticosteroids (± magnesium sulfate if < 32 weeks); caesarean section"; surv = "inpatient, daily CTG"; }
        else if (ua === "aedf") { when = "around 33–34 weeks, after corticosteroids; caesarean section is usual"; surv = "inpatient or 2–3 times weekly"; }
        else if (cen === "vs" || ua === "pi") { when = "around 37 weeks"; surv = "Doppler and CTG weekly–twice weekly"; }
        else if (g("cpr") || g("olig")) { when = "around 37 weeks"; surv = "Doppler twice weekly; repeat abnormal MCA/CPR within 24 h"; }
        else { when = "38–39 weeks"; surv = "growth every 2–3 weeks, Doppler every 1–2 weeks"; }
        if (ua === "na") L.push("No Doppler on site: refer to a unit with Doppler (JDWNRH / regional referral hospital); where strict surveillance is impossible some protocols deliver from 34 weeks — balance against prematurity (Caetano 2026).");
        L.push(`Suggested surveillance: ${surv}. Planned birth: <b>${when}</b> (SMFM/ACOG/ISUOG/FIGO as summarised by Caetano 2026).`);
        if (g("pet")) L.push("Maternal disease (pre-eclampsia) may need earlier delivery regardless of fetal tests.");
        if (ga > 0 && ga < 34 && (ua === "aedf" || ua === "redf" || g("dv"))) L.push("Give antenatal corticosteroids (dexamethasone 6 mg IM every 12 h × 4 doses) before planned preterm birth; magnesium sulfate for neuroprotection if < 32 weeks " + "(see preterm labour page).");
        L.push("Labour: continuous CTG; mechanical ripening (balloon) is preferred over prostaglandins for induction in FGR (FIGO). Paediatrician at birth — risks: asphyxia, meconium aspiration, hypoglycaemia, hypothermia, polycythaemia (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    breechplan(el, U) {
      el.innerHTML = `<h4>Breech or abnormal lie in late pregnancy: plan (Merck 2024; ACOG ECV bulletin via Merck)</h4>
<div class="row">${num("ga", "Gestation (completed weeks)", "e.g. 36")}${sel("pres", "Presentation", [["breech", "Breech (frank or complete)"], ["foot", "Footling breech"], ["trans", "Transverse or oblique lie"], ["unst", "Unstable lie (changes between visits)"]])}${sel("lab", "Labour", [["no", "Not in labour"], ["early", "In labour, early"], ["adv", "In labour, breech at the perineum"]])}</div>
<div class="checks">${chk("cs", "Previous caesarean / uterine scar")}${chk("ci", "Placenta praevia, APH, ruptured membranes, abnormal CTG, multiple pregnancy, major uterine anomaly")}${chk("ft", "Fetal growth restriction, hyperextended head or fetus > 3.8 kg on scan")}${chk("pv", "Woman prefers vaginal breech birth and a skilled attendant is available")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ga = parseFloat(v("ga")), p = v("pres"), lab = v("lab");
        if (v("ga") !== "" && !(ga >= 24 && ga <= 43)) { out.innerHTML = ul(["Gestation must be 24–43 weeks."]); return; }
        if (lab === "adv") { L.push("<b>Breech at the perineum:</b> call for help, paediatrician; hands off until the umbilicus is born, then assisted breech delivery (legs, Løvset for arms, Mauriceau–Smellie–Veit for the head with suprapubic pressure) — no traction (Merck)."); out.innerHTML = ul(L); return; }
        if (p === "trans" && lab !== "no") { L.push("<b>Transverse lie in labour = caesarean section now</b>; if membranes rupture, check for cord prolapse (Merck)."); out.innerHTML = ul(L); return; }
        if (lab === "early") { L.push("Breech in labour: caesarean section is usual; vaginal breech birth only with a skilled attendant, frank/complete breech, normal-sized fetus, flexed head and the woman's informed choice (Merck) " + "— footling breech carries the highest cord-prolapse risk."); out.innerHTML = ul(L); return; }
        if (ga > 0 && ga < 36) L.push("Before 36 weeks most breech babies turn by themselves — re-check presentation at 36 weeks (scan if unsure).");
        const ecvOk = !g("ci");
        if (ga >= 36 || !(ga > 0)) {
          if (ecvOk) L.push(`<b>Offer external cephalic version (ECV)</b> at about 37–38 weeks${g("cs") ? " (one previous lower-segment caesarean is a relative caution — discuss in a specialist unit)" : ""}: in a unit with theatre, CTG before and after, short-acting tocolytic (terbutaline 0.25 mg SC) may help; success about 50–75% (Merck). Give anti-D afterwards if Rh-negative.`);
          else L.push("ECV contraindicated by the ticked factor(s) — plan caesarean section.");
          L.push("Persistent breech/transverse lie: planned caesarean section at <b>39 weeks</b>, or when labour starts (Merck).");
          if (g("pv") && !g("ft") && !g("cs") && p !== "foot" && p !== "trans") L.push("Vaginal breech birth may be offered: frank/complete breech, flexed head, estimated weight normal, skilled attendant and theatre ready " + "(RCOG/ACOG criteria, not read directly).");
          if (p === "unst") L.push("Unstable lie at term: admit near term (risk of cord prolapse when membranes rupture); look for praevia, polyhydramnios, fibroids, pelvic tumour; stabilising induction or caesarean section.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bishopiol(el, U) {
      el.innerHTML = `<h4>Bishop score and induction method (NICE NG207; Merck)</h4>
<div class="row">${sel("dil", "Dilatation", [["0", "Closed (0)"], ["1", "1–2 cm (1)"], ["2", "3–4 cm (2)"], ["3", "≥ 5 cm (3)"]])}${sel("eff", "Length / effacement", [["0", "> 4 cm / 0–30% (0)"], ["1", "2–4 cm / 40–50% (1)"], ["2", "1–2 cm / 60–70% (2)"], ["3", "< 1 cm / ≥ 80% (3)"]])}${sel("st", "Station", [["0", "−3 (0)"], ["1", "−2 (1)"], ["2", "−1, 0 (2)"], ["3", "+1, +2 (3)"]])}${sel("con", "Consistency", [["0", "Firm (0)"], ["1", "Medium (1)"], ["2", "Soft (2)"]])}${sel("pos", "Position", [["0", "Posterior (0)"], ["1", "Mid (1)"], ["2", "Anterior (2)"]])}</div>
<div class="checks">${chk("cs", "Previous caesarean or uterine surgery")}${chk("rom", "Membranes already ruptured")}${chk("fgr", "Fetal growth restriction / high risk of hyperstimulation")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => +U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const s = v("dil") + v("eff") + v("st") + v("con") + v("pos");
        L.push(`Bishop score <b>${s}</b> / 13 — ${s > 6 ? "favourable cervix" : "unfavourable cervix (6 or less)"} (NICE).`);
        if (g("cs")) L.push("<b>Previous caesarean:</b> misoprostol and dinoprostone are contraindicated by their licences (uterine rupture) — use a <b>balloon catheter</b> (mechanical), then amniotomy ± low-dose oxytocin with continuous CTG in a unit with theatre (NICE; Merck).");
        else if (s <= 6) {
          L.push(g("fgr") ? "Unfavourable + higher hyperstimulation risk: prefer a <b>mechanical method</b> (Foley/balloon catheter) (NICE; FIGO for FGR)." : "Unfavourable: <b>oral misoprostol 25 micrograms</b> (NICE: low-dose oral tablets) or vaginal dinoprostone; a balloon catheter is an alternative. Common protocol: misoprostol 25 micrograms orally every 2 hours (WHO) " + "— follow the national protocol; no oxytocin within 4 h of the last misoprostol dose.");
          L.push("Re-score after ripening; once favourable, amniotomy + oxytocin.");
        } else {
          L.push(g("rom") ? "Favourable with ruptured membranes: <b>start IV oxytocin</b>." : "Favourable: <b>amniotomy + IV oxytocin infusion</b> (NICE). Example regimen: oxytocin 1–2 milliunits/min, increased every 30 min to 3–4 contractions in 10 min, usual max 20–32 milliunits/min " + "(local protocol).");
        }
        L.push("Stop/remove the agent if tachysystole (> 5 contractions in 10 min) or abnormal CTG; terbutaline 0.25 mg SC for hyperstimulation (Merck; NICE). Water intoxication above 40 milliunits/min oxytocin (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    obsdrill(el, U) {
      el.innerHTML = `<h4>Intrapartum emergency drill (Merck; Bhutan STG 2024 PPH box)</h4>
<div class="row">${sel("em", "Emergency", [["sd", "Shoulder dystocia"], ["cp", "Umbilical cord prolapse"], ["inv", "Uterine inversion"], ["rup", "Suspected uterine rupture"], ["afe", "Sudden collapse in labour / after birth (? amniotic fluid embolism)"]])}${num("wt", "Woman's weight (kg)", "e.g. 60")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const wt = parseFloat(v("wt"));
        if (v("wt") !== "" && !(wt > 30 && wt < 200)) { out.innerHTML = ul(["Check weight (30–200 kg)."]); return; }
        const e = v("em");
        if (e === "sd") L.push("<b>Call for help</b> (midwife, obstetrician, paediatrician); note the time the head delivered.", "Stop pushing; no fundal pressure; avoid strong traction on the head.", "<b>McRoberts</b> (hyperflex thighs) + <b>suprapubic pressure</b> behind the anterior shoulder (30 s continuous, then rocking).", "Consider episiotomy for access.", "Internal manoeuvres: <b>deliver the posterior arm</b>, or rotate (Rubin, Woods screw); posterior axillary traction.", "All-fours (Gaskin) and repeat; last resort — deliberate clavicle fracture, Zavanelli (replace head → caesarean).", "After birth: neonatal resuscitation; check for brachial plexus injury and clavicle/humerus fracture; active third stage — high PPH and perineal tear risk (Merck).");
        if (e === "cp") L.push("<b>Call for help; plan immediate caesarean section</b> (category 1).", "Lift the presenting part off the cord with a gloved hand (or fill the bladder with 500 mL saline via catheter) and keep it off.", "Knee–chest or exaggerated Sims (left lateral, head down) position.", "Do not handle or push back the cord (vasospasm); cover it with warm, wet gauze if outside the vagina.", "Terbutaline 0.25 mg IV/SC once to reduce contractions (Merck).", "Fully dilated with the head low: fastest safe vaginal delivery (forceps/vacuum) may be quicker than caesarean section.", "Occult prolapse (only FHR decelerations): change position; if the abnormal pattern persists, immediate caesarean section (Merck).");
        if (e === "inv") L.push("<b>Call for help and anaesthetist</b>; two large-bore IV lines, cross-match, treat shock.", "<b>Stop oxytocin</b>; do not remove the placenta if still attached.", "<b>Immediate manual replacement</b>: push the fundus up through the vagina, last-out-first-in, into its place.", "If the cervical ring tightens: terbutaline 0.25 mg IV/SC or glyceryl trinitrate (nitroglycerin) IV/SL, or general anaesthesia; hydrostatic (O'Sullivan) method or laparotomy if manual fails.", "Once replaced: oxytocin infusion, keep the hand in until the uterus contracts; then remove the placenta; antibiotics (Merck).");
        if (e === "rup") L.push("Signs: abnormal CTG/bradycardia (commonest), pain, vaginal bleeding, loss of station, maternal shock — especially with a scar or obstructed labour, oxytocin or prostaglandins.", "<b>Call for help; immediate laparotomy</b>; resuscitate (2 large-bore lines, blood); stop oxytocin.", "Repair or hysterectomy depending on the tear and bleeding (Merck).");
        if (e === "afe") L.push("<b>Cardiac arrest call</b>; airway, high-flow oxygen; CPR with manual left uterine displacement.", "If undelivered and no return of circulation in 4 min: perimortem caesarean section within 5 min.", "Expect DIC and massive haemorrhage: massive transfusion protocol, tranexamic acid 1 g IV, cryoprecipitate/FFP/platelets (Merck).");
        if (e === "sd" || e === "inv" || e === "rup" || e === "afe") L.push("PPH treatment (Bhutan STG 2024): oxytocin 20 IU in 500 mL normal saline IV; tranexamic acid 1 g IV over 10 min; methylergometrine 0.2 mg IM (not if hypertensive); misoprostol 800 micrograms rectal; bimanual compression, condom tamponade" + (e === "inv" ? " — <b>only after the uterus is replaced</b>." : "."));
        if (wt > 0 && (e === "afe" || e === "rup")) L.push(`Fluids: warmed crystalloid boluses up to about ${Math.round(wt * 20 / 10) * 10} mL (20 mL/kg) while blood arrives ` + "(general resuscitation practice).");
        L.push("Afterwards: document times and manoeuvres, debrief the team and the family.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
