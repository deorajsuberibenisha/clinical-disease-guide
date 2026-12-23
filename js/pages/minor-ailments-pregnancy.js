/* Common minor complaints of pregnancy — NEW (batch N-278, 22 Dec 2026). Related: antenatal-care, hyperemesis-preg, pelvic-girdle-pain-pregnancy, haemorrhoids-adult, gerd-adult, carpal-tunnel-adult, nocturnal-leg-cramps, preeclampsia-preg, vte-pregnancy, pregnancy-dermatoses. Sources: no search run for this topic this batch — content recalled from NICE NG201 Antenatal care (2021), NICE CKS topics (nausea/vomiting in pregnancy, dyspepsia in pregnancy, constipation), RCOG Green-top 69 (NVP/hyperemesis 2016/2024), WHO antenatal care recommendations (2016: interventions for common physiological symptoms), marked. Calculator: pregsymcalc. */
registerPage({
id: "minor-ailments-pregnancy",
title: "Common minor complaints of pregnancy",
subtitle: "Physiological changes of pregnancy (progesterone-related smooth muscle relaxation, the enlarging uterus, increased blood volume and hormonal effects) cause many common symptoms. They are usually harmless but can be distressing. The key skill is to reassure and treat simply while recognising red flags that suggest a serious condition. Common complaints and first-line care (NICE NG201 antenatal care, recalled): Nausea and vomiting (up to 80%, weeks 6–16): small frequent meals, ginger, rest; antiemetics if needed (pyridoxine–doxylamine, cyclizine, promethazine, then metoclopramide or ondansetron). Hyperemesis is a separate condition (dehydration, ketosis, weight loss); Heartburn and reflux: small meals, avoid late eating, raise the head of the bed, antacids or alginates; then H2 blocker or PPI (omeprazole is considered safe); Constipation: fluids, fibre, bulk laxatives (ispaghula), lactulose; iron tablets can worsen it; Haemorrhoids: avoid constipation, topical soothing preparations; Varicose veins (legs and vulva): compression stockings, leg elevation; watch for thrombophlebitis and DVT; Leg cramps: stretching, activity; magnesium has inconsistent evidence; Back pain and pelvic girdle pain: posture, physiotherapy, support belts, paracetamol; Carpal tunnel syndrome: wrist splints at night; usually resolves after birth; Pregnancy rhinitis and nosebleeds: saline; avoid decongestants; Gum bleeding and pregnancy epulis: dental review (free dental care is encouraged); Urinary frequency: normal, but test urine for infection if dysuria, fever or loin pain; Vaginal discharge: normal increase; investigate itch, odour or colour change (candida, BV, STIs); Skin changes: linea nigra, melasma, striae, itch (itch on the palms and soles suggests obstetric cholestasis; check bile acids and LFTs); Fatigue, insomnia, breathlessness (physiological hyperventilation), dependent oedema, dizziness (supine hypotension: lie on the left side); Red flags (do not label as \"minor\"): severe headache, visual disturbance, epigastric pain or sudden oedema (pre-eclampsia); severe vomiting with dehydration (hyperemesis); itch without rash (cholestasis); unilateral leg swelling or breathlessness with chest pain (VTE or PE); abdominal pain or bleeding (abruption, ectopic); reduced fetal movements; fever.",
age: "Pregnant women", specs: ["obg"],
keywords: ["minor ailments pregnancy","common pregnancy symptoms","heartburn in pregnancy","constipation in pregnancy","leg cramps pregnancy","varicose veins pregnancy","pregnancy rhinitis","carpal tunnel pregnancy","back pain pregnancy","nausea vomiting pregnancy management","itching pregnancy cholestasis red flag","NICE NG201 antenatal care"],
related: ["antenatal-care","hyperemesis-preg","pelvic-girdle-pain-pregnancy","haemorrhoids-adult","gerd-adult","carpal-tunnel-adult","nocturnal-leg-cramps","preeclampsia-preg","vte-pregnancy","pregnancy-dermatoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most pregnancy discomforts (nausea, heartburn, constipation, haemorrhoids, varicose veins, cramps, back and pelvic pain, carpal tunnel, rhinitis, gum bleeding, frequency, discharge) are physiological — reassure and use simple safe measures (small meals, antacids/alginates, fibre, ispaghula, stockings, splints, physiotherapy), but always screen for red flags: pre-eclampsia, cholestasis, VTE, hyperemesis, infection and reduced fetal movements.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Nausea</h4><p>Ginger, small meals.</p></div>
<div><h4>Heartburn</h4><p>Antacid/alginate.</p></div>
<div><h4>Bowels</h4><p>Fibre, ispaghula.</p></div>
<div><h4>Veins</h4><p>Stockings.</p></div>
<div><h4>Itch palms</h4><p>Cholestasis.</p></div>
<div><h4>Headache</h4><p>Check BP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pregnant women often use traditional remedies (sowa rigpa) for minor complaints — ask about them, encourage ANC visits (8 contacts), and teach red flags (headache, swelling, bleeding, reduced movements) using the MCH handbook ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Frequent reasons for antenatal consultation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Progesterone (smooth muscle relaxation), mechanical uterine effects, hCG, fluid retention.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antiemetic sequencing; magnesium for cramps.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Varied; worse in particular trimesters.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-eclampsia, cholestasis, VTE, UTI/pyelonephritis, appendicitis, thyroid disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP, urinalysis; bile acids/LFT for itch; Doppler for leg swelling.</li></ul>
` },

{ id: "staging", title: "Pregnancy symptom triage", html: `
<p>Tick symptoms: the tool gives first-line advice and flags red flags.</p>
<div class="calc" data-calc="pregsymcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, simple safe measures, red-flag safety-net.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("antacid")}; ${dr("famotidine")}; ${dr("omeprazole")}; ${dr("ispaghula")}; ${dr("lactulose")}; ${dr("pyridoxine")}; ${dr("promethazine")}; ${dr("ondansetron")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple pregnancy: symptoms more marked.</li><li>Previous hyperemesis: early antiemetics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Heartburn + epigastric pain at 34 weeks", "Check BP, urine protein — exclude pre-eclampsia/HELLP"],["Itchy palms without rash", "Bile acids, LFTs"],["Painful swollen left calf", "Doppler — DVT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Usually none; missed serious conditions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Each ANC contact.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnancy symptom", [F.s("Red flags?"), F.a, F.d("Present?"), F.b([["Yes", F.e("Same-day obstetric assessment")], ["No", F.e("Reassure, simple measures")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing epigastric pain as heartburn", "Missed HELLP", "Check BP/urine"],["Decongestants for rhinitis", "Vasoconstriction", "Saline"],["Ignoring itch", "Missed cholestasis", "Bile acids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line constipation laxative?", "Bulk-forming (ispaghula).")}
${qa("Intern/MO", "Itch on palms/soles?", "Check bile acids — obstetric cholestasis.")}
${qa("Specialist", "Safe PPI?", "Omeprazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG201. Antenatal care (2021) (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng201" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">WHO recommendations on antenatal care for a positive pregnancy experience (2016) (recalled). <a href="https://www.who.int/publications/i/item/9789241549912" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">RCOG Green-top 69. Nausea and vomiting of pregnancy and hyperemesis (recalled). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/" target="_blank" rel="noopener">RCOG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptoms, management, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pregsymcalc"]], "qc")}
` }
]
});
