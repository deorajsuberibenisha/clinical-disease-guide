/* Thrombocytopenia in pregnancy — NEW (batch N-235, 22 Dec 2026). Related: itp, thrombocytopenia-approach, preeclampsia-preg, anaemia-preg, ttp-hus, dic-adult, neonatal-thrombocytopenia, antiphospholipid-syndrome, heparin-induced-thrombocytopenia, acute-fatty-liver-pregnancy. Sources (search summaries): SESLHD RHW CLIN193 Thrombocytopenia in pregnancy (2021): gestational thrombocytopenia platelets &gt; 70 but &lt; 150 ×10⁹/L, 70–80% of cases, counts &lt; 50 unlikely gestational; ITP commonest cause &lt; 50 in 1st/2nd trimester, diagnosis of exclusion; pre-eclampsia thrombocytopenia in up to 50%; NHS Scotland Right Decisions CG453 (platelet 20–30 non-bleeding safe for most of pregnancy; ≥ 50 for delivery; regional anaesthesia ≥ 70); Australian/NZ HOW position paper (O&amp;G Magazine; neuraxial &gt; 70 stable with normal coagulation, 50–70 case by case); Worcestershire guidance (&gt; 80 safe for regional, &lt; 80 consultant discussion); WFSA obstetric anaesthesia review (&gt; 100 safe; 50–100 risk-benefit); review PMC4989643/PubMed 27579112 (ITP and pregnancy). TTP/AFLP/DIC details, ITP treatment specifics, neonatal risk recalled, marked. Calculator: tpcalc. */
registerPage({
id: "thrombocytopenia-pregnancy",
title: "Thrombocytopenia in pregnancy",
subtitle: "Thrombocytopenia (platelets under 150 ×10⁹/L) affects about 7–10% of pregnancies. Causes: Gestational thrombocytopenia (70–80%): mild (usually over 70), late 2nd–3rd trimester, no prior history, no fetal effect, resolves after delivery. Below 50 is unlikely to be gestational; Pre-eclampsia and HELLP: hypertension, proteinuria, haemolysis, raised liver enzymes, after 20 weeks. Deliver; ITP (the commonest cause under 50 in the 1st and 2nd trimesters): a diagnosis of exclusion; Others: TTP (MAHA, neurological, renal; ADAMTS13 under 10%; plasma exchange) and aHUS (postpartum), DIC (abruption, sepsis, AFE, PPH), AFLP, HIV, hepatitis C, SLE/APS, drugs (heparin causing HIT), B12/folate deficiency, hypersplenism, and pseudothrombocytopenia (EDTA clumping: check a citrate sample or film); Work-up: blood film, BP, urine protein, LFTs, LDH, coagulation tests (with fibrinogen), creatinine, HIV/HCV, plus B12/folate and APS screen as indicated. ITP management: Treat if bleeding, platelets under 20–30, or to raise the count for delivery (aim ≥ 50 for delivery); Oral prednisolone (low dose 10–20 mg) or IVIG (1 g/kg) for rapid rise (works in about 1 week). Avoid rituximab and TPO-receptor agonists (TPO-RAs) where possible; Neuraxial anaesthesia: platelets ≥ 70–80 ×10⁹/L if stable with normal coagulation (UK, Australian/NZ, SOAP), case by case 50–70, and avoid under 50. Delivery mode follows obstetric indications. Avoid fetal scalp electrodes, fetal blood sampling and difficult instrumental delivery in ITP. Check the neonatal platelet count (neonatal thrombocytopenia occurs in about 10% of ITP; the nadir is at days 2–5). Avoid NSAIDs and IM injections when platelets are very low. Postpartum haemorrhage preparedness: platelets available, tranexamic acid.",
age: "Pregnancy and postpartum", specs: ["obg","medicine"],
keywords: ["thrombocytopenia in pregnancy","gestational thrombocytopenia","ITP in pregnancy","HELLP syndrome platelets","TTP pregnancy","platelets for epidural","neuraxial anaesthesia platelet threshold 70 80","platelet 50 for delivery","IVIG pregnancy ITP","pseudothrombocytopenia","neonatal thrombocytopenia ITP mother","AFLP"],
related: ["itp","thrombocytopenia-approach","preeclampsia-preg","anaemia-preg","ttp-hus","dic-adult","neonatal-thrombocytopenia","antiphospholipid-syndrome","heparin-induced-thrombocytopenia","acute-fatty-liver-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Platelets &lt; 150 in pregnancy: mild late fall = gestational (benign); &lt; 50 or early = think ITP; with hypertension/LFT/LDH rise = HELLP; with MAHA = TTP/aHUS; ITP aim ≥ 50 for delivery, ≥ 70–80 for neuraxial; check baby's platelets.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gestational</h4><p>&gt; 70, late, benign.</p></div>
<div><h4>&lt; 50</h4><p>Not gestational.</p></div>
<div><h4>HELLP</h4><p>BP, LFT, LDH.</p></div>
<div><h4>ITP delivery</h4><p>≥ 50.</p></div>
<div><h4>Neuraxial</h4><p>≥ 70–80.</p></div>
<div><h4>Neonate</h4><p>Check days 2–5.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Platelet transfusion and IVIG are available mainly at JDWNRH and regional referral hospitals — refer women with platelets &lt; 80 for planned delivery there, and check film to exclude clumping first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly benign, but must exclude dangerous causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haemodilution and consumption (gestational); immune destruction (ITP); microangiopathy (HELLP/TTP).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Neuraxial threshold 70, 80 or 100.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; bruising, bleeding; BP, RUQ pain, neuro signs in HELLP/TTP.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gestational, HELLP, ITP, TTP/HUS, DIC, AFLP, pseudothrombocytopenia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Film, BP, urine protein, LFT, LDH, coagulation tests, fibrinogen, creatinine.</li><li>HIV, HCV, B12/folate, APS screen; ADAMTS13 if MAHA.</li></ul>
` },

{ id: "staging", title: "Platelet pregnancy tool", html: `
<p>Enter platelets and tick features: the tool suggests cause and plan.</p>
<div class="calc" data-calc="tpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Gestational: no treatment; recheck.${r(1)}</li><li>ITP: steroids/IVIG to reach delivery thresholds.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("ivig")}; ${dr("tranexamic_acid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Known ITP: monthly FBC, more often in 3rd trimester.</li><li>HIV: test in all.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 95 at 36 weeks, well", "Gestational — neuraxial OK if stable"],["Platelets 38 at 14 weeks", "ITP likely — haematology, plan steroids"],["Platelets 60, BP 160/110, ALT 300", "HELLP — stabilise and deliver"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PPH, neuraxial haematoma, neonatal bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postpartum FBC; neonatal platelet monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Platelets < 150 in pregnancy", [F.s("Film, BP, LFT, LDH"), F.a, F.d("HTN/MAHA/LFT rise?"), F.b([["Yes", F.e("HELLP / TTP / DIC — urgent")], ["No", F.e("> 70 late = gestational; < 50 = ITP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing pseudothrombocytopenia", "Unneeded treatment", "Film/citrate"],["Assuming gestational at 40", "Missed ITP/HELLP", "Investigate"],["Ignoring neonatal count", "Neonatal bleeding", "Check days 2–5"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Gestational thrombocytopenia.")}
${qa("Intern/MO", "Delivery platelet target in ITP?", "≥ 50 ×10⁹/L.")}
${qa("Specialist", "ITP rapid-rise treatment?", "IVIG 1 g/kg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SESLHD. Thrombocytopenia in pregnancy (2021) (via search summary). <a href="https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/Thrombocytopeniainpreg2021.pdf" target="_blank" rel="noopener">SESLHD</a></li>
<li id="ref-2">NHS Scotland. Thrombocytopenia in pregnancy (via search summary). <a href="https://rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/guidelines-library/medical-conditions-in-pregnancy/cg-thrombocytopenia-in-pregnancy/" target="_blank" rel="noopener">Right Decisions</a></li>
<li id="ref-3">WFSA. Obstetric anaesthesia and thrombocytopenia (via search summary). <a href="https://resources.wfsahq.org/?p=13995" target="_blank" rel="noopener">WFSA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, thresholds, neuraxial range", "<span class='warn'>Search summary</span>", "SESLHD/Scotland/WFSA"],["TTP/AFLP, ITP treatment, neonatal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tpcalc"]], "qc")}
` }
]
});
