/* Bedwetting (nocturnal enuresis) and daytime wetting in children. NEW page (batch N-27, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Urinary incontinence in children' (last updated Apr 2026: incontinence ≥2×/month;
   daytime incontinence usually not diagnosed before 5–6 y, enuresis before ~7 y; ~90% dry by day at 5 y; enuresis 20% at 5 y, 10% at 10 y, spontaneous
   remission 14%/year, 0.5–3% of adults; primary vs secondary (after ≥6 months dry); monosymptomatic vs complex; one parent 44%, both 77%; comorbid causes
   up to 30%; organic causes: diabetes mellitus, diabetes insipidus, CKD, sickle cell, excess water, UTI, constipation, ectopic ureter (constantly wet girl
   with normal voiding), spina bifida/tethered cord, OSA, sexual abuse, stress; education, no punishment; regular daytime fluids, reduce fluid and solute
   1–2 h before sleep, double void, treat constipation; alarm most effective — ~7× complete response (14 dry nights), ~9× sustained, may need up to 4
   months nightly; alarm not for complex enuresis or small capacity; desmopressin oral preferred to imipramine (sudden death, QT); intranasal desmopressin
   not recommended (hyponatraemia); daytime: urotherapy, timed voiding, vaginal reflux posture, biofeedback, anticholinergics second line).
   NICE CG111 'Bedwetting in under 19s' (2010) Recommendations read: not the child's fault, no punishment; do not exclude under-7s on age alone; ask
   onset, previous 6 months dry, pattern, daytime symptoms (frequency >7/day, <4/day, urgency, straining, pain), fluids; urinalysis only if recent onset,
   daytime symptoms, ill, UTI or diabetes features; comorbidities (constipation, developmental/attention, diabetes, emotional, family problems); same-day
   referral for suspected type 1 diabetes; fluids table by age (4–8 y 1000–1400 mL/day …); avoid caffeine; toilet 4–7 times/day and before sleep; alarm
   first line, assess at 4 weeks, continue until 2 weeks uninterrupted dry, review at 3 months; desmopressin >7 y if rapid/short-term improvement needed or
   alarm unsuitable (consider 5–7 y); fluid restriction 1 h before until 8 h after; assess at 4 weeks, continue 3 months; withdraw 1 week every 3 months;
   no routine weight/electrolytes; imipramine only after all else; no anticholinergic + imipramine.
   Bhutan STG 2024 (paediatric UTI): 'urinary urgency and bladder accidents (enuresis)' listed as a UTI symptom. NEML 2025: desmopressin 100 mcg tablet,
   oxybutynin 2.5 mg. Desmopressin tablet dose: NOT stated in either source read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "enuresis-child",
title: "Bedwetting (Enuresis) and Daytime Wetting — Children",
subtitle: "Common, not the child's fault and usually outgrown (about 14% a year) — screen for UTI, diabetes, constipation and spinal signs; an enuresis alarm is the best long-term treatment, desmopressin the quickest",
age: "Children 5–18 y", specs: ["paeds", "uro", "neph"],
keywords: ["bedwetting", "bed wetting", "enuresis", "nocturnal enuresis", "primary enuresis", "secondary enuresis", "daytime wetting", "enuresis alarm", "bedwetting alarm", "desmopressin", "DDAVP", "imipramine", "monosymptomatic enuresis", "urotherapy", "constipation wetting", "ectopic ureter"],
related: ["uti-child", "constipation-child", "dm-child", "ckd-child", "adenoid-snoring-child", "neural-tube-defects", "child-abuse", "adhd-autism-child", "devdelay-child", "urinary-incontinence-adult", "adolescent-health"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About 1 in 5 five-year-olds and 1 in 10 ten-year-olds wet the bed; most outgrow it ${r(1)}. Treatment is worth offering whenever it bothers the child or family — even under 7 ${r(2)}.</p>
<div class="glance">
<div><h4>Classify</h4><p>Primary (never dry 6 months) vs secondary (relapse after ≥6 months dry — look for a cause); monosymptomatic vs with daytime symptoms ${r(1)} ${r(2)}.</p></div>
<div><h4>Screen</h4><p>Urine test if new onset, daytime symptoms, unwell, UTI or diabetes features; check bowels, back, OSA, stress ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Fluids by day, toilet 4–7×/day, no caffeine, rewards; alarm first line; desmopressin for fast/short-term ${r(2)}.</p></div>
<div><h4>Never</h4><p>Punish, shame, or restrict all fluids ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists 'bladder accidents (enuresis)' as a symptom of UTI in children ${r(3)}. NEML stocks desmopressin 100 mcg tablets and oxybutynin 2.5 mg ${r(4)}. Enuresis alarms are not on the NEML; a parent-set alarm clock is not equivalent ${LB.loc()}. Children in boarding schools and monasteries may hide wetting — ask gently ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Definitions", html: `
${tbl(["Term", "Meaning"], [
["Incontinence", "Involuntary voiding ≥2 times/month " + r(1)],
["Enuresis", "Wetting during sleep only (bedwetting) " + r(1)],
["Daytime incontinence", "Wetting while awake — usually not diagnosed before 5–6 y; more in girls " + r(1)],
["Primary / secondary", "Never dry ≥6 months / wet again after ≥6 months dry " + r(1) + " " + r(2)],
["Monosymptomatic / complex", "Only at night / with daytime symptoms " + r(1)],
["Response (alarm/desmopressin)", "14 consecutive dry nights or ≥90% fewer wet nights " + r(2)]
])}
` },

{ id: "patho", title: "Causes", html: `
<p><b>Primary monosymptomatic (most):</b> maturational delay, functionally small bladder, high night urine volume, deep sleep, family history (one parent 44%, both 77%) ${r(1)}.</p>
${tbl(["Organic / contributing cause", "Clue " + r(1)], [
["UTI", "Dysuria, frequency, fever " + P("uti-child", "UTI")],
["Constipation", "Hard/infrequent stools, soiling " + P("constipation-child", "Constipation")],
["Diabetes mellitus / insipidus", "Thirst, polyuria, weight loss " + P("dm-child", "Diabetes")],
["CKD, sickle cell", "Poor concentrating ability " + P("ckd-child", "CKD")],
["Spina bifida / tethered cord", "Sacral dimple, hair tuft, leg weakness, day and night wetting " + P("neural-tube-defects", "NTD")],
["Ectopic ureter", "Girl constantly damp despite normal voids"],
["Obstructive sleep apnoea", "Snoring with pauses, big tonsils " + P("adenoid-snoring-child", "Adenoids")],
["Stress, sexual abuse", "Secondary onset, behaviour change " + P("child-abuse", "Child abuse")]
])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Age to start treatment", "Merck: enuresis usually diagnosed from ~7 y " + r(1) + "; NICE: do not exclude younger children on age alone " + r(2)],
["Alarm with daytime symptoms", "Merck: not for complex enuresis or small capacity " + r(1) + "; NICE: do not exclude alarm for daytime symptoms or secondary bedwetting " + r(2)],
["Monitoring on desmopressin", "NICE: no routine weight/electrolytes " + r(2) + "; Merck warns of hyponatraemia (intranasal) " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Onset (new in days/weeks → systemic illness, diabetes); previously dry 6 months? ${r(2)}</li>
<li>Pattern: nights/week, times/night, volume, waking after ${r(2)}.</li>
<li>Daytime: frequency &gt;7/day or &lt;4/day, urgency, wetting, straining, poor stream, pain; school toilet avoidance ${r(2)}.</li>
<li>Fluids (are parents restricting?), caffeine, bowels ${r(2)}.</li>
<li>Development, attention, emotional and family stress; impact on child ${r(2)}.</li>
<li>Exam: growth, BP, abdomen (faecal mass), spine and lower-limb neurology, genitalia (labial adhesions) ${r(1)} ${LB.exp("BP/GROWTH")}.</li>
</ul>
<h3>The typical patient</h3>
<p>An 8-year-old boy wets 5 nights a week, has never been dry, no daytime symptoms, normal exam; father wet until 10. He is upset about a school camp. → Primary monosymptomatic enuresis: reassure, fluids/toileting advice, enuresis alarm; desmopressin for the camp ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Feature", "Think of"], [
["Thirst, weight loss, new wetting", "Type 1 diabetes — same-day referral " + r(2)],
["Constant dampness in a girl", "Ectopic ureter " + r(1)],
["Weak stream, straining, palpable bladder (boy)", "Posterior urethral valves " + r(1)],
["Back dimple/hair tuft, leg signs, soiling", "Neurogenic bladder " + r(1)],
["Sexualised behaviour, secondary onset", "Abuse — specialist assessment " + r(1)]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li><b>Urinalysis only if:</b> recent onset, daytime symptoms, ill, UTI features, or diabetes features ${r(2)}; Merck: urinalysis and culture when UTI suspected ${r(1)}.</li>
<li>Glucose if diabetes suspected; osmolality for DI; sickle screen where relevant ${r(1)}.</li>
<li>Kidney/bladder ultrasound, spinal MRI, urodynamics only for structural/neurological suspicion ${r(1)}.</li>
<li>Voiding and fluid diary (2 weeks of nights; daytime frequency/volumes) ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Bedwetting plan", html: `<div class="calc" data-calc="enurescheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>First, for all ${r(1)} ${r(2)}</h3>
<ul>
<li>Explain: common, not the child's fault, often runs in families; never punish ${r(1)} ${r(2)}.</li>
<li>Drink adequately during the day (4–8 y about 1000–1400 mL; 9–13 y 1200–2300 mL; 14–18 y 1400–3200 mL) ${r(2)}; reduce drinks and salty food 1–2 h before bed ${r(1)}; no caffeine (tea, cola) ${r(2)}.</li>
<li>Toilet 4–7 times a day and just before sleep (double void) ${r(1)} ${r(2)}.</li>
<li>Treat constipation and UTI first ${r(1)} ${r(2)}.</li>
<li>Rewards for agreed behaviours (drinking, toileting, helping change sheets), not for dry nights ${r(2)} ${LB.exp("REWARD DETAIL")}.</li>
</ul>
<h3>Enuresis alarm — first line ${r(1)} ${r(2)}</h3>
<ul><li>Most effective long-term treatment (≈7× complete response, ≈9× sustained) ${r(1)}.</li><li>Check response at 4 weeks; continue until 2 weeks of uninterrupted dry nights; review at 3 months ${r(2)}. May take up to 4 months ${r(1)}.</li><li>Needs a motivated family and someone to wake with the child ${r(2)}.</li></ul>
<h3>Desmopressin ${r(1)} ${r(2)}</h3>
<ul>
<li>When fast or short-term dryness is needed (camps, sleepovers) or alarm unsuitable; over 7 years (consider 5–7) ${r(2)}.</li>
<li>Oral ${dr("desmopressin")} at bedtime; no drinks from 1 h before to 8 h after; assess at 4 weeks; continue 3 months if responding; stop for 1 week every 3 months to check ${r(2)}. Intranasal form not recommended (hyponatraemia) ${r(1)}.</li>
<li>Relapse after stopping is common — warn families ${r(1)} ${r(2)}.</li>
<li>Withhold during vomiting/diarrhoea or sickle crisis ${r(2)} ${LB.exp("ILLNESS")}.</li>
</ul>
<h3>Non-response ${r(2)}</h3>
<ul><li>Alarm + desmopressin combination; desmopressin + anticholinergic (oxybutynin) under specialist care; imipramine only after all else (ECG for QT; overdose/sudden death risk) ${r(1)} ${r(2)}. Never anticholinergic + imipramine ${r(2)}.</li></ul>
<h3>Daytime wetting ${r(1)}</h3>
<ul><li>Timed voiding (vibrating watch), urge containment, correct posture for girls (knees apart or sit backwards), treat constipation, biofeedback; anticholinergic if behavioural therapy fails.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Cautions"], [
[dr("desmopressin") + " (oral)", "Bedwetting, rapid/short-term " + r(1) + " " + r(2), "Fluid restriction 1 h before–8 h after; hyponatraemia; tablet dose " + LB.exp("NOT IN SOURCES READ")],
["Oxybutynin", "Daytime overactive bladder; with desmopressin in resistant bedwetting " + r(1) + " " + r(2), "Constipation, dry mouth, flushing, confusion"],
["Imipramine", "Last resort " + r(1) + " " + r(2), "QT prolongation, arrhythmia, rare sudden death; fatal in overdose — store safely"]
])}
<p class="small">NEML: desmopressin 100 mcg tablet; oxybutynin 2.5 mg ${r(4)}. Imipramine NEML status not checked ${LB.exp("NEML")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Under 5:</b> reassure; toilet training support; investigate if wetting suddenly starts or daytime symptoms ${r(2)}.</li>
<li><b>Developmental, attention or learning difficulties:</b> treat — alarm or desmopressin still options ${r(2)} ${P("adhd-autism-child", "ADHD/autism")}.</li>
<li><b>Sickle cell disease:</b> desmopressin possible if fluid restriction is followed; stop in crisis ${r(2)}.</li>
<li><b>Adolescents:</b> persistent enuresis in 0.5–3% into adulthood; specialist review ${r(1)} ${P("adolescent-health", "Adolescent health")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Parents beat the child for wetting", "Explain it is involuntary; punishment worsens it; safeguarding if harm " + r(1) + " " + r(2)],
["Dry for 2 years, now wetting every night and thirsty", "Check glucose today — type 1 diabetes " + r(2)],
["Boarding school, no alarm available", "Desmopressin for term-time with fluid rules; toilet before bed; discreet support from staff " + LB.loc()],
["Girl always damp, voids normally", "Ectopic ureter — ultrasound, paediatric urology " + r(1)]
])}
` },

{ id: "complications", title: "Impact", html: `<p>Low self-esteem, social isolation, family stress and punishment; with desmopressin — hyponatraemia (water intoxication) if fluids not restricted; imipramine toxicity ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Alarm: review at 4 weeks and 3 months ${r(2)}. Desmopressin: 4 weeks, then 3-monthly with a 1-week break ${r(2)}.</li><li>Regular medication reviews for repeated courses ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child who wets the bed", [F.d("Red flags? (thirst/weight loss, constant damp, spinal signs, UTI, abuse)"), F.a, F.b([["Yes", F.e("Investigate/refer; same day if diabetes")], ["No", F.s("Explain, fluids/toilet advice, treat constipation")]]), F.a, F.d("Family wants treatment?"), F.a, F.b([["Long-term", F.s("Alarm — 4 wk check, until 14 dry nights")], ["Quick/short-term", F.s("Desmopressin at bedtime, fluid rules")]]), F.a, F.e("Not responding → combine; specialist; imipramine last")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Restricting all fluids", "Smaller bladder, constipation", "Drink well by day, less in the evening " + r(2)],
["Routine urine tests for every bedwetter", "Unneeded", "Test only with red flags " + r(2)],
["Desmopressin without fluid advice", "Hyponatraemia", "No drinks 1 h before to 8 h after " + r(2)],
["Missing constipation", "Treatment fails", "Ask about stools in every case " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Spontaneous remission rate of enuresis per year?", "About 14%.")}
${qa("Intern/MO", "Most effective long-term treatment?", "Enuresis (bedwetting) alarm.")}
${qa("Registrar", "Fluid rule with desmopressin?", "No drinks from 1 hour before until 8 hours after the dose.")}
${qa("Specialist", "Why is imipramine last line?", "Cardiac arrhythmia/QT prolongation, rare sudden death, dangerous in overdose; relapse common.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Urinary incontinence in children. Last updated Apr 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/incontinence-in-children/urinary-incontinence-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Bedwetting in under 19s (CG111), 2010. <a href="https://www.nice.org.uk/guidance/cg111/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — urinary tract infection in children.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Caldwell PH, et al. Alarm interventions for nocturnal enuresis in children. Cochrane Database Syst Rev. 2020;5:CD002911. doi:<a href="https://doi.org/10.1002/14651858.CD002911.pub3" target="_blank" rel="noopener">10.1002/14651858.CD002911.pub3</a> (cited via Merck)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck children incontinence", "<span class='pass'>Read</span>", "Apr 2026"], ["NICE CG111", "<span class='pass'>Read</span>", "2010 recommendations"], ["Desmopressin tablet dose", "<span class='unv'>Not read</span>", "Neither source states mg — see formulary"], ["Imipramine dose", "<span class='unv'>Not given</span>", "Specialist only"], ["Bhutan protocol", "<span class='unv'>None</span>", "STG UTI symptom only"]], "qc")}` }
]
});
})();
